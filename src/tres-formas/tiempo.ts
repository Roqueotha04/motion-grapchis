import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const FPS = 60;
// Compás de 2,5 s (96 bpm): todas las escenas empiezan en un compás de la música.
export const INICIO = {
  gancho: 0,
  remotion: 5,
  assets: 10,
  higgsfield: 15,
  linea: 20,
  veredicto: 27.5,
  fin: 33,
};
/** Hitos de la línea de tiempo, en segundos desde el inicio de esa escena. */
export const HITOS = [0.9, 2.15, 3.4, 4.65];

export const SUAVE = Easing.bezier(0.65, 0, 0.15, 1);
export const LLEGADA = Easing.bezier(0.16, 1, 0.3, 1);
export const REBOTE = Easing.bezier(0.2, 1.5, 0.35, 1);
export const CAIDA = Easing.bezier(0.55, 0, 0.9, 0.5);

/** Progreso de 0 a 1 entre dos momentos (en segundos). */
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

export const useSegundos = () => {
  const { fps } = useVideoConfig();
  return useCurrentFrame() / fps;
};
