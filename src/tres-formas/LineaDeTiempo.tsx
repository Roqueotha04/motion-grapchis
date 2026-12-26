import { random } from "remotion";
import {
  FRAUNCES,
  Lienzo,
  Moneda,
  type Punto,
  Renglon,
  Trazo,
  curva,
  estrella,
} from "./comun";
import { C } from "./paleta";
import { HITOS, LLEGADA, REBOTE, mezclar, tramo, useSegundos } from "./tiempo";

const PASO = 900;
const EJE = 1000;
const ALEJA = 5.45;
const PASTELES = [C.lavanda, C.menta, C.durazno, C.manteca];

const trazoTinta = {
  fill: "none",
  stroke: C.tinta,
  strokeWidth: 9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const Probar: React.FC<{ s: number }> = ({ s }) => (
  <>
    {[C.lavanda, C.menta, C.durazno].map((c, i) => (
      <g
        key={i}
        transform={`translate(${(i - 1) * 190} ${i === 1 ? -30 : 20}) scale(${tramo(s, i * 0.1, 0.45 + i * 0.1, REBOTE)})`}
      >
        <circle r={86} fill={c} />
        <Trazo
          d="M-34 4 L-8 30 L38 -26"
          p={tramo(s, 0.35 + i * 0.12, 0.65 + i * 0.12)}
          color={C.tinta}
          ancho={14}
        />
      </g>
    ))}
  </>
);

const Estudiar: React.FC<{ s: number }> = ({ s }) => {
  const abre = tramo(s, 0, 0.6, REBOTE);
  return (
    <g transform={`scale(${tramo(s, 0, 0.4, REBOTE)})`}>
      {[-1, 1].map((k) => (
        <g key={k} transform={`scale(${k * abre} 1)`}>
          <path
            d="M0 -90 C60 -140 150 -140 230 -110 L230 100 C150 70 60 70 0 120Z"
            fill={k < 0 ? C.lavanda : C.manteca}
          />
          {[0, 1, 2].map((i) => (
            <Trazo
              key={i}
              d={`M44 ${-66 + i * 48} C90 ${-92 + i * 48} 140 ${-92 + i * 48} 190 ${-78 + i * 48}`}
              p={tramo(s, 0.35 + i * 0.12, 0.8 + i * 0.12)}
              color={C.tinta}
              ancho={9}
            />
          ))}
        </g>
      ))}
    </g>
  );
};

const Prompts: React.FC<{ s: number }> = ({ s }) => {
  // El garabato se ordena hasta quedar en renglones limpios.
  const orden = tramo(s, 0.3, 1);
  return (
    <g transform={`scale(${tramo(s, 0, 0.45, REBOTE)})`}>
      <path
        d="M-250 -140 H250 Q290 -140 290 -100 V70 Q290 110 250 110 H-130 L-190 165 V110 H-250 Q-290 110 -290 70 V-100 Q-290 -140 -250 -140Z"
        fill={C.menta}
      />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          {...trazoTinta}
          strokeWidth={13}
          stroke={i === 1 ? C.coral : C.tinta}
          d={curva(
            Array.from({ length: 15 }, (_, k): Punto => {
              const u = k / 14;
              const caos = 1 - orden;
              return [
                -225 +
                  u * [440, 360, 270][i] +
                  (random(`px${i}${k}`) - 0.5) * 130 * caos,
                -80 + i * 65 + (random(`py${i}${k}`) - 0.5) * 120 * caos,
              ];
            }),
          )}
        />
      ))}
    </g>
  );
};

