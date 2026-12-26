import { loadFont } from "@remotion/google-fonts/Sora";
import {
  AbsoluteFill,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Celular } from "./Celular";
import { Marca } from "./Marca";
import {
  DibujoProducto,
  Grafico,
  Menu,
  Producto,
  Saludo,
  Variacion,
  Ventas,
} from "./Tarjetas";
import type { PropsElToque } from "./esquema";
import {
  ABSORBER,
  ENTRADA,
  EXPLOTADO,
  ICONO,
  LLEGADA,
  PERSPECTIVA,
  REBOTE,
  SUAVE,
  type Vec3,
  camaraEn,
  mezclar,
  profundidad,
  tramo,
  transformCamara,
} from "./movimiento";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "800"],
  subsets: ["latin", "latin-ext"],
});

const ESTALLIDO = 8.5;
const QUIETO = 9.2;

type Camara = ReturnType<typeof camaraEn>;

/** Una capa de la app: nace en la pantalla, sale flotando y es absorbida. */
const Pieza: React.FC<{
  t: number;
  camara: Camara;
  orden: number;
  casa: Vec3;
  afuera: Vec3;
  giro: number;
  ancho: number;
  alto: number;
  children: React.ReactNode;
}> = ({ t, camara, orden, casa, afuera, giro, ancho, alto, children }) => {
  const entra = tramo(t, 2.8 + orden * 0.07, 3.45 + orden * 0.07, LLEGADA);
  const sale = tramo(t, 3.95 + orden * 0.05, 4.75 + orden * 0.05);
  const absorbe = tramo(t, 7.2 + orden * 0.04, 8.05 + orden * 0.04, ABSORBER);
  if (entra <= 0 || absorbe >= 1) return null;

  const flota = sale * Math.sin(t * 2 + orden * 1.7) * 12;
  const x = mezclar(casa[0], afuera[0], sale);
  const y = mezclar(casa[1], afuera[1], sale) + flota + (1 - entra) * 130;
  const z = mezclar(casa[2], afuera[2], sale);

  const radio = Math.hypot(x, y) * (1 - absorbe);
  const angulo = Math.atan2(y, x) + absorbe * 4.2;
  const punto: Vec3 = [
    Math.cos(angulo) * radio,
    Math.sin(angulo) * radio,
    z * (1 - absorbe),
  ];

  const dof = tramo(t, 4.6, 5.1) - tramo(t, 6.9, 7.25);
  const lejos = Math.abs(profundidad(punto, camara) - camara.z);
  const desenfoque = Math.min(12, Math.max(0, lejos - 190) / 26) * dof;

  return (
    <div
      style={{
        position: "absolute",
        left: -ancho / 2,
        top: -alto / 2,
        width: ancho,
        height: alto,
        opacity: Math.min(1, entra * 1.6),
        filter: desenfoque > 0.3 ? `blur(${desenfoque}px)` : undefined,
        transform: `translate3d(${punto[0]}px, ${punto[1]}px, ${punto[2]}px) rotateY(${giro * sale * (1 - absorbe)}deg) rotateZ(${absorbe * 230}deg) scale(${(0.86 + 0.14 * entra) * (1 - absorbe * 0.97)})`,
      }}
    >
      {children}
    </div>
  );
};

/** Productos que atraviesan el cuadro y pasan rozando la cámara. */
const FUGACES: { x: number; y: number; giro: number }[] = [
  { x: -430, y: 120, giro: 24 },
  { x: 420, y: 330, giro: -28 },
  { x: -390, y: 1010, giro: 20 },
  { x: 440, y: 900, giro: -18 },
  { x: -470, y: 620, giro: 30 },
];

