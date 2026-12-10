import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cta } from "@/content/common";
import { hero } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className={styles.hero} data-tone="dark">
      {/* Decorative backdrop: the headline carries the meaning. */}
      <Image
        src={siteConfig.assets.photos.hero}
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className={styles.media}
      />
      <Container>
        <div className={styles.content}>
          <Eyebrow className={styles.eyebrow}>{hero.eyebrow}</Eyebrow>
          <h1 id="hero-title" className={styles.title}>
            {hero.title}
          </h1>
          <p className={styles.subtitle}>{hero.subtitle}</p>
          <WhatsAppLink location="hero" size="lg" block>
            {cta.primary}
          </WhatsAppLink>
          <ul className={styles.highlights}>
            {hero.highlights.map((item) => (
              <li key={item}>
                <CheckIcon className={styles.check} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
