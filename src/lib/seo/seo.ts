import { LANGS, pathFor, type Lang, type RouteKey } from "../i18n/routes.ts";

export function seoFor(route: RouteKey, lang: Lang, siteUrl: string) {
  const url = (option: Lang) => `${siteUrl}${pathFor(route, option)}`;
  return {
    canonical: url(lang),
    alternates: [
      ...LANGS.map((option) => ({ lang: option as string, href: url(option) })),
      { lang: "x-default", href: url("es") },
    ],
    image: `${siteUrl}/og.png`,
  };
}
