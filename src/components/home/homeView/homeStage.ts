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
  const heading = title.closest("h2");
  const timing = { duration: 550, easing: "cubic-bezier(0.7, 0, 0.2, 1)" };
  let ghosts: Element[] = [];
  let running: Animation[] = [];

  /** Deja una copia de lo que había para que lo nuevo la empuje fuera. */
  const push = (element: HTMLElement | SVGSVGElement, ghost: Element, direction: number) => {
    const width = element.parentElement?.clientWidth ?? 0;
    ghost.setAttribute("aria-hidden", "true");
    element.after(ghost);
    ghosts.push(ghost);
    // El recorte viaja con cada copia: el fondo de puntos de una no pisa a la otra.
    const clipPath = "inset(0)";
    const out = ghost.animate(
      [
        { translate: "0", clipPath },
        { translate: `${-direction * width}px`, clipPath },
      ],
      timing,
    );
    out.onfinish = () => ghost.remove();
    running.push(
      out,
      element.animate(
        [
          { translate: `${direction * width}px`, clipPath },
          { translate: "0", clipPath },
        ],
        timing,
      ),
    );
  };

  const change = (row: HTMLElement) => {
    const current = rows.findIndex((other) => other.dataset["open"] === "true");
    const next = rows.indexOf(row);
    if (next === current) return;
    if (still.matches || !heading) {
      select(row);
      return;
    }
    // Con clics seguidos se parte de cero.
    for (const animation of running) animation.cancel();
    for (const ghost of ghosts) ghost.remove();
    running = [];
    ghosts = [];

    const heights = rows.map((other) => other.getBoundingClientRect().height);
    const oldSolid = svg.cloneNode(true) as SVGSVGElement;
    const oldHeading = heading.cloneNode(true) as HTMLElement;
    oldHeading.removeAttribute("aria-live");
    oldHeading.querySelector("[data-stage-title]")?.removeAttribute("data-stage-title");
    Object.assign(oldHeading.style, {
      position: "absolute",
      top: `${heading.offsetTop}px`,
      left: `${heading.offsetLeft}px`,
      width: `${heading.offsetWidth}px`,
      height: `${heading.offsetHeight}px`,
    });

    select(row);

    // Las filas cambian de alto de verdad: sus líneas bajan y suben con ellas.
    rows.forEach((other, index) => {
      const before = heights[index] ?? 0;
      const after = other.getBoundingClientRect().height;
      if (before === after) return;
      const fixed = { flexGrow: 0, flexBasis: "auto", overflow: "hidden" };
      running.push(
        other.animate(
          [
            { ...fixed, height: `${before}px` },
            { ...fixed, height: `${after}px` },
          ],
          timing,
        ),
      );
    });

    // Hacia delante en la lista, lo nuevo entra por la derecha.
    const direction = next > current ? 1 : -1;
    push(svg, oldSolid, direction);
    push(heading, oldHeading, direction);
  };

  for (const row of rows) {
    // Sin JavaScript todo está abierto: aquí se anuncia el estado real.
    row.querySelector("button")?.setAttribute("aria-expanded", row.dataset["open"] ?? "false");
    row.querySelector("button")?.addEventListener("click", () => change(row));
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
