import { random } from "remotion";
import { FRAUNCES, Lienzo, Titulo, Trazo, estrella } from "./comun";
import { C } from "./paleta";
import { LLEGADA, REBOTE, mezclar, tramo, useSegundos } from "./tiempo";

/** Contorno recortado a mano: segmentos rectos con pequeñas imperfecciones. */
export const recorte = (r: number, semilla: string, n = 16, alto = 1) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const k = r * (0.94 + random(`${semilla}-${i}`) * 0.1);
    return `${i ? "L" : "M"}${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k * alto).toFixed(1)}`;
  }).join("") + "Z";

const Papel: React.FC<{ d: string; color: string; borde?: number }> = ({
  d,
  color,
  borde = 14,
}) => (
  <>
    <path
      d={d}
      transform="translate(9 14)"
      fill={C.tinta}
      stroke={C.tinta}
      strokeWidth={borde}
      strokeLinejoin="round"
      opacity={0.16}
    />
    <path
      d={d}
      fill={color}
      stroke="#FFFDF8"
      strokeWidth={borde}
      strokeLinejoin="round"
    />
  </>
);

const Flor = () => (
  <>
    <Papel d="M-9 20 L-14 210 L12 212 L9 20Z" color="#7DBBA0" borde={8} />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`rotate(${i * 72}) translate(0 -58)`}>
        <Papel
          d={recorte(40, `petalo-${i}`, 9, 1.25)}
          color={C.durazno}
          borde={8}
        />
      </g>
    ))}
    <Papel d={recorte(32, "centro", 10)} color={C.manteca} borde={8} />
  </>
);

const Letras = () => (
  <>
    <Papel d="M-112 -84 L108 -92 L116 80 L-106 90Z" color={C.lavanda} />
    <text
      y={46}
      textAnchor="middle"
      fontFamily={FRAUNCES}
      fontWeight={600}
      fontSize={138}
      fill={C.tinta}
    >
      Aa
    </text>
  </>
);

const Foto = () => (
  <>
    <Papel d="M-120 -100 L118 -106 L124 102 L-116 108Z" color="#DDEBFA" />
    <path d="M-108 96 L-40 -10 L10 60 L52 14 L114 92Z" fill="#7DBBA0" />
    <circle cx={58} cy={-46} r={26} fill={C.manteca} />
  </>
);

const Caja = () => (
  <>
    <Papel d="M-96 -40 L0 -84 L96 -40 L94 72 L0 116 L-94 72Z" color="#E9B98F" />
    <path
      d="M-96 -40 L0 4 L96 -40 M0 4 L0 116 M-48 -62 L48 -18 L48 14"
      fill="none"
      stroke={C.tinta}
      strokeWidth={6}
      strokeLinejoin="round"
    />
  </>
);

const Nota = () => (
  <>
    <Papel d={recorte(92, "nota", 14)} color={C.manteca} />
    <path
      d="M-24 40 L-24 -44 L40 -58 L40 26"
      fill="none"
      stroke={C.tinta}
      strokeWidth={12}
      strokeLinejoin="round"
    />
    <ellipse cx={-40} cy={42} rx={22} ry={17} fill={C.tinta} />
    <ellipse cx={24} cy={28} rx={22} ry={17} fill={C.tinta} />
  </>
);

type Pieza = {
  x: number;
  y: number;
  giro: number;
  desde: [number, number];
  entra: number;
  dibujo: React.ReactNode;
};

const PIEZAS: Pieza[] = [
  {
    x: 640,
    y: 860,
    giro: 0,
    desde: [900, -300],
    entra: 0.95,
    dibujo: <Papel d={recorte(125, "sol", 18)} color={C.manteca} />,
  },
  {
    x: 540,
    y: 1200,
    giro: -1,
    desde: [-900, 200],
    entra: 1.12,
    dibujo: (
      <Papel
        d="M-290 -10 L-200 -92 L-96 -60 L10 -130 L120 -48 L214 -86 L292 -20 L290 130 L-288 134Z"
        color={C.lavanda}
      />
    ),
  },
  {
    x: 540,
    y: 1272,
    giro: 1,
    desde: [900, 300],
    entra: 1.29,
    dibujo: (
      <Papel
        d="M-292 -20 L-170 -52 L-60 -8 L70 -56 L190 -14 L292 -44 L290 66 L-290 62Z"
        color="#9FD3BC"
      />
    ),
  },
  {
    x: 390,
    y: 1010,
    giro: -6,
    desde: [-300, 1100],
    entra: 1.5,
    dibujo: <Flor />,
  },
  {
    x: 200,
    y: 790,
    giro: -13,
    desde: [-700, -500],
    entra: 1.75,
    dibujo: <Letras />,
  },
  { x: 868, y: 1060, giro: 9, desde: [800, 100], entra: 2.0, dibujo: <Foto /> },
  {
    x: 178,
    y: 1180,
    giro: 8,
    desde: [-700, 400],
    entra: 2.25,
    dibujo: <Caja />,
  },
  {
    x: 850,
    y: 760,
    giro: 12,
    desde: [700, -700],
    entra: 2.45,
    dibujo: <Nota />,
  },
  {
    x: 800,
    y: 1330,
    giro: -8,
    desde: [600, 900],
    entra: 2.65,
    dibujo: <Papel d={estrella(92)} color={C.durazno} />,
  },
];

