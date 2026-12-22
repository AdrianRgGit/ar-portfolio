const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/** Convierte la posición del cursor sobre el dibujo (0 a 1) en la luz que espera `dibujarSolido`. */
export function lightFromPointer(x: number, y: number) {
  return { x: clamp(x * 2.6 - 1.3, -1.3, 1.3), y: clamp(1.45 - y * 0.85, 0.6, 1.45) };
}
