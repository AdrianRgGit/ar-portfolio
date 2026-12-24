import { readFileSync } from "node:fs";

const { tool_input: input = {} } = JSON.parse(readFileSync(0, "utf8"));
const target = `${input.file_path ?? ""} ${input.command ?? ""}`;
const blocked = (target.match(/\.env(\.[\w-]+)*(?![\w.-])/g) ?? []).some(
  (name) => name !== ".env.example",
);

if (blocked) {
  console.error("Los archivos .env no se leen ni se editan (usa .env.example).");
  process.exit(2);
}
