import { faqSection, faqs } from "@/content/home";
import { Section } from "@/components/ui/Section";
import styles from "./Faq.module.css";

// Native <details> accordion: accessible and zero JavaScript.
export function Faq() {
  return (
    <Section heading={faqSection} tone="muted">
      <div className={styles.list}>
        {faqs.map((faq) => (
          <details key={faq.question} className={styles.item}>
            {/* No heading inside <summary>: it is exposed as a button and flattens its children. */}
            <summary className={styles.question}>
              <span className={styles.questionText}>{faq.question}</span>
            </summary>
            <p className={styles.answer}>{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
