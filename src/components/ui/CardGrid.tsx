import type { TitledItem } from "@/content/types";
import { FeatureIcon } from "@/components/icons/FeatureIcon";
import styles from "./CardGrid.module.css";

interface CardGridProps {
  items: TitledItem[];
  /** Columns from lg up. */
  columns?: 3 | 4;
  /** Highlights the first card on a dark surface. */
  featured?: boolean;
}

export function CardGrid({ items, columns = 3, featured = false }: CardGridProps) {
  return (
    <ul className={`${styles.grid} ${columns === 4 ? styles.cols4 : ""}`}>
      {items.map((item, index) => {
        const isFeatured = featured && index === 0;
        return (
          <li
            key={item.title}
            className={isFeatured ? `${styles.card} ${styles.featured}` : styles.card}
            data-tone={isFeatured ? "dark" : undefined}
          >
            {item.icon && (
              <span className={styles.icon}>
                <FeatureIcon name={item.icon} />
              </span>
            )}
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.description}>{item.description}</p>
          </li>
        );
      })}
    </ul>
  );
}
