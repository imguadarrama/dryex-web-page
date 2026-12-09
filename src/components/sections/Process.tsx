import { processSection, processSteps } from "@/content/home";
import { CardGrid } from "@/components/ui/CardGrid";
import { Section } from "@/components/ui/Section";

export function Process() {
  return (
    <Section heading={processSection} tone="muted">
      <CardGrid items={processSteps} ordered />
    </Section>
  );
}
