import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { z } from "astro/zod";
import sharp from "sharp";
import { projectSchema } from "../src/lib/projects/projectSchema.ts";

const dir = "src/content/projects";
const schema = projectSchema(() => z.string());
const read = (file) => JSON.parse(readFileSync(`${dir}/${file}`, "utf8"));
const projects = () =>
  readdirSync(dir).map((file) => ({ id: file.replace(".json", ""), ...read(file) }));

test("los cuatro proyectos cumplen el esquema, en orden", () => {
  const all = projects()
    .map((project) => ({ id: project.id, data: schema.parse(project) }))
    .sort((a, b) => a.data.order - b.data.order);
  assert.deepEqual(
    all.map((project) => project.id),
    ["ombra", "d-portfolio", "neural", "automations"],
  );
  assert.deepEqual(
    all.map((project) => project.data.solid),
    [1, 2, 3, 4],
  );
});

test("falta una traducción y el esquema falla", () => {
  const project = read("ombra.json");
  delete project.summary.en;
  assert.equal(schema.safeParse(project).success, false);
});

test("cada proyecto tiene dos frases o sus casos", () => {
  const project = read("ombra.json");
  delete project.summary;
  assert.equal(schema.safeParse(project).success, false);
});

test("el contenido no tiene huecos entre corchetes y sus imágenes existen", () => {
  for (const file of readdirSync(dir)) {
    assert.doesNotMatch(readFileSync(`${dir}/${file}`, "utf8"), /\[[A-ZÁÉÍÓÚÑ ]{3,}\]/);
    for (const image of [read(file).cover, ...(read(file).images ?? []).map((item) => item.src)])
      if (image) assert.ok(existsSync(`${dir}/${image}`), `${file}: ${image}`);
  }
});

test("las imágenes del repo no llevan metadatos", async () => {
  const files = ["src/assets", "public"].flatMap((root) =>
    readdirSync(root, { recursive: true })
      .filter((file) => /\.(webp|png|jpe?g|avif|tiff?)$/.test(file))
      .map((file) => `${root}/${file}`),
  );
  for (const file of files) {
    const { exif, xmp, iptc } = await sharp(file).metadata();
    assert.equal(exif ?? xmp ?? iptc, undefined, file);
  }
});

test("los proyectos con casos tienen su propia descripción", () => {
  for (const project of projects().filter((item) => item.cases))
    assert.ok(project.description?.es && project.description?.en, project.id);
});
