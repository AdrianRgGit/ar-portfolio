export const LANGS = ["es", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const ROUTES = {
  home: { es: "/", en: "/en/" },
  about: { es: "/sobre-mi/", en: "/en/about/" },
  ombra: { es: "/ombra/", en: "/en/ombra/" },
  "d-portfolio": { es: "/d-portfolio/", en: "/en/d-portfolio/" },
  neural: { es: "/neural/", en: "/en/neural/" },
  automations: { es: "/automatizaciones/", en: "/en/automations/" },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof ROUTES;

export function pathFor(key: RouteKey, lang: Lang): string {
  return ROUTES[key][lang];
}

export function alternatePath(key: RouteKey, lang: Lang): string {
  return pathFor(key, lang === "es" ? "en" : "es");
}

/** Último segmento de la ruta, para `getStaticPaths`. */
export function slugFor(key: RouteKey, lang: Lang): string {
  return pathFor(key, lang).split("/").filter(Boolean).at(-1) ?? "";
}
