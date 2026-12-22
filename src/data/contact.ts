import type { Lang } from "../lib/i18n/routes.ts";

export const EMAIL = "adrianramirezgalera@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/adrian-ramirez-galera/";
export const GITHUB_URL = "https://github.com/AdrianRgGit";

const SUBJECT = {
  es: "Oferta de empleo desde tu portfolio",
  en: "Job opportunity from your portfolio",
} as const satisfies Record<Lang, string>;

export const mailtoHref = (lang: Lang) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT[lang])}`;
