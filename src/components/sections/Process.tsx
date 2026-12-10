import Image from "next/image";
import { siteConfig } from "@/config/site";
import { processSection, processSteps } from "@/content/home";
import { Section } from "@/components/ui/Section";
import styles from "./Process.module.css";

export function Process() {
  return (
    <Section heading={processSection}>
      <div className={styles.layout}>
        {/* Decorative, lg only (lazy: never downloaded while hidden on phones). */}
        <div className={styles.media}>
          <Image
            src={siteConfig.assets.photos.process}
            alt=""
            fill
            sizes="40vw"
            className={styles.image}
          />
        </div>
        <ol className={styles.steps}>
          {processSteps.map((step) => (
            <li key={step.title} className={styles.step}>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.description}>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
