import assert from "node:assert/strict";
import { test } from "node:test";
import { mailtoHref } from "../src/data/contact.ts";
import { dibujarSolido } from "../src/lib/solidos/solidos.js";
import { lightFromPointer } from "../src/lib/solidos/light.ts";
import { formatClock } from "../src/lib/time/formatClock.ts";

test("la luz sigue al cursor y no sale de su rango", () => {
  assert.deepEqual(lightFromPointer(0.5, 0), { x: 0, y: 1.45 });
  assert.deepEqual(lightFromPointer(-3, 5), { x: -1.3, y: 0.6 });
});

test("los cuatro sólidos se dibujan", () => {
  for (const id of [1, 2, 3, 4]) assert.match(dibujarSolido(id, undefined, 40), /^M/);
});

test("la hora es la de Madrid, también en verano", () => {
  assert.equal(formatClock(new Date("2026-01-15T11:00:05Z")), "12:00:05");
  assert.equal(formatClock(new Date("2026-07-15T23:30:00Z")), "01:30:00");
});

test("el correo lleva el asunto en el idioma de la página", () => {
  assert.match(mailtoHref("es"), /^mailto:[^?]+\?subject=Oferta%20/);
  assert.match(mailtoHref("en"), /^mailto:[^?]+\?subject=Job%20/);
});
