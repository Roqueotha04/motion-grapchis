import { loadFont as cargarFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as cargarSora } from "@remotion/google-fonts/Sora";
import { useId } from "react";
import { AbsoluteFill, random } from "remotion";
import { C } from "./paleta";
import { LLEGADA, REBOTE, tramo } from "./tiempo";

const opciones = {
  subsets: ["latin", "latin-ext"] as ("latin" | "latin-ext")[],
};
export const FRAUNCES = cargarFraunces("normal", {
  ...opciones,
  weights: ["600"],
}).fontFamily;
export const SORA = cargarSora("normal", {
  ...opciones,
  weights: ["600"],
}).fontFamily;

export type Punto = [number, number];

export const Lienzo: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <AbsoluteFill>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      {children}
    </svg>
  </AbsoluteFill>
);

const f = (n: number) => n.toFixed(2);

/** Une puntos con una curva continua (Catmull-Rom). */
export const curva = (p: Punto[], cerrada = false) => {
  const n = p.length;
  const en = (i: number) =>
    cerrada ? p[(i + n) % n] : p[Math.min(n - 1, Math.max(0, i))];
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (cerrada ? n : n - 1); i++) {
    const [a, b, c, e] = [en(i - 1), en(i), en(i + 1), en(i + 2)];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return cerrada ? d + "Z" : d;
};

/** Mancha orgánica que respira con el tiempo. */
export const mancha = (r: number, semilla: string, t: number, n = 7) =>
  curva(
    Array.from({ length: n }, (_, i): Punto => {
      const a = (i / n) * Math.PI * 2;
      const fase = random(`${semilla}-${i}`) * 6.28;
      const radio = r * (0.9 + 0.16 * Math.sin(t * 1.1 + fase));
      return [Math.cos(a) * radio, Math.sin(a) * radio];
    }),
    true,
  );

export const estrella = (r: number, puntas = 5, interior = 0.48) =>
  Array.from({ length: puntas * 2 }, (_, i) => {
    const a = (i / puntas) * Math.PI - Math.PI / 2;
    const k = i % 2 ? r * interior : r;
    return `${i ? "L" : "M"}${f(Math.cos(a) * k)} ${f(Math.sin(a) * k)}`;
  }).join("") + "Z";

/** Trazo que se dibuja desde `desde` hasta `p` (ambos de 0 a 1). */
export const Trazo: React.FC<{
  d: string;
  p: number;
  desde?: number;
  color?: string;
  ancho?: number;
}> = ({ d, p, desde = 0, color = C.coral, ancho = 20 }) =>
  p - desde <= 0.001 ? null : (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke={color}
      strokeWidth={ancho}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={`${p - desde} 3`}
      strokeDashoffset={-desde}
    />
  );

