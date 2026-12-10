import type { Feature } from "@/content/types";
import { cx } from "@/lib/cx";
import { FeatureIcon } from "@/components/icons/FeatureIcon";
import { Grid } from "./Grid";
import { ItemText } from "./ItemText";
import styles from "./CardGrid.module.css";

interface CardGridProps {
  items: Feature[];
  /** Columns from lg up. */
  columns?: 3 | 4;
  /** Highlights the first card on a dark surface. */
  featured?: boolean;
}

export function CardGrid({ items, columns = 3, featured = false }: CardGridProps) {
  return (
    <Grid columns={columns}>
      {items.map((item, index) => {
        const isFeatured = featured && index === 0;
        return (
          <li
            key={item.title}
            className={cx(styles.card, isFeatured && styles.featured)}
            data-tone={isFeatured ? "dark" : undefined}
          >
            {item.icon && (
              <span className={styles.icon}>
                <FeatureIcon name={item.icon} />
              </span>
            )}
            <ItemText title={item.title} description={item.description} />
          </li>
        );
      })}
    </Grid>
  );
}
