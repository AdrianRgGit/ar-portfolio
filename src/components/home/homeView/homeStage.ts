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

  const select = (row: HTMLElement) => {
    for (const other of rows) {
      const open = other === row;
      other.dataset["open"] = String(open);
      other.querySelector("button")?.setAttribute("aria-expanded", String(open));
    }
    solid = Number(row.dataset["solid"]) as SolidId;
    title.textContent = row.dataset["title"] ?? "";
    title.parentElement?.style.setProperty("--chars", String(title.textContent.length));
    // Dentro de una transición el dibujo tiene que cambiar ya, no en el siguiente fotograma.
    path.setAttribute("d", dibujarSolido(solid, light));
  };

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  for (const row of rows) {
    // Sin JavaScript todo está abierto: aquí se anuncia el estado real.
    row.querySelector("button")?.setAttribute("aria-expanded", row.dataset["open"] ?? "false");
    row.querySelector("button")?.addEventListener("click", () => {
      if (still.matches || !document.startViewTransition) select(row);
      else {
        // Al cambiar de proyecto el título nuevo se descubre; el viejo no se cruza con él.
        title.style.viewTransitionName = "stage-title";
        void document
          .startViewTransition(() => select(row))
          .finished.finally(() => (title.style.viewTransitionName = ""));
      }
    });
  }

  // Al volver de una ficha se abre el proyecto que se estaba viendo.
  let saved: string | null = null;
  try {
    saved = sessionStorage.getItem("project");
  } catch {
    // Sin almacenamiento se queda el primero.
  }
  const seen = rows.find((row) => row.dataset["id"] === saved);
  if (seen) select(seen);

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
