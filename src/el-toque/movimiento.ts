import { Easing, interpolate } from "remotion";

export type Vec3 = [number, number, number];

export const SUAVE = Easing.bezier(0.65, 0, 0.15, 1);
export const LLEGADA = Easing.bezier(0.16, 1, 0.3, 1);
export const ENTRADA = Easing.bezier(0.25, 0.6, 0.25, 1);
export const REBOTE = Easing.bezier(0.2, 1.45, 0.35, 1);
export const ABSORBER = Easing.bezier(0.6, 0, 0.85, 0.35);

/** Progreso de 0 a 1 entre dos momentos (en segundos), siempre con curva. */
export const tramo = (
  t: number,
  inicio: number,
  fin: number,
  easing: (n: number) => number = SUAVE,
) =>
  interpolate(t, [inicio, fin], [0, 1], {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const mezclar = (a: number, b: number, p: number) => a + (b - a) * p;

export const PERSPECTIVA = 1600;

// Posición de cada pieza al salir del celular (origen: centro de la pantalla).
export const EXPLOTADO = {
  saludo: [150, -1040, 160] as Vec3,
  ventas: [-60, -620, 560] as Vec3,
  variacion: [130, -748, 650] as Vec3,
  grafico: [130, -50, 420] as Vec3,
  producto1: [-100, 400, 600] as Vec3,
  producto2: [110, 610, 460] as Vec3,
  producto3: [-80, 830, 560] as Vec3,
  menu: [40, 1090, 200] as Vec3,
};

export const ICONO: Vec3 = [68, -30, 0];

type Camara = {
  foco: Vec3;
  z: number;
  rx: number;
  ry: number;
  rz: number;
};

// [segundo, focoX, focoY, focoZ, acercamiento, giroX, giroY, giroZ]
const RECORRIDO = [
  [0, 0, 0, 0, 0, 8, -10, 0],
  [1.4, 0, 0, 0, 60, 6, -16, 0],
  [2.1, 68, -30, 0, 840, 5, -8, 1],
  [2.5, 68, -30, 0, 900, 4, -5, 1],
  [3.15, 0, 0, 0, 80, 10, 20, -3],
  [3.9, 0, -20, 0, 130, 13, 27, -4],
  [4.6, 10, 60, 250, -330, 14, -34, 5],
  [5.2, -50, -625, 560, 560, 5, -9, 1],
  [5.5, -40, -610, 560, 620, 3, -4, 0],
  [6.0, 130, -50, 420, 560, 4, 9, -1],
  [6.3, 130, -30, 420, 610, 2, 5, -1],
  [6.85, 0, 620, 520, 200, -8, -12, 2],
  [7.2, 0, 420, 350, -120, -6, -16, 2],
  [7.95, 0, 0, 0, 0, 0, 0, 0],
  [10, 0, 0, 0, 0, 0, 0, 0],
];

// Curva cúbica monótona: pasa por cada punto sin frenazos ni rebotes.
const curva = (t: number, columna: number) => {
  const x = RECORRIDO.map((r) => r[0]);
  const y = RECORRIDO.map((r) => r[columna]);
  const n = x.length;
  const d = x.slice(1).map((v, i) => (y[i + 1] - y[i]) / (v - x[i]));
  const pendiente = (i: number) => {
    if (i === 0 || i === n - 1 || d[i - 1] * d[i] <= 0) return 0;
    const h0 = x[i] - x[i - 1];
    const h1 = x[i + 1] - x[i];
    const w1 = 2 * h1 + h0;
    const w2 = h1 + 2 * h0;
    return (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
  };
  let i = 0;
  while (i < n - 2 && t > x[i + 1]) i++;
  const h = x[i + 1] - x[i];
  const s = Math.min(1, Math.max(0, (t - x[i]) / h));
  return (
    (1 + 2 * s) * (1 - s) ** 2 * y[i] +
    s * (1 - s) ** 2 * h * pendiente(i) +
    s * s * (3 - 2 * s) * y[i + 1] +
    s * s * (s - 1) * h * pendiente(i + 1)
  );
};

export const camaraEn = (t: number): Camara => {
  const deriva = 1 - tramo(t, 7.2, 7.9);
  const entrada = 1 - tramo(t, 0, 1.45, ENTRADA);
  return {
    foco: [curva(t, 1), curva(t, 2), curva(t, 3)],
    z: curva(t, 4),
    rx: curva(t, 5) + Math.sin(t * 1.7) * 1.2 * deriva + entrada * 28,
    ry: curva(t, 6) + Math.cos(t * 1.3) * 1.5 * deriva - entrada * 215,
    rz: curva(t, 7) + Math.sin(t * 1.1) * 0.6 * deriva + entrada * 14,
  };
};

export const transformCamara = (c: Camara) =>
  `translateZ(${c.z}px) rotateX(${c.rx}deg) rotateY(${c.ry}deg) rotateZ(${c.rz}deg) translate3d(${-c.foco[0]}px, ${-c.foco[1]}px, ${-c.foco[2]}px)`;

/** Profundidad de un punto vista desde la cámara (para el desenfoque). */
export const profundidad = (p: Vec3, c: Camara) => {
  const rad = Math.PI / 180;
  const [x, y, z] = [p[0] - c.foco[0], p[1] - c.foco[1], p[2] - c.foco[2]];
  const [a, b, g] = [c.rx * rad, c.ry * rad, c.rz * rad];
  const x1 = x * Math.cos(g) - y * Math.sin(g);
  const y1 = x * Math.sin(g) + y * Math.cos(g);
  const z2 = -x1 * Math.sin(b) + z * Math.cos(b);
  return y1 * Math.sin(a) + z2 * Math.cos(a) + c.z;
};
