import { Easing, interpolate } from "remotion";

export const SUAVE = Easing.bezier(0.6, 0, 0.2, 1);
export const LLEGADA = Easing.bezier(0.16, 1, 0.3, 1);
/** Se pasa cerca de un 5% y se asienta, como un pliegue de cartulina. */
export const PLIEGUE = (p: number) =>
  1 + 2.5 * Math.pow(p - 1, 3) + 1.5 * Math.pow(p - 1, 2);

export const tramo = (
  f: number,
  inicio: number,
  fin: number,
  easing: (n: number) => number = SUAVE,
) =>
  interpolate(f, [inicio, fin], [0, 1], {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const mezclar = (a: number, b: number, p: number) => a + (b - a) * p;

/** Curva cúbica monótona por puntos: velocidad continua y sin rebotes. */
export const curva = (puntos: number[][], f: number, columna: number) => {
  const n = puntos.length;
  const x = (i: number) => puntos[i][0];
  const y = (i: number) => puntos[i][columna];
  const d = (i: number) => (y(i + 1) - y(i)) / (x(i + 1) - x(i));
  const pendiente = (i: number) => {
    if (i === 0 || i === n - 1 || d(i - 1) * d(i) <= 0) return 0;
    const w1 = 2 * (x(i + 1) - x(i)) + x(i) - x(i - 1);
    const w2 = x(i + 1) - x(i) + 2 * (x(i) - x(i - 1));
    return (w1 + w2) / (w1 / d(i - 1) + w2 / d(i));
  };
  let i = 0;
  while (i < n - 2 && f > x(i + 1)) i++;
  const h = x(i + 1) - x(i);
  const s = Math.min(1, Math.max(0, (f - x(i)) / h));
  return (
    (1 + 2 * s) * (1 - s) ** 2 * y(i) +
    s * (1 - s) ** 2 * h * pendiente(i) +
    s * s * (3 - 2 * s) * y(i + 1) +
    s * s * (s - 1) * h * pendiente(i + 1)
  );
};

// [cuadro, objetivoX, objetivoY, objetivoZ, distancia, órbita°, elevación°]
export const CAMARA = [
  [0, 0, 0.9, 0.4, 19, -30, 24],
  [80, 0, 0.65, 0.4, 16, -25, 23],
  [150, 0, 0.7, 0.4, 16.5, -18, 23],
  [225, 0, 0.8, -1.6, 40, 2, 32],
  [300, 0, 0.6, -3.8, 63, 22, 38],
  [375, 0, 0.6, -3.2, 60, 30, 37],
  [438, 0, 0.6, -1.4, 47, 33, 35],
  [505, 0, 0, -5.2, 68, 0, 90],
  [552, 0, 0, -1.2, 82, 0, 90],
  [600, 0, 0, -1.2, 82, 0, 90],
];