const Fugaz: React.FC<{ t: number; camara: Camara; indice: number }> = ({
  t,
  camara,
  indice,
}) => {
  const { x, y, giro } = FUGACES[indice];
  const inicio = 5.85 + indice * 0.13;
  const p = tramo(t, inicio, inicio + 0.95, (n) => 0.35 * n + 0.65 * n * n);
  if (p <= 0 || p >= 1) return null;
  const punto: Vec3 = [x, y, mezclar(-700, 1650, p)];
  const prof = profundidad(punto, camara);
  if (prof > PERSPECTIVA - 180) return null;
  const desenfoque = Math.min(
    16,
    Math.max(0, Math.abs(prof - camara.z) - 150) / 40,
  );
  const opacidad =
    Math.min(1, p * 5) *
    interpolate(prof, [1000, PERSPECTIVA - 180], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  return (
    <div
      style={{
        position: "absolute",
        left: -95,
        top: -95,
        opacity: opacidad,
        filter: `blur(${desenfoque}px)`,
        transform: `translate3d(${punto[0]}px, ${punto[1]}px, ${punto[2]}px) rotateY(${giro}deg) rotateZ(${mezclar(-giro, giro, p)}deg)`,
      }}
    >
      <DibujoProducto indice={indice} tam={190} />
    </div>
  );
};

const Dedo: React.FC<{ t: number; marca: PropsElToque }> = ({ t, marca }) => {
  const posicion = (s: number): Vec3 => {
    const p = tramo(s, 1.35, 2.12);
    const arco = Math.sin(p * Math.PI);
    return [
      mezclar(430, ICONO[0], p) + arco * 90,
      mezclar(760, ICONO[1] + 8, p),
      mezclar(420, 26, p),
    ];
  };
  const visible = tramo(t, 1.35, 1.6) - tramo(t, 2.35, 2.6);
  const presion = tramo(t, 2.02, 2.16) - tramo(t, 2.3, 2.5);
  return (
    <>
      {visible > 0 &&
        new Array(9).fill(0).map((_, i) => {
          const [x, y, z] = posicion(t - i * 0.022);
          const tam = 74 - i * 5;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: -tam / 2,
                top: -tam / 2,
                width: tam,
                height: tam,
                borderRadius: "50%",
                opacity: visible * (i === 0 ? 1 : 0.28 - i * 0.028),
                background:
                  "radial-gradient(circle, white 0%, rgba(255,255,255,0.75) 32%, rgba(255,255,255,0.15) 62%, transparent 70%)",
                boxShadow:
                  i === 0
                    ? `0 0 60px 14px ${marca.colorSecundario}`
                    : undefined,
                transform: `translate3d(${x}px, ${y}px, ${z - i * 0.5}px) scale(${1 - presion * 0.3})`,
              }}
            />
          );
        })}
      {[0, 0.09, 0.18].map((retraso, i) => {
        const p = tramo(t, 2.12 + retraso, 2.8 + retraso, LLEGADA);
        if (p <= 0 || p >= 1) return null;
        const tam = 100 + p * (440 - i * 70);
        return (
          <div
            key={retraso}
            style={{
              position: "absolute",
              left: -tam / 2,
              top: -tam / 2,
              width: tam,
              height: tam,
              boxSizing: "border-box",
              borderRadius: "50%",
              border: `${mezclar(9, 1, p)}px solid white`,
              opacity: (1 - p) * 0.85,
              transform: `translate3d(${ICONO[0]}px, ${ICONO[1]}px, ${8 + i}px)`,
            }}
          />
        );
      })}
    </>
  );
};

