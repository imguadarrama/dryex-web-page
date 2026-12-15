import { siteConfig } from "@/config/site";
import type { FaqItem, Feature, Highlight, NavItem, Project, SectionHeading, TitledItem } from "./types";

// Home page copy (es-MX). Draft: replace with the final texts.
const city = siteConfig.address.locality;
const photos = siteConfig.assets.photos;
// "Saltillo, Ramos Arizpe y Arteaga"
const serviceArea = new Intl.ListFormat(siteConfig.locale).format(siteConfig.areaServed);

const heroHighlights: Highlight[] = [
  { label: "+30 años de experiencia", featured: true },
  { label: "Cotización sin costo" },
  { label: "Respuesta el mismo día" },
];

export const hero = {
  id: "inicio",
  // The <h1>: keeps the search keywords, shown small in the eyebrow.
  title: `Instalación de tablaroca y drywall en ${city}`,
  slogan: {
    lead: "Creamos espacios en los que disfrutas",
    // Typewriter rotation; the first word is the main one (shown first and last).
    words: ["habitar", "convivir", "descansar", "estar"],
    stopLabel: "Detener animación",
  },
  subtitle:
    "Instalamos muros, plafones (cielos falsos) y remodelaciones con acabados profesionales. Trabajo limpio, a tiempo y con garantía.",
  highlights: heroHighlights,
} as const;

export const servicesSection: SectionHeading = {
  id: "servicios",
  eyebrow: "Servicios",
  title: "Soluciones en tablaroca para tu casa o negocio",
  intro: "Nos encargamos de todo: material, instalación y acabado listo para pintar.",
};

export const services: Feature[] = [
  {
    title: "Muros divisorios",
    description: "Crea recámaras, oficinas o cuartos de servicio sin obra negra ni escombro.",
  },
  {
    title: "Plafones",
    description: "Plafón corrido o reticular para ocultar instalaciones e integrar iluminación.",
  },
  {
    title: "Remodelaciones",
    description: "Libreros, nichos, cabeceras y detalles decorativos a la medida.",
  },
  {
    title: "Muros exteriores",
    description: "Tablacemento resistente a la humedad para fachadas, baños y áreas exteriores.",
  },
  {
    title: "Aislamiento acústico y térmico",
    description: "Reduce el ruido y mejora la temperatura de tus espacios.",
  },
  {
    title: "Reparaciones",
    description: "Resanes, grietas, humedad y daños en muros o plafones existentes.",
  },
];

export const projectsSection: SectionHeading = {
  id: "proyectos",
  eyebrow: "Proyectos",
  title: "Trabajos recientes",
  intro: "Cada proyecto se entrega limpio, a tiempo y listo para pintar.",
};

// TODO: placeholder projects. Replace texts and photos with real Dryex jobs before launch.
export const projects: Project[] = [
  {
    tag: "Muro divisorio",
    title: "Home office en la sala",
    description: "Muro con puerta para separar un espacio de trabajo, con acabado listo para pintar.",
    image: { src: photos.projects.partition, alt: "Muro divisorio de tablaroca terminado en una sala" },
  },
  {
    tag: "Plafón",
    title: "Plafón con luz indirecta",
    description: "Plafón corrido con cajillo perimetral para iluminación LED.",
    image: { src: photos.projects.ceiling, alt: "Plafón de tablaroca con iluminación indirecta" },
  },
  {
    tag: "Remodelación",
    title: "Librero a la medida",
    description: "Repisas y nichos de tablaroca integrados al muro de la recámara.",
    image: { src: photos.projects.shelving, alt: "Librero con nichos de tablaroca en una recámara" },
  },
  {
    tag: "Exterior",
    title: "Muro de terraza",
    description: "Tablacemento resistente a la humedad para un área exterior.",
    image: { src: photos.projects.exterior, alt: "Muro exterior de tablacemento en una terraza" },
  },
];

export const processSection: SectionHeading = {
  id: "proceso",
  eyebrow: "Cómo trabajamos",
  title: "Tu proyecto listo en 4 pasos",
};

export const processSteps: TitledItem[] = [
  {
    title: "Escríbenos por WhatsApp",
    description: "Cuéntanos qué necesitas y envíanos fotos o medidas aproximadas.",
  },
  {
    title: "Visita y cotización",
    description: "Revisamos el espacio y te enviamos una cotización clara y sin compromiso.",
  },
  {
    title: "Instalación",
    description: "Trabajamos rápido y limpio, cumpliendo las fechas acordadas.",
  },
  {
    title: "Entrega",
    description: "Revisamos juntos el resultado y te dejamos todo listo para pintar.",
  },
];

export const whyUsSection: SectionHeading = {
  id: "por-que-dryex",
  eyebrow: "Por qué Dryex",
  title: "Calidad que se nota en cada acabado",
};

export const benefits: Feature[] = [
  { icon: "price", title: "Precio justo", description: "Cotizaciones claras, sin costos ocultos." },
  { icon: "clock", title: "Puntualidad", description: "Respetamos los tiempos de entrega acordados." },
  { icon: "clean", title: "Limpieza", description: "Protegemos tu espacio y retiramos los residuos." },
  { icon: "shield", title: "Garantía", description: "Respaldamos la calidad de nuestro trabajo." },
];

export const faqSection: SectionHeading = {
  id: "preguntas",
  eyebrow: "Preguntas frecuentes",
  title: "Resolvemos tus dudas",
};

export const faqs: FaqItem[] = [
  {
    question: "¿La cotización tiene algún costo?",
    answer: "No. La cotización es gratuita y sin compromiso. Escríbenos por WhatsApp para agendarla.",
  },
  {
    question: "¿Cuánto tiempo tarda la instalación?",
    answer:
      "Depende del tamaño del proyecto. Te damos el tiempo estimado junto con tu cotización.",
  },
  {
    question: "¿Ustedes ponen el material?",
    answer: "Sí. Podemos incluir el material en la cotización o trabajar con el que ya tengas.",
  },
  {
    question: "¿En qué zonas trabajan?",
    answer: `Trabajamos en ${serviceArea}.`,
  },
  {
    question: "¿Ofrecen garantía?",
    answer: "Sí. Todos nuestros trabajos incluyen garantía.",
  },
];

export const finalCtaSection: SectionHeading = {
  id: "cotizacion",
  title: "¿Listo para empezar tu proyecto?",
  intro: "Envíanos un mensaje y recibe tu cotización gratis hoy mismo.",
};

// Hrefs come from the section ids so renaming a section can't break the nav.
export const navigation: NavItem[] = [
  { label: "Inicio", href: `/#${hero.id}`, section: "hero" },
  { label: "Servicios", href: `/#${servicesSection.id}`, section: "services" },
  { label: "Proyectos", href: `/#${projectsSection.id}`, section: "projects" },
  { label: "Proceso", href: `/#${processSection.id}`, section: "process" },
  { label: "Preguntas", href: `/#${faqSection.id}`, section: "faq" },
];
