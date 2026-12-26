import { random } from "remotion";
import * as THREE from "three";
import type { PropsCiudad } from "./esquema";
import { crearLocal } from "./local";
import { crearPapel, crearResplandor, crearSuelo } from "./materiales";
import {
  ANGULO,
  COS,
  type Forma,
  LOCAL,
  MEDIA_AVENIDA,
  RITMO,
  aMundo,
  crearPlano,
} from "./plano";
import {
  CAMARA,
  LLEGADA,
  PLIEGUE,
  SUAVE,
  curva,
  mezclar,
  tramo,
} from "./tiempo";

const planas = (g: THREE.BufferGeometry) => {
  const r = g.index ? g.toNonIndexed() : g;
  r.computeVertexNormals();
  return r;
};

const crearFormas = (): Record<Forma, THREE.BufferGeometry> => {
  const triangulo = new THREE.Shape([
    new THREE.Vector2(-0.5, -0.5),
    new THREE.Vector2(0.5, -0.5),
    new THREE.Vector2(0, 0.5),
  ]);
  return {
    caja: new THREE.BoxGeometry(1, 1, 1),
    prisma: new THREE.ExtrudeGeometry(triangulo, {
      depth: 1,
      bevelEnabled: false,
    }).translate(0, 0, -0.5),
    piramide: planas(
      new THREE.ConeGeometry(Math.SQRT1_2, 1, 4).rotateY(Math.PI / 4),
    ),
    cono: planas(new THREE.ConeGeometry(0.5, 1, 8)),
    cilindro: new THREE.CylinderGeometry(0.5, 0.5, 1, 14),
    copa: planas(new THREE.IcosahedronGeometry(0.5, 1)),
  };
};

// Contorno de la "V" [x, z]: como avenidas y como logo con contraste de trazo.
const W = MEDIA_AVENIDA / COS;
const TAN = Math.tan(ANGULO);
const PUNTA = 11.3;
const V_AVENIDA = [
  [-(TAN * PUNTA + W), -PUNTA],
  [-(TAN * PUNTA - W), -PUNTA],
  [0, -W / TAN],
  [TAN * PUNTA - W, -PUNTA],
  [TAN * PUNTA + W, -PUNTA],
  [W - TAN * 0.9, 0.9],
  [-(W - TAN * 0.9), 0.9],
];
const V_LOGO = [
  [-4.75, -10.4],
  [-2.15, -10.4],
  [0.72, -2.7],
  [3.3, -10.4],
  [4.2, -10.4],
  [0.3, 0.6],
  [-0.62, 0.6],
];

