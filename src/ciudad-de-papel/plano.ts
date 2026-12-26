import { random } from "remotion";
import * as THREE from "three";
import type { PropsCiudad } from "./esquema";

// La "V": dos avenidas que nacen en el local. Todo el plano se ordena por
// ellas con coordenadas (u: a lo largo, v: hacia afuera) espejadas en x.
export const ANGULO = Math.atan(4.6 / 11);
export const SEN = Math.sin(ANGULO);
export const COS = Math.cos(ANGULO);
export const MEDIA_AVENIDA = 0.65;
export const LOCAL = { x: 0, z: 0.4 };
export const LOTE = 1.3;
export const PERIODO_U = 3 * LOTE + 0.8;
export const PERIODO_V = 2 * LOTE + 0.8;
export const INICIO_U = 0.9;
export const INICIO_V = 0.75;
export const ELIPSE = { z: -4.6, rx: 10, rz: 13 };
/** Cuadros que tarda la oleada en avanzar una unidad. */
export const RITMO = 5.6;

export type Forma =
  | "caja"
  | "prisma"
  | "piramide"
  | "cono"
  | "cilindro"
  | "copa";

export type Pieza = {
  dueno: number;
  forma: Forma;
  local: THREE.Matrix4;
  color: THREE.Color;
};
export type Luz = { dueno: number; local: THREE.Matrix4; enciende: number };
export type Dueno = {
  x: number;
  z: number;
  giro: number;
  distancia: number;
  nace: number;
  muere: number;
};

export const aMundo = (lado: number, u: number, v: number) => ({
  x: lado * (u * SEN + v * COS),
  z: -u * COS + v * SEN,
});

const matriz = (
  x: number,
  y: number,
  z: number,
  sx: number,
  sy: number,
  sz: number,
  giroY = 0,
  giroX = 0,
) =>
  new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(giroX, giroY, 0)),
    new THREE.Vector3(sx, sy, sz),
  );

