/** Parte del recorrido que tarda cada cuadro en crecer; el resto es el retraso hasta los bordes. */
const GROWTH = 0.4;
/** Cuadro para las fotos, y paso de la trama de solidos.js en unidades del viewBox. */
const CELL = 16;
const SOLID_STEP = 10;

/** La cuadrícula de pintado. En un sólido coincide con su trama: crece cada cuadro. */
const gridFor = (element: Element, width: number, height: number) => {
  if (!(element instanceof SVGSVGElement)) return { cell: CELL, left: 0, top: 0 };
  const view = element.viewBox.baseVal;
  const scale = Math.min(width / view.width, height / view.height);
  const cell = SOLID_STEP * scale;
  // El viewBox va centrado; la trama sigue fuera de él con el mismo paso.
  const offset = (size: number, content: number) => (((size - content * scale) / 2) % cell) - cell;
  return { cell, left: offset(width, view.width), top: offset(height, view.height) };
};

/** Lado visible de un cuadro (0 a 1) según su distancia al centro (0 a 1) y el avance (0 a 1). */
export const cellFill = (distance: number, progress: number) =>
  Math.min(1, Math.max(0, (progress - distance * (1 - GROWTH)) / GROWTH));

/**
 * Descubre lo que hay en `element` en cuadros que crecen del centro hacia fuera. Sirve para
 * cualquier contenido (sólido o foto): encima va un lienzo del color del fondo con huecos.
 * Devuelve la función que lo quita.
 */
export function paintFromCenter(element: Element, duration = 800) {
  const box = element.parentElement;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!box || !context) return () => {};

  const width = box.clientWidth;
  const height = box.clientHeight;
  canvas.width = width;
  canvas.height = height;
  canvas.setAttribute("aria-hidden", "true");
  canvas.dataset["paint"] = "";
  canvas.className = "pointer-events-none absolute inset-0";
  element.after(canvas);

  const { cell, left, top } = gridFor(element, width, height);
  const columns = Math.ceil((width - left) / cell);
  const rows = Math.ceil((height - top) / cell);
  const reach = Math.hypot(width, height) / 2;
  const paper = getComputedStyle(document.documentElement).backgroundColor;
  let start: number | undefined;
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    canvas.remove();
  };

  const draw = (progress: number) => {
    context.fillStyle = paper;
    context.fillRect(0, 0, width, height);
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const x = left + (column + 0.5) * cell;
        const y = top + (row + 0.5) * cell;
        const fill = cellFill(Math.hypot(x - width / 2, y - height / 2) / reach, progress);
        // Medio píxel de más para que al final no queden costuras.
        const side = fill * (cell + 1);
        if (side > 0) context.clearRect(x - side / 2, y - side / 2, side, side);
      }
    }
  };

  const step = (now: number) => {
    start ??= now;
    const progress = (now - start) / duration;
    if (progress >= 1) return stop();
    draw(progress);
    frame = requestAnimationFrame(step);
  };

  // Tapado desde ya, para que no asome entero antes del primer fotograma.
  draw(0);
  frame = requestAnimationFrame(step);
  return stop;
}
