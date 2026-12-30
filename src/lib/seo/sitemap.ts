import { LANGS, ROUTES, type RouteKey } from "../i18n/routes.ts";
import { seoFor } from "./seo.ts";

export function sitemapXml(siteUrl: string, closed: string[] = []): string {
  const urls = (Object.keys(ROUTES) as RouteKey[])
    .filter((route) => !closed.includes(route))
    .flatMap((route) =>
      LANGS.map((lang) => {
        const { canonical, alternates } = seoFor(route, lang, siteUrl);
        const links = alternates
          .map(
            (item) => `<xhtml:link rel="alternate" hreflang="${item.lang}" href="${item.href}"/>`,
          )
          .join("");
        return `<url><loc>${canonical}</loc>${links}</url>`;
      }),
    );
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join("")}</urlset>`;
}
