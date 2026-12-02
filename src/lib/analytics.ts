"use client";

import { trackFBEvent } from "@/components/analytics/FacebookPixel";
import type { AttributionData } from "@/lib/attribution";

/**
 * Pushes events to window.dataLayer.
 * GA4 and other Google tags are configured in GTM from these events —
 * do not send gtag() events directly, or GA4 will count them twice.
 */
export function pushDataLayer(event: string, payload?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const win = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({
    event,
    ...payload,
  });
  console.log(
    `%c[DataLayer] event: ${event}`,
    "color: #F7931A; font-weight: bold; background: #FFF4E5; padding: 2px 6px; border-radius: 4px;",
    payload
  );
}

/**
 * Track user initiating Contact form
 */
export function trackContactFormStart(projectType?: string): void {
  const pType = projectType || "Residential";
  pushDataLayer("contact_form_start", {
    form_name: "contact_us",
    project_type: pType,
  });
  try {
    trackFBEvent("InitiateCheckout", {
      content_name: pType,
      content_category: "Contact Form Start",
    });
  } catch (err) {
    console.warn("[Analytics] Meta Pixel form_start error:", err);
  }
}

export interface ProjectEnquiryLeadData {
  submissionId: string;
  projectType: string;
  name?: string;
  phone?: string;
  email?: string;
  location?: string;
  budget?: string;
  expectedStart?: string;
  notes?: string;
  /** Service-specific answers (space type, areas, property status, area, …) keyed by field key. */
  serviceDetails?: Record<string, string | string[]>;
  attribution?: Partial<AttributionData> | Record<string, unknown>;
}

/** camelCase field keys → snake_case dataLayer keys; multi-select values joined with ", ". */
function flattenServiceDetails(details?: Record<string, string | string[]>): Record<string, string> {
  const out: Record<string, string> = {};
  if (!details) return out;
  for (const [key, value] of Object.entries(details)) {
    const snake = key.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
    out[snake] = Array.isArray(value) ? value.join(", ") : String(value ?? "");
  }
  return out;
}

/**
 * Track successful project enquiry submission
 * Maps to:
 * - DataLayer: generate_lead (single lead event, with all form fields & user_data)
 * - Meta Pixel: Lead (Standard Event)
 */
export function trackProjectEnquirySuccess(data: ProjectEnquiryLeadData): void {
  const attr = (data.attribution || {}) as Record<string, unknown>;

  // 1. DataLayer for GTM: one lead event per submission
  pushDataLayer("generate_lead", {
    form_name: "contact_us",
    submission_id: data.submissionId,
    project_type: data.projectType,
    location: data.location || "",
    budget: data.budget || "not sure",
    expected_start: data.expectedStart || "not sure",
    notes: data.notes || "",
    // Service-specific fields, e.g. space_type, areas, property_status, approximate_area
    ...flattenServiceDetails(data.serviceDetails),
    service_details: data.serviceDetails || {},
    currency: "BDT",
    value: 0,
    // Client contact info for GTM tags (Google Ads Enhanced Conversions, CRM webhooks)
    client_name: data.name || "",
    client_email: data.email || "",
    client_phone: data.phone || "",
    // Attribution metadata
    utm_source: attr.utm_source || "unknown",
    utm_medium: attr.utm_medium || "unknown",
    utm_campaign: attr.utm_campaign || "unknown",
    utm_content: attr.utm_content || "unknown",
    utm_term: attr.utm_term || "",
    // Enhanced Conversions format for Google Ads / GA4
    user_data: {
      email: data.email || "",
      phone_number: data.phone || "",
      address: {
        city: data.location || "Dhaka",
        country: "BD",
      },
    },
  });

  // 2. Meta Pixel standard Lead event
  try {
    trackFBEvent("Lead", {
      content_name: data.projectType,
      content_category: "Contact Us",
      currency: "BDT",
      value: 0,
      lead_id: data.submissionId,
    });
  } catch (err) {
    console.warn("[Analytics] Meta Pixel Lead error:", err);
  }
}

/**
 * Track failed submission (diagnostic, non-PII)
 */
export function trackProjectEnquiryError(errorType: string): void {
  pushDataLayer("project_enquiry_error", {
    form_name: "contact_us",
    error_type: errorType,
  });
}

/**
 * Track primary consultation CTA click (e.g. "Let's Discuss Your Project", "Start a Project", "Book a Consultation")
 * Maps to:
 * - DataLayer: consultation_cta_click
 * - Meta Pixel: InitiateCheckout (Lead Intent)
 */
