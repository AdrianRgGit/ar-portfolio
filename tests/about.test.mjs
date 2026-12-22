import assert from "node:assert/strict";
import { test } from "node:test";
import { ABOUT } from "../src/data/about.ts";

test("la bio tiene tres áreas y su frase en los dos idiomas", () => {
  for (const copy of Object.values(ABOUT)) {
    assert.equal(copy.areas.length, 3);
    assert.ok(copy.phrase && copy.city && copy.portraitAlt);
  }
  assert.deepEqual(Object.keys(ABOUT), ["es", "en"]);
});
