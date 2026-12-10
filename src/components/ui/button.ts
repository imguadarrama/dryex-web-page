import { cx } from "@/lib/cx";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
}

export function buttonClassName({ variant = "primary", size = "md", block = false }: ButtonStyleProps = {}) {
  return cx(styles.button, styles[variant], size !== "md" && styles[size], block && styles.block);
}
