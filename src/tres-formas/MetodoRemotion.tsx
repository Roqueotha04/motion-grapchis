import { Lienzo, type Punto, Titulo, curva, estrella } from "./comun";
import { C } from "./paleta";
import { REBOTE, mezclar, tramo, useSegundos } from "./tiempo";

// Renglones de código: [sangría, largo]
const CODIGO = [
  [0, 330],
  [1, 470],
  [2, 380],
  [2, 520],
  [1, 560],
  [2, 300],
  [2, 440],
  [1, 250],
  [0, 180],
];
const CORAL = 4;

const punto = (i: number, u: number, t: number): Punto => {
  const escrito = tramo(t, 0.55 + i * 0.09, 0.95 + i * 0.09);
  const m = tramo(t, 1.7 + i * 0.05, 2.75 + i * 0.05);
  const [sangria, largo] = CODIGO[i];
  const xOnda = -60 + u * 1200;
  const yOnda =
    1010 +
    (i - CORAL) * 78 +
    Math.sin(xOnda * 0.0062 - t * 2.6 + i * 0.32) * 74 +
    Math.sin(xOnda * 0.0031 + t * 1.4 + i * 0.2) * 34;
  return [
    mezclar(215 + sangria * 52 + u * largo * escrito, xOnda, m),
    mezclar(790 + i * 58, yOnda, m),
  ];
};

const linea = (i: number, t: number) =>
  curva(Array.from({ length: 37 }, (_, k) => punto(i, k / 36, t)));

const Forma: React.FC<{ tipo: number }> = ({ tipo }) => {
  const estilo = { fill: C.lavanda, stroke: C.tinta, strokeWidth: 6 };
  if (tipo === 0) return <circle r={42} {...estilo} />;
  if (tipo === 1)
    return <rect x={-38} y={-38} width={76} height={76} rx={14} {...estilo} />;
  return <path d={estrella(54)} strokeLinejoin="round" {...estilo} />;
};

const VIAJEROS = [
  { linea: 1, u: 0.24, tipo: 0 },
  { linea: 2, u: 0.78, tipo: 1 },
  { linea: 7, u: 0.27, tipo: 2 },
  { linea: 6, u: 0.76, tipo: 0 },
];

/** Línea fina: el código se curva y se convierte en movimiento. */
export const MetodoRemotion: React.FC = () => {
  const t = useSegundos();
  const ventana = tramo(t, 0.25, 1.1);
  const abre = tramo(t, 1.65, 2.5);
  const uBola = (s: number) => 0.5 + Math.sin(s * 1.9 - 4) * 0.3;
  const sale = tramo(t, 2.35, 2.9, REBOTE);
  return (
    <Lienzo>
      <rect width={1080} height={1920} fill={C.lavanda} />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={540}
          cy={1010}
          r={420 + i * 170 + Math.sin(t * 1.5 - i) * 18}
          fill="none"
          stroke={C.crema}
          strokeWidth={3}
          opacity={0.55 * ventana}
        />
      ))}
      <g
        transform={`translate(540 1000) scale(${1 + abre * 0.7}) translate(-540 -1000)`}
        opacity={Math.max(0, 1 - abre * 4)}
        fill="none"
        stroke={C.tinta}
        strokeWidth={6}
      >
        <rect
          x={140}
          y={660}
          width={800}
          height={690}
          rx={44}
          fill={C.crema}
          fillOpacity={0.5 * ventana}
          pathLength={1}
          strokeDasharray={`${ventana} 2`}
          strokeOpacity={ventana ? 1 : 0}
        />
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={200 + i * 44}
            cy={716}
            r={13 * tramo(t, 0.6 + i * 0.08, 0.95 + i * 0.08, REBOTE)}
          />
        ))}
      </g>
      {CODIGO.map((_, i) =>
        t < 0.56 + i * 0.09 ? null : (
          <path
            key={i}
            d={linea(i, t)}
            fill="none"
            stroke={i === CORAL ? C.coral : C.tinta}
            strokeWidth={
              i === CORAL ? mezclar(14, 24, abre) : mezclar(12, 5, abre)
            }
            strokeLinecap="round"
          />
        ),
      )}
      {VIAJEROS.map((v, i) => {
        const e = tramo(t, 2.5 + i * 0.12, 3.05 + i * 0.12, REBOTE);
        const [x, y] = punto(
          v.linea,
          v.u + Math.sin(t * 1.2 + i * 2) * 0.09,
          t,
        );
        return (
          <g
            key={i}
            transform={`translate(${x} ${y}) rotate(${t * 60 + i * 40}) scale(${e})`}
          >
            <Forma tipo={v.tipo} />
          </g>
        );
      })}
      {[7, 6, 5, 4, 3, 2, 1].map((k) => {
        const s = t - k * 0.055;
        const [x, y] = punto(CORAL, uBola(s), s);
        return (
          <circle
            key={k}
            cx={x}
            cy={y}
            r={(58 - k * 3) * sale}
            fill="none"
            stroke={C.tinta}
            strokeWidth={3}
            opacity={0.6 - k * 0.07}
          />
        );
      })}
      <circle
        cx={punto(CORAL, uBola(t), t)[0]}
        cy={punto(CORAL, uBola(t), t)[1]}
        r={60 * sale}
        fill={C.coral}
        stroke={C.tinta}
        strokeWidth={6 * sale}
      />
      <Titulo
        t={t}
        n="1"
        lineas={["Claude", "+ Remotion"]}
        apoyo="Máxima fluidez"
        entra={0.05}
        entraApoyo={2.5}
      />
    </Lienzo>
  );
};
