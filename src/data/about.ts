import type { Lang } from "../lib/i18n/routes.ts";

export const ABOUT = {
  es: {
    phrase:
      "Me gusta coger una idea, entender para quién es y convertirla en algo que la gente use.",
    city: "Valencia, España",
    portraitAlt: "Retrato de Adrián Ramírez en semitono.",
    emailLabel: "Correo",
    cityLabel: "Ciudad",
    areasLabel: "Áreas",
    areas: ["Producto y diseño.", "Desarrollo.", "Automatizaciones."],
  },
  en: {
    phrase:
      "I like taking an idea, understanding who it is for and turning it into something people use.",
    city: "Valencia, Spain",
    portraitAlt: "Halftone portrait of Adrián Ramírez.",
    emailLabel: "Email",
    cityLabel: "City",
    areasLabel: "Areas",
    areas: ["Product and design.", "Development.", "Automations."],
  },
} as const satisfies Record<Lang, object>;
