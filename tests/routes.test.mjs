import assert from "node:assert/strict";
import { test } from "node:test";
import { LANGS, ROUTES, alternatePath, pathFor, slugFor } from "../src/lib/i18n/routes.ts";

test("español sin prefijo e inglés en /en/", () => {
  assert.equal(pathFor("home", "es"), "/");
  assert.equal(pathFor("home", "en"), "/en/");
  assert.equal(pathFor("about", "es"), "/sobre-mi/");
  assert.equal(pathFor("about", "en"), "/en/about/");
  assert.equal(pathFor("automations", "es"), "/automatizaciones/");
  assert.equal(pathFor("automations", "en"), "/en/automations/");
});

test("cada ruta tiene los dos idiomas y ninguna se repite", () => {
  const paths = Object.keys(ROUTES).flatMap((key) => LANGS.map((lang) => pathFor(key, lang)));
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) assert.match(path, /^\/(.*\/)?$/);
});

test("el cambio de idioma lleva a la página equivalente", () => {
  assert.equal(alternatePath("about", "es"), "/en/about/");
  assert.equal(alternatePath("about", "en"), "/sobre-mi/");
});

test("el segmento de cada proyecto sale de su ruta", () => {
  assert.equal(slugFor("automations", "es"), "automatizaciones");
  assert.equal(slugFor("automations", "en"), "automations");
  assert.equal(slugFor("d-portfolio", "en"), "d-portfolio");
});
