import { cta, finalCtaSection } from "@/content/home";
import { Section } from "@/components/ui/Section";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import styles from "./FinalCta.module.css";

export function FinalCta() {
  return (
    <Section heading={finalCtaSection} tone="muted" align="center">
      <div className={styles.action}>
        <WhatsAppLink location="final_cta" size="lg" block>
          {cta.primary}
        </WhatsAppLink>
      </div>
    </Section>
  );
}
