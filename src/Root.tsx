import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { Biblioteca } from "./shotcraft/Biblioteca";
import { CiudadDePapel } from "./ciudad-de-papel/CiudadDePapel";
import { esquemaCiudad } from "./ciudad-de-papel/esquema";
import { ElToque } from "./el-toque/ElToque";
import { esquemaElToque } from "./el-toque/esquema";
import { TresFormas } from "./tres-formas/TresFormas";
import { FPS, INICIO } from "./tres-formas/tiempo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TresFormas"
        component={TresFormas}
        durationInFrames={INICIO.fin * FPS}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="ElToque"
        component={ElToque}
        schema={esquemaElToque}
        durationInFrames={600}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{
          nombre: "TuApp",
          logo: "",
          frase1: "Todo tu negocio.",
          frase2: "En un toque.",
          colorPrimario: "#7c4dff",
          colorSecundario: "#2f7bff",
          colorFondo: "#07060d",
          saludo: "¡Buen día!",
          moneda: "$",
          ventas: 12480,
          variacion: "+24%",
          productos: [
            { nombre: "Taza Alba", detalle: "38 en stock", precio: "$90" },
            { nombre: "Bolso Lino", detalle: "12 en stock", precio: "$240" },
            { nombre: "Planta Oli", detalle: "25 en stock", precio: "$130" },
          ],
        }}
      />
      <Composition
        id="CiudadDePapel"
        component={CiudadDePapel}
        schema={esquemaCiudad}
        durationInFrames={600}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{
          marca: "Estudio Ve",
          frase: "Todo lo grande empieza chico.",
          semilla: "ve-1",
          colorPapel: "#f6ebda",
          colorTerracota: "#d9603b",
          colorMostaza: "#ebae3f",
          colorVerde: "#2f5d50",
          colorNoche: "#1f2a44",
          colorLuz: "#ffc96b",
        }}
      />
      <MyComposition />
      <Biblioteca />
    </>
  );
};
