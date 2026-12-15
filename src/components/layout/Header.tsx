import { siteConfig } from "@/config/site";
import { isSectionVisible } from "@/config/release";
import { cta, header } from "@/content/common";
import { hero, navigation } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import styles from "./Header.module.css";

export function Header() {
  const links = navigation.filter((item) => isSectionVisible(item.section));
  // A nav whose only link is "Inicio" points at the page you're already on.
  const showNav = links.length > 1;

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          {/* Hash link, not "/": scrolls to top without reloading (and re-firing the GTM page view). */}
          <a href={`/#${hero.id}`} className={styles.logo} aria-label={header.homeLinkLabel}>
            {siteConfig.name}
          </a>
          {showNav && (
            <nav aria-label={header.navLabel} className={styles.nav}>
              <ul className={styles.navList}>
                {links.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={styles.navLink}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <WhatsAppLink location="header" size="sm">
            {cta.short}
          </WhatsAppLink>
        </div>
      </Container>
    </header>
  );
}
