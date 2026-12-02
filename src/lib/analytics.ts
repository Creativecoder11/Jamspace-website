"use client";

import type { AttributionData } from "@/lib/attribution";

/**
 * Pushes events to window.dataLayer.
 * GA4, Meta Pixel, and server-side CAPI tags are configured in GTM from these events —
 * do not send gtag() or fbq() events directly from app code, or they will be counted twice.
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
 * DataLayer: consultation_cta_click (handled by GTM)
 */
export function trackConsultationCTAClick(location: string): void {
  pushDataLayer("consultation_cta_click", {
    cta_label: "Let's Discuss Your Project",
    cta_location: location,
  });
}

/**
 * Track WhatsApp contact link click
 * DataLayer: whatsapp_contact_click (handled by GTM)
 */
export function trackWhatsAppClick(location: string): void {
  pushDataLayer("whatsapp_contact_click", {
    channel: "whatsapp",
    click_location: location,
  });
}

/**
 * Track phone tel: contact link click
 * DataLayer: phone_contact_click (handled by GTM)
 */
export function trackPhoneClick(location: string): void {
  pushDataLayer("phone_contact_click", {
    channel: "phone",
    click_location: location,
  });
}

/**
 * Track mailto: email contact link click
 * DataLayer: email_contact_click (handled by GTM)
 */
export function trackEmailClick(location: string): void {
  pushDataLayer("email_contact_click", {
    channel: "email",
    click_location: location,
  });
}

/**
 * Track high-value project or service detail view
 * DataLayer: view_item (handled by GTM)
 */
export function trackViewContent(title: string, category: string): void {
  pushDataLayer("view_item", {
    item_name: title,
    item_category: category,
  });
}

/**
 * Design session booking funnel (Packages page modal → SSLCommerz → thank-you).
 * - booking_modal_open : modal opened
 * - begin_checkout     : details submitted, redirecting to the gateway
 * - purchase           : payment validated (fired on the booking thank-you page)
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
}

export function trackBookingPurchase(bookingId: string, value: number): void {
  pushDataLayer("purchase", {
    transaction_id: bookingId,
    currency: "BDT",
    value,
    items: [{ item_id: "design_session", item_name: "Design Session", price: value, quantity: 1 }],
  });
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
