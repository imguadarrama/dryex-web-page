import type { ReactNode } from "react";
import styles from "./Eyebrow.module.css";

// Small uppercase kicker above a heading. Spacing is up to the parent.
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={className ? `${styles.eyebrow} ${className}` : styles.eyebrow}>{children}</p>;
}
