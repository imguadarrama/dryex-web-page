import type { ReactNode } from "react";
import type { SectionHeading } from "@/content/types";
import { cx } from "@/lib/cx";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import styles from "./Section.module.css";

interface SectionProps {
  heading: SectionHeading;
  tone?: "default" | "muted" | "dark";
  align?: "start" | "center";
  /** Wraps the heading and content in a dark rounded panel (e.g. closing CTA). */
  panel?: boolean;
  children: ReactNode;
}

export function Section({ heading, tone = "default", align = "start", panel = false, children }: SectionProps) {
  const titleId = `${heading.id}-title`;

  const content = (
    <>
      <header className={styles.header}>
        {heading.eyebrow && <Eyebrow className={styles.eyebrow}>{heading.eyebrow}</Eyebrow>}
        <h2 id={titleId} className={styles.title}>
          {heading.title}
        </h2>
        {heading.intro && <p className={styles.intro}>{heading.intro}</p>}
      </header>
      {children}
    </>
  );

  return (
    <section
      id={heading.id}
      aria-labelledby={titleId}
      data-tone={tone === "dark" ? "dark" : undefined}
      className={cx(styles.section, styles[tone], align === "center" && styles.center)}
    >
      <Container>
        {panel ? (
          <div className={styles.panel} data-tone="dark">
            {content}
          </div>
        ) : (
          content
        )}
      </Container>
    </section>
  );
}
