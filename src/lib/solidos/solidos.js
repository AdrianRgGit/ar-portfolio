// Dibuja una composición de sólidos en matriz de puntos y devuelve el atributo `d` de un <path>.
// viewBox del SVG: 0 0 960 560. luz: { x: -1.3…1.3, y: 0.6…1.45 }
const { hypot, max, min, abs, sin, cos } = Math;

const esfera = (a, b, c, r) => (x, y, z) => hypot(x - a, y - b, z - c) - r;
const caja = (a, b, c, w, h, d) => (x, y, z) => {
  const p = abs(x - a) - w, q = abs(y - b) - h, s = abs(z - c) - d;
  return hypot(max(p, 0), max(q, 0), max(s, 0)) + min(max(p, q, s), 0);
};
const cilindro = (a, b, c, r, h) => (x, y, z) => {
  const p = hypot(x - a, z - c) - r, q = abs(y - b) - h;
  return hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0);
};
const cono = (a, b, c, r, h) => {
  const k = h / hypot(h, r);
  return (x, y, z) => max((hypot(x - a, z - c) - r * (1 - (y - b) / h)) * k, b - y, y - b - h);
};
const aro = (a, b, c, R, r) => (x, y, z) => hypot(hypot(x - a, y - b) - R, z - c) - r;

const capsula = (a, b, c, r, h) => (x, y, z) => hypot(x - a, y - b - max(-h, min(h, y - b)), z - c) - r;
// Tramo recto de tubo entre dos puntos del plano z = 0.
const tubo = (a, b, c, d, r) => (x, y, z) => {
  const t = max(0, min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)));
  return hypot(x - a - t * (c - a), y - b - t * (d - b), z) - r;
};
// Sigue una línea quebrada: un tubo por cada par de puntos seguidos.
const linea = (puntos, r) => puntos.slice(1).map(([c, d], i) => tubo(...puntos[i], c, d, r));
// Arco en «n»: medio aro sobre dos patas rectas que acaban a la altura b.
const arco = (c, R, r, f, b) => (x, y, z) => {
  const d = y > c ? abs(hypot(x, y - c) - R) - r : max(abs(abs(x) - R) - r, b - y);
  const s = abs(z) - f;
  return hypot(max(d, 0), max(s, 0)) + min(max(d, s), 0);
};
// Recorte de un contorno plano, con fondo y un ojo calado. Lejos de su caja basta la distancia a ella.
const silueta = (puntos, [ox, oy, or], f) => {
  const xs = puntos.map(([x]) => x), ys = puntos.map(([, y]) => y);
  const lejos = caja((min(...xs) + max(...xs)) / 2, (min(...ys) + max(...ys)) / 2, 0,
    (max(...xs) - min(...xs)) / 2, (max(...ys) - min(...ys)) / 2, f);
  return (x, y, z) => {
    const fuera = lejos(x, y, z);
    if (fuera > 0.2) return fuera;
    let cerca = 9, dentro = false;
    for (let i = 0, j = puntos.length - 1; i < puntos.length; j = i++) {
      const [ax, ay] = puntos[i], [bx, by] = puntos[j];
      const ex = bx - ax, ey = by - ay;
      const t = max(0, min(1, ((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey || 1)));
      cerca = min(cerca, hypot(x - ax - t * ex, y - ay - t * ey));
      if (ay > y !== by > y && x < ax + ((y - ay) / ey) * ex) dentro = !dentro;
    }
    const d = max(dentro ? -cerca : cerca, or - hypot(x - ox, y - oy));
    const s = abs(z) - f;
    return hypot(max(d, 0), max(s, 0)) + min(max(d, s), 0);
  };
};
// Gira una figura sobre el eje vertical para ponerla de cara a la cámara.
const girada = (figura, ang) => (x, y, z) => figura(x * cos(ang) - z * sin(ang), y, x * sin(ang) + z * cos(ang));

// Una composición por proyecto. Para añadir otra, basta con otra entrada.
export const ESCENAS = {
  1: [girada(silueta([[-1.24, 0], [-1.13, 0.36], [-1, 0.7], [-0.86, 1.01], [-0.87, 1.34], [-0.79, 1.63], [-0.63, 1.85], [-0.6, 2.16], [-0.56, 2.43], [-0.49, 2.65], [-0.41, 2.73], [-0.32, 2.72], [-0.25, 2.63], [-0.18, 2.4], [-0.09, 2.19], [0.02, 2.01], [0.16, 2], [0.3, 1.96], [0.43, 1.91], [0.65, 1.87], [0.85, 1.83], [1.03, 1.79], [1.14, 1.73], [1.2, 1.65], [1.19, 1.56], [1.13, 1.51], [1.04, 1.49], [0.92, 1.5], [0.36, 1.35], [0.56, 1.3], [0.74, 1.24], [0.89, 1.2], [0.92, 1.13], [0.89, 1.08], [0.79, 1.04], [0.6, 1.02], [0.41, 0.98], [0.23, 0.89], [0.1, 0.73], [-0.01, 0.48], [-0.12, 0.14], [-0.15, 0]], [0.2, 1.74, 0.17], 0.13), 0.3)], // el perro de sombra de Ombra
  2: [girada(aro(0, 1.02, 0, 0.85, 0.2), 0.42), girada(capsula(0, 2.7, 0, 0.21, 0.18), 0.42)], // logo de Chiclin
  3: [girada(arco(1.2, 0.82, 0.24, 0.23, 0), 0.3)], // la «n» de Neural
  // El flujo de n8n, con sus proporciones: dos nodos en línea y una bifurcación a otros dos.
  4: [
    aro(-1.91, 1.3, 0, 0.37, 0.13), ...linea([[-1.5, 1.3], [-1.09, 1.3]], 0.12),
    aro(-0.68, 1.3, 0, 0.37, 0.13), ...linea([[-0.27, 1.3], [0, 1.3]], 0.12),
    ...linea([[0, 1.3], [0.15, 1.36], [0.26, 1.5], [0.37, 1.76], [0.48, 1.93], [0.6, 2], [0.74, 2.02], [1.5, 2.02]], 0.12),
    aro(1.91, 2.02, 0, 0.37, 0.13),
    ...linea([[0, 1.3], [0.15, 1.24], [0.26, 1.1], [0.37, 0.84], [0.48, 0.67], [0.6, 0.6], [0.74, 0.58], [1.01, 0.58]], 0.12),
    aro(1.42, 0.58, 0, 0.37, 0.13),
  ].map((figura) => girada(figura, 0.45)),
};

// Cámara ortográfica: 0.46 rad de inclinación y 0.5 rad de giro.
const ce = cos(0.46), se = sin(0.46), cy = cos(0.5), sy = sin(0.5);
const R = [cy, 0, -sy], U = [-se * sy, ce, -se * cy], D = [-ce * sy, -se, -ce * cy];
const cache = new Map();

// Qué superficie ve cada punto de la matriz. Es lo caro y no depende de la luz: se calcula una vez.
function trazar(id, paso) {
  const clave = `${id}/${paso}`;
  if (cache.has(clave)) return cache.get(clave);
  const f = (x, y, z) => ESCENAS[id].reduce((m, s) => min(m, s(x, y, z)), 9);
  const puntos = [], e = 0.002;
  for (let j = paso / 2; j < 560; j += paso) for (let i = paso / 2; i < 960; i += paso) {
    const u = (i - 480) / 138, v = (290 - j) / 138;
    const o = [0, 1, 2].map((k) => R[k] * u + U[k] * v - D[k] * 14 + (k === 1 ? 1 : 0));
    const suelo = -o[1] / D[1];
    let t = 8, toca = false;
    for (let s = 0; s < 70 && t < suelo; s++) {
      const d = f(o[0] + D[0] * t, o[1] + D[1] * t, o[2] + D[2] * t);
      if (d < 0.004) { toca = true; break; }
      t += d;
    }
    if (!toca) t = suelo;
    const x = o[0] + D[0] * t, y = o[1] + D[1] * t, z = o[2] + D[2] * t;
    let n = [0, 1, 0];
    if (toca) {
      const a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e);
      const l = hypot(a, b, c) || 1;
      n = [a / l, b / l, c / l];
    }
    puntos.push([i, j, x, y, z, ...n, toca]);
  }
  const r = { puntos, f };
  cache.set(clave, r);
  return r;
}

