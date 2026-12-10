import { cta } from "@/content/common";
import { WhatsAppLink } from "./WhatsAppLink";
import styles from "./WhatsAppFloatingButton.module.css";

export function WhatsAppFloatingButton() {
  return (
    <WhatsAppLink location="floating" className={styles.floating} ariaLabel={cta.floatingLabel}>
      <span className={styles.label}>{cta.short}</span>
    </WhatsAppLink>
  );
}
