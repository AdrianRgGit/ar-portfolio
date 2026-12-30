import { z } from "astro/zod";

const localized = z.strictObject({ es: z.string().min(1), en: z.string().min(1) });

/** Vídeo y panel de una ficha; van con sus highlights en medio. */
const story = <Image extends z.ZodType>(image: () => Image) =>
  z.strictObject({
    /** El vídeo se sirve tal cual desde public/. */
    video: z.strictObject({ src: z.string().startsWith("/"), poster: image(), label: localized }),
    panel: z.strictObject({
      image: image(),
      /** Recorte para pantallas estrechas. */
      narrow: image(),
      alt: localized,
    }),
  });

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
      service: localized.optional(),
      role: localized.optional(),
      status: localized.optional(),
      technology: z.array(z.string()).min(1),
      summary: localized.optional(),
      /** Para buscadores y enlaces compartidos cuando no hay summary. */
      description: localized.optional(),
      cases: z.array(localized).min(1).optional(),
      /** Decisiones y resultado. */
      highlights: z
        .array(z.strictObject({ title: localized, text: localized }))
        .min(1)
        .optional(),
      story: story(image).optional(),
      /** Web pública del proyecto. */
      url: z.url({ protocol: /^https$/ }).optional(),
      images: z
        .array(z.strictObject({ src: image(), alt: localized }))
        .max(3)
        .default([]),
    })
    .refine((project) => project.summary || project.cases, "Falta summary o cases")
    .refine((project) => !project.story || project.highlights, "story necesita highlights");
}
