import type { ReactNode } from "react";
import type { SectionHeading } from "@/content/types";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import styles from "./Section.module.css";

interface SectionProps {
  heading: SectionHeading;
  tone?: "default" | "muted";
  align?: "start" | "center";
  children: ReactNode;
}

export function Section({ heading, tone = "default", align = "start", children }: SectionProps) {
  const titleId = `${heading.id}-title`;

  return (
    <section
      id={heading.id}
      aria-labelledby={titleId}
      className={[styles.section, styles[tone], align === "center" && styles.center].filter(Boolean).join(" ")}
    >
      <Container>
        <header className={styles.header}>
          {heading.eyebrow && <Eyebrow className={styles.eyebrow}>{heading.eyebrow}</Eyebrow>}
          <h2 id={titleId} className={styles.title}>
            {heading.title}
          </h2>
          {heading.intro && <p className={styles.intro}>{heading.intro}</p>}
        </header>
        {children}
      </Container>
    </section>
  );
}
