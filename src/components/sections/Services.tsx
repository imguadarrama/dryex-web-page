import { services, servicesSection } from "@/content/home";
import { CardGrid } from "@/components/ui/CardGrid";
import { Section } from "@/components/ui/Section";

export function Services() {
  return (
    <Section heading={servicesSection}>
      <CardGrid items={services} />
    </Section>
  );
}
