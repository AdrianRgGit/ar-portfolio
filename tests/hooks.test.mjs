import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";

const run = (toolInput) =>
  spawnSync(process.execPath, [".claude/hooks/protectEnv.mjs"], {
    input: JSON.stringify({ tool_input: toolInput }),
  }).status;

test("bloquea los .env, también con rutas de Windows", () => {
  assert.equal(run({ file_path: "C:\\proyecto\\.env" }), 2);
  assert.equal(run({ file_path: "C:\\proyecto\\.env.local" }), 2);
  assert.equal(run({ command: "Get-Content .env" }), 2);
});

test("deja pasar .env.example y el resto", () => {
  assert.equal(run({ file_path: "C:\\proyecto\\.env.example" }), 0);
  assert.equal(run({ file_path: "src/env.d.ts" }), 0);
});
