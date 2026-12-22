import { z } from "astro/zod";

const localized = z.strictObject({ es: z.string().min(1), en: z.string().min(1) });

export function projectSchema<Image extends z.ZodType>(image: () => Image) {
  return z
    .strictObject({
      id: z.string().optional(),
      order: z.number().int().positive(),
      solid: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
      title: localized,
      tag: localized,
      client: z.string().optional(),
      year: z.number().int().optional(),
      service: localized,
      technology: z.array(z.string()).min(1),
      summary: localized.optional(),
      /** Para buscadores y enlaces compartidos cuando no hay summary. */
      description: localized.optional(),
      cases: z.array(localized).min(1).optional(),
      /** Lo que se lee en el desplegable de la portada: frases muy cortas. */
      highlights: z.array(localized).min(2).max(3),
      images: z
        .array(z.strictObject({ src: image(), alt: localized }))
        .max(3)
        .default([]),
    })
    .refine((project) => project.summary || project.cases, "Falta summary o cases");
}
