import type { Metadata } from "next";
import { faqs } from "@/content/home";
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

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
      <Projects />
      <Process />
      <WhyUs />
      <Faq />
      <FinalCta />
      <JsonLd data={buildFaqJsonLd(faqs)} />
    </main>
  );
}
