import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getLeadsCollection, recordNotifications } from "@/lib/mongodb";
import { escapeHtml, getMailAddresses, sendEmails } from "@/lib/mailer";
import { normalizeAttribution } from "@/lib/attributionRecord";
import { pushToGoogleSheet } from "@/lib/googleSheets";
import {
  getAdminNotificationEmailHtml,
  getClientConfirmationEmailHtml,
  getClientConfirmationAttachments,
} from "@/lib/emailTemplates";
import {
  describeServiceDetails,
  getServiceConfig,
  validateServiceDetails,
} from "@/lib/data/contactForm";

export const runtime = "nodejs";

function parseJsonField(value: string): unknown {
  if (!value) return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

// In-memory set for deduplication / idempotency (within a 60 second window)
const recentSubmissions = new Map<string, number>();

function cleanupRecentSubmissions() {
  const now = Date.now();
  for (const [key, timestamp] of recentSubmissions.entries()) {
    if (now - timestamp > 60_000) {
      recentSubmissions.delete(key);
    }
  }
}

export async function POST(request: Request) {
  try {
    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      return NextResponse.json(
        { accepted: false, error: "Invalid submission. Please refresh the page and try again." },
        { status: 400 }
      );
    }
    const field = (key: string, max = 500) => {
      const value = form.get(key);
      return typeof value === "string" ? value.trim().slice(0, max) : "";
    };

    // 1. Anti-spam honeypot check
    if (field("website_fax_field")) {
      return NextResponse.json({ accepted: false, error: "Bot detected" }, { status: 400 });
    }

    // 2. Extract and sanitize fields
    const name = field("name", 200);
    const phone = field("phone", 50);
    const email = field("email", 200);
    const serviceLabel = field("service", 100);
    const location = field("location", 200);
    const budget = field("budget", 100) || "not sure";
    const expectedStart = field("expectedStart", 100) || "not sure";
    const notes = field("notes", 2000);

    const attribution = normalizeAttribution(parseJsonField(field("attribution", 4000)), "/contact");

    // 3. Server-side Validation
    if (!name || name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { accepted: false, error: "Valid name (2-100 characters) is required" },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { accepted: false, error: "Valid email address is required" },
        { status: 400 }
      );
    }

    // Phone validation (Bangladesh local or international standard)
    const cleanPhone = phone.replace(/[\s\-()]/g, "");
    const phoneRegex = /^(\+?8801[3-9]\d{8}|01[3-9]\d{8}|\+?[1-9]\d{7,14})$/;
    if (!phone || !phoneRegex.test(cleanPhone)) {
      return NextResponse.json(
        { accepted: false, error: "Valid phone number is required (e.g. 017XXXXXXXX or +880 1XXXXXXXXX)" },
        { status: 400 }
      );
    }

    const service = getServiceConfig(serviceLabel);
    if (!service) {
      return NextResponse.json(
        { accepted: false, error: "Please select the service you need" },
        { status: 400 }
      );
    }
    const projectType = service.label;

    const detailsResult = validateServiceDetails(service, parseJsonField(field("details", 4000)));
    if (!detailsResult.ok) {
      return NextResponse.json({ accepted: false, error: detailsResult.error }, { status: 400 });
    }
    const serviceDetails = detailsResult.details;
    const detailRows = describeServiceDetails(service, serviceDetails);

    if (!location || location.length < 2 || location.length > 150) {
      return NextResponse.json(
        { accepted: false, error: "Valid project location is required (e.g. Bashundhara R/A, Dhaka)" },
        { status: 400 }
      );
    }

    // 4. Idempotency / Double submit guard
    cleanupRecentSubmissions();
    const idempotencyKey = `${cleanPhone}_${service.slug}_${location.toLowerCase()}`;
    const now = Date.now();
    if (recentSubmissions.has(idempotencyKey)) {
      return NextResponse.json(
        {
          accepted: false,
          error: "A submission with these details was already received recently. Please wait a moment.",
        },
        { status: 429 }
      );
    }
    recentSubmissions.set(idempotencyKey, now);

    // 5. Generate opaque, non-PII submission reference ID
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const randomHex = Math.random().toString(36).substring(2, 6).toUpperCase();
    const submissionId = `JS-${dateStr}-${randomHex}`;

    // 6. Lead Record Object
    const leadRecord = {
      submissionId,
      createdAt: new Date().toISOString(),
      name,
      phone,
      email,
      // `projectType` now holds the selected service; kept under this name so
      // existing sheet columns, dashboards and analytics keep working.
      projectType,
      service: projectType,
      serviceDetails,
      serviceDetailsSummary: detailRows.map(([label, value]) => `${label}: ${value}`).join(" | "),
      location,
      budget,
      expectedStart,
      notes,
      attribution,
      status: "New",
    };

    // 7. Database Persistence (MongoDB Atlas)
    try {
      const collection = await getLeadsCollection();
      if (collection) {
        await collection.insertOne({
          ...leadRecord,
          submittedAt: new Date(),
        });
        console.log(`[MongoDB] Lead ${submissionId} saved to database successfully.`);
      }
    } catch (dbErr) {
      console.error("[MongoDB] Error saving lead to database:", dbErr);
    }

    // 8. Safe Persistence (Local Backup in data/leads.json)
    try {
      const dataDir = path.join(process.cwd(), "data");
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      const leadsFile = path.join(dataDir, "leads.json");
      let leads: Array<typeof leadRecord> = [];
      if (fs.existsSync(leadsFile)) {
        try {
          leads = JSON.parse(fs.readFileSync(leadsFile, "utf-8"));
        } catch {
          leads = [];
        }
      }
      leads.push(leadRecord);
      fs.writeFileSync(leadsFile, JSON.stringify(leads, null, 2), "utf-8");
    } catch (saveErr) {
      console.error("Warning: Could not write lead to local disk storage:", saveErr);
    }

    // 9. Google Sheets sync + Emails (Admin Notification + Client Confirmation).
    // Neither throws, so a failure here never fails the enquiry.
    const submittedRows: Array<[string, string]> = [
      ["Name", name],
      ["Phone", phone],
      ["Email", email],
      ["Service", projectType],
      ...detailRows,
      ["Location", location],
      ["Budget", budget],
      ["Expected Start", expectedStart],
      ["Notes", notes],
    ];

    const [sheetSaved, emails] = await Promise.all([
      pushToGoogleSheet(leadRecord, `lead ${submissionId}`),
      sendEmails(submissionId, {
        Admin: {
          to: getMailAddresses().adminEmail,
          replyTo: email,
          subject: `[Jam Space Enquiry] ${projectType} | ${location} | ${submissionId}`,
          html: getAdminNotificationEmailHtml({
            heading: "Jam Space — New Project Enquiry",
            reference: submissionId,
            rows: [...submittedRows, ["Submitted At", leadRecord.createdAt]],
            attribution,
            footerHtml: `
              <div style="margin-top: 24px; text-align: center;">
                <a href="https://wa.me/${cleanPhone.replace("+", "")}?text=Hello%20${encodeURIComponent(name)}%2C%20thank%20you%20for%20contacting%20Jam%20Space." style="background-color: #25D366; color: #ffffff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-size: 13px; font-weight: 600; display: inline-block;">Reply via WhatsApp</a>
              </div>`,
          }),
        },
        Client: {
          to: email,
          subject: `We've Received Your Project Enquiry — Jam Space (${submissionId})`,
          html: getClientConfirmationEmailHtml({
            name: escapeHtml(name),
            submissionId,
            projectType: escapeHtml(projectType),
            location: escapeHtml(location),
            submittedRows,
          }),
          attachments: getClientConfirmationAttachments(),
        },
      }),
    ]);
    await recordNotifications(getLeadsCollection, { submissionId }, "submitted", {
      sheet: sheetSaved ? "saved" : "failed",
      ...emails,
    });

    return NextResponse.json(
      {
        accepted: true,
        submissionId,
        message: "Your enquiry has been received successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing enquiry submission:", error);
    return NextResponse.json(
      {
        accepted: false,
        error: "Internal server error occurred while processing your enquiry.",
      },
      { status: 500 }
    );
  }
}