const Fondo: React.FC<{ t: number; marca: PropsElToque }> = ({ t, marca }) => {
  // El tiempo del fondo se detiene junto con el cierre.
  const s = t < 8 ? t : 8 + (QUIETO - 8) * 0.5 * tramo(t, 8, QUIETO, LLEGADA);
  const pulso =
    tramo(t, ESTALLIDO, 8.6, LLEGADA) - 0.6 * tramo(t, 8.6, QUIETO, SUAVE);
  const luz = (
    x: number,
    y: number,
    color: string,
    tam: number,
    op: number,
  ) => (
    <div
      style={{
        position: "absolute",
        left: x - tam / 2,
        top: y - tam / 2,
        width: tam,
        height: tam,
        opacity: op,
        background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
      }}
    />
  );
  return (
    <AbsoluteFill style={{ backgroundColor: marca.colorFondo }}>
      {luz(
        300 + Math.sin(s * 0.7) * 220,
        560 + Math.cos(s * 0.5) * 240,
        marca.colorPrimario,
        1700,
        0.34 + pulso * 0.25,
      )}
      {luz(
        820 + Math.cos(s * 0.6) * 200,
        1400 + Math.sin(s * 0.8) * 220,
        marca.colorSecundario,
        1600,
        0.26 + pulso * 0.2,
      )}
    </AbsoluteFill>
  );
};

const Polvo: React.FC<{ t: number; camara: Camara }> = ({ t, camara }) => {
  const opacidad = tramo(t, 0, 0.8) * (1 - tramo(t, 7.3, 8.2));
  if (opacidad <= 0) return null;
  return (
    <svg
      width={1080}
      height={1920}
      style={{ position: "absolute", opacity: opacidad }}
    >
      {new Array(46).fill(0).map((_, i) => {
        const cerca = 0.3 + random(`c${i}`) * 0.9;
        const x =
          random(`x${i}`) * 1400 -
          camara.ry * 7 * cerca -
          camara.foco[0] * 0.3 * cerca;
        const y =
          random(`y${i}`) * 2200 -
          t * 34 * cerca -
          camara.foco[1] * 0.35 * cerca;
        return (
          <circle
            key={i}
            cx={(((x % 1400) + 1400) % 1400) - 160}
            cy={(((y % 2200) + 2200) % 2200) - 140}
            r={1.5 + cerca * 2.6}
            fill="white"
            opacity={0.12 + cerca * 0.28}
          />
        );
      })}
    </svg>
  );
};

