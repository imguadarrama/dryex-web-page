import type { TitledItem } from "@/content/types";
import styles from "./ItemText.module.css";

// Card/step title + description. A fragment, so both stay direct children of the parent layout.
export function ItemText({ title, description }: TitledItem) {
  return (
    <>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </>
  );
}
