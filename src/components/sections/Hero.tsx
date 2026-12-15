import Image from "next/image";
import { siteConfig } from "@/config/site";
import { isSectionVisible } from "@/config/release";
import { cta } from "@/content/common";
import { hero, projects, projectsSection } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TypewriterWord } from "@/components/ui/TypewriterWord";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import { cx } from "@/lib/cx";
import styles from "./Hero.module.css";

// Preview cards over the photo (lg only) that jump to the projects gallery.
const previews = projects.slice(0, 2);

export function Hero() {
  return (
    <section id={hero.id} aria-labelledby="hero-title" className={styles.hero}>
      <Container>
        <div className={styles.card} data-tone="dark">
          {/* Decorative backdrop: the headline carries the meaning. */}
          <Image
            src={siteConfig.assets.photos.hero}
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 76em) 76rem, 100vw"
            className={styles.media}
          />
          <div className={styles.content}>
            <Eyebrow as="h1" id="hero-title" className={styles.eyebrow}>
              {hero.title}
            </Eyebrow>
            <p className={styles.slogan}>
              {hero.slogan.lead}{" "}
              <TypewriterWord
                words={hero.slogan.words}
                stopLabel={hero.slogan.stopLabel}
                stopClassName={styles.typewriterStop}
              />
            </p>
            <p className={styles.subtitle}>{hero.subtitle}</p>
            <WhatsAppLink location="hero" size="lg" block>
              {cta.primary}
            </WhatsAppLink>
          </div>
          <ul className={styles.chips}>
            {hero.highlights.map((item) => (
              <li key={item.label} className={cx(styles.chip, item.featured && styles.chipFeatured)}>
                {item.label}
              </li>
            ))}
          </ul>
          {/* They link to the projects gallery, so they ship with it. */}
          {isSectionVisible("projects") && (
            <ul className={styles.previews} data-tone="light">
              {previews.map((project) => (
                <li key={project.title}>
                  <a href={`#${projectsSection.id}`} className={styles.preview}>
                    <span className={styles.thumb}>
                      {/* Lazy: never downloaded while hidden below lg. */}
                      <Image src={project.image.src} alt="" fill sizes="72px" className={styles.thumbImage} />
                    </span>
                    <span className={styles.previewTitle}>{project.title}</span>
                    <span className={styles.previewTag}>{project.tag}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </section>
  );
}
