import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cta, header } from "@/content/common";
import { navigation } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          <Link href="/" className={styles.logo} aria-label={header.homeLinkLabel}>
            {siteConfig.name}
          </Link>
          <nav aria-label={header.navLabel} className={styles.nav}>
            <ul className={styles.navList}>
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={styles.navLink}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <WhatsAppLink location="header" size="sm">
            {cta.short}
          </WhatsAppLink>
        </div>
      </Container>
    </header>
  );
}
