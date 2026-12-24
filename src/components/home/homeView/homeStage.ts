import { lightFromPointer } from "@/lib/solidos/light";
import { dibujarSolido, type Light, type SolidId } from "@/lib/solidos/solidos.js";
import { paintFromCenter } from "@/lib/transitions/paintFromCenter";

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
    // La portada vuelve a abrir este proyecto al regresar desde otra página.
    try {
      sessionStorage.setItem("project", row.dataset["id"] ?? "");
    } catch {
      // Sin almacenamiento, abre el primero.
    }
  };

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const heading = title.closest("h2");
  const timing = { duration: 550, easing: "cubic-bezier(0.7, 0, 0.2, 1)" };
  let ghosts: Element[] = [];
  let running: Animation[] = [];
  let stopPaint = () => {};

  const slide = (element: Element, from: string, to: string, clipPath?: string) => {
    const animation = element.animate(
      [
        { translate: from, ...(clipPath && { clipPath }) },
        { translate: to, ...(clipPath && { clipPath }) },
      ],
      timing,
    );
    running.push(animation);
    return animation;
  };

  /** El sólido anterior se desvanece en su sitio mientras el nuevo se pinta desde el centro. */
  const repaint = (oldSolid: SVGSVGElement) => {
    oldSolid.setAttribute("aria-hidden", "true");
    oldSolid.classList.add("pointer-events-none");
    svg.after(oldSolid);
    ghosts.push(oldSolid);
    stopPaint = paintFromCenter(svg);
    const fade = oldSolid.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 250,
      fill: "forwards",
    });
    fade.onfinish = () => oldSolid.remove();
    running.push(fade);
  };

  const change = (row: HTMLElement) => {
    const current = rows.findIndex((other) => other.dataset["open"] === "true");
    const next = rows.indexOf(row);
    if (next === current) return;
    if (still.matches || !heading) {
      select(row);
      return;
    }
    // Se mide antes de cancelar: con clics seguidos se sigue desde donde estaba.
    const heights = rows.map((other) => other.getBoundingClientRect().height);
    for (const animation of running) animation.cancel();
    for (const ghost of ghosts) ghost.remove();
    stopPaint();
    running = [];
    ghosts = [];

    const oldSolid = svg.cloneNode(true) as SVGSVGElement;
    const oldHeading = heading.cloneNode(true) as HTMLElement;
    oldHeading.removeAttribute("aria-live");
    oldHeading.setAttribute("aria-hidden", "true");
    const oldTitle = oldHeading.querySelector<HTMLElement>("[data-stage-title]");
    oldTitle?.removeAttribute("data-stage-title");
    // Sin nombre de transición repetido si se cambia de página a media animación.
    if (oldTitle) oldTitle.style.viewTransitionName = "none";
    Object.assign(oldHeading.style, {
      position: "absolute",
      top: `${heading.offsetTop}px`,
      left: `${heading.offsetLeft}px`,
      width: `${heading.offsetWidth}px`,
      height: `${heading.offsetHeight}px`,
    });

    select(row);

    // Primero se miden todas y después se animan: animar una cambia el alto de las siguientes.
    const targets = rows.map((other) => other.getBoundingClientRect().height);
    rows.forEach((other, index) => {
      const before = heights[index] ?? 0;
      const after = targets[index] ?? 0;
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

    const width = heading.parentElement?.clientWidth ?? 0;
    heading.after(oldHeading);
    ghosts.push(oldHeading);
    slide(oldHeading, "0", `${-direction * width}px`).onfinish = () => oldHeading.remove();
    slide(heading, `${direction * width}px`, "0");

    // El naranja del número se mueve igual que el título, sin salir de su cuadro.
    const mark = (index: number) => rows[index]?.querySelector("[data-mark]");
    const leaving = mark(current);
    const entering = mark(next);
    if (leaving) slide(leaving, "0", `${-direction * 100}%`);
    if (entering) slide(entering, `${direction * 100}%`, "0");

    // «Ver proyecto» espera a que se abra la fila y entra por la derecha, sin salir de su hueco.
    const link = row.querySelector("a");
    if (link) {
      running.push(
        link.animate(
          [
            { translate: "100%", clipPath: "inset(0 100% 0 0)" },
            { translate: "0", clipPath: "inset(0)" },
          ],
          { ...timing, duration: 350, delay: timing.duration, fill: "backwards" },
        ),
      );
    }

    repaint(oldSolid);
  };

  for (const row of rows) {
    // Sin JavaScript todo está abierto: aquí se anuncia el estado real.
    row.querySelector("button")?.setAttribute("aria-expanded", row.dataset["open"] ?? "false");
    row.querySelector("button")?.addEventListener("click", () => change(row));
  }

  // La rueda y el dedo pasan de proyecto, salvo que antes quede contenido por desplazar.
  const main = document.querySelector<HTMLElement>("main");
  const step = (direction: 1 | -1) => {
    const current = rows.findIndex((row) => row.dataset["open"] === "true");
    const next = rows[current + direction];
    if (next) change(next);
  };
  const canScroll = (target: EventTarget | null, direction: 1 | -1) => {
    let element = target instanceof Element ? target : null;
    for (; element && element !== main?.parentElement; element = element.parentElement) {
      const hidden = element.scrollHeight - element.clientHeight;
      if (hidden <= 1 || !/auto|scroll/.test(getComputedStyle(element).overflowY)) continue;
      if (direction > 0 ? element.scrollTop < hidden - 1 : element.scrollTop > 0) return true;
    }
    return false;
  };

  // Un gesto es un proyecto: la inercia del panel táctil no salta varios.
  let last = 0;
  let changed = 0;
  main?.addEventListener(
    "wheel",
    (event) => {
      const direction = event.deltaY > 0 ? 1 : -1;
      if (event.ctrlKey || Math.abs(event.deltaY) < 4 || canScroll(event.target, direction)) return;
      const now = event.timeStamp;
      const fresh = now - last > 180 || (now - changed > 900 && Math.abs(event.deltaY) > 50);
      last = now;
      if (!fresh || now - changed < 600) return;
      changed = now;
      step(direction);
    },
    { passive: true },
  );

  let touch: number | undefined;
  main?.addEventListener("touchstart", (event) => (touch = event.touches[0]?.clientY), {
    passive: true,
  });
  main?.addEventListener(
    "touchend",
    (event) => {
      const end = event.changedTouches[0]?.clientY;
      if (touch === undefined || end === undefined || Math.abs(touch - end) < 50) return;
      const direction = touch > end ? 1 : -1;
      if (!canScroll(event.target, direction)) step(direction);
    },
    { passive: true },
  );

  // Al volver a la portada se abre el último proyecto elegido o visto.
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
