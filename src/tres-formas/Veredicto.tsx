import { FRAUNCES, Lienzo, Renglon, Trazo, mancha } from "./comun";
import { recorte } from "./MetodoAssets";
import { C } from "./paleta";
import { LLEGADA, REBOTE, mezclar, tramo, useSegundos } from "./tiempo";

const PREGUNTA = "M366 800 C356 590 724 580 716 800 C710 950 540 940 540 1090";

const OPCIONES = [
  { x: 270, color: C.lavanda },
  { x: 540, color: C.menta },
  { x: 810, color: C.durazno },
];

/** Cada opción conserva el estilo de su escena: línea, papel y arcilla. */
const Opcion: React.FC<{ i: number }> = ({ i }) => (
  <>
    {i === 0 ? (
      <>
        <circle r={100} fill={C.lavanda} stroke={C.tinta} strokeWidth={6} />
        <circle r={84} fill="none" stroke={C.tinta} strokeWidth={3} />
      </>
    ) : null}
    {i === 1 ? (
      <>
        <circle cx={8} cy={13} r={106} fill={C.tinta} opacity={0.16} />
        <path
          d={recorte(106, "opcion", 20)}
          fill={C.menta}
          stroke="#FFFDF8"
          strokeWidth={14}
          strokeLinejoin="round"
        />
      </>
    ) : null}
    {i === 2 ? (
      <>
        <ellipse cy={108} rx={96} ry={20} fill="url(#sombra)" />
        <circle r={104} fill="url(#esfera-durazno)" />
      </>
    ) : null}
    <text
      y={38}
      textAnchor="middle"
      fontFamily={FRAUNCES}
      fontWeight={600}
      fontSize={108}
      fill={C.tinta}
    >
      {i + 1}
    </text>
  </>
);

/** Las tres opciones compiten, ninguna gana: la línea termina en pregunta. */
export const Veredicto: React.FC = () => {
  const t = useSegundos();
  const abre = tramo(t, 0, 0.8);
  const posa = tramo(t, 2.25, 3.0);
  // El giro frena de a poco, como una ruleta que no se decide.
  const angulo = 9.5 * tramo(t, 0.3, 3, LLEGADA) + Math.PI / 2;
  const bolas = OPCIONES.map((o, i) => {
    const a = angulo + (i * Math.PI * 2) / 3;
    const cerca = Math.sin(a);
    const turno = Math.sin(t * 2.6 - i * 1.15);
    return {
      i,
      cerca: mezclar(cerca, 0, posa),
      x: mezclar(540 + Math.cos(a) * 320, o.x, posa),
      y: mezclar(1000 + cerca * 120, 1410 - Math.max(0, turno) * 26, posa),
      s: mezclar(1.25 + cerca * 0.45, 1 + Math.max(0, turno) * 0.1, posa),
    };
  }).sort((a, b) => a.cerca - b.cerca);
  return (
    <Lienzo>
      <clipPath id="mancha-manteca">
        <path
          d={mancha(1500 * abre, "final", t, 9)}
          transform="translate(540 1000)"
        />
      </clipPath>
      <g clipPath="url(#mancha-manteca)">
        <rect width={1080} height={1920} fill={C.manteca} />
        {[
          { x: 30, y: 160, r: 280, c: C.durazno },
          { x: 1060, y: 1000, r: 260, c: C.menta },
          { x: 60, y: 1800, r: 340, c: C.lavanda },
        ].map((m, i) => (
          <path
            key={i}
            d={mancha(m.r, `v-${i}`, t)}
            fill={m.c}
            opacity={0.75}
            transform={`translate(${m.x + Math.sin(t + i) * 24} ${m.y + Math.cos(t + i) * 24}) scale(${tramo(t, 0.3, 1.2 + i * 0.1, LLEGADA)})`}
          />
        ))}
        <ellipse
          cx={540}
          cy={1150}
          rx={400}
          ry={54}
          fill="url(#sombra)"
          opacity={(1 - posa) * 0.6 * abre}
        />
        <Trazo d={PREGUNTA} p={tramo(t, 2.5, 3.3)} ancho={64} />
        <circle
          cx={540}
          cy={1192}
          r={41 * tramo(t, 3.25, 3.65, REBOTE)}
          fill={C.coral}
        />
        {bolas.map((b) => (
          <g
            key={b.i}
            transform={`translate(${b.x} ${b.y}) scale(${b.s * tramo(t, 0.3 + b.i * 0.08, 0.9 + b.i * 0.08, REBOTE)})`}
          >
            <Opcion i={b.i} />
          </g>
        ))}
        <Renglon t={t} y={330} tam={118} entra={0.45}>
          Mi veredicto:
        </Renglon>
        <Renglon t={t} y={490} tam={150} entra={1.25}>
          la mejor es…
        </Renglon>
        <Renglon t={t} y={1650} tam={92} entra={3.35}>
          ¿Vos cuál elegís?
        </Renglon>
      </g>
    </Lienzo>
  );
};
