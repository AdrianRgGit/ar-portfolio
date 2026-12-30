import { z } from "astro/zod";

const localized = z.strictObject({ es: z.string().min(1), en: z.string().min(1) });

export function projectSchema<Image extends z.ZodType>(image: () => Image) {
  return z
    .strictObject({
      id: z.string().optional(),
      order: z.number().int().positive(),
      solid: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
      /** Sale en la portada, pero todavía sin página. */
      comingSoon: z.boolean().default(false),
      title: localized,
      tag: localized,
      client: z.string().optional(),
      year: z.number().int().optional(),
      service: localized.optional(),
      role: localized.optional(),
      status: localized.optional(),
      technology: z.array(z.string()).min(1),
      summary: localized,
      /** Para buscadores y enlaces compartidos cuando el resumen no basta. */
      description: localized.optional(),
      /** Un dato o una palabra en grande y lo que explica. */
      highlights: z
        .array(z.strictObject({ title: localized, text: localized }))
        .min(1)
        .optional(),
      /** El caso en tres frases, en lugar de los datos en grande. */
      story: z
        .strictObject({ problem: localized, solution: localized, result: localized })
        .optional(),
      /** Las webs del proyecto, en un índice con enlace. */
      sites: z
        .array(
          z.strictObject({
            name: z.string().min(1),
            focus: localized,
            url: z.url({ protocol: /^https$/ }),
          }),
        )
        .min(1)
        .optional(),
      /** El recorrido de un dato, paso a paso, y su resultado: cuatro casillas. */
      flow: z
        .array(z.strictObject({ title: localized, text: localized }))
        .length(4)
        .optional(),
      /** Captura de móvil, al lado de la de escritorio. */
      phone: z
        .strictObject({ src: image(), alt: localized, caption: localized.optional() })
        .optional(),
      /** Captura de escritorio; narrow es su recorte para pantallas estrechas. */
      image: z
        .strictObject({
          src: image(),
          narrow: image().optional(),
          alt: localized,
          caption: localized.optional(),
        })
        .optional(),
      /** Web pública del proyecto. */
      url: z.url({ protocol: /^https$/ }).optional(),
    })
    .refine(
      (project) => project.highlights || project.story || project.sites || project.phone,
      "Falta highlights, story, sites o phone",
    );
}
