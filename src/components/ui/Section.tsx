import type { ReactNode } from "react";
import type { SectionHeading } from "@/content/types";
import { cx } from "@/lib/cx";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import styles from "./Section.module.css";

interface SectionProps {
  heading: SectionHeading;
  /** "dark" wraps the heading and content in a rounded charcoal panel. */
  tone?: "default" | "dark";
  align?: "start" | "center";
  /** CTA shown after the content on phones; next to the heading from lg up (start-aligned only). */
  action?: ReactNode;
  children?: ReactNode;
}

export function Section({ heading, tone = "default", align = "start", action, children }: SectionProps) {
  const titleId = `${heading.id}-title`;
  const isDark = tone === "dark";
  const hasAside = Boolean(action) && align === "start";

  return (
    <section id={heading.id} aria-labelledby={titleId} className={styles.section}>
      <Container>
        <div
          className={cx(
            isDark && styles.panel,
            align === "center" && styles.center,
            hasAside && styles.withAside,
          ) || undefined}
          data-tone={isDark ? "dark" : undefined}
        >
          <header className={styles.header}>
            {heading.eyebrow && <Eyebrow className={styles.eyebrow}>{heading.eyebrow}</Eyebrow>}
            <h2 id={titleId} className={styles.title}>
              {heading.title}
            </h2>
            {heading.intro && <p className={styles.intro}>{heading.intro}</p>}
          </header>
          {children && <div className={styles.content}>{children}</div>}
          {action && <div className={styles.action}>{action}</div>}
        </div>
      </Container>
    </section>
  );
}
