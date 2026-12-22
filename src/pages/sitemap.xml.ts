import type { APIRoute } from "astro";

import { sitemapXml } from "@/lib/seo/sitemap";

export const GET: APIRoute = ({ site }) =>
  new Response(sitemapXml(site!.origin), { headers: { "Content-Type": "application/xml" } });
