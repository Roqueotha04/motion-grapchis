import { Lienzo, Moneda, Titulo, type Tono } from "./comun";
import { C } from "./paleta";
import { CAIDA, REBOTE, mezclar, tramo, useSegundos } from "./tiempo";

/** Simula volumen apilando la misma silueta a distintas profundidades. */
const Extruido: React.FC<{
  giro: number;
  fondo: number;
  canto: string;
  frente: React.ReactNode;
  silueta: (color: string) => React.ReactNode;
}> = ({ giro, fondo, canto, frente, silueta }) => {
  const capas = 16;
  return (
    <>
      {Array.from({ length: capas }, (_, i) => {
        const z = mezclar(-fondo, fondo, i / capas);
        return (
          <g
            key={i}
            transform={`translate(${z * Math.sin(giro)} 0) scale(${Math.cos(giro)} 1)`}
          >
            {silueta(canto)}
          </g>
        );
      })}
      <g
        transform={`translate(${fondo * Math.sin(giro)} 0) scale(${Math.cos(giro)} 1)`}
      >
        {frente}
      </g>
    </>
  );
};

const Carrete: React.FC<{
  r: number;
  tono: Tono;
  canto: string;
  giro: number;
  t: number;
}> = ({ r, tono, canto, giro, t }) => (
  <Extruido
    giro={giro}
    fondo={44}
    canto={canto}
    silueta={(c) => <circle r={r} fill={c} />}
    frente={
      <>
        <circle r={r} fill={`url(#esfera-${tono})`} />
        <g transform={`rotate(${t * 110})`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle
              key={i}
              r={r * 0.19}
              cx={Math.cos((i / 5) * 6.283) * r * 0.58}
              cy={Math.sin((i / 5) * 6.283) * r * 0.58}
              fill={canto}
            />
          ))}
        </g>
        <circle r={r * 0.17} fill={C.crema} />
      </>
    }
  />
);

const Filmadora: React.FC<{ t: number; giro: number }> = ({ t, giro }) => {
  const s = Math.sin(giro);
  return (
    <>
      <g transform={`translate(${-92 * Math.cos(giro)} -196)`}>
        <Carrete r={118} tono="menta" canto="#7DBBA0" giro={giro} t={t} />
      </g>
      <g transform={`translate(${112 * Math.cos(giro)} -176)`}>
        <Carrete r={94} tono="manteca" canto="#DDA63F" giro={giro} t={-t} />
      </g>
      <g transform={`translate(${200 * Math.cos(giro)} 20)`}>
        <path
          d="M-20 -50 L96 -92 Q116 -96 116 -74 L116 74 Q116 96 96 92 L-20 50Z"
          fill="url(#bloque-coral)"
        />
        <ellipse cx={112} rx={26 + 10 * s} ry={88} fill="#D0573F" />
        <ellipse cx={115} rx={17 + 8 * s} ry={66} fill={C.tinta} />
        <ellipse
          cx={112}
          cy={-24}
          rx={5}
          ry={18}
          fill={C.crema}
          opacity={0.8}
        />
      </g>
      <Extruido
        giro={giro}
        fondo={74}
        canto="#9C8CD6"
        silueta={(c) => (
          <rect x={-215} y={-112} width={430} height={256} rx={58} fill={c} />
        )}
        frente={
          <>
            <rect
              x={-215}
              y={-112}
              width={430}
              height={256}
              rx={58}
              fill="url(#bloque-lavanda)"
            />
            <path
              d="M-168 -84 L120 -84"
              stroke="#FFFFFF"
              strokeWidth={16}
              strokeLinecap="round"
              opacity={0.55}
            />
            <circle cx={-40} cy={22} r={66} fill="#9C8CD6" />
            <circle cx={-40} cy={17} r={62} fill="url(#esfera-durazno)" />
            <path
              d="M-58 -12 L-8 17 L-58 46Z"
              fill={C.tinta}
              stroke={C.tinta}
              strokeWidth={10}
              strokeLinejoin="round"
            />
            <circle
              cx={140}
              cy={72}
              r={17}
              fill={C.coral}
              opacity={Math.sin(t * 9) > -0.3 ? 1 : 0.35}
            />
          </>
        }
      />
    </>
  );
};

const RX = 440;
const RY = 118;
const ORBITAS: { tono: Tono; r: number; fase: number }[] = [
  { tono: "menta", r: 46, fase: 0 },
  { tono: "manteca", r: 34, fase: 2.2 },
  { tono: "lavanda", r: 54, fase: 4.1 },
];