export function dibujarSolido(id, luz = { x: -0.95, y: 0.95 }, paso = 10) {
  const { puntos, f } = trazar(id, paso);
  let L = [R[0] * luz.x - D[0] * 0.55, luz.y, R[2] * luz.x - D[2] * 0.55];
  const l = hypot(...L);
  L = L.map((k) => k / l);
  let d = '';
  for (const [i, j, x, y, z, a, b, c, toca] of puntos) {
    const nl = a * L[0] + b * L[1] + c * L[2];
    let lit = 1;
    if (nl > 0) for (let k = 0, t = 0.05; k < 26 && t < 5; k++) {
      const s = f(x + a * 0.02 + L[0] * t, y + b * 0.02 + L[1] * t, z + c * 0.02 + L[2] * t);
      if (s < 0.004) { lit = 0; break; }
      t += max(s, 0.03);
    }
    const g = max(0, nl) * lit;
    const rebote = (1 - min(1, g * 2)) * (0.24 * max(0, b) + 0.2 * max(0, a * R[0] + c * R[2]) ** 3);
    const tono = toca ? 0.94 - 0.76 * g - rebote : lit ? 0.17 : 0.6; // sólido · suelo con luz · suelo en sombra
    const w = paso * tono, q = w.toFixed(1);
    d += `M${(i - w / 2).toFixed(1)} ${(j - w / 2).toFixed(1)}h${q}v${q}h-${q}z`;
  }
  return d;
}
