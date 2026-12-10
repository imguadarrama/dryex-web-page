import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Grid.module.css";

interface GridProps {
  /** Columns from lg up (1 on phones, 2 from md). */
  columns?: 3 | 4;
  children: ReactNode;
}

// Responsive list grid shared by card sections.
export function Grid({ columns = 3, children }: GridProps) {
  return <ul className={cx(styles.grid, columns === 4 && styles.cols4)}>{children}</ul>;
}
