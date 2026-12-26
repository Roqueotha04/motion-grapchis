import { AbsoluteFill } from "remotion";
import { Marca } from "./Marca";
import type { PropsElToque } from "./esquema";
import { ICONO, LLEGADA, REBOTE, mezclar, tramo } from "./movimiento";

const ANCHO = 620;
const ALTO = 1300;
const PANTALLA_ANCHO = 584;
const PANTALLA_ALTO = 1264;
const TAM_ICONO = 108;

const GLIFOS = [
  "M4 8h4l2-3h4l2 3h4v11H4zM12 10a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7",
  "M4 5h16v11H10l-4 4v-4H4z",
  "M12 3a6 6 0 0 1 6 6c0 5-6 12-6 12S6 14 6 9a6 6 0 0 1 6-6M12 7a2 2 0 1 0 0 4a2 2 0 0 0 0-4",
  "M12 20S4 15 4 9a4 4 0 0 1 8-1.500a4 4 0 0 1 8 1.500c0 6-8 11-8 11z",
  "M8 5v14l11-7z",
  "M3 6h18v12H3zM3 7l9 7l9-7",
  "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7v5l4 2",
  "M9 18V6l10-2v12M9 18a2.500 2.500 0 1 1-2.500-2.500M19 16a2.500 2.500 0 1 1-2.500-2.500",
];

const TONOS = [
  ["#ffb36b", "#ff7a59"],
  ["#6ee7c8", "#1fb6a6"],
  ["#8fb8ff", "#4f7cff"],
  ["#ff9ecb", "#f0569a"],
  ["#c9b6ff", "#8d6bff"],
  ["#ffe08a", "#f5b52e"],
  ["#a7c0d8", "#5e7c9c"],
];

const COLUMNAS = [-204, -68, 68, 204];
const FILAS = [-330, -180, -30, 120, 270];

const centrado = (x: number, y: number, tam: number): React.CSSProperties => ({
  position: "absolute",
  left: PANTALLA_ANCHO / 2 + x - tam / 2,
  top: PANTALLA_ALTO / 2 + y - tam / 2,
  width: tam,
  height: tam,
});

