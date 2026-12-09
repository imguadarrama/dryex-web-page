import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { FaqItem } from "@/content/types";

const OG_IMAGE = { url: siteConfig.assets.ogImage, width: 1200, height: 630, alt: siteConfig.title };

// Next.js replaces (not merges) openGraph between layout and page, so every page reuses this base.
const baseOpenGraph = {
  type: "website",
  locale: siteConfig.ogLocale,
  siteName: siteConfig.name,
  title: siteConfig.title,
  description: siteConfig.description,
  images: [OG_IMAGE],
} satisfies Metadata["openGraph"];

export function buildRootMetadata(): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
    description: siteConfig.description,
    applicationName: siteConfig.name,
    openGraph: baseOpenGraph,
    twitter: { card: "summary_large_image" },
    icons: { icon: siteConfig.assets.icon, apple: siteConfig.assets.appleIcon },
    formatDetection: { telephone: false },
  };
}

interface PageMetadataInput {
  path: string;
  title?: string;
  description?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({ path, title, description, noIndex }: PageMetadataInput): Metadata {
  return {
    ...(title && { title }),
    ...(description && { description }),
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      url: path,
      ...(title && { title }),
      ...(description && { description }),
    },
    ...(noIndex && { robots: { index: false, follow: true } }),
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}${OG_IMAGE.url}`,
    telephone: `+${siteConfig.contact.whatsappNumber}`,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
    areaServed: siteConfig.areaServed.map((name) => ({ "@type": "City", name })),
  };
}

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