/** Miniaturas del mural; las dos primeras evocan "El Toque" y "Ciudad de Papel". */
const Mini: React.FC<{ tipo: number; color: string }> = ({ tipo, color }) => {
  switch (tipo % 9) {
    case 0:
      return (
        <>
          <rect
            x={-56}
            y={-104}
            width={112}
            height={208}
            rx={26}
            fill={C.tinta}
          />
          <rect
            x={-45}
            y={-92}
            width={90}
            height={184}
            rx={17}
            fill={C.crema}
          />
          <rect x={-32} y={-62} width={64} height={46} rx={10} fill={color} />
          <rect x={-32} y={0} width={64} height={18} rx={9} fill={C.coral} />
          <rect x={-32} y={32} width={42} height={18} rx={9} fill={color} />
        </>
      );
    case 1:
      return (
        <>
          <rect x={-96} y={-30} width={62} height={124} fill={C.coral} />
          <rect x={-28} y={-98} width={62} height={192} fill={C.tinta} />
          <path d="M40 0 L72 -38 L104 0 V94 H40Z" fill="#7DBBA0" />
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={-12}
              y={-76 + i * 40}
              width={28}
              height={20}
              fill={C.manteca}
            />
          ))}
        </>
      );
    case 2:
      return (
        <path
          d="M-46 -72 L78 0 L-46 72Z"
          fill={C.tinta}
          stroke={C.tinta}
          strokeWidth={24}
          strokeLinejoin="round"
        />
      );
    case 3:
      return (
        <path
          d={estrella(94)}
          fill={C.coral}
          stroke={C.coral}
          strokeWidth={18}
          strokeLinejoin="round"
        />
      );
    case 4:
      return (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle
              key={i}
              r={42}
              cx={Math.cos(i * 1.2566) * 52}
              cy={Math.sin(i * 1.2566) * 52}
              fill={C.crema}
            />
          ))}
          <circle r={32} fill={C.coral} />
        </>
      );
    case 5:
      return (
        <>
          {[-48, 0, 48].map((y) => (
            <path
              key={y}
              {...trazoTinta}
              strokeWidth={14}
              d={`M-104 ${y} q26 -48 52 0 t52 0 t52 0 t52 0`}
            />
          ))}
        </>
      );
    case 6:
      return <Moneda r={90} />;
    case 7:
      return (
        <text
          y={46}
          textAnchor="middle"
          fontFamily={FRAUNCES}
          fontWeight={600}
          fontSize={150}
          fill={C.tinta}
        >
          Aa
        </text>
      );
    default:
      return <circle r={92} fill="url(#esfera-coral)" />;
  }
};

const Ficha: React.FC<{ tipo: number; color: string }> = ({ tipo, color }) => (
  <>
    <rect x={-185} y={-185} width={370} height={370} rx={64} fill={color} />
    <Mini tipo={tipo} color={PASTELES[(PASTELES.indexOf(color) + 1) % 4]} />
  </>
);

const Crear: React.FC<{ s: number }> = ({ s }) => (
  <>
    {[0, 1, 3].map((tipo, i) => (
      <g
        key={i}
        transform={`translate(${(i - 1) * 250} ${i === 1 ? -36 : 10}) rotate(${(i - 1) * 7}) scale(${0.62 * tramo(s, i * 0.13, 0.5 + i * 0.13, REBOTE)})`}
      >
        <Ficha tipo={tipo} color={PASTELES[i]} />
      </g>
    ))}
  </>
);

const ETAPAS = [
  { nombre: "Probar", Dibujo: Probar },
  { nombre: "Estudiar", Dibujo: Estudiar },
  { nombre: "Mejorar prompts", Dibujo: Prompts },
  { nombre: "Crear assets", Dibujo: Crear },
];

const FICHAS = [-3, -2, 1, 2, 3, 4, 5, 6].flatMap((fila) =>
  Array.from({ length: 9 }, (_, j) => ({
    x: 1350 + (j - 4) * 430,
    y: EJE + fila * 430 + (fila > 0 ? 60 : -30),
    tipo: j * 2 + fila * 5 + 90,
    color: PASTELES[(j + fila * 3 + 40) % 4],
  })),
);

