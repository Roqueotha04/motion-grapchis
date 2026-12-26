import { FRAUNCES, Lienzo, Renglon, SORA, Trazo, mancha } from "./comun";
import { C } from "./paleta";
import { LLEGADA, REBOTE, SUAVE, mezclar, tramo, useSegundos } from "./tiempo";

const RULO =
  "M-60 1250 C160 1250 250 930 480 860 C720 790 860 960 770 1120 C690 1260 450 1230 440 1050 C430 850 760 760 1140 900";

const MANCHAS = [
  { x: 60, y: 130, r: 330, color: C.lavanda },
  { x: 1040, y: 520, r: 270, color: C.menta },
  { x: 40, y: 1650, r: 330, color: C.durazno },
  { x: 990, y: 1780, r: 400, color: C.manteca },
];

const PUNTOS = [
  { x: 220, color: C.lavanda },
  { x: 540, color: C.menta },
  { x: 860, color: C.durazno },
];
const Y = 1060;

/** Formas orgánicas planas. Termina con la cámara entrando en el punto lavanda. */
export const Gancho: React.FC = () => {
  const t = useSegundos();
  const zoom = tramo(t, 4.15, 5, SUAVE);
  const escala = Math.exp(zoom * Math.log(13));
  const cx = mezclar(540, PUNTOS[0].x, tramo(t, 4.1, 4.75));
  const cy = mezclar(960, Y, tramo(t, 4.1, 4.75));
  return (
    <Lienzo>
      <rect width={1080} height={1920} fill={C.crema} />
      <g
        transform={`translate(540 960) scale(${escala}) translate(${-cx} ${-cy})`}
      >
        {MANCHAS.map((m, i) => (
          <path
            key={i}
            d={mancha(m.r, `gancho-${i}`, t)}
            fill={m.color}
            transform={`translate(${m.x + Math.sin(t + i) * 22} ${m.y + Math.cos(t * 0.8 + i) * 26}) rotate(${t * 7}) scale(${tramo(t, i * 0.1 - 0.5, 0.9 + i * 0.1, LLEGADA)})`}
          />
        ))}
        <Trazo
          d={RULO}
          p={tramo(t, 0.1, 1.8)}
          desde={tramo(t, 2.1, 2.9)}
          ancho={26}
        />
        <Renglon t={t} y={440} tam={156} entra={0.3} sale={2.2}>
          Probé todas
        </Renglon>
        <Renglon t={t} y={600} tam={156} entra={0.45} sale={2.25}>
          las formas
        </Renglon>
        <Renglon t={t} y={1450} tam={58} entra={0.95} sale={2.2} fuente={SORA}>
          de crear motion graphics
        </Renglon>
        <Renglon t={t} y={1530} tam={58} entra={1.05} sale={2.25} fuente={SORA}>
          con Claude
        </Renglon>
        <Renglon t={t} y={500} tam={230} entra={2.55}>
          Las 3
        </Renglon>
        <Renglon t={t} y={680} tam={138} entra={2.7}>
          más poderosas
        </Renglon>
        {PUNTOS.map((p, i) => {
          const e = tramo(t, 2.65 + i * 0.16, 3.25 + i * 0.16, REBOTE);
          const salto = Math.sin(t * 3 + i * 1.1) * 14 * (1 - zoom);
          return (
            <g key={i} transform={`translate(${p.x} ${Y + salto}) scale(${e})`}>
              <circle r={138} fill={C.crema} />
              <circle r={128} fill={p.color} />
              <text
                y={48}
                textAnchor="middle"
                fontFamily={FRAUNCES}
                fontWeight={600}
                fontSize={136}
                fill={C.tinta}
                opacity={i === 0 ? 1 - tramo(t, 4.2, 4.6) : 1}
              >
                {i + 1}
              </text>
            </g>
          );
        })}
      </g>
    </Lienzo>
  );
};