export const crearEscena = (p: PropsCiudad) => {
  const grupo = new THREE.Group();
  const plano = crearPlano(p);
  const formas = crearFormas();
  const descartar: { dispose: () => void }[] = Object.values(formas);

  // --- Mesa y calles
  const suelo = crearSuelo(p.colorPapel);
  const mesa = new THREE.Mesh(
    new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2),
    suelo.material,
  );
  mesa.receiveShadow = true;
  grupo.add(mesa);

  // --- Todas las piezas repetidas, agrupadas por forma
  const lotes = (Object.keys(formas) as Forma[]).map((forma) => {
    const piezas = plano.piezas.filter((q) => q.forma === forma);
    const material = crearPapel("white", forma === "caja");
    const malla = new THREE.InstancedMesh(
      formas[forma],
      material,
      piezas.length,
    );
    piezas.forEach((q, i) => malla.setColorAt(i, q.color));
    malla.castShadow = true;
    malla.receiveShadow = true;
    malla.frustumCulled = false;
    grupo.add(malla);
    descartar.push(material, malla);
    return { malla, piezas };
  });
  const materialLuces = new THREE.MeshBasicMaterial();
  const ventanas = new THREE.InstancedMesh(
    formas.caja,
    materialLuces,
    plano.luces.length,
  );
  ventanas.frustumCulled = false;
  grupo.add(ventanas);
  descartar.push(materialLuces, ventanas);

  const local = crearLocal(p);
  grupo.add(local.grupo);

  // --- Rollos de papel en la punta de las calles que se desenrollan
  const papelCalle = crearPapel("#c9b298", false);
  const rollos = [-1, 1, 0].map((lado) => {
    const m = new THREE.Mesh(formas.cilindro, papelCalle);
    m.castShadow = true;
    m.rotation.set(0, -lado * ANGULO, Math.PI / 2);
    m.rotation.order = "YXZ";
    grupo.add(m);
    return { m, lado };
  });

  // --- Papelitos que levanta el golpe del cubo
  const colores = [p.colorTerracota, p.colorMostaza, p.colorVerde, "#fffaf0"];
  const papelitos = new THREE.InstancedMesh(
    formas.caja,
    crearPapel("white", false),
    34,
  );
  for (let i = 0; i < 34; i++)
    papelitos.setColorAt(i, new THREE.Color(colores[i % 4]));
  papelitos.castShadow = true;
  papelitos.frustumCulled = false;
  grupo.add(papelitos);

  // --- Autos
  const rutas = [
    {
      lado: 1,
      sentido: 1,
      inicio: 258,
      desde: 1.6,
      vel: 0.05,
      color: p.colorTerracota,
    },
    {
      lado: -1,
      sentido: -1,
      inicio: 282,
      desde: 11,
      vel: 0.042,
      color: p.colorMostaza,
    },
    {
      lado: 1,
      sentido: -1,
      inicio: 296,
      desde: 11.4,
      vel: 0.046,
      color: "#fffaf0",
    },
    {
      lado: -1,
      sentido: 1,
      inicio: 272,
      desde: 1.6,
      vel: 0.044,
      color: p.colorVerde,
    },
  ];
  const faro = new THREE.MeshBasicMaterial();
  const vidrio = crearPapel("#5b6472", false);
  const goma = crearPapel("#33323a", false);
  const autos = rutas.map((ruta) => {
    const g = new THREE.Group();
    const pintura = crearPapel(ruta.color, true);
    const parte = (mat: THREE.Material, pos: number[], esc: number[]) => {
      const m = new THREE.Mesh(formas.caja, mat);
      m.position.set(pos[0], pos[1], pos[2]);
      m.scale.set(esc[0], esc[1], esc[2]);
      m.castShadow = mat !== faro;
      g.add(m);
    };
    parte(pintura, [0, 0.14, 0], [0.26, 0.13, 0.54]);
    parte(vidrio, [0, 0.25, 0.03], [0.22, 0.1, 0.28]);
    parte(pintura, [0, 0.31, 0.03], [0.23, 0.025, 0.3]);
    for (const x of [-0.12, 0.12]) {
      for (const z of [-0.17, 0.17])
        parte(goma, [x, 0.06, z], [0.05, 0.12, 0.12]);
      parte(faro, [x * 0.65, 0.15, -0.272], [0.06, 0.05, 0.01]);
    }
    grupo.add(g);
    return { g, ruta };
  });

  // --- Barrilete sobre la plaza
  const barrilete = new THREE.Group();
  const rombo = new THREE.Mesh(
    new THREE.ShapeGeometry(
      new THREE.Shape([
        new THREE.Vector2(0, 0.42),
        new THREE.Vector2(0.3, 0.08),
        new THREE.Vector2(0, -0.5),
        new THREE.Vector2(-0.3, 0.08),
      ]),
    ),
    crearPapel(p.colorTerracota, false),
  );
  rombo.castShadow = true;
  barrilete.add(rombo);
  const cola = [0, 1, 2, 3].map((i) => {
    const m = new THREE.Mesh(
      formas.caja,
      crearPapel(i % 2 ? p.colorTerracota : p.colorMostaza, false),
    );
    m.scale.set(0.16, 0.07, 0.01);
    barrilete.add(m);
    return m;
  });
  grupo.add(barrilete);

  // --- La "V" encendida
  const geoV = new THREE.BufferGeometry();
  geoV.setAttribute(
    "position",
    new THREE.BufferAttribute(new Float32Array(15 * 3), 3),
  );
  geoV.setIndex([
    0, 6, 2, 0, 2, 1, 6, 5, 2, 2, 5, 4, 2, 4, 3, 7, 8, 9, 7, 9, 10, 11, 12, 13,
    11, 13, 14,
  ]);
  const luzV = new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(p.colorLuz) },
      uAvance: { value: 0 },
    },
    vertexShader: `varying vec3 vM; void main(){ vM = (modelMatrix*vec4(position,1.)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(vM,1.); }`,
    fragmentShader: `varying vec3 vM; uniform vec3 uColor; uniform float uAvance;
      void main(){ float d = distance(vM.xz, vec2(0., .6)); gl_FragColor = vec4(uColor, smoothstep(d - 1.2, d + .2, uAvance)); 
      #include <colorspace_fragment>
      }`,
  });
  const mallaV = new THREE.Mesh(geoV, luzV);
  mallaV.frustumCulled = false;
  mallaV.renderOrder = 5;
  grupo.add(mallaV);
  const resplandor = crearResplandor(p.colorLuz);
  const mallaResplandor = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2),
    resplandor,
  );
  mallaResplandor.position.y = 0.03;
  mallaResplandor.renderOrder = 6;
  grupo.add(mallaResplandor);
  const telon = new THREE.Mesh(
    new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      color: p.colorNoche,
      transparent: true,
      opacity: 0,
    }),
  );
  telon.position.y = 0.012;
  telon.renderOrder = 4;
  grupo.add(telon);

  const puntos = [-1, 1].flatMap((lado) =>
    [2.6, 6, 9.6].map((u) => {
      const luz = new THREE.PointLight(p.colorLuz, 0, 7, 1.5);
      const { x, z } = aMundo(lado, u, 0);
      luz.position.set(x, 0.9, z);
      grupo.add(luz);
      return { luz, u };
    }),
  );

  // --- Sol (de noche, el mismo foco pasa a ser la luna) y luz ambiente
  const sol = new THREE.DirectionalLight("white", 3);
  sol.castShadow = true;
  sol.shadow.mapSize.set(4096, 4096);
  sol.shadow.radius = 3;
  grupo.add(sol, sol.target);
  const cielo = new THREE.HemisphereLight("#fff6e6", "#e0b48e", 1.3);
  grupo.add(cielo);

  const M = new THREE.Matrix4();
  const T = new THREE.Matrix4();
  const C = new THREE.Color();
  const cuerpos = plano.duenos.map(() => new THREE.Matrix4());

  const actualizar = (f: number, camara: THREE.PerspectiveCamera) => {
    // Cámara: órbita alrededor de un objetivo, válida también en cenital.
    const k = (c: number) => curva(CAMARA, f, c);
    const dist = k(4);
    const az = THREE.MathUtils.degToRad(k(5));
    const el = THREE.MathUtils.degToRad(k(6));
    const objetivo = new THREE.Vector3(k(1), k(2), k(3));
    camara.position.set(
      objetivo.x + dist * Math.sin(az) * Math.cos(el),
      objetivo.y + dist * Math.sin(el),
      objetivo.z + dist * Math.cos(az) * Math.cos(el),
    );
    camara.up.set(
      -Math.sin(az) * Math.sin(el),
      Math.cos(el),
      -Math.cos(az) * Math.sin(el),
    );
    camara.lookAt(objetivo);
    camara.fov = 22;
    camara.near = 4;
    camara.far = 400;
    camara.updateProjectionMatrix();

    // Paso del día
    const dia = tramo(f, 292, 376, (n) => n * n * (3 - 2 * n));
    const tarde = tramo(f, 300, 350);
    const noche = tramo(f, 345, 392);
    const esLuna = f > 378;
    const azSol = THREE.MathUtils.degToRad(
      esLuna ? -48 : mezclar(-62, 78, dia) + Math.min(f, 292) * 0.03,
    );
    const elSol = THREE.MathUtils.degToRad(esLuna ? 52 : 50 - 43 * dia * dia);
    const mitad = Math.min(19, Math.max(4.5, dist * 0.27));
    sol.target.position.set(0, 0, mezclar(0.4, -4.4, (mitad - 4.5) / 14.5));
    sol.position
      .set(
        Math.sin(azSol) * Math.cos(elSol),
        Math.sin(elSol),
        Math.cos(azSol) * Math.cos(elSol),
      )
      .multiplyScalar(50)
      .add(sol.target.position);
    sol.target.updateMatrixWorld();
    sol.color.set("#fff1dc").lerp(C.set("#ff8a3d"), tarde);
    if (esLuna) sol.color.set("#9db4ff");
    sol.intensity = esLuna
      ? 0.5 * tramo(f, 378, 400)
      : 2.7 * (1 - tramo(f, 352, 377));
    const sombra = sol.shadow.camera;
    sombra.left = sombra.bottom = -mitad;
    sombra.right = sombra.top = mitad;
    sombra.near = 10;
    sombra.far = 90;
    sombra.updateProjectionMatrix();
    sol.shadow.normalBias = mitad * 0.003;
    sol.shadow.bias = -0.0004;
    cielo.color
      .set("#fff6e6")
      .lerp(C.set("#ffc79a"), tarde)
      .lerp(C.set("#5f76b8"), noche);
    cielo.groundColor.set("#e0b48e").lerp(C.set("#2a3358"), noche);
    cielo.intensity =
      mezclar(1.35, 0.5, noche) +
      0.3 * Math.sin(Math.PI * tramo(f, 352, 400, (n) => n));

    // Calles
    const frente = Math.max(0, (f - 152) / RITMO);
    const avance = 15 * tramo(f, 146, 232, SUAVE);
    suelo.uniforms.uCiudad.value = f < 152 ? -1 : frente * 1.02;
    suelo.uniforms.uAvenida.value = f < 146 ? -1 : avance;
    rollos.forEach(({ m, lado }) => {
      const s = lado === 0 ? avance * 0.6 : avance;
      const fin = lado === 0 ? 7.6 : 13;
      const vida = tramo(f, 146, 152) * (1 - Math.min(1, s / fin));
      m.visible = vida > 0.02;
      const r = 0.06 + 0.24 * vida;
      if (lado === 0) m.position.set(0, r, s);
      else {
        const q = aMundo(lado, s, 0);
        m.position.set(q.x, r, q.z);
      }
      m.scale.set(r * 2, lado === 0 ? 1 : MEDIA_AVENIDA * 2, r * 2);
    });

    // Edificios, árboles y faroles: se levantan con bisagra, se pliegan al final
    plano.duenos.forEach((d, i) => {
      const s = tramo(f, d.nace, d.nace + 28, (n) => n);
      const sube = s <= 0 ? 0 : PLIEGUE(s);
      const baja = tramo(f, d.muere, d.muere + 15);
      const y = Math.max(0, sube * (1 - baja));
      if (y < 0.004) {
        cuerpos[i].makeScale(0, 0, 0);
        return;
      }
      cuerpos[i]
        .makeTranslation(d.x, 0, d.z)
        .multiply(T.makeRotationY(d.giro))
        .multiply(T.makeTranslation(0, 0, -0.5))
        .multiply(T.makeRotationX(-(1 - sube) * 1.05 - baja * 0.5))
        .multiply(T.makeTranslation(0, 0, 0.5))
        .multiply(T.makeScale(1, y, 1));
    });
    lotes.forEach(({ malla, piezas }) => {
      piezas.forEach((q, i) =>
        malla.setMatrixAt(i, M.multiplyMatrices(cuerpos[q.dueno], q.local)),
      );
      malla.instanceMatrix.needsUpdate = true;
    });
    const apagada = new THREE.Color("#6b5a55")
      .lerp(new THREE.Color("#8a5138"), tarde * (1 - noche))
      .lerp(new THREE.Color("#161e36"), noche);
    const luz = new THREE.Color(p.colorLuz);
    plano.luces.forEach((q, i) => {
      ventanas.setMatrixAt(i, M.multiplyMatrices(cuerpos[q.dueno], q.local));
      const on = Math.min(1, Math.max(0, (f - q.enciende) / 5));
      ventanas.setColorAt(i, C.copy(apagada).lerp(luz, on));
    });
    ventanas.instanceMatrix.needsUpdate = true;
    if (ventanas.instanceColor) ventanas.instanceColor.needsUpdate = true;

    local.actualizar(f, noche);

    // Papelitos
    for (let i = 0; i < 34; i++) {
      const a = random(`pa${i}`) * Math.PI * 2;
      const v = 0.05 + random(`pv${i}`) * 0.06;
      const vy = 0.07 + random(`py${i}`) * 0.09;
      const s = Math.max(0, f - 20);
      const vuelo = (2 * vy) / 0.0052;
      const e = Math.min(s, vuelo);
      const y = 0.012 + vy * e - 0.0026 * e * e;
      const r = 0.6 + (v * (1 - Math.exp(-e * 0.05))) / 0.05;
      const vivo = f < 20 ? 0 : 1 - tramo(f, 74 + (i % 9), 90 + (i % 9));
      const giro = e < vuelo ? e * (0.1 + random(`pg${i}`) * 0.2) : 0;
      M.makeTranslation(LOCAL.x + Math.cos(a) * r, y, LOCAL.z + Math.sin(a) * r)
        .multiply(T.makeRotationY(a + e * 0.08))
        .multiply(T.makeRotationX(giro * (1 - e / vuelo)))
        .multiply(T.makeScale(0.13 * vivo, 0.008, 0.09 * vivo));
      papelitos.setMatrixAt(i, M);
    }
    papelitos.instanceMatrix.needsUpdate = true;
    papelitos.visible = f >= 20 && f < 100;

    // Autos
    faro.color.set("#fff4d6").lerp(C.set("#ffe9a8"), noche);
    autos.forEach(({ g, ruta }) => {
      const u =
        ruta.desde + ruta.sentido * ruta.vel * Math.max(0, f - ruta.inicio);
      const { x, z } = aMundo(ruta.lado, u, ruta.sentido * ruta.lado * 0.32);
      const vivo =
        tramo(f, ruta.inicio, ruta.inicio + 16, PLIEGUE) *
        (1 - tramo(f, 470, 486)) *
        Math.min(1, Math.max(0, (u - 1.4) / 0.6)) *
        Math.min(1, Math.max(0, (12.4 - u) / 0.6));
      g.visible = vivo > 0.01;
      g.position.set(x, 0, z);
      g.rotation.y = -ruta.lado * ANGULO + (ruta.sentido < 0 ? Math.PI : 0);
      g.scale.setScalar(Math.max(0.001, vivo));
    });

    // Barrilete
    const vuela = tramo(f, 236, 290, LLEGADA) * (1 - tramo(f, 372, 410));
    barrilete.visible = vuela > 0.01;
    barrilete.position.set(
      -1.7 + Math.sin(f * 0.035) * 0.5,
      0.4 + vuela * 2.7 + Math.sin(f * 0.06) * 0.15,
      2.6 + Math.cos(f * 0.03) * 0.3,
    );
    barrilete.rotation.set(-0.35, 0.25, Math.sin(f * 0.05) * 0.25 - 0.3);
    barrilete.scale.setScalar(Math.max(0.001, vuela * 1.25));
    cola.forEach((m, i) => {
      m.position.set(
        Math.sin(f * 0.12 - i * 0.9) * 0.06 * (i + 1),
        -0.66 - i * 0.2,
        0,
      );
      m.rotation.z = Math.sin(f * 0.12 - i) * 0.6;
    });

    // La "V": se enciende desde el local y al final se afina como logo
    const enciende = 13.5 * tramo(f, 440, 494, (n) => n * (0.55 + 0.45 * n));
    luzV.uniforms.uAvance.value = f < 440 ? -5 : enciende;
    mallaV.visible = f >= 440;
    const afina = tramo(f, 524, 551);
    const pos = geoV.attributes.position as THREE.BufferAttribute;
    V_AVENIDA.forEach(([x, z], i) =>
      pos.setXYZ(
        i,
        mezclar(x, V_LOGO[i][0], afina),
        0.02,
        mezclar(z, V_LOGO[i][1], afina),
      ),
    );
    const serif = tramo(f, 530, 552);
    [
      [7, -3.45, 2.0],
      [11, 3.75, 1.25],
    ].forEach(([i, cx, medio]) => {
      const m = medio * serif;
      const alto = 0.34 * serif;
      pos.setXYZ(i, cx - m, 0.021, -10.4);
      pos.setXYZ(i + 1, cx + m, 0.021, -10.4);
      pos.setXYZ(i + 2, cx + m, 0.021, -10.4 + alto);
      pos.setXYZ(i + 3, cx - m, 0.021, -10.4 + alto);
    });
    pos.needsUpdate = true;
    const apaga = 1 - tramo(f, 508, 538);
    resplandor.uniforms.uAvance.value = enciende;
    resplandor.uniforms.uFuerza.value = f < 440 ? 0 : apaga;
    mallaResplandor.visible = f >= 440;
    puntos.forEach(({ luz: l, u }) => {
      l.intensity = 3.2 * tramo(enciende, u, u + 1.5) * apaga;
    });
    (telon.material as THREE.MeshBasicMaterial).opacity = tramo(f, 508, 536);
    telon.visible = f > 508;
  };

  return {
    grupo,
    actualizar,
    descartar: () => descartar.forEach((d) => d.dispose()),
  };
};
