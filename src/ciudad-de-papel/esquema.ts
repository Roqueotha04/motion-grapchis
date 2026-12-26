import { zColor } from "@remotion/zod-types";
import { z } from "zod";

export const esquemaCiudad = z.object({
  marca: z.string(),
  frase: z.string(),
  /** Cambiarla genera otra ciudad, con otros edificios y colores. */
  semilla: z.string(),
  colorPapel: zColor(),
  colorTerracota: zColor(),
  colorMostaza: zColor(),
  colorVerde: zColor(),
  colorNoche: zColor(),
  colorLuz: zColor(),
});

export type PropsCiudad = z.infer<typeof esquemaCiudad>;