export function trackConsultationCTAClick(location: string): void {
  pushDataLayer("consultation_cta_click", {
    cta_label: "Let's Discuss Your Project",
    cta_location: location,
  });
  try {
    trackFBEvent("InitiateCheckout", {
      content_name: "Consultation CTA",
      content_category: "Lead Intent",
      click_location: location,
    });
  } catch (err) {
    console.warn("[Analytics] Meta Pixel consultation_cta_click error:", err);
  }
}

/**
 * Track WhatsApp contact link click
 * Maps to:
 * - DataLayer: whatsapp_contact_click
 * - Meta Pixel: Contact (Direct Chat Lead)
 */
export function trackWhatsAppClick(location: string): void {
  pushDataLayer("whatsapp_contact_click", {
    channel: "whatsapp",
    click_location: location,
  });
  try {
    trackFBEvent("Contact", {
      content_name: "WhatsApp Direct",
      content_category: "Instant Messaging",
      channel: "whatsapp",
      click_location: location,
    });
  } catch (err) {
    console.warn("[Analytics] Meta Pixel whatsapp click error:", err);
  }
}

/**
 * Track phone tel: contact link click
 * Maps to:
 * - DataLayer: phone_contact_click
 * - Meta Pixel: Contact (Direct Call Lead)
 */
export function trackPhoneClick(location: string): void {
  pushDataLayer("phone_contact_click", {
    channel: "phone",
    click_location: location,
  });
  try {
    trackFBEvent("Contact", {
      content_name: "Direct Phone Call",
      content_category: "Direct Call",
      channel: "phone",
      click_location: location,
    });
  } catch (err) {
    console.warn("[Analytics] Meta Pixel phone click error:", err);
  }
}

/**
 * Track mailto: email contact link click
 * Maps to:
 * - DataLayer: email_contact_click
 * - Meta Pixel: Contact (Direct Email Lead)
 */
export function trackEmailClick(location: string): void {
  pushDataLayer("email_contact_click", {
    channel: "email",
    click_location: location,
  });
  try {
    trackFBEvent("Contact", {
      content_name: "Direct Email Inquiry",
      content_category: "Direct Email",
      channel: "email",
      click_location: location,
    });
  } catch (err) {
    console.warn("[Analytics] Meta Pixel email click error:", err);
  }
}

/**
 * Track high-value project or service detail view
 * Maps to:
 * - DataLayer: view_item
 * - Meta Pixel: ViewContent
 */
export function trackViewContent(title: string, category: string): void {
  pushDataLayer("view_item", {
    item_name: title,
    item_category: category,
  });
  try {
    trackFBEvent("ViewContent", {
      content_name: title,
      content_category: category,
    });
  } catch (err) {
    console.warn("[Analytics] Meta Pixel ViewContent error:", err);
  }
}

/**
 * Design session booking funnel (Packages page modal → SSLCommerz → thank-you).
 * - booking_modal_open    : modal opened
 * - begin_checkout / InitiateCheckout : details submitted, redirecting to the gateway
 * - purchase / Purchase   : payment validated (fired on the booking thank-you page)
 */
export function trackBookingModalOpen(location: string): void {
  pushDataLayer("booking_modal_open", { cta_location: location });
}

export function trackBookingCheckout(bookingId: string, value: number): void {
  pushDataLayer("begin_checkout", {
    form_name: "design_session_booking",
    booking_id: bookingId,
    currency: "BDT",
    value,
  });
  try {
    trackFBEvent("InitiateCheckout", {
      content_name: "Design Session",
      currency: "BDT",
      value,
    });
  } catch (err) {
    console.warn("[Analytics] Meta Pixel InitiateCheckout error:", err);
  }
}

export function trackBookingPurchase(bookingId: string, value: number): void {
  pushDataLayer("purchase", {
    transaction_id: bookingId,
    currency: "BDT",
    value,
    items: [{ item_id: "design_session", item_name: "Design Session", price: value, quantity: 1 }],
  });
  try {
    trackFBEvent("Purchase", {
      content_name: "Design Session",
      content_type: "product",
      currency: "BDT",
      value,
      order_id: bookingId,
    });
  } catch (err) {
    console.warn("[Analytics] Meta Pixel Purchase error:", err);
  }
}

/**
 * Brochure flip book (footer "Brochure" link → modal).
 * - brochure_open     : flip-book modal opened
 * - brochure_download : PDF downloaded from the modal
 */
export function trackBrochureOpen(location: string): void {
  pushDataLayer("brochure_open", { cta_location: location });
}

export function trackBrochureDownload(location: string): void {
  pushDataLayer("brochure_download", { cta_location: location });
}
