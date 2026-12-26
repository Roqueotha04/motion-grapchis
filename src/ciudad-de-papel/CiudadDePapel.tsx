import { loadFont as cargarSans } from "@remotion/google-fonts/Figtree";
import { loadFont as cargarSerif } from "@remotion/google-fonts/Fraunces";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { crearEscena } from "./escena";
import type { PropsCiudad } from "./esquema";
import { LLEGADA, tramo } from "./tiempo";

const serif = cargarSerif("normal", {
  weights: ["600"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;
const sans = cargarSans("normal", {
  weights: ["500"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

/** La línea de tiempo está pensada a 60 cuadros por segundo. */
const useCuadro = () => {
  const { fps } = useVideoConfig();
  return (useCurrentFrame() * 60) / fps;
};

const Maqueta: React.FC<{ props: PropsCiudad }> = ({ props }) => {
  const f = useCuadro();
  const camara = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const clave = JSON.stringify(props);
  const escena = useMemo(
    () => crearEscena(JSON.parse(clave) as PropsCiudad),
    [clave],
  );
  useLayoutEffect(() => () => escena.descartar(), [escena]);
  useLayoutEffect(() => {
    escena.actualizar(f, camara);
  }, [escena, f, camara]);
  return <primitive object={escena.grupo} />;
};

/** Efecto miniatura: desenfoca arriba y abajo, como una lente macro. */
const Miniatura: React.FC = () => {
  const f = useCuadro();
  const fuerza = tramo(f, 175, 260) * (1 - tramo(f, 445, 492));
  if (fuerza < 0.02) return null;
  return (
    <>
      {[
        {
          radio: 4,
          mascara: "black 0%, transparent 27%, transparent 78%, black 100%",
        },
        {
          radio: 10,
          mascara: "black 0%, transparent 14%, transparent 90%, black 100%",
        },
      ].map(({ radio, mascara }) => (
        <AbsoluteFill
          key={radio}
          style={{
            backdropFilter: `blur(${radio * fuerza}px)`,
            maskImage: `linear-gradient(${mascara})`,
          }}
        />
      ))}
    </>
  );
};

const Renglon: React.FC<{
  inicio: number;
  children: React.ReactNode;
}> = ({ inicio, children }) => {
  const f = useCuadro();
  const p = tramo(f, inicio, inicio + 18, LLEGADA);
  return (
    <div
      style={{
        opacity: Math.min(1, p * 1.5),
        translate: `0px ${(1 - p) * 60}px`,
      }}
    >
      {children}
    </div>
  );
};

const Cierre: React.FC<{ props: PropsCiudad }> = ({ props }) => (
  <AbsoluteFill
    style={{
      top: 1130,
      height: 600,
      textAlign: "center",
      color: props.colorPapel,
    }}
  >
    <Renglon inicio={535}>
      <div
        style={{
          fontFamily: serif,
          fontWeight: 600,
          fontSize: Math.min(
            136,
            880 / (Math.max(1, props.marca.length) * 0.56),
          ),
          lineHeight: 1.1,
          letterSpacing: "-0.025em",
          whiteSpace: "nowrap",
        }}
      >
        {props.marca}
      </div>
    </Renglon>
    <Renglon inicio={536}>
      <div
        style={{
          fontFamily: sans,
          fontWeight: 500,
          fontSize: 84,
          lineHeight: 1.14,
          letterSpacing: "-0.02em",
          padding: "0 110px",
          marginTop: 44,
          textWrap: "balance",
          color: props.colorMostaza,
        }}
      >
        {props.frase}
      </div>
    </Renglon>
  </AbsoluteFill>
);

export const CiudadDePapel: React.FC<PropsCiudad> = (props) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: props.colorPapel }}>
      <ThreeCanvas
        width={width}
        height={height}
        flat
        shadows={{ type: THREE.PCFShadowMap }}
        gl={{ antialias: true }}
      >
        <Maqueta props={props} />
      </ThreeCanvas>
      <Miniatura />
      <Cierre props={props} />
    </AbsoluteFill>
  );
};
