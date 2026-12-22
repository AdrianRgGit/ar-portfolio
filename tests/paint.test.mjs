import assert from "node:assert/strict";
import { test } from "node:test";
import { cellFill } from "../src/lib/transitions/paintFromCenter.ts";

test("la trama se pinta del centro hacia fuera y acaba completa", () => {
  for (const distance of [0, 0.5, 1]) {
    assert.equal(cellFill(distance, 0), 0);
    assert.equal(cellFill(distance, 1), 1);
  }
  assert.ok(cellFill(0, 0.3) > cellFill(0.5, 0.3));
  assert.ok(cellFill(0.5, 0.6) > cellFill(1, 0.6));
});