/** Chispas en espiral hacia el centro, punto de luz y estallido. */
const Energia: React.FC<{ t: number; marca: PropsElToque }> = ({
  t,
  marca,
}) => {
  if (t < 7.1 || t >= QUIETO) return null;
  const crece = tramo(t, 7.5, 8.3);
  const contrae = tramo(t, 8.3, ESTALLIDO);
  const nucleo =
    34 * crece * (1 - contrae * 0.6) * (1 + Math.sin(t * 40) * 0.05);
  const colores = ["#ffffff", marca.colorPrimario, marca.colorSecundario];
  const destello = tramo(t, 8.46, 8.52) * (1 - tramo(t, 8.52, 8.95, LLEGADA));
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="-540 -960 1080 1920">
        {t < ESTALLIDO &&
          new Array(80).fill(0).map((_, i) => {
            const inicio = 7.15 + random(`i${i}`) * 0.75;
            const punto = (s: number) => {
              const p = tramo(s, inicio, inicio + 0.6, ABSORBER);
              const r = (520 + random(`r${i}`) * 560) * (1 - p);
              const a = random(`a${i}`) * Math.PI * 2 + p * 3.6;
              return [Math.cos(a) * r, Math.sin(a) * r, p];
            };
            const [x, y, p] = punto(t);
            const [x0, y0] = punto(t - 0.035);
            if (p <= 0 || p >= 1) return null;
            return (
              <line
                key={i}
                x1={x0}
                y1={y0}
                x2={x}
                y2={y}
                stroke={colores[i % 3]}
                strokeWidth={2 + random(`g${i}`) * 4}
                strokeLinecap="round"
                opacity={Math.min(1, p * 6)}
              />
            );
          })}
        {t >= ESTALLIDO &&
          new Array(90).fill(0).map((_, i) => {
            const fin = 8.95 + random(`f${i}`) * 0.24;
            const p = tramo(t, ESTALLIDO, fin, LLEGADA);
            const p0 = tramo(t - 0.03, ESTALLIDO, fin, LLEGADA);
            const a = random(`b${i}`) * Math.PI * 2;
            const r = 260 + random(`d${i}`) * 900;
            return (
              <line
                key={i}
                x1={Math.cos(a) * r * p0}
                y1={Math.sin(a) * r * p0}
                x2={Math.cos(a) * r * p}
                y2={Math.sin(a) * r * p}
                stroke={colores[i % 3]}
                strokeWidth={2 + random(`h${i}`) * 5}
                strokeLinecap="round"
                opacity={1 - tramo(t, 8.7, fin)}
              />
            );
          })}
        {[0, 0.07].map((retraso) => {
          const p = tramo(t, ESTALLIDO + retraso, 9.1 + retraso, LLEGADA);
          return p > 0 && p < 1 ? (
            <circle
              key={retraso}
              r={p * (1150 - retraso * 4000)}
              fill="none"
              stroke={retraso ? marca.colorSecundario : "white"}
              strokeWidth={mezclar(26, 1, p)}
              opacity={(1 - p) * 0.9}
            />
          ) : null;
        })}
      </svg>
      {t < ESTALLIDO && (
        <div
          style={{
            position: "absolute",
            left: 540 - nucleo,
            top: 960 - nucleo,
            width: nucleo * 2,
            height: nucleo * 2,
            borderRadius: "50%",
            background: "white",
            boxShadow: `0 0 ${nucleo * 2}px ${nucleo}px ${marca.colorPrimario}, 0 0 ${nucleo * 6}px ${nucleo * 2.4}px ${marca.colorSecundario}`,
          }}
        />
      )}
      <AbsoluteFill
        style={{
          opacity: destello,
          background: `radial-gradient(circle, white 0%, white 18%, ${marca.colorPrimario} 62%, ${marca.colorSecundario} 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};

const Linea: React.FC<{
  t: number;
  inicio: number;
  tam: number;
  peso: number;
  children: React.ReactNode;
}> = ({ t, inicio, tam, peso, children }) => (
  <div style={{ overflow: "hidden", padding: "0.06em 0 0.2em" }}>
    <div
      style={{
        fontSize: tam,
        fontWeight: peso,
        lineHeight: 1.1,
        letterSpacing: "-0.035em",
        whiteSpace: "nowrap",
        translate: `0px ${(1 - tramo(t, inicio, inicio + 0.45, LLEGADA)) * 135}%`,
      }}
    >
      {children}
    </div>
  </div>
);

const Cierre: React.FC<{ t: number; marca: PropsElToque }> = ({ t, marca }) => {
  if (t < ESTALLIDO) return null;
  const nace = tramo(t, ESTALLIDO, 9.1, REBOTE);
  const sube = tramo(t, 8.52, 8.95);
  // Ajusta el tamaño para que un nombre o una frase larga no se corte.
  const ajustar = (texto: string, maximo: number) =>
    Math.min(maximo, 900 / (Math.max(1, texto.length) * 0.62));
  const tamFrase = Math.min(
    ajustar(marca.frase1, 92),
    ajustar(marca.frase2, 92),
  );
  return (
    <AbsoluteFill style={{ color: "white", textAlign: "center" }}>
      <div
        style={{
          position: "absolute",
          left: 540 - 150,
          top: mezclar(960, 690, sube) - 150,
          width: 300,
          height: 300,
          borderRadius: 84,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(145deg, ${marca.colorPrimario}, ${marca.colorSecundario})`,
          boxShadow: `0 40px 140px ${marca.colorPrimario}`,
          scale: String(nace),
          rotate: `${(1 - nace) * -120}deg`,
        }}
      >
        <Marca tam={190} color="white" logo={marca.logo} />
      </div>
      <div style={{ position: "absolute", top: 890, width: "100%" }}>
        <Linea t={t} inicio={8.7} tam={ajustar(marca.nombre, 128)} peso={800}>
          {marca.nombre}
        </Linea>
      </div>
      <div style={{ position: "absolute", top: 1130, width: "100%" }}>
        <Linea t={t} inicio={8.73} tam={tamFrase} peso={600}>
          {marca.frase1}
        </Linea>
        <Linea t={t} inicio={8.75} tam={tamFrase} peso={600}>
          {marca.frase2}
        </Linea>
      </div>
    </AbsoluteFill>
  );
};

