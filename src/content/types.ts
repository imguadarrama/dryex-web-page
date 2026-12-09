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

export interface FaqItem {
  question: string;
  answer: string;
}
