import { cta, hero } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className={styles.hero}>
      <Container>
        <div className={styles.content}>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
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