/** Renglón que sube desde una máscara y, si se pide, sale hacia arriba. */
export const Renglon: React.FC<{
  t: number;
  y: number;
  tam: number;
  entra: number;
  sale?: number;
  x?: number;
  fuente?: string;
  children: string;
}> = ({ t, y, tam, entra, sale, x = 540, fuente = FRAUNCES, children }) => {
  const id = `r${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const sube = tramo(t, entra, entra + 0.7, LLEGADA);
  const va = sale === undefined ? 0 : tramo(t, sale, sale + 0.4);
  if (sube === 0 || va === 1) return null;
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}>
        <rect x={-700} y={-tam * 1.02} width={1400} height={tam * 1.36} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <text
          y={(1 - sube) * tam * 1.4 - va * tam * 1.45}
          textAnchor="middle"
          fontFamily={fuente}
          fontWeight={600}
          fontSize={tam}
          letterSpacing={-tam * 0.02}
          fill={C.tinta}
        >
          {children.startsWith("+") ? (
            <>
              <tspan fontFamily={SORA}>+</tspan>
              {children.slice(1)}
            </>
          ) : (
            children
          )}
        </text>
      </g>
    </g>
  );
};

export const Titulo: React.FC<{
  t: number;
  n: string;
  lineas: [string, string];
  apoyo: string;
  entra: number;
  entraApoyo: number;
}> = ({ t, n, lineas, apoyo, entra, entraApoyo }) => (
  <>
    <g
      transform={`translate(540 214) scale(${tramo(t, entra, entra + 0.5, REBOTE)})`}
    >
      <circle r={58} fill={C.tinta} />
      <text
        y={25}
        textAnchor="middle"
        fontFamily={FRAUNCES}
        fontWeight={600}
        fontSize={70}
        fill={C.crema}
      >
        {n}
      </text>
    </g>
    <Renglon t={t} y={400} tam={128} entra={entra + 0.12}>
      {lineas[0]}
    </Renglon>
    <Renglon t={t} y={536} tam={128} entra={entra + 0.24}>
      {lineas[1]}
    </Renglon>
    <Renglon t={t} y={1540} tam={62} entra={entraApoyo} fuente={SORA}>
      {apoyo}
    </Renglon>
  </>
);

const TONOS = {
  lavanda: ["#F1ECFF", C.lavanda, "#9C8CD6"],
  menta: ["#EAF9F1", C.menta, "#7DBBA0"],
  durazno: ["#FFEBDD", C.durazno, "#E79A70"],
  manteca: ["#FFF8DC", C.manteca, "#E5B24A"],
  coral: ["#FFC2B4", C.coral, "#D0573F"],
};
export type Tono = keyof typeof TONOS;

/** Degradados compartidos. Se montan una sola vez, en la raíz del video. */
export const Degradados: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <defs>
      {(Object.keys(TONOS) as Tono[]).map((k) => (
        <g key={k}>
          <radialGradient id={`esfera-${k}`} cx={0.36} cy={0.3} r={0.75}>
            <stop offset={0} stopColor={TONOS[k][0]} />
            <stop offset={0.45} stopColor={TONOS[k][1]} />
            <stop offset={1} stopColor={TONOS[k][2]} />
          </radialGradient>
          <linearGradient id={`bloque-${k}`} x1={0} y1={0} x2={0.5} y2={1}>
            <stop offset={0} stopColor={TONOS[k][0]} />
            <stop offset={0.35} stopColor={TONOS[k][1]} />
            <stop offset={1} stopColor={TONOS[k][2]} />
          </linearGradient>
        </g>
      ))}
      <radialGradient id="sombra">
        <stop offset={0} stopColor="#8A4A2E" stopOpacity={0.42} />
        <stop offset={1} stopColor="#8A4A2E" stopOpacity={0} />
      </radialGradient>
    </defs>
  </svg>
);

/** Moneda con canto. `giro` la rota sobre su eje vertical; `rueda`, en el plano. */
export const Moneda: React.FC<{ r: number; giro?: number; rueda?: number }> = ({
  r,
  giro = 0,
  rueda = 0,
}) => {
  const ancho = Math.max(0.06, Math.abs(Math.cos(giro)));
  const canto = r * 0.2 * Math.sin(giro);
  return (
    <g>
      <ellipse cx={canto} rx={r * ancho} ry={r} fill="#CF9632" />
      <ellipse cx={canto / 2} rx={r * ancho} ry={r} fill="#DDA63F" />
      <ellipse rx={r * ancho} ry={r} fill="url(#esfera-manteca)" />
      <g transform={`scale(${ancho} 1) rotate(${rueda})`}>
        <circle
          r={r * 0.76}
          fill="none"
          stroke="#C98F2B"
          strokeWidth={r * 0.06}
        />
        <text
          y={r * 0.36}
          textAnchor="middle"
          fontFamily={FRAUNCES}
          fontWeight={600}
          fontSize={r}
          fill="#9A6A16"
        >
          $
        </text>
      </g>
    </g>
  );
};
