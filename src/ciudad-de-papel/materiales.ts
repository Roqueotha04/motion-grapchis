import * as THREE from "three";
import {
  COS,
  ELIPSE,
  INICIO_U,
  INICIO_V,
  LOCAL,
  LOTE,
  MEDIA_AVENIDA,
  PERIODO_U,
  PERIODO_V,
  SEN,
} from "./plano";

const RUIDO = `
float azarP(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ruidoP(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(azarP(i), azarP(i+vec2(1.,0.)), f.x), mix(azarP(i+vec2(0.,1.)), azarP(i+vec2(1.,1.)), f.x), f.y);
}
float fibra(vec2 p){ return ruidoP(p*vec2(38.,9.))*.5 + ruidoP(p*vec2(11.,46.))*.3 + ruidoP(p*90.)*.2 - .5; }
`;

/** Cartulina: fibra sutil y, en las cajas, cantos más claros. */
export const crearPapel = (
  color: THREE.ColorRepresentation,
  cantos: boolean,
) => {
  const m = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.95,
    metalness: 0,
    side: THREE.DoubleSide,
  });
  m.customProgramCacheKey = () => `papel-${cantos}`;
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vLoc; varying vec3 vEsc; varying vec3 vNor;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        mat4 mm = modelMatrix;
        #ifdef USE_INSTANCING
          mm = modelMatrix * instanceMatrix;
        #endif
        vLoc = position; vNor = normal;
        vEsc = vec3(length(mm[0].xyz), length(mm[1].xyz), length(mm[2].xyz));`,
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vLoc; varying vec3 vEsc; varying vec3 vNor; ${RUIDO}`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        vec3 lp = vLoc * vEsc; vec3 an = abs(vNor);
        vec2 q = an.y > .6 ? lp.xz : (an.x > .6 ? lp.zy : lp.xy);
        diffuseColor.rgb *= 1. + fibra(q) * .11;
        ${
          cantos
            ? `vec3 dc = (0.5 - abs(vLoc)) * vEsc + step(.5, an) * 10.;
        float borde = min(dc.x, min(dc.y, dc.z));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .96, .88), (1. - smoothstep(.01, .026, borde)) * .4);`
            : ""
        }`,
      );
  };
  return m;
};

/** Mesa + base de la ciudad. Las calles se dibujan en el propio shader. */
export const crearSuelo = (papel: string) => {
  const uniforms = {
    uCiudad: { value: 0 },
    uAvenida: { value: 0 },
    uBase: { value: new THREE.Color(papel).multiplyScalar(0.9) },
    uCalle: { value: new THREE.Color("#b79f86") },
    uPlaza: { value: new THREE.Color("#9fae86") },
  };
  const material = new THREE.MeshStandardMaterial({
    color: papel,
    roughness: 1,
  });
  const n = (v: number) => v.toFixed(5);
  material.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vMundo;")
      .replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvMundo = (modelMatrix * vec4(position, 1.)).xyz;",
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vMundo; uniform float uCiudad; uniform float uAvenida;
        uniform vec3 uBase; uniform vec3 uCalle; uniform vec3 uPlaza; ${RUIDO}
        float linea(float d, float a){ float w = fwidth(d) + .002; return 1. - smoothstep(a - w, a + w, abs(d)); }`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        vec2 g = vMundo.xz;
        vec2 e = vec2(abs(g.x), g.y);
        float u = dot(e, vec2(${n(SEN)}, ${n(-COS)}));
        float v = dot(e, vec2(${n(COS)}, ${n(SEN)}));
        float dist = distance(g, vec2(${n(LOCAL.x)}, ${n(LOCAL.z)}));
        float el = length(vec2(g.x / ${n(ELIPSE.rx)}, (g.y - ${n(ELIPSE.z)}) / ${n(ELIPSE.rz)}));
        float enCiudad = linea(max(el - 1., (dist - uCiudad) * .12), 0.0);
        enCiudad = 1. - smoothstep(-.002, .002, max(el - 1., (dist - uCiudad) * .1));
        float mu = mod(u - ${n(INICIO_U)}, ${n(PERIODO_U)}) - ${n(3 * LOTE + 0.4)};
        float mv = mod(abs(v) - ${n(INICIO_V)}, ${n(PERIODO_V)}) - ${n(2 * LOTE + 0.4)};
        float fueraAv = step(${n(INICIO_V)}, abs(v));
        float calle = max(linea(mu, .3), linea(mv, .3)) * fueraAv;
        float guion = max(linea(mu, .018) * step(.5, fract(v * 2.5)), linea(mv, .018) * step(.5, fract(u * 2.5))) * fueraAv;
        float plaza = 1. - smoothstep(3.0, 3.02, length(g - vec2(0., 1.8)));
        float frente = step(0., g.y) * linea(g.x, .5);
        float av = linea(v, ${n(MEDIA_AVENIDA)}) * step(-.3, u) * step(g.y, 0.9);
        float enAv = step(max(u, 0.), uAvenida) * (1. - smoothstep(.998, 1.002, el));
        float enFrente = step(g.y, uAvenida * .6) * (1. - smoothstep(.998, 1.002, el));
        vec3 c = mix(diffuseColor.rgb, uBase, enCiudad);
        c = mix(c, uCalle, calle * enCiudad * (1. - plaza));
        c = mix(c, vec3(1., .95, .85), guion * enCiudad * (1. - plaza) * .8);
        c = mix(c, uPlaza, plaza * enCiudad);
        float larga = max(av * enAv, frente * enFrente);
        c = mix(c, uCalle, larga);
        float medio = max(linea(v, .025) * step(.45, fract(u * 1.6)) * av * enAv, linea(g.x, .025) * step(.45, fract(g.y * 1.6)) * frente * enFrente);
        c = mix(c, vec3(1., .95, .85), medio * .85);
        c *= 1. + fibra(g * .7) * .06;
        diffuseColor.rgb = c;`,
      );
  };
  return { material, uniforms };
};

/** Resplandor de las avenidas: distancia a los dos trazos de la "V". */
export const crearResplandor = (color: string) =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uAvance: { value: 0 },
      uFuerza: { value: 0 },
    },
    vertexShader: `varying vec3 vMundo; void main(){ vMundo = (modelMatrix * vec4(position,1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vMundo,1.); }`,
    fragmentShader: `varying vec3 vMundo; uniform vec3 uColor; uniform float uAvance; uniform float uFuerza;
      void main(){
        vec2 e = vec2(abs(vMundo.x), vMundo.z);
        vec2 dir = vec2(${n5(SEN)}, ${n5(-COS)});
        float crudo = dot(e, dir); float u = clamp(crudo, 0., min(uAvance, 11.3));
        float punta = max(smoothstep(uAvance - 2., uAvance - .1, crudo), smoothstep(11.2, 11.4, crudo));
        float r = length(e - dir * u); float d = max(0., r - .62);
        float a = (exp(-d * 2.2) * .6 + exp(-d * .7) * .16) * max(smoothstep(.5, .68, r), punta) * uFuerza * smoothstep(0., 1.5, uAvance);
        gl_FragColor = vec4(uColor * a, a);
        #include <colorspace_fragment>
      }`,
  });

function n5(v: number) {
  return v.toFixed(5);
}
