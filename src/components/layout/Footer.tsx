import { siteConfig } from "@/config/site";
import { cta, footer } from "@/content/common";
import { Container } from "@/components/ui/Container";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import styles from "./Footer.module.css";

export function Footer() {
  const { address, contact, areaServed, name, description } = siteConfig;

  return (
    <footer className={styles.footer} data-tone="dark">
      <Container>
        <div className={styles.grid}>
          <div>
            <p className={styles.brand}>{name}</p>
            <p className={styles.muted}>{description}</p>
          </div>
          <address className={styles.contact}>
            <p>
              {address.locality}, {address.region}, {address.countryName}
            </p>
            <p className={styles.muted}>
              {footer.serviceAreaLabel} {areaServed.join(", ")}
            </p>
            <p>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
            <WhatsAppLink location="footer" variant="outline" block>
              {cta.primary}
            </WhatsAppLink>
          </address>
        </div>
        <p className={styles.copy}>
          © {name}. {footer.rights}
        </p>
      </Container>
    </footer>
  );
}
