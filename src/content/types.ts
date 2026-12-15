import type { FeatureIconName } from "@/components/icons/FeatureIcon";
import type { SectionKey } from "@/config/release";

export interface SectionHeading {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
}

export interface TitledItem {
  title: string;
  description: string;
}

/** Card with an optional icon (services, benefits). */
export interface Feature extends TitledItem {
  icon?: FeatureIconName;
}

export interface Highlight {
  label: string;
  featured?: boolean;
}

export interface ImageContent {
  src: string;
  alt: string;
}

export interface Project extends TitledItem {
  /** Short label shown over the photo (type of job). */
  tag: string;
  image: ImageContent;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  href: string;
  /** Hides the link while that section isn't published (src/config/release.ts). */
  section: SectionKey;
}
