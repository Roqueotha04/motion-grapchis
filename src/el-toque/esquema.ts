import { zColor } from "@remotion/zod-types";
import { z } from "zod";

export const esquemaElToque = z.object({
  nombre: z.string(),
  /** Archivo dentro de public/, por ejemplo "logo.png". Vacío = logo provisorio. */
  logo: z.string(),
  frase1: z.string(),
  frase2: z.string(),
  colorPrimario: zColor(),
  colorSecundario: zColor(),
  colorFondo: zColor(),
  saludo: z.string(),
  moneda: z.string(),
  ventas: z.number(),
  variacion: z.string(),
  productos: z
    .array(
      z.object({ nombre: z.string(), detalle: z.string(), precio: z.string() }),
    )
    .length(3),
});

export type PropsElToque = z.infer<typeof esquemaElToque>;
