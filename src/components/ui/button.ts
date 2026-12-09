import styles from "./Button.module.css";

export type ButtonVariant = "whatsapp" | "primary" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
}

export function buttonClassName({ variant = "whatsapp", size = "md", block = false }: ButtonStyleProps = {}) {
  return [styles.button, styles[variant], size !== "md" && styles[size], block && styles.block]
    .filter(Boolean)
    .join(" ");
}