/** Editorial: la línea ondulada recorre las etapas, se endereza y revela el mural. */
export const LineaDeTiempo: React.FC = () => {
  const t = useSegundos();
  const aleja = tramo(t, ALEJA, ALEJA + 1.15);
  const viaje = (adelanto: number) =>
    HITOS.slice(1).reduce(
      (x, h) => x + PASO * tramo(t, h - 0.9 - adelanto, h + 0.1 - adelanto),
      0,
    );
  const escala = Math.exp(aleja * Math.log(0.3));
  const camX = mezclar(viaje(0), 1350, aleja);
  const ejeY = mezclar(1080, 1130, aleja);
  const amplitud = 105 * (1 - tramo(t, ALEJA - 0.1, ALEJA + 0.8));
  const onda = (x: number) =>
    EJE + Math.sin((x / PASO) * Math.PI * 2) * amplitud;

  const desde = -800 - aleja * 1000;
  const hasta =
    mezclar(-800, 0, tramo(t, 0.4, 1)) +
    viaje(0.12) +
    tramo(t, ALEJA - 0.2, ALEJA + 0.9) * 2300;
  const n = Math.max(2, Math.ceil((hasta - desde) / 60));
  const eje = Array.from({ length: n + 1 }, (_, i): Punto => {
    const x = desde + ((hasta - desde) * i) / n;
    return [x, onda(x)];
  });

  const borde = mezclar(1260, -260, tramo(t, 0, 0.85));
  const rueda = tramo(t, 0, 0.95, LLEGADA);
  const guarda = tramo(t, 0.9, 1.25);

  return (
    <Lienzo>
      <clipPath id="barrido-crema">
        <path
          d={`M${borde} 0 C${borde + 170} 480 ${borde - 150} 900 ${borde} 1200 S${borde + 190} 1700 ${borde} 1920 L2000 1920 L2000 0Z`}
        />
      </clipPath>
      <g clipPath="url(#barrido-crema)">
        <rect width={1080} height={1920} fill={C.crema} />
        {/* Lomas de fondo: se mueven más lento que la línea y dan profundidad. */}
        {[C.lavanda, C.durazno, C.menta].map((color, i) => {
          const base = 1560 + i * 110 + aleja * 700;
          const corre = camX * (0.25 + i * 0.2);
          const cresta = Array.from({ length: 13 }, (_, k): Punto => {
            const x = -60 + k * 100;
            return [
              x,
              base + Math.sin((x + corre) * 0.0052 + i * 2.1) * (70 - i * 12),
            ];
          });
          return (
            <path
              key={i}
              d={`${curva(cresta)} L1140 2800 L-60 2800Z`}
              fill={color}
              opacity={0.8}
            />
          );
        })}
        <g
          transform={`translate(540 ${ejeY}) scale(${escala}) translate(${-camX} ${-EJE})`}
        >
          {t < ALEJA
            ? null
            : FICHAS.map((q, i) => {
                const lejos = Math.hypot(q.x - 1350, q.y - EJE) / 2800;
                const e = tramo(
                  t,
                  ALEJA + lejos * 0.65,
                  ALEJA + 0.55 + lejos * 0.65,
                  REBOTE,
                );
                return e === 0 ? null : (
                  <g
                    key={i}
                    transform={`translate(${q.x} ${q.y}) rotate(${(1 - e) * 40 + Math.sin(t * 2 + i) * 2.5}) scale(${e})`}
                  >
                    <Ficha tipo={q.tipo} color={q.color} />
                  </g>
                );
              })}
          {Array.from({ length: 45 }, (_, i) => {
            const x = -600 + i * 90;
            if (x > hasta || i % 10 === 0) return null;
            return (
              <path
                key={i}
                d={`M${x} ${onda(x) + 30} v${i % 5 ? 18 : 34}`}
                stroke={C.tinta}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={0.4}
              />
            );
          })}
          <path
            d={curva(eje)}
            fill="none"
            stroke={C.coral}
            strokeWidth={mezclar(22, 44, aleja)}
            strokeLinecap="round"
          />
          {ETAPAS.map(({ nombre, Dibujo }, i) => {
            const s = t - HITOS[i];
            if (s < 0) return null;
            return (
              <g key={nombre} transform={`translate(${i * PASO} ${EJE})`}>
                <g
                  transform={`translate(0 ${-310 + Math.sin(t * 2.4 + i) * 8}) scale(1.22)`}
                >
                  <Dibujo s={s} />
                </g>
                <circle r={50 * tramo(s, 0, 0.4, REBOTE)} fill={C.tinta} />
                <circle
                  r={24 * tramo(s, 0.08, 0.45, REBOTE)}
                  fill={C.manteca}
                />
                <Renglon t={s} x={0} y={196} tam={104} entra={0.05}>
                  {nombre}
                </Renglon>
              </g>
            );
          })}
        </g>
        <Renglon t={t} y={330} tam={118} entra={0.55} sale={ALEJA - 0.15}>
          Varias semanas
        </Renglon>
        <Renglon t={t} y={400} tam={156} entra={ALEJA + 0.72}>
          Montones
        </Renglon>
        <Renglon t={t} y={550} tam={156} entra={ALEJA + 0.84}>
          de assets
        </Renglon>
      </g>
      {guarda < 1 ? (
        <g
          transform={`translate(${mezclar(1220, 540, rueda)} ${1060 - Math.abs(Math.sin(rueda * Math.PI * 2)) * 60 * (1 - rueda)}) scale(${1 - guarda})`}
        >
          <Moneda r={104} rueda={(1 - rueda) * 420} />
        </g>
      ) : null}
    </Lienzo>
  );
};
