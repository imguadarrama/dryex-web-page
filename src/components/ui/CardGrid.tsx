import type { TitledItem } from "@/content/types";
import styles from "./CardGrid.module.css";

interface CardGridProps {
  items: TitledItem[];
  /** Numbered steps render as an ordered list. */
  ordered?: boolean;
}

export function CardGrid({ items, ordered = false }: CardGridProps) {
  const List = ordered ? "ol" : "ul";

  return (
    <List className={`${styles.grid} ${ordered ? styles.ordered : ""}`}>
      {items.map((item) => (
        <li key={item.title} className={styles.card}>
          <h3 className={styles.title}>{item.title}</h3>
          <p className={styles.description}>{item.description}</p>
        </li>
      ))}
    </List>
  );
}