const HILO =
  "M-40 960 C60 1000 90 860 200 790 C330 700 470 740 640 860 C760 940 760 780 850 760 C1010 730 980 960 868 1060 C740 1180 900 1240 800 1330 C660 1440 320 1400 178 1180";

const Rasgado: React.FC<{ y: number; semilla: string; fill: string }> = ({
  y,
  semilla,
  fill,
}) => <path d={bordeRasgado(y, semilla)} fill={fill} />;

const bordeRasgado = (y: number, semilla: string) =>
  "M-60 2300 " +
  Array.from({ length: 41 }, (_, i) => {
    const alto = random(`${semilla}-${i}`) * 34 + Math.sin(i * 0.5) * 26;
    return `L${-60 + i * 30} ${(y + alto - i * 5).toFixed(1)}`;
  }).join(" ") +
  " L1140 2300Z";

/** Collage de papel: se mueve "a saltos", como stop motion. */
export const MetodoAssets: React.FC = () => {
  const t = useSegundos();
  const cuadro = Math.floor(t * 12);
  const s = cuadro / 12;
  const y = mezclar(2020, -120, tramo(t, 0, 0.85));
  return (
    <Lienzo>
      <Rasgado y={y - 46} semilla="fibra" fill="#FFFDF8" />
      <clipPath id="hoja-menta">
        <path d={bordeRasgado(y, "hoja")} />
      </clipPath>
      <g clipPath="url(#hoja-menta)">
        <rect width={1080} height={1920} fill={C.menta} />
        {Array.from({ length: 130 }, (_, i) => (
          <path
            key={i}
            d={`M${random(`fx${i}`) * 1080} ${random(`fy${i}`) * 1920} q8 -6 ${random(`fl${i}`) * 26} 3`}
            fill="none"
            stroke={i % 2 ? "#FFFDF8" : "#7DBBA0"}
            strokeWidth={3}
            opacity={0.55}
          />
        ))}
        <g
          transform={`translate(540 1010) rotate(${mezclar(-14, -2, tramo(s, 0.45, 1, LLEGADA))}) translate(0 ${mezclar(1100, 0, tramo(s, 0.45, 1, LLEGADA))})`}
        >
          <Papel
            d="M-318 -372 L314 -380 L322 366 L-312 374Z"
            color={C.crema}
            borde={18}
          />
          {[-1, 1].map((k) => (
            <rect
              key={k}
              x={-70}
              y={-22}
              width={140}
              height={44}
              fill={C.coral}
              opacity={0.75}
              transform={`translate(${k * 296} -368) rotate(${k * 42})`}
            />
          ))}
        </g>
        <Trazo d={HILO} p={tramo(s, 2.9, 4)} ancho={14} />
        {/* La costura: puntadas claras sobre el hilo, solo cuando ya pasó. */}
        <path
          d={HILO}
          fill="none"
          stroke="#FFFDF8"
          strokeWidth={4}
          strokeDasharray="16 20"
          opacity={tramo(s, 3.9, 4.2)}
        />
        {PIEZAS.map((p, i) => {
          const e = tramo(s, p.entra, p.entra + 0.45, LLEGADA);
          if (e === 0) return null;
          const vibra = (random(`v${i}-${Math.floor(cuadro / 2)}`) - 0.5) * 2.4;
          const pega =
            1 + 0.22 * (1 - tramo(s, p.entra + 0.2, p.entra + 0.5, REBOTE));
          return (
            <g
              key={i}
              transform={`translate(${p.x + p.desde[0] * (1 - e)} ${p.y + p.desde[1] * (1 - e)}) rotate(${p.giro + vibra + (1 - e) * 70}) scale(${pega})`}
            >
              {p.dibujo}
            </g>
          );
        })}
        <Titulo
          t={t}
          n="2"
          lineas={["Remotion", "+ librerías"]}
          apoyo="Sumá assets de otros"
          entra={0.45}
          entraApoyo={2.5}
        />
      </g>
    </Lienzo>
  );
};