/** Mitad trasera o delantera del anillo coral que rodea la cámara. */
const Anillo: React.FC<{ t: number; delante: boolean }> = ({ t, delante }) => {
  const d = delante
    ? `M${RX} 0 A${RX} ${RY} 0 0 1 ${-RX} 0`
    : `M${-RX} 0 A${RX} ${RY} 0 0 1 ${RX} 0`;
  const p = delante ? tramo(t, 1.7, 2.3) : tramo(t, 1.2, 1.8);
  if (p === 0) return null;
  const base = {
    d,
    fill: "none",
    pathLength: 1,
    strokeDasharray: `${p} 2`,
    strokeLinecap: "round" as const,
  };
  return (
    <>
      <path {...base} stroke="#D0573F" strokeWidth={30} />
      <path
        {...base}
        stroke={C.coral}
        strokeWidth={24}
        transform="translate(0 -3)"
      />
      <path
        {...base}
        stroke="#FFD2C7"
        strokeWidth={6}
        transform="translate(0 -9)"
        opacity={0.9}
      />
      {ORBITAS.map((o, i) => {
        const a = t * 1.7 + o.fase;
        const cerca = Math.sin(a);
        if (cerca >= 0 !== delante) return null;
        const e = tramo(t, 2 + i * 0.12, 2.5 + i * 0.12, REBOTE);
        return (
          <circle
            key={i}
            cx={Math.cos(a) * RX}
            cy={cerca * RY}
            r={o.r * (1 + cerca * 0.28) * e}
            fill={`url(#esfera-${o.tono})`}
          />
        );
      })}
    </>
  );
};

const PILAS = [
  { x: 250, cantidad: 3, entra: 2.45 },
  { x: 800, cantidad: 5, entra: 2.6 },
];

/** Volumen suave, tipo arcilla. Entra desde una bola que se infla. */
export const MetodoHiggsfield: React.FC = () => {
  const t = useSegundos();
  const infla = tramo(t, 0, 0.8);
  const r = infla * 1320;
  const giro = Math.sin(t * 1.15 - 0.6) * 0.62;
  const llega = tramo(t, 0.6, 1.35, REBOTE);
  const flota = Math.sin(t * 2.1) * 14;
  const acerca = mezclar(0.9, 1.04, tramo(t, 0.6, 5.4));
  return (
    <Lienzo>
      <clipPath id="bola-durazno">
        <circle cx={540} cy={1010} r={r} />
      </clipPath>
      <g clipPath="url(#bola-durazno)">
        <rect width={1080} height={1920} fill={C.durazno} />
        <ellipse
          cx={540}
          cy={880}
          rx={820}
          ry={760}
          fill="#FFE3CF"
          opacity={0.75}
        />
        <path
          d="M0 1250 Q540 1130 1080 1250 L1080 1920 L0 1920Z"
          fill="#FFC39C"
        />
        <g
          transform={`translate(540 1010) scale(${acerca}) translate(-540 -1010)`}
        >
          <ellipse
            cx={540}
            cy={1320}
            rx={(400 - flota * 2) * llega}
            ry={62 * llega}
            fill="url(#sombra)"
          />
          {[
            { x: 120, y: 760, r: 62, tono: "coral" as Tono },
            { x: 985, y: 700, r: 44, tono: "menta" as Tono },
            { x: 960, y: 1190, r: 30, tono: "lavanda" as Tono },
          ].map((b, i) => (
            <circle
              key={i}
              cx={b.x - giro * 60}
              cy={b.y + Math.sin(t * 1.6 + i * 2) * 18}
              r={b.r * tramo(t, 0.8 + i * 0.1, 1.4 + i * 0.1, REBOTE)}
              fill={`url(#esfera-${b.tono})`}
            />
          ))}
          <g transform={`translate(540 ${1040 + flota})`}>
            <g transform="rotate(-9)">
              <Anillo t={t} delante={false} />
            </g>
            <g transform={`scale(${llega * 0.98})`}>
              <Filmadora t={t} giro={giro} />
            </g>
            <g transform="rotate(-9)">
              <Anillo t={t} delante />
            </g>
          </g>
          {PILAS.map((pila, j) =>
            Array.from({ length: pila.cantidad }, (_, i) => {
              const inicio = pila.entra + i * 0.24;
              const cae = tramo(t, inicio, inicio + 0.45, CAIDA);
              if (cae === 0) return null;
              const suelo = 1408 - i * 30;
              if (cae < 1)
                return (
                  <g
                    key={`${j}-${i}`}
                    transform={`translate(${pila.x} ${mezclar(640, suelo, cae)}) scale(${Math.min(1, cae * 12)})`}
                  >
                    <Moneda r={58} giro={t * 14 + i} />
                  </g>
                );
              const aplasta =
                1 - 0.25 * (1 - tramo(t, inicio + 0.45, inicio + 0.7));
              return (
                <g
                  key={`${j}-${i}`}
                  transform={`translate(${pila.x + (i % 2 ? 6 : -4)} ${suelo}) scale(1 ${aplasta})`}
                >
                  {i === 0 ? (
                    <ellipse cy={26} rx={104} ry={26} fill="url(#sombra)" />
                  ) : null}
                  <path
                    d="M-66 0 L-66 26 A66 22 0 0 0 66 26 L66 0Z"
                    fill="#D29A35"
                  />
                  <ellipse rx={66} ry={22} fill="url(#bloque-manteca)" />
                  <ellipse
                    rx={46}
                    ry={14}
                    fill="none"
                    stroke="#C98F2B"
                    strokeWidth={4}
                  />
                </g>
              );
            }),
          )}
        </g>
        <Titulo
          t={t}
          n="3"
          lineas={["Claude", "+ Higgsfield"]}
          apoyo="La más cara, pero muy útil"
          entra={0.45}
          entraApoyo={2.4}
        />
      </g>
      <circle
        cx={540}
        cy={1010}
        r={r}
        fill="url(#esfera-durazno)"
        opacity={1 - tramo(t, 0.3, 0.75)}
      />
    </Lienzo>
  );
};
