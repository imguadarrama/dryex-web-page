import { siteConfig } from "@/config/site";

// Site-wide copy (es-MX) shared by the layout, CTAs and the 404 page.

export const whatsappMessage =
  "Hola Dryex, me gustaría solicitar una cotización para un trabajo de tablaroca.";

export const header = {
  homeHref: "/",
  homeLinkLabel: `${siteConfig.name} - Inicio`,
  navLabel: "Principal",
} as const;

export const footer = {
  serviceAreaLabel: "Atendemos:",
  rights: "Todos los derechos reservados.",
} as const;

export const cta = {
  primary: "Cotiza gratis con nosotros",
  short: "Cotizar",
  // Must contain `short` (the visible label from md up) for voice control.
  floatingLabel: "Cotiza tu trabajo",
} as const;

export const notFound = {
  title: "Página no encontrada",
  description: "La página que buscas no existe o fue movida.",
  backHome: "Volver al inicio",
} as const;
