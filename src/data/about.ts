import type { Lang } from "../lib/i18n/routes.ts";

export const ABOUT = {
  es: {
    phrase:
      "Me gusta coger una idea, entender para quién es y convertirla en algo que la gente use.",
    city: "Valencia, España",
    portraitAlt: "Adrián Ramírez, con los brazos cruzados y una camiseta verde.",
    emailLabel: "Correo",
    cityLabel: "Ciudad",
    areasLabel: "Áreas",
    areas: ["Producto y diseño.", "Desarrollo.", "Automatizaciones."],
  },
  en: {
    phrase:
      "I like taking an idea, understanding who it is for and turning it into something people use.",
    city: "Valencia, Spain",
    portraitAlt: "Adrián Ramírez in a green shirt, with his arms crossed.",
    emailLabel: "Email",
    cityLabel: "City",
    areasLabel: "Areas",
    areas: ["Product and design.", "Development.", "Automations."],
  },
} as const satisfies Record<Lang, object>;
