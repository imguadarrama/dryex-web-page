import Image from "next/image";
import { cta } from "@/content/common";
import { projects, projectsSection } from "@/content/home";
import { Grid } from "@/components/ui/Grid";
import { ItemText } from "@/components/ui/ItemText";
import { Section } from "@/components/ui/Section";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <Section heading={projectsSection} tone="dark">
      <Grid columns={4}>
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
              <ItemText title={project.title} description={project.description} />
            </div>
          </li>
        ))}
      </Grid>
      <div className={styles.action}>
        <WhatsAppLink location="projects" size="lg" block>
          {cta.primary}
        </WhatsAppLink>
      </div>
    </Section>
  );
}
