import { env } from "./env";

// Gradual publishing: dev, PR previews and `npm run dev` render every section;
// production renders only the "live" ones. New sections start as "preview";
// flip one to "live" to publish it.
export type ReleaseStatus = "preview" | "live";

export const sectionRelease = {
  hero: "live",
  services: "preview",
  projects: "preview",
  process: "preview",
  whyUs: "preview",
  faq: "preview",
  finalCta: "preview",
} as const satisfies Record<string, ReleaseStatus>;

export type SectionKey = keyof typeof sectionRelease;

export function isSectionVisible(key: SectionKey): boolean {
  return env.releaseStage === "preview" || sectionRelease[key] === "live";
}
