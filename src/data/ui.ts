import type { Lang } from "@/lib/i18n/routes";

export const FULL_NAME = "Adrián Ramírez";

export const UI = {
  es: {
    skip: "Saltar al contenido principal",
    home: "Portfolio de Adrián Ramírez",
    description: "Proyectos de diseño, desarrollo y automatización de Adrián Ramírez.",
    works: "Trabajos",
    bio: "Bio",
    mainNav: "Principal",
    langNav: "Idioma",
    role: "Producto y código",
    write: "Escríbeme",
    view: "Ver proyecto",
    projects: "Proyectos",
  },
  en: {
    skip: "Skip to main content",
    home: "Adrián Ramírez’s portfolio",
    description: "Design, development and automation projects by Adrián Ramírez.",
    works: "Work",
    bio: "Bio",
    mainNav: "Main",
    langNav: "Language",
    role: "Product and code",
    write: "Get in touch",
    view: "View project",
    projects: "Projects",
  },
} as const satisfies Record<Lang, Record<string, string>>;
