import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveSiteUrl } from "../src/lib/seo/config/site.ts";
import { seoFor } from "../src/lib/seo/seo.ts";
import { sitemapXml } from "../src/lib/seo/sitemap.ts";

const site = "https://ejemplo.test";

test("producción no compila sin SITE_URL", () => {
  assert.throws(() => resolveSiteUrl({ VERCEL_ENV: "production" }), /SITE_URL/);
  assert.equal(resolveSiteUrl({ SITE_URL: `${site}/` }), site);
  assert.equal(resolveSiteUrl({ VERCEL_URL: "vista.vercel.app" }), "https://vista.vercel.app");
  assert.equal(resolveSiteUrl({}), "http://localhost:4321");
});

test("cada página tiene canonical y sus dos idiomas", () => {
  const seo = seoFor("about", "en", site);
  assert.equal(seo.canonical, `${site}/en/about/`);
  assert.deepEqual(seo.alternates, [
    { lang: "es", href: `${site}/sobre-mi/` },
    { lang: "en", href: `${site}/en/about/` },
    { lang: "x-default", href: `${site}/sobre-mi/` },
  ]);
});

test("el sitemap lista las doce páginas", () => {
  const xml = sitemapXml(site);
  assert.equal(xml.match(/<loc>/g).length, 12);
  assert.match(xml, /hreflang="en" href="https:\/\/ejemplo\.test\/en\/neural\/"/);
});