export const ElToque: React.FC<PropsElToque> = (marca) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const camara = camaraEn(t);
  const entrada = 1 - tramo(t, 0, 1.45, ENTRADA);
  const celularAbsorbe = tramo(t, 7.3, 8.3, ABSORBER);
  const comun = { t, camara };

  return (
    <AbsoluteFill style={{ fontFamily, overflow: "hidden" }}>
      <Fondo t={t} marca={marca} />
      <Polvo t={t} camara={camara} />
      <AbsoluteFill style={{ perspective: PERSPECTIVA }}>
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 960,
            transformStyle: "preserve-3d",
            transform: `translateY(${entrada * 1750}px) ${transformCamara(camara)}`,
          }}
        >
          {celularAbsorbe < 1 && (
            <div
              style={{
                position: "absolute",
                transformStyle: "preserve-3d",
                transform: `rotateZ(${celularAbsorbe * 260}deg) scale3d(${1 - celularAbsorbe * 0.98}, ${1 - celularAbsorbe * 0.98}, ${1 - celularAbsorbe * 0.98})`,
              }}
            >
              <Celular t={t} giroY={camara.ry} marca={marca} />
            </div>
          )}
          <Dedo t={t} marca={marca} />
          <Pieza
            {...comun}
            orden={0}
            casa={[0, -516, 5]}
            afuera={EXPLOTADO.saludo}
            giro={-10}
            ancho={528}
            alto={84}
          >
            <Saludo marca={marca} />
          </Pieza>
          <Pieza
            {...comun}
            orden={1}
            casa={[0, -333, 6]}
            afuera={EXPLOTADO.ventas}
            giro={6}
            ancho={528}
            alto={250}
          >
            <Ventas t={t} marca={marca} />
          </Pieza>
          <Pieza
            {...comun}
            orden={2}
            casa={[176, -412, 12]}
            afuera={EXPLOTADO.variacion}
            giro={6}
            ancho={134}
            alto={56}
          >
            <Variacion marca={marca} />
          </Pieza>
          <Pieza
            {...comun}
            orden={3}
            casa={[0, -42, 7]}
            afuera={EXPLOTADO.grafico}
            giro={-8}
            ancho={528}
            alto={300}
          >
            <Grafico t={t} marca={marca} />
          </Pieza>
          <Pieza
            {...comun}
            orden={4}
            casa={[0, 178, 8]}
            afuera={EXPLOTADO.producto1}
            giro={10}
            ancho={528}
            alto={108}
          >
            <Producto indice={0} producto={marca.productos[0]} />
          </Pieza>
          <Pieza
            {...comun}
            orden={5}
            casa={[0, 302, 8]}
            afuera={EXPLOTADO.producto2}
            giro={-10}
            ancho={528}
            alto={108}
          >
            <Producto indice={1} producto={marca.productos[1]} />
          </Pieza>
          <Pieza
            {...comun}
            orden={6}
            casa={[0, 426, 8]}
            afuera={EXPLOTADO.producto3}
            giro={8}
            ancho={528}
            alto={108}
          >
            <Producto indice={2} producto={marca.productos[2]} />
          </Pieza>
          <Pieza
            {...comun}
            orden={7}
            casa={[0, 558, 10]}
            afuera={EXPLOTADO.menu}
            giro={-6}
            ancho={528}
            alto={96}
          >
            <Menu marca={marca} />
          </Pieza>
          {FUGACES.map((_, i) => (
            <Fugaz key={i} {...comun} indice={i} />
          ))}
        </div>
      </AbsoluteFill>
      <Energia t={t} marca={marca} />
      <Cierre t={t} marca={marca} />
    </AbsoluteFill>
  );
};
