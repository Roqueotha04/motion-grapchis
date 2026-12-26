import {
  AbsoluteFill,
  Html5Audio,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import { Gancho } from "./Gancho";
import { LineaDeTiempo } from "./LineaDeTiempo";
import { MetodoAssets } from "./MetodoAssets";
import { MetodoHiggsfield } from "./MetodoHiggsfield";
import { MetodoRemotion } from "./MetodoRemotion";
import { Veredicto } from "./Veredicto";
import { Degradados } from "./comun";
import { C } from "./paleta";
import { INICIO } from "./tiempo";

// Cada escena dura un segundo más que su bloque: la siguiente entra encima.
const ESCENAS = [
  { nombre: "Gancho", Escena: Gancho, de: INICIO.gancho, a: INICIO.remotion },
  {
    nombre: "1 Remotion",
    Escena: MetodoRemotion,
    de: INICIO.remotion,
    a: INICIO.assets + 1,
  },
  {
    nombre: "2 Assets",
    Escena: MetodoAssets,
    de: INICIO.assets,
    a: INICIO.higgsfield + 1,
  },
  {
    nombre: "3 Higgsfield",
    Escena: MetodoHiggsfield,
    de: INICIO.higgsfield,
    a: INICIO.linea + 1,
  },
  {
    nombre: "Línea de tiempo",
    Escena: LineaDeTiempo,
    de: INICIO.linea,
    a: INICIO.veredicto + 1,
  },
  {
    nombre: "Veredicto",
    Escena: Veredicto,
    de: INICIO.veredicto,
    a: INICIO.fin,
  },
];

export const TresFormas: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: C.crema }}>
      <Degradados />
      {ESCENAS.map(({ nombre, Escena, de, a }) => (
        <Sequence
          key={nombre}
          name={nombre}
          from={de * fps}
          durationInFrames={(a - de) * fps}
        >
          <Escena />
        </Sequence>
      ))}
      <Html5Audio src={staticFile("tres-formas/musica.wav")} />
    </AbsoluteFill>
  );
};
