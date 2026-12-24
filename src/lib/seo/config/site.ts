/** Dirección pública de la web. SITE_URL manda; sin ella se usa la que da Vercel. */
export function resolveSiteUrl(vars: Record<string, string | undefined>): string {
  if (vars["SITE_URL"]) return vars["SITE_URL"].replace(/\/$/, "");
  const host =
    vars["VERCEL_ENV"] === "production"
      ? vars["VERCEL_PROJECT_PRODUCTION_URL"]
      : vars["VERCEL_URL"];
  if (host) return `https://${host}`;
  if (vars["VERCEL_ENV"] === "production") {
    throw new Error("Falta SITE_URL: define el dominio en las variables de entorno de Vercel.");
  }
  return "http://localhost:4321";
}
