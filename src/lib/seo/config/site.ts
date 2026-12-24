/** Dirección pública de la web. La de producción es obligatoria: es la que va en el CV. */
export function resolveSiteUrl(vars: Record<string, string | undefined>): string {
  if (vars["SITE_URL"]) return vars["SITE_URL"].replace(/\/$/, "");
  if (vars["VERCEL_ENV"] === "production") {
    throw new Error("Falta SITE_URL: define el dominio en las variables de entorno de Vercel.");
  }
  return vars["VERCEL_URL"] ? `https://${vars["VERCEL_URL"]}` : "http://localhost:4321";
}
