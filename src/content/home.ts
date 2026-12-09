import { siteConfig } from "@/config/site";
import type { FaqItem, SectionHeading, TitledItem } from "./types";

// Draft copy (es-MX). Replace with the final texts.
const city = siteConfig.address.locality;

export const whatsappMessage =
  "Hola Dryex, me gustaría solicitar una cotización para un trabajo de tablaroca.";

export const navigation = [
  { label: "Servicios", href: "/#servicios" },
  { label: "Proceso", href: "/#proceso" },
  { label: "Preguntas", href: "/#preguntas" },
] as const;

export const header = {
  homeLinkLabel: `${siteConfig.name} - Inicio`,
  navLabel: "Principal",
} as const;

export const footer = {
  serviceAreaLabel: "Atendemos:",
  rights: "Todos los derechos reservados.",
} as const;

export const cta = {
  primary: "Cotiza gratis por WhatsApp",
  short: "Cotizar",
  // Must contain `short` (the visible label from md up) for voice control.
  floatingLabel: "Cotizar por WhatsApp",
} as const;

export const hero = {
  eyebrow: `Especialistas en tablaroca en ${city}`,
  title: `Instalación de tablaroca y drywall en ${city}`,
  subtitle:
    "Muros, plafones y remodelaciones con acabados profesionales. Trabajo limpio, a tiempo y con garantía.",
  highlights: ["Cotización sin costo", "Respuesta el mismo día", "Trabajo garantizado"],
} as const;

export const servicesSection: SectionHeading = {
  id: "servicios",
  eyebrow: "Servicios",
  title: "Soluciones en tablaroca para tu casa o negocio",
  intro: "Nos encargamos de todo: material, instalación y acabado listo para pintar.",
};

export const services: TitledItem[] = [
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

export const benefits: TitledItem[] = [
  { title: "Precio justo", description: "Cotizaciones claras, sin costos ocultos." },
  { title: "Puntualidad", description: "Respetamos los tiempos de entrega acordados." },
  { title: "Limpieza", description: "Protegemos tu espacio y retiramos los residuos." },
  { title: "Garantía", description: "Respaldamos nuestro trabajo por escrito." },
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
      "Depende del tamaño del proyecto. Un muro divisorio estándar suele quedar listo en 1 a 3 días.",
  },
  {
    question: "¿Ustedes ponen el material?",
    answer: "Sí. Podemos incluir el material en la cotización o trabajar con el que ya tengas.",
  },
  {
    question: "¿En qué zonas trabajan?",
    answer: `Trabajamos en ${siteConfig.areaServed.join(" y ")}.`,
  },
  {
    question: "¿Ofrecen garantía?",
    answer: "Sí. Todos nuestros trabajos incluyen garantía por escrito.",
  },
];

export const finalCtaSection: SectionHeading = {
  id: "cotizacion",
  title: "¿Listo para empezar tu proyecto?",
  intro: "Envíanos un mensaje y recibe tu cotización gratis hoy mismo.",
};

export const notFound = {
  title: "Página no encontrada",
  description: "La página que buscas no existe o fue movida.",
  backHome: "Volver al inicio",
} as const;
