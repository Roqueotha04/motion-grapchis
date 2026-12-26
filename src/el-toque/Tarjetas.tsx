import type { PropsElToque } from "./esquema";
import { LLEGADA, tramo } from "./movimiento";

const TINTA = "#15122b";
const GRIS = "#6d6a86";

const blanca: React.CSSProperties = {
  width: "100%",
  height: "100%",
  boxSizing: "border-box",
  background: "white",
  borderRadius: 34,
  color: TINTA,
  boxShadow: "0 24px 60px rgba(20, 12, 60, 0.16)",
};

export const Saludo: React.FC<{ marca: PropsElToque }> = ({ marca }) => (
  <div
    style={{
      ...blanca,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 14px 0 30px",
      fontSize: 32,
      fontWeight: 600,
    }}
  >
    {marca.saludo}
    <div
      style={{
        width: 58,
        height: 58,
        borderRadius: "50%",
        background: `linear-gradient(145deg, ${marca.colorSecundario}, ${marca.colorPrimario})`,
      }}
    />
  </div>
);

export const Ventas: React.FC<{ t: number; marca: PropsElToque }> = ({
  t,
  marca,
}) => {
  const valor = Math.round(marca.ventas * tramo(t, 4.5, 5.65, LLEGADA));
  return (
    <div
      style={{
        ...blanca,
        color: "white",
        background: `linear-gradient(135deg, ${marca.colorPrimario}, ${marca.colorSecundario})`,
        padding: "36px 36px",
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 600 }}>Ventas de hoy</div>
      <div
        style={{
          fontSize: 92,
          fontWeight: 800,
          letterSpacing: -4,
          marginTop: 28,
          whiteSpace: "nowrap",
        }}
      >
        {marca.moneda}
        {valor.toLocaleString("es-AR")}
      </div>
    </div>
  );
};

export const Variacion: React.FC<{ marca: PropsElToque }> = ({ marca }) => (
  <div
    style={{
      ...blanca,
      borderRadius: 40,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 28,
      fontWeight: 800,
      color: "#0b7a55",
    }}
  >
    {marca.variacion}
  </div>
);

export const Grafico: React.FC<{ t: number; marca: PropsElToque }> = ({
  t,
  marca,
}) => {
  const linea =
    "M0 122 C40 122 44 84 78 84 C112 84 118 108 156 104 C196 100 200 52 236 54 C272 56 282 78 314 70 C352 60 360 12 400 12 C424 12 440 6 456 4";
  const trazo = tramo(t, 5.45, 6.2);
  return (
    <div style={{ ...blanca, padding: "30px 36px" }}>
      <div style={{ fontSize: 30, fontWeight: 600 }}>Esta semana</div>
      <svg
        width={456}
        height={150}
        viewBox="0 0 456 150"
        style={{ overflow: "visible", marginTop: 24, display: "block" }}
      >
        <defs>
          <linearGradient id="relleno-grafico" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0"
              stopColor={marca.colorPrimario}
              stopOpacity={0.4}
            />
            <stop offset="1" stopColor={marca.colorPrimario} stopOpacity={0} />
          </linearGradient>
          <clipPath id="recorte-grafico">
            <rect x={0} y={-20} width={456 * trazo} height={190} />
          </clipPath>
        </defs>
        {[4, 63, 122].map((y) => (
          <line
            key={y}
            x1={0}
            x2={456}
            y1={y}
            y2={y}
            stroke="#e8e7f2"
            strokeWidth={2}
          />
        ))}
        <path
          d={`${linea} L456 150 L0 150 Z`}
          fill="url(#relleno-grafico)"
          clipPath="url(#recorte-grafico)"
        />
        <path
          d={linea}
          pathLength={1}
          fill="none"
          stroke={marca.colorPrimario}
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray="1 2"
          strokeDashoffset={1 - trazo}
          opacity={trazo > 0.001 ? 1 : 0}
        />
        <circle
          cx={456}
          cy={4}
          r={13 * tramo(t, 6.1, 6.35, LLEGADA)}
          fill="white"
          stroke={marca.colorSecundario}
          strokeWidth={7}
          opacity={t > 6.1 ? 1 : 0}
        />
      </svg>
    </div>
  );
};

const DIBUJOS = [
  // taza, bolso, planta
  "M5 8h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2 2 0 0 1 0 5h-2M8 3v2M12 3v2",
  "M5 9h14l1 11H4zM8.500 9V7a3.500 3.500 0 0 1 7 0v2",
  "M8 15h8l-1 6H9zM12 15V8M12 10C7 10 6 7 6 4c4 0 6 2 6 6M12 8c0-3 2-5 6-5c0 4-2 6-6 6",
];
const FONDOS = ["#ffe3d1", "#ddd8ff", "#cff3e4"];
const TRAZOS = ["#c2501f", "#5638d6", "#0d7a58"];

export const DibujoProducto: React.FC<{ indice: number; tam: number }> = ({
  indice,
  tam,
}) => (
  <div
    style={{
      width: tam,
      height: tam,
      borderRadius: tam * 0.28,
      background: FONDOS[indice % 3],
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
  >
    <svg viewBox="0 0 24 24" width={tam * 0.62} height={tam * 0.62}>
      <path
        d={DIBUJOS[indice % 3]}
        fill="none"
        stroke={TRAZOS[indice % 3]}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

export const Producto: React.FC<{
  indice: number;
  producto: PropsElToque["productos"][number];
}> = ({ indice, producto }) => (
  <div
    style={{
      ...blanca,
      display: "flex",
      alignItems: "center",
      gap: 20,
      padding: "0 28px 0 16px",
    }}
  >
    <DibujoProducto indice={indice} tam={78} />
    <div style={{ flex: 1, whiteSpace: "nowrap" }}>
      <div style={{ fontSize: 27, fontWeight: 600 }}>{producto.nombre}</div>
      <div style={{ fontSize: 21, color: GRIS, marginTop: 4 }}>
        {producto.detalle}
      </div>
    </div>
    <div style={{ fontSize: 28, fontWeight: 800 }}>{producto.precio}</div>
  </div>
);

export const Menu: React.FC<{ marca: PropsElToque }> = ({ marca }) => (
  <div
    style={{
      ...blanca,
      borderRadius: 48,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-around",
      padding: "0 20px",
    }}
  >
    {[
      "M4 11l8-7l8 7v9h-5v-6H9v6H4z",
      "M5 20V11M12 20V4M19 20v-6",
      "M4 8l8-4l8 4v8l-8 4l-8-4zM4 8l8 4l8-4M12 12v8",
      "M12 4a4 4 0 1 0 0 8a4 4 0 0 0 0-8M4 21c0-4 3-6 8-6s8 2 8 6",
    ].map((d, i) => (
      <svg key={d} viewBox="0 0 24 24" width={42} height={42}>
        <path
          d={d}
          fill="none"
          stroke={i === 0 ? marca.colorPrimario : "#8e8ba6"}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ))}
  </div>
);
