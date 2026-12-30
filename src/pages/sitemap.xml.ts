import type { APIRoute } from "astro";

import { getProjects } from "@/lib/projects/getProjects";
import { sitemapXml } from "@/lib/seo/sitemap";

export const GET: APIRoute = async ({ site }) => {
  const closed = (await getProjects())
    .filter((project) => project.data.comingSoon)
    .map((project) => project.id);
  return new Response(sitemapXml(site!.origin, closed), {
    headers: { "Content-Type": "application/xml" },
  });
};
