import Image from "next/image";
import { cta, projects, projectsSection } from "@/content/home";
import { Section } from "@/components/ui/Section";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <Section heading={projectsSection} tone="dark">
      <ul className={styles.grid}>
        {projects.map((project) => (
          <li key={project.title} className={styles.card}>
            <div className={styles.media}>
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(min-width: 64em) 25vw, (min-width: 48em) 50vw, 100vw"
                className={styles.image}
              />
              <span className={styles.tag}>{project.tag}</span>
            </div>
            <div className={styles.body}>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.description}>{project.description}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className={styles.action}>
        <WhatsAppLink location="projects" size="lg" block>
          {cta.primary}
        </WhatsAppLink>
      </div>
    </Section>
  );
}
