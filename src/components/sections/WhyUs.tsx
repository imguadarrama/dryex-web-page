import { benefits, whyUsSection } from "@/content/home";
import { CardGrid } from "@/components/ui/CardGrid";
import { Section } from "@/components/ui/Section";

export function WhyUs() {
  return (
    <Section heading={whyUsSection} tone="muted">
      <CardGrid items={benefits} columns={4} featured />
    </Section>
  );
}
