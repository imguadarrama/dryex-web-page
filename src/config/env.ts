// NEXT_PUBLIC_* values are inlined at build time, so each one must be read
// with its full literal name (no dynamic access).
//
// Production builds fail on missing or malformed values instead of silently
// shipping broken WhatsApp links. Dev falls back to placeholders.

const isProduction = process.env.NODE_ENV === "production";

const DEV_SITE_URL = "http://localhost:3000";
const PLACEHOLDER_WHATSAPP = "525500000000";

function fail(message: string): never {
  throw new Error(`[env] ${message}`);
}

function warn(message: string): void {
  console.warn(`[env] ${message}`);
}

function readSiteUrl(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) {
    if (isProduction) fail("NEXT_PUBLIC_SITE_URL is required (e.g. https://www.example.com).");
    return DEV_SITE_URL;
  }

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    fail(`NEXT_PUBLIC_SITE_URL must be an absolute URL with http(s)://, got "${value}".`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    fail(`NEXT_PUBLIC_SITE_URL must use http(s), got "${value}".`);
  }
  return value.replace(/\/+$/, "");
}

// Mexican number for wa.me: 52 + 10 digits. Spaces, dashes and "+" are stripped.
function readWhatsAppNumber(raw: string | undefined): string {
  const digits = raw?.replace(/\D/g, "");
  if (!digits) {
    if (isProduction) fail("NEXT_PUBLIC_WHATSAPP_NUMBER is required (52 + 10 digits).");
    return PLACEHOLDER_WHATSAPP;
  }

  if (/^521\d{10}$/.test(digits)) {
    fail(`NEXT_PUBLIC_WHATSAPP_NUMBER uses the old "521" prefix; drop the 1 after 52 ("${raw}").`);
  }
  if (!/^52\d{10}$/.test(digits)) {
    fail(`NEXT_PUBLIC_WHATSAPP_NUMBER must be 52 followed by 10 digits, e.g. 525512345678 (got "${raw}").`);
  }
  if (isProduction && digits === PLACEHOLDER_WHATSAPP) {
    warn("NEXT_PUBLIC_WHATSAPP_NUMBER is still the placeholder; WhatsApp CTAs won't reach anyone.");
  }
  return digits;
}

// Optional: empty disables GTM. Validated because it is interpolated into an inline script.
function readGtmId(raw: string | undefined): string {
  const value = raw?.trim() ?? "";
  if (!value) {
    if (isProduction) warn("NEXT_PUBLIC_GTM_ID is empty; conversion tracking is disabled.");
    return "";
  }
  if (!/^GTM-[A-Z0-9]+$/.test(value)) {
    fail(`NEXT_PUBLIC_GTM_ID must look like GTM-XXXXXXX, got "${value}".`);
  }
  return value;
}

export type ReleaseStage = "production" | "preview";

// Which sections get rendered (src/config/release.ts): "production" shows only the
// "live" ones, "preview" shows all. Defaults to "production" in builds so a missing
// value hides drafts instead of publishing them.
function readReleaseStage(raw: string | undefined): ReleaseStage {
  const value = raw?.trim();
  if (!value) return isProduction ? "production" : "preview";
  if (value !== "production" && value !== "preview") {
    fail(`NEXT_PUBLIC_RELEASE_STAGE must be "production" or "preview", got "${value}".`);
  }
  return value;
}

export const env = {
  siteUrl: readSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  whatsappNumber: readWhatsAppNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
  gtmId: readGtmId(process.env.NEXT_PUBLIC_GTM_ID),
  releaseStage: readReleaseStage(process.env.NEXT_PUBLIC_RELEASE_STAGE),
} as const;
