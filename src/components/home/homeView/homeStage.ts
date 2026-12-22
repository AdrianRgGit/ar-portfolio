import { lightFromPointer } from "@/lib/solidos/light";
import { dibujarSolido, type Light, type SolidId } from "@/lib/solidos/solidos.js";

export function initHomeStage() {
  const rows = [...document.querySelectorAll<HTMLElement>("[data-project]")];
  const svg = document.querySelector<SVGSVGElement>("[data-stage] svg");
  const path = svg?.querySelector("path");
  const title = document.querySelector<HTMLElement>("[data-stage-title]");
  if (!svg || !path || !title) return;

  let solid: SolidId = 1;
  let light: Light | undefined;
  let frame = 0;

  const draw = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      path.setAttribute("d", dibujarSolido(solid, light));
    });
  };

  // Sin JavaScript todo está abierto: aquí se anuncia el estado real.
  for (const row of rows) {
    row.querySelector("button")?.setAttribute("aria-expanded", row.dataset["open"] ?? "false");
    row.querySelector("button")?.addEventListener("click", () => {
      for (const other of rows) {
        const open = other === row;
        other.dataset["open"] = String(open);
        other.querySelector("button")?.setAttribute("aria-expanded", String(open));
      }
      solid = Number(row.dataset["solid"]) as SolidId;
      title.textContent = row.dataset["title"] ?? "";
      title.style.setProperty("--chars", String(title.textContent.length));
      draw();
    });
  }

  const followsCursor =
    matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!followsCursor) return;

  svg.addEventListener("pointermove", (event) => {
    const box = svg.getBoundingClientRect();
    light = lightFromPointer(
      (event.clientX - box.left) / box.width,
      (event.clientY - box.top) / box.height,
    );
    draw();
  });
}
