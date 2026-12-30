import { getCollection } from "astro:content";

export async function getProjects() {
  const projects = await getCollection("projects");
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** Los que tienen página propia. */
export async function getOpenProjects() {
  return (await getProjects()).filter((project) => !project.data.comingSoon);
}
