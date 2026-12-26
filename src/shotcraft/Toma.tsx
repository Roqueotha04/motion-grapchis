import React from "react";
import {
  AbsoluteFill,
  Freeze,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "./fuentes";

// Mete una animación de la biblioteca (1920x1080 a 30 fps) en un video de
// cualquier tamaño y cualquier fps, sin tocar su código.
export const Toma: React.FC<{
  componente: React.ComponentType;
  /** "contener" muestra la toma entera; "cubrir" llena el cuadro y recorta. */
  ajuste?: "contener" | "cubrir";
  /** 1 = velocidad original; 2 = el doble de rápido. */
  velocidad?: number;
  /** Zoom extra sobre el ajuste. */
  zoom?: number;
  /** Corrimiento en px del video final, para reencuadrar. */
  x?: number;
  y?: number;
  fondo?: string;
}> = ({
  componente: Componente,
  ajuste = "contener",
  velocidad = 1,
  zoom = 1,
  x = 0,
  y = 0,
  fondo,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const elegir = ajuste === "cubrir" ? Math.max : Math.min;
  const escala = elegir(width / 1920, height / 1080) * zoom;

  return (
    <AbsoluteFill style={{ overflow: "hidden", background: fondo }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 1920,
          height: 1080,
          overflow: "hidden",
          transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${escala})`,
        }}
      >
        <Freeze frame={(frame * 30 * velocidad) / fps}>
          <Componente />
        </Freeze>
      </div>
    </AbsoluteFill>
  );
};
