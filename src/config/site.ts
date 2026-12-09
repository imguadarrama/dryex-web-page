import { env } from "./env";

// Single source of truth for business data. Used by UI, metadata and JSON-LD.
// TODO: replace placeholders (city, service area, email) with the real data.
export const siteConfig = {
  name: "Dryex",
  url: env.siteUrl,
  locale: "es-MX",
  ogLocale: "es_MX",
  title: "Dryex | Instalación de tablaroca y drywall",
  description:
    "Instalación de muros, plafones y remodelaciones con tablaroca (drywall). Trabajo limpio, rápido y garantizado. Pide tu cotización gratis por WhatsApp.",
  themeColor: "#1f3a5f",
  // Static files in /public (replace with real assets when available).
  assets: {
    icon: "/icon.svg",
    appleIcon: "/apple-touch-icon.png",
    ogImage: "/og-image.png",
  },
  contact: {
    whatsappNumber: env.whatsappNumber,
    email: "contacto@dryex.mx",
  },
  address: {
    locality: "Ciudad de México",
    region: "CDMX",
    country: "MX",
    countryName: "México",
  },
  areaServed: ["Ciudad de México", "Estado de México"],
} as const;
