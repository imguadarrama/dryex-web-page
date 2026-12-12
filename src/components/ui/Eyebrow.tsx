import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Eyebrow.module.css";

interface EyebrowProps {
  children: ReactNode;
  className?: string;
  as?: "p" | "h1";
  id?: string;
}

// Small kicker above a heading. Spacing is up to the parent.
export function Eyebrow({
  children,
  className,
  as: Tag = "p",
  id,
}: EyebrowProps) {
  return (
    <Tag id={id} className={cx(styles.eyebrow, className)}>
      {children}
    </Tag>
  );
}