const IconoGenerico: React.FC<{
  x: number;
  y: number;
  indice: number;
  aparece: number;
}> = ({ x, y, indice, aparece }) => {
  const [a, b] = TONOS[indice % TONOS.length];
  return (
    <div
      style={{
        ...centrado(x, y, TAM_ICONO),
        borderRadius: 30,
        background: `linear-gradient(145deg, ${a}, ${b})`,
        opacity: Math.min(1, aparece * 2),
        scale: String(mezclar(0.3, 1, aparece)),
        translate: `0px ${(1 - aparece) * 60}px`,
        padding: 24,
        boxSizing: "border-box",
      }}
    >
      <svg viewBox="0 0 24 24" width={60} height={60} fill="none">
        <path
          d={GLIFOS[indice % GLIFOS.length]}
          stroke="white"
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

// Tramos del borde: [x, y, ángulo, largo]. Cuatro lados y esquinas facetadas.
const RADIO = 92;
const CANTO: [number, number, number, number][] = [
  [ANCHO / 2, 0, 0, ALTO - 2 * RADIO],
  [-ANCHO / 2, 0, 180, ALTO - 2 * RADIO],
  [0, -ALTO / 2, -90, ANCHO - 2 * RADIO],
  [0, ALTO / 2, 90, ANCHO - 2 * RADIO],
  ...new Array(32).fill(0).map((_, i): [number, number, number, number] => {
    const angulo = (i + 0.5) * 11.25;
    const cos = Math.cos((angulo * Math.PI) / 180);
    const sen = Math.sin((angulo * Math.PI) / 180);
    return [
      Math.sign(cos) * (ANCHO / 2 - RADIO) + cos * RADIO,
      Math.sign(sen) * (ALTO / 2 - RADIO) + sen * RADIO,
      angulo,
      20,
    ];
  }),
];

const placa = (z: number, extra: React.CSSProperties): React.CSSProperties => ({
  position: "absolute",
  left: -ANCHO / 2,
  top: -ALTO / 2,
  width: ANCHO,
  height: ALTO,
  borderRadius: 92,
  boxSizing: "border-box",
  transform: `translateZ(${z}px)`,
  ...extra,
});

export const Celular: React.FC<{
  t: number;
  giroY: number;
  marca: PropsElToque;
}> = ({ t, giroY, marca }) => {
  const encendido = tramo(t, 0.75, 1.15);
  const hundido = tramo(t, 2.05, 2.2) - tramo(t, 2.42, 2.6);
  const abrir = tramo(t, 2.48, 3.05);
  const apagarFondo = tramo(t, 4.0, 4.7);
  const heroe = tramo(t, 1.15, 1.6, REBOTE);

  const tamX = mezclar(TAM_ICONO, PANTALLA_ANCHO, abrir);
  const tamY = mezclar(TAM_ICONO, PANTALLA_ALTO, abrir);
  const appX = mezclar(ICONO[0], 0, abrir);
  const appY = mezclar(ICONO[1], 0, abrir);

  return (
    <>
      {/* Cuerpo: láminas apiladas que dan grosor real al borde metálico */}
      {new Array(14).fill(0).map((_, i) => (
        <div
          key={i}
          style={placa(-42 + i * 3, {
            background: "#0b0a12",
            border: `5px solid ${
              i === 0 || i === 13
                ? "#8c88a8"
                : i % 13 < 3
                  ? "#5b5774"
                  : "#413e57"
            }`,
          })}
        />
      ))}

      {/* Canto continuo: solo hace falta mientras el celular gira de perfil */}
      {t < 1 &&
        CANTO.map(([x, y, angulo, largo], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: -21,
              top: -largo / 2,
              width: 42,
              height: largo,
              background:
                "linear-gradient(90deg, #8c88a8, #4a4664 22%, #36334b 70%, #8c88a8)",
              transform: `translate3d(${x}px, ${y}px, -22px) rotateZ(${angulo}deg) rotateY(90deg)`,
            }}
          />
        ))}

      {/* Parte trasera */}
      <div
        style={placa(-44, {
          transform: "translateZ(-44px) rotateY(180deg)",
          backfaceVisibility: "hidden",
          background: `linear-gradient(150deg, #37315c, #15121f 55%, #221d3a)`,
          border: "3px solid #77739a",
        })}
      >
        <div
          style={{
            position: "absolute",
            left: 48,
            top: 48,
            width: 170,
            height: 310,
            borderRadius: 85,
            background: "#0d0b15",
            border: "2px solid #4d4869",
          }}
        >
          {[24, 162].map((top) => (
            <div
              key={top}
              style={{
                position: "absolute",
                left: 23,
                top,
                width: 120,
                height: 120,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 35% 30%, #7d8cff 0%, #1c1b3a 28%, #06050b 62%)",
                border: "4px solid #5a5578",
                boxSizing: "border-box",
              }}
            />
          ))}
        </div>
        <div style={{ position: "absolute", left: 245, top: 600, width: 130 }}>
          <Marca tam={130} color="#6f69a0" />
        </div>
      </div>

      {/* Pantalla */}
      <div
        style={{
          position: "absolute",
          left: -PANTALLA_ANCHO / 2,
          top: -PANTALLA_ALTO / 2,
          width: PANTALLA_ANCHO,
          height: PANTALLA_ALTO,
          borderRadius: 76,
          overflow: "hidden",
          background: "#050409",
          transform: "translateZ(1px)",
          backfaceVisibility: "hidden",
        }}
      >
        <AbsoluteFill
          style={{
            opacity: encendido,
            background: `radial-gradient(circle at 20% 12%, ${marca.colorPrimario} 0%, transparent 55%), radial-gradient(circle at 90% 85%, ${marca.colorSecundario} 0%, transparent 60%), #17123a`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 92,
            width: "100%",
            textAlign: "center",
            color: "white",
            fontSize: 112,
            fontWeight: 600,
            letterSpacing: -4,
            opacity: encendido,
            translate: `0px ${(1 - tramo(t, 0.8, 1.4, LLEGADA)) * 50}px`,
          }}
        >
          10:24
        </div>
        {FILAS.map((y, f) =>
          COLUMNAS.map((x, c) => {
            if (x === ICONO[0] && y === ICONO[1]) return null;
            const inicio = 0.85 + (f + c) * 0.055;
            return (
              <IconoGenerico
                key={`${f}-${c}`}
                x={x}
                y={y}
                indice={f * 4 + c + f}
                aparece={tramo(t, inicio, inicio + 0.45, REBOTE)}
              />
            );
          }),
        )}
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 24,
            bottom: 24,
            height: 152,
            borderRadius: 56,
            background: "rgba(255,255,255,0.18)",
            opacity: encendido,
          }}
        />
        {COLUMNAS.map((x, c) => (
          <IconoGenerico
            key={x}
            x={x * 0.94}
            y={532}
            indice={c * 3 + 2}
            aparece={tramo(t, 1.2 + c * 0.05, 1.65 + c * 0.05, REBOTE)}
          />
        ))}

        {/* El ícono que se transforma en la app */}
        <div
          style={{
            position: "absolute",
            left: PANTALLA_ANCHO / 2 + appX - tamX / 2,
            top: PANTALLA_ALTO / 2 + appY - tamY / 2,
            width: tamX,
            height: tamY,
            borderRadius: mezclar(30, 76, abrir),
            overflow: "hidden",
            background: `linear-gradient(145deg, ${marca.colorPrimario}, ${marca.colorSecundario})`,
            boxShadow: `0 0 ${60 * hundido + 30}px ${marca.colorPrimario}`,
            opacity: Math.min(1, heroe * 2),
            scale: String(mezclar(0.3, 1, heroe) - hundido * 0.16),
          }}
        >
          <AbsoluteFill
            style={{ background: "#eef0fa", opacity: tramo(t, 2.7, 3.05) }}
          />
          <AbsoluteFill
            style={{ background: "#0c0a18", opacity: apagarFondo * 0.88 }}
          />
          <div
            style={{
              position: "absolute",
              left: tamX / 2 - 36,
              top: tamY / 2 - 36,
              opacity: 1 - tramo(t, 2.65, 2.95),
              scale: String(1 + abrir * 4),
            }}
          >
            <Marca tam={72} color="white" logo={marca.logo} />
          </div>
        </div>

        {/* Cámara frontal y reflejo del vidrio */}
        <div
          style={{
            position: "absolute",
            left: PANTALLA_ANCHO / 2 - 14,
            top: 22,
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: "#050409",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -400 + giroY * 9,
            top: -300,
            width: 1400,
            height: 1900,
            opacity: 1 - tramo(t, 2.5, 3) * 0.6,
            background:
              "linear-gradient(115deg, transparent 38%, rgba(255,255,255,0.16) 42%, rgba(255,255,255,0.05) 54%, transparent 54.3%, transparent 58%, rgba(255,255,255,0.09) 58.3%, transparent 64%)",
          }}
        />
      </div>
    </>
  );
};
