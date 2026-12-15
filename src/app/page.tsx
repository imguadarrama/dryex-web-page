import type { Metadata } from "next";
import type { ComponentType } from "react";
import { faqs } from "@/content/home";
import { isSectionVisible, type SectionKey } from "@/config/release";
import { buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Process } from "@/components/sections/Process";
import { WhyUs } from "@/components/sections/WhyUs";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = buildPageMetadata({ path: "/" });

// Page order. Which ones render depends on their status in src/config/release.ts.
const sections: [SectionKey, ComponentType][] = [
  ["hero", Hero],
  ["services", Services],
  ["projects", Projects],
  ["process", Process],
  ["whyUs", WhyUs],
  ["faq", Faq],
  ["finalCta", FinalCta],
];

export default function HomePage() {
  return (
    <main>
      {sections
        .filter(([key]) => isSectionVisible(key))
        .map(([key, Section]) => (
          <Section key={key} />
        ))}
      {/* Structured data must describe content that's on the page. */}
      {isSectionVisible("faq") && <JsonLd data={buildFaqJsonLd(faqs)} />}
    </main>
  );
}
