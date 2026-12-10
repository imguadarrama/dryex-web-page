import { cta } from "@/content/common";
import { finalCtaSection } from "@/content/home";
import { Section } from "@/components/ui/Section";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";

export function FinalCta() {
  return (
    <Section
      heading={finalCtaSection}
      tone="dark"
      align="center"
      action={
        <WhatsAppLink location="final_cta" size="lg" block>
          {cta.primary}
        </WhatsAppLink>
      }
    />
  );
}
