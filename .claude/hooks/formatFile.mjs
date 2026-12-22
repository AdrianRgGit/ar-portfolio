import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve, relative } from "node:path";

const { tool_input: input = {} } = JSON.parse(readFileSync(0, "utf8"));
const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const file = input.file_path ? resolve(input.file_path) : "";
const inside = file && !relative(root, file).startsWith("..") && existsSync(file);

function run(bin, args) {
  execFileSync(process.execPath, [resolve(root, "node_modules", bin), ...args], {
    cwd: root,
    stdio: "pipe",
  });
}

if (inside && /\.(astro|ts|mjs|js|css|json|md)$/.test(file)) {
  try {
    run("prettier/bin/prettier.cjs", ["--write", "--ignore-unknown", file]);
    if (/\.(astro|ts|mjs|js)$/.test(file)) run("eslint/bin/eslint.js", ["--fix", file]);
  } catch (error) {
    console.error(String(error.stdout || error.stderr || error.message));
    process.exit(2);
  }
}