export const crearPlano = (p: PropsCiudad) => {
  const duenos: Dueno[] = [];
  const piezas: Pieza[] = [];
  const luces: Luz[] = [];
  const azar = (clave: string) => random(`${p.semilla}-${clave}`);
  const tono = (hex: string, clave: string) => {
    const c = new THREE.Color(hex);
    const hsl = { h: 0, s: 0, l: 0 };
    c.getHSL(hsl);
    return c.setHSL(hsl.h, hsl.s, hsl.l * (0.93 + azar(clave) * 0.14));
  };
  const crema = new THREE.Color(p.colorPapel);
  const madera = new THREE.Color("#8a5a3c");
  const oscuro = new THREE.Color("#4b4a52");

  const agregar = (x: number, z: number, giro: number) => {
    const distancia = Math.hypot(x - LOCAL.x, z - LOCAL.z);
    const id = duenos.length;
    duenos.push({
      x,
      z,
      giro,
      distancia,
      nace: 160 + distancia * RITMO + azar(`n${id}`) * 8,
      muere: 500 + Math.max(0, 17 - distancia) * 0.9 + azar(`m${id}`) * 3,
    });
    return id;
  };
  const poner = (
    dueno: number,
    forma: Forma,
    color: THREE.Color,
    local: THREE.Matrix4,
  ) => piezas.push({ dueno, forma, color, local });

  const arbol = (x: number, z: number, clave: string) => {
    const id = agregar(x, z, azar(`ag${clave}`) * 6);
    const e = 0.75 + azar(`ae${clave}`) * 0.5;
    const verde = tono(p.colorVerde, `at${clave}`);
    poner(id, "caja", madera, matriz(0, 0.12 * e, 0, 0.07, 0.24 * e, 0.07));
    if (azar(`af${clave}`) < 0.6) {
      poner(
        id,
        "cono",
        verde,
        matriz(0, 0.45 * e, 0, 0.56 * e, 0.5 * e, 0.56 * e),
      );
      poner(
        id,
        "cono",
        verde,
        matriz(0, 0.72 * e, 0, 0.42 * e, 0.44 * e, 0.42 * e),
      );
    } else {
      const copa =
        azar(`ac${clave}`) < 0.3 ? tono(p.colorMostaza, clave) : verde;
      poner(
        id,
        "copa",
        copa,
        matriz(0, 0.5 * e, 0, 0.56 * e, 0.6 * e, 0.56 * e),
      );
    }
  };

  const farol = (x: number, z: number) => {
    const id = agregar(x, z, 0);
    poner(id, "caja", oscuro, matriz(0, 0.35, 0, 0.035, 0.7, 0.035));
    luces.push({
      dueno: id,
      local: matriz(0, 0.74, 0, 0.1, 0.1, 0.1),
      enciende: 442 + duenos[id].distancia * 3.4,
    });
  };

  const edificio = (x: number, z: number, giro: number) => {
    const id = agregar(x, z, giro);
    const d = duenos[id].distancia;
    const k = `e${id}`;
    const alza = Math.min(1, d / 9);
    let alto = 0.8 + alza * 0.7 + azar(`${k}h`) * (0.5 + alza * 2);
    if (z > 0.5) alto = 0.65 + azar(`${k}h`) * 0.45;
    const ancho = 0.98 + azar(`${k}a`) * 0.16;
    const fondo = 0.98 + azar(`${k}f`) * 0.16;
    const paleta = [
      p.colorTerracota,
      p.colorMostaza,
      p.colorPapel,
      p.colorVerde,
      p.colorPapel,
      p.colorTerracota,
    ];
    const elegido = paleta[Math.floor(azar(`${k}c`) * paleta.length)];
    const muro = tono(elegido, `${k}t`);
    const contraste = tono(
      elegido === p.colorTerracota || elegido === p.colorVerde
        ? p.colorPapel
        : azar(`${k}k`) < 0.5
          ? p.colorTerracota
          : p.colorVerde,
      `${k}u`,
    );
    const tipo =
      alto < 1.5
        ? azar(`${k}p`) < 0.7
          ? "techo"
          : "toldo"
        : (["tanque", "escalon", "aguja", "toldo"] as const)[
            Math.floor(azar(`${k}p`) * 4)
          ];

    const ventanas = (a: number, f: number, desde: number, hasta: number) => {
      const filas = Math.floor((hasta - desde - 0.12) / 0.38);
      const paso = 0.32;
      for (let fila = 0; fila < filas; fila++) {
        const y = desde + 0.26 + fila * 0.38;
        for (let c = -1; c <= 1; c++) {
          const caras: [number, number, number, number][] = [
            [c * paso, f / 2 + 0.006, 0.16, 0.012],
            [a / 2 + 0.006, c * paso, 0.012, 0.16],
            [-a / 2 - 0.006, c * paso, 0.012, 0.16],
          ];
          caras.forEach(([vx, vz, sx, sz], cara) => {
            const suerte = azar(`${k}w${fila}${c}${cara}${desde}`);
            luces.push({
              dueno: id,
              local: matriz(vx, y, vz, sx, 0.21, sz),
              enciende: suerte < 0.72 ? 446 + d * 3.4 + suerte * 14 : Infinity,
            });
          });
        }
      }
    };

    poner(id, "caja", muro, matriz(0, alto / 2, 0, ancho, alto, fondo));
    ventanas(ancho, fondo, tipo === "toldo" ? 0.42 : 0.05, alto);

    if (tipo === "techo") {
      poner(
        id,
        "prisma",
        contraste,
        matriz(0, alto + 0.24, 0, ancho + 0.14, 0.48, fondo + 0.12),
      );
      poner(
        id,
        "caja",
        muro,
        matriz(0.26, alto + 0.42, -0.2, 0.14, 0.34, 0.14),
      );
    } else {
      poner(
        id,
        "caja",
        contraste,
        matriz(0, alto + 0.035, 0, ancho + 0.08, 0.07, fondo + 0.08),
      );
    }
    if (tipo === "toldo") {
      for (let i = 0; i < 5; i++) {
        poner(
          id,
          "caja",
          i % 2 ? crema : contraste,
          matriz(
            (i - 2) * (ancho / 5),
            0.36,
            fondo / 2 + 0.11,
            ancho / 5,
            0.02,
            0.27,
            0,
            0.5,
          ),
        );
      }
      poner(
        id,
        "caja",
        contraste,
        matriz(-0.2, alto + 0.15, 0.1, 0.3, 0.18, 0.3),
      );
    }
    if (tipo === "tanque") {
      poner(
        id,
        "caja",
        madera,
        matriz(0.18, alto + 0.14, -0.15, 0.26, 0.16, 0.26),
      );
      poner(
        id,
        "cilindro",
        madera,
        matriz(0.18, alto + 0.38, -0.15, 0.36, 0.34, 0.36),
      );
      poner(
        id,
        "cono",
        contraste,
        matriz(0.18, alto + 0.63, -0.15, 0.42, 0.18, 0.42),
      );
    }
    if (tipo === "escalon") {
      poner(
        id,
        "caja",
        muro,
        matriz(0, alto + 0.42, 0, ancho * 0.64, 0.72, fondo * 0.64),
      );
      poner(
        id,
        "caja",
        contraste,
        matriz(0, alto + 0.81, 0, ancho * 0.7, 0.06, fondo * 0.7),
      );
    }
    if (tipo === "aguja") {
      poner(
        id,
        "piramide",
        contraste,
        matriz(0, alto + 0.42, 0, ancho * 0.86, 0.72, fondo * 0.86),
      );
    }
  };

  const dentro = (x: number, z: number, margen: number) =>
    (x / (ELIPSE.rx - margen)) ** 2 +
      ((z - ELIPSE.z) / (ELIPSE.rz - margen)) ** 2 <
    1;

  for (const lado of [-1, 1]) {
    for (let bu = -3; bu < 5; bu++) {
      for (let lu = 0; lu < 3; lu++) {
        for (let bv = 0; bv < 5; bv++) {
          for (let lv = 0; lv < 2; lv++) {
            for (const signo of [-1, 1]) {
              const u = INICIO_U + bu * PERIODO_U + (lu + 0.5) * LOTE;
              const v = signo * (INICIO_V + bv * PERIODO_V + (lv + 0.5) * LOTE);
              const { x, z } = aMundo(lado, u, v);
              if (lado * x < 0.9 || !dentro(x, z, 0.8)) continue;
              if (Math.hypot(x, z - 1.8) < 3.3) continue;
              const clave = `${lado}${bu}${lu}${bv}${lv}${signo}`;
              if (azar(`parque${clave}`) < 0.1) {
                for (let i = 0; i < 4; i++) {
                  arbol(
                    x + (i % 2 ? 0.3 : -0.3) + azar(`px${clave}${i}`) * 0.14,
                    z + (i < 2 ? 0.3 : -0.3) + azar(`pz${clave}${i}`) * 0.14,
                    `${clave}${i}`,
                  );
                }
              } else {
                edificio(x, z, -lado * ANGULO);
              }
            }
          }
        }
      }
    }
    for (let i = 0; i < 6; i++) {
      for (const signo of [-1, 1]) {
        const { x, z } = aMundo(lado, 2.1 + i * 2, signo * 0.7);
        if (lado * x > 0.35 && dentro(x, z, 0.4)) farol(x, z);
      }
    }
    // Plaza frente al local
    const plaza = [
      [1.75, 1.1],
      [2.4, 1.9],
      [1.5, 3.3],
      [2.35, 3.2],
      [1.7, 2.3],
      [1.15, 4.1],
    ];
    plaza.forEach(([x, z], i) =>
      arbol(lado * (x + azar(`z${lado}${i}`) * 0.2), z, `plaza${lado}${i}`),
    );
    farol(lado * 0.75, 1.9);
    farol(lado * 0.75, 3.4);
    const banco = agregar(lado * 1.05, 2.6, (lado * Math.PI) / 2);
    poner(banco, "caja", madera, matriz(0, 0.15, 0, 0.5, 0.04, 0.2));
    poner(banco, "caja", madera, matriz(0, 0.27, 0.1, 0.5, 0.16, 0.03));
    poner(banco, "caja", oscuro, matriz(-0.18, 0.07, 0, 0.04, 0.14, 0.18));
    poner(banco, "caja", oscuro, matriz(0.18, 0.07, 0, 0.04, 0.14, 0.18));
  }
  return { duenos, piezas, luces };
};
