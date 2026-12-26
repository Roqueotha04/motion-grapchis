import * as THREE from "three";
import type { PropsCiudad } from "./esquema";
import { crearPapel } from "./materiales";
import { LOCAL } from "./plano";
import { LLEGADA, PLIEGUE, mezclar, tramo } from "./tiempo";

const CAJA = new THREE.BoxGeometry(1, 1, 1);
const GROSOR = 0.05;
const CUBO = [1.2, 1.2, 1.2];
const TIENDA = [1.9, 1.35, 1.5];
const RECTO = Math.PI / 2;

/** El protagonista: un cubo que cae, se despliega y se arma como local. */
export const crearLocal = (p: PropsCiudad) => {
  const grupo = new THREE.Group();
  grupo.position.set(LOCAL.x, 0, LOCAL.z);
  const cuerpo = new THREE.Group();
  grupo.add(cuerpo);
  const terracota = crearPapel(p.colorTerracota, true);
  const mostaza = crearPapel(p.colorMostaza, true);
  const crema = crearPapel(p.colorPapel, true);
  const verde = crearPapel(p.colorVerde, true);
  const luzVidriera = new THREE.MeshBasicMaterial();
  const luzPuerta = new THREE.MeshBasicMaterial();

  const caja = (
    padre: THREE.Object3D,
    material: THREE.Material,
    [x, y, z]: number[],
    [sx, sy, sz]: number[],
  ) => {
    const m = new THREE.Mesh(CAJA, material);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.castShadow = !(material instanceof THREE.MeshBasicMaterial);
    m.receiveShadow = true;
    padre.add(m);
    return m;
  };
  const pared = (material: THREE.Material) => {
    const pivote = new THREE.Group();
    cuerpo.add(pivote);
    return { pivote, malla: caja(pivote, material, [0, 0, 0], [1, 1, 1]) };
  };
  const frente = pared(terracota);
  const atras = pared(terracota);
  const izquierda = pared(terracota);
  const derecha = pared(terracota);
  const techo = new THREE.Group();
  atras.pivote.add(techo);
  const tapa = caja(techo, mostaza, [0, 0, 0], [1, 1, 1]);

  // Detalles del frente. Se agregan cuando la cara exterior mira al piso.
  const detalles = new THREE.Group();
  frente.pivote.add(detalles);
  caja(detalles, crema, [-0.33, 0.52, 0.035], [0.98, 0.64, 0.03]);
  caja(detalles, luzVidriera, [-0.33, 0.52, 0.045], [0.88, 0.54, 0.03]);
  caja(detalles, crema, [-0.33, 0.52, 0.052], [0.03, 0.54, 0.03]);
  caja(detalles, crema, [0.56, 0.42, 0.035], [0.5, 0.84, 0.03]);
  caja(detalles, luzPuerta, [0.56, 0.4, 0.045], [0.4, 0.78, 0.03]);
  const puerta = new THREE.Group();
  puerta.position.set(0.76, 0.4, 0.07);
  detalles.add(puerta);
  caja(puerta, verde, [-0.2, 0, 0], [0.4, 0.78, 0.03]);
  caja(puerta, crema, [-0.2, 0.14, 0.012], [0.24, 0.32, 0.02]);
  const laterales = [izquierda, derecha].map(({ pivote }, i) => {
    const g = new THREE.Group();
    const x = i ? 0.035 : -0.035;
    caja(g, crema, [x, 0.7, 0], [0.03, 0.5, 0.62]);
    caja(g, luzVidriera, [x * 1.3, 0.7, 0], [0.03, 0.4, 0.52]);
    pivote.add(g);
    return g;
  });

  const toldo = new THREE.Group();
  toldo.position.set(0, 1.12, 0.03);
  frente.pivote.add(toldo);
  for (let i = 0; i < 9; i++) {
    const x = (i - 4) * 0.22;
    caja(toldo, i % 2 ? crema : verde, [x, -0.27, 0.015], [0.22, 0.54, 0.025]);
    caja(toldo, i % 2 ? crema : verde, [x, -0.58, 0.015], [0.16, 0.1, 0.025]);
  }
  const borde = new THREE.Group();
  techo.add(borde);
  const [W, , D] = TIENDA;
  caja(borde, crema, [0, 0.08, D - 0.02], [W + 0.08, 0.14, 0.06]);
  caja(borde, crema, [0, 0.08, 0.02], [W + 0.08, 0.14, 0.06]);
  caja(borde, crema, [-W / 2, 0.08, D / 2], [0.06, 0.14, D]);
  caja(borde, crema, [W / 2, 0.08, D / 2], [0.06, 0.14, D]);

  const punto = new THREE.PointLight(p.colorLuz, 0, 9, 1.6);
  punto.position.set(0.1, 0.65, 1.7);
  grupo.add(punto);

  const actualizar = (f: number, noche: number) => {
    // Caída con gravedad y dos rebotes cada vez más bajos.
    const arco = (a: number, b: number, h: number) => {
      const s = (f - a) / (b - a);
      return s > 0 && s < 1 ? 4 * h * s * (1 - s) : 0;
    };
    const caida = f < 20 ? 9 * (1 - (f / 20) ** 2) : 0;
    cuerpo.position.y = caida + arco(20, 37, 1) + arco(37, 48, 0.28);
    const golpe = (a: number, fuerza: number) =>
      f >= a && f < a + 9 ? Math.sin(((f - a) / 9) * Math.PI) * fuerza : 0;
    const anticipa = Math.sin(tramo(f, 70, 88, (n) => n) * Math.PI) * 0.06;
    const aplaste =
      golpe(19, 0.08) + golpe(36, 0.05) + golpe(47, 0.025) + anticipa;
    cuerpo.scale.set(1 + aplaste * 0.5, 1 - aplaste, 1 + aplaste * 0.5);
    const giro = 1 - Math.min(1, f / 20);
    cuerpo.rotation.set(
      giro * 1.1,
      (1 - tramo(f, 0, 48, LLEGADA)) * 1.4,
      giro * 0.7,
    );

    const abre = tramo(f, 90, 105);
    const arma = tramo(f, 109, 129, PLIEGUE);
    const cambio = tramo(f, 98, 112);
    const [w, h, d] = CUBO.map((c, i) => mezclar(c, TIENDA[i], cambio));
    const caido = f < 109 ? abre * RECTO : (1 - arma) * RECTO;
    const piso = 0.03;

    frente.pivote.position.set(0, piso, d / 2);
    frente.pivote.rotation.x = caido;
    atras.pivote.position.set(0, piso, -d / 2);
    atras.pivote.rotation.x = -caido;
    derecha.pivote.position.set(w / 2, piso, 0);
    derecha.pivote.rotation.z = -caido;
    izquierda.pivote.position.set(-w / 2, piso, 0);
    izquierda.pivote.rotation.z = caido;
    frente.malla.scale.set(w, h, GROSOR);
    atras.malla.scale.set(w, h, GROSOR);
    izquierda.malla.scale.set(GROSOR, h, d);
    derecha.malla.scale.set(GROSOR, h, d);
    [frente, atras, izquierda, derecha].forEach((q) =>
      q.malla.position.set(0, h / 2, 0),
    );
    const levanta =
      f < 109 ? tramo(f, 80, 98) : 1 - tramo(f, 121, 139, PLIEGUE);
    techo.position.set(0, h, 0);
    techo.rotation.x = -levanta * RECTO;
    tapa.scale.set(w, GROSOR, d);
    tapa.position.set(0, 0, d / 2);
    // La tapa del cubo es terracota; al volver como techo, mostaza.
    tapa.material = f < 107 ? terracota : mostaza;

    const vestido = f >= 107;
    detalles.visible = vestido;
    toldo.visible = vestido;
    laterales.forEach((g) => (g.visible = vestido));
    borde.visible = vestido;
    borde.scale.y = Math.max(0.001, tramo(f, 134, 146, PLIEGUE));
    toldo.rotation.x = -tramo(f, 128, 146, PLIEGUE) * 1.02;
    puerta.rotation.y = tramo(f, 136, 154, PLIEGUE) * 1.9;

    // De día la luz del local acompaña; al caer la noche es la única.
    const deDia = tramo(f, 138, 150) * (1 - tramo(f, 325, 350));
    const deNoche = tramo(f, 403, 409, (n) => n);
    const encendida = Math.max(deDia, deNoche);
    const apagada = new THREE.Color("#5d4a44").lerp(
      new THREE.Color("#141b30"),
      noche,
    );
    luzVidriera.color
      .copy(apagada)
      .lerp(new THREE.Color(p.colorLuz), encendida);
    luzPuerta.color.copy(luzVidriera.color);
    punto.intensity = (deDia * 0.45 + deNoche * 4.5) * (1 - tramo(f, 508, 526));

    const cierra = 1 - tramo(f, 517, 533);
    grupo.scale.y = Math.max(0.0001, cierra);
    grupo.visible = cierra > 0.002;
  };
  return { grupo, actualizar };
};
