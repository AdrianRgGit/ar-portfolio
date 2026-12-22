import type { Lang } from "@/lib/i18n/routes";

export const UI = {
  es: {
    skip: "Saltar al contenido principal",
    home: "Portfolio de Adrián Ramírez",
    description: "Proyectos de diseño, desarrollo y automatización de Adrián Ramírez.",
  },
  en: {
    skip: "Skip to main content",
    home: "Adrián Ramírez’s portfolio",
    description: "Design, development and automation projects by Adrián Ramírez.",
  },
} as const satisfies Record<Lang, Record<string, string>>;
