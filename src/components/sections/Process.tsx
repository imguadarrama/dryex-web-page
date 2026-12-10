import Image from "next/image";
import { siteConfig } from "@/config/site";
import { processSection, processSteps } from "@/content/home";
import { ItemText } from "@/components/ui/ItemText";
import { Section } from "@/components/ui/Section";
import styles from "./Process.module.css";

export function Process() {
  return (
    <Section heading={processSection}>
      <div className={styles.layout}>
        <ol className={styles.steps}>
          {processSteps.map((step) => (
            <li key={step.title} className={styles.step}>
              <ItemText title={step.title} description={step.description} />
            </li>
          ))}
        </ol>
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
      </div>
    </Section>
  );
}
