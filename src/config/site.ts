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
  // Mirror --color-bg in globals.css (CSS and TS can't share values).
  themeColor: "#f3f1ef",
  backgroundColor: "#f3f1ef",
  // Static files in /public (replace with real assets when available).
  assets: {
    icon: "/icon.svg",
    appleIcon: "/apple-touch-icon.png",
    ogImage: "/og-image.png",
    // TODO: placeholders. Replace with real Dryex photos (WebP/AVIF, same aspect ratio).
    photos: {
      hero: "/images/hero.webp", // 16:9
      process: "/images/process.webp", // 4:5 (this photo is 3:4, cropped by object-fit)
      projects: {
        partition: "/images/placeholders/project-partition.svg", // 3:4 portrait (cropped to 4:5 on phones)
        ceiling: "/images/placeholders/project-ceiling.svg",
        shelving: "/images/placeholders/project-shelving.svg",
        exterior: "/images/placeholders/project-exterior.svg",
      },
    },
  },
  contact: {
    whatsappNumber: env.whatsappNumber,
    email: "contacto@dryex.mx",
  },
  address: {
    locality: "Saltillo",
    region: "Coahuila",
    country: "MX",
    countryName: "México",
  },
  areaServed: ["Saltillo", "Ramos Arizpe", "Arteaga"],
} as const;
