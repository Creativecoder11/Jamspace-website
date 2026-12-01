/** Server-side shape of the attribution every form submits (see lib/attribution.ts). */
export interface AttributionRecord {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  landing_page: string;
  referrer: string;
  first_seen: string;
}

const UNKNOWN = "unattributed / unknown";

/** Keeps only the known keys, as length-limited strings. */
export function normalizeAttribution(raw: unknown, defaultLandingPage = ""): AttributionRecord {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const text = (key: keyof AttributionRecord, fallback: string, max = 300) => {
    const value = input[key];
    return (typeof value === "string" && value.trim() ? value.trim() : fallback).slice(0, max);
  };
  return {
    utm_source: text("utm_source", UNKNOWN),
    utm_medium: text("utm_medium", UNKNOWN),
    utm_campaign: text("utm_campaign", UNKNOWN),
    utm_content: text("utm_content", UNKNOWN),
    utm_term: text("utm_term", ""),
    landing_page: text("landing_page", defaultLandingPage, 500),
    referrer: text("referrer", "direct", 500),
    first_seen: text("first_seen", "", 50),
  };
}

/** Label/value pairs for admin emails. */
export function describeAttribution(
  attribution: Partial<AttributionRecord> | undefined,
): Array<[string, string]> {
  const a = attribution ?? {};
  return [
    ["Source", a.utm_source || UNKNOWN],
    ["Medium", a.utm_medium || UNKNOWN],
    ["Campaign", a.utm_campaign || UNKNOWN],
    ["Content", a.utm_content || UNKNOWN],
    ["Term", a.utm_term || "-"],
    ["Landing Page", a.landing_page || "-"],
    ["Referrer", a.referrer || "direct"],
    ["First Seen", a.first_seen || "-"],
  ];
}
