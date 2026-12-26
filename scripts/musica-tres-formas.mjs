// Genera la música y los efectos de "TresFormas" por síntesis (sin samples).
// Uso: node scripts/musica-tres-formas.mjs
import { writeFileSync } from "node:fs";

const SR = 48000;
const DUR = 33;
const N = SR * DUR;
const L = new Float32Array(N);
const R = new Float32Array(N);
const NEGRA = 0.625; // 96 bpm

let semilla = 7;
const azar = () => {
  semilla = (semilla * 1664525 + 1013904223) >>> 0;
  return semilla / 2 ** 31 - 1;
};
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

const nota = (inicio, dura, pan, fn) => {
  const i0 = Math.round(inicio * SR);
  const izq = Math.cos(((pan + 1) * Math.PI) / 4);
  const der = Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < dura * SR && i0 + i < N; i++) {
    const v = fn(i / SR);
    L[i0 + i] += v * izq;
    R[i0 + i] += v * der;
  }
};
const sen = (f, t) => Math.sin(2 * Math.PI * f * t);

const kalimba = (t0, m, vol, pan) => {
  const f = hz(m);
  nota(
    t0,
    1.6,
    pan,
    (t) =>
      vol *
      Math.min(1, t * 400) *
      (sen(f, t) * Math.exp(-t * 3.6) +
        0.28 * sen(f * 3.01, t) * Math.exp(-t * 11) +
        0.1 * sen(f * 5.4, t) * Math.exp(-t * 24)),
  );
};
const colchon = (t0, dura, m, vol, pan) => {
  const f = hz(m);
  nota(t0, dura + 0.9, pan, (t) => {
    const env =
      Math.min(1, t / 0.6) * Math.min(1, Math.max(0, (dura + 0.9 - t) / 0.9));
    return (
      vol * env * (sen(f * 1.002, t) + sen(f * 0.998, t) + 0.25 * sen(f * 2, t))
    );
  });
};
const bajo = (t0, dura, m, vol) =>
  nota(
    t0,
    dura,
    0,
    (t) =>
      vol *
      Math.min(1, t * 90) *
      Math.min(1, (dura - t) * 14) *
      (sen(hz(m), t) + 0.25 * sen(hz(m) * 2, t)) *
      Math.exp(-t * 0.9),
  );
const bombo = (t0, vol) =>
  nota(
    t0,
    0.35,
    0,
    (t) =>
      vol *
      Math.sin(2 * Math.PI * (48 * t + 5 * (1 - Math.exp(-t * 32)))) *
      Math.exp(-t * 11),
  );
const ruido = (t0, dura, vol, pan, corte, env) => {
  let y = 0;
  let z = 0;
  nota(t0, dura, pan, (t) => {
    const u = t / dura;
    const a = corte(u);
    const x = azar();
    y += a * (x - y);
    z += a * 0.25 * (y - z);
    return vol * (y - z) * env(u);
  });
};
const barrido = (t0, dura, vol) =>
  ruido(
    t0,
    dura,
    vol,
    0,
    (u) => 0.03 + 0.3 * Math.sin(Math.PI * u) ** 2,
    (u) => Math.sin(Math.PI * u) ** 2,
  );
const pop = (t0, m, vol = 0.16, pan = 0) =>
  nota(
    t0,
    0.16,
    pan,
    (t) =>
      vol *
      Math.min(1, t * 700) *
      Math.sin(2 * Math.PI * hz(m) * (t + 1.6 * t * t)) *
      Math.exp(-t * 28),
  );
const papel = (t0, vol = 0.2, pan = 0) =>
  ruido(
    t0,
    0.14,
    vol,
    pan,
    () => 0.55,
    (u) => (1 - u) ** 3 * (0.5 + 0.5 * Math.sin(u * 60)),
  );
const tintineo = (t0, vol = 0.07, pan = 0) =>
  nota(
    t0,
    0.7,
    pan,
    (t) =>
      vol *
      Math.min(1, t * 900) *
      (sen(2637, t) + 0.6 * sen(3951, t) + 0.3 * sen(6200, t)) *
      Math.exp(-t * 9),
  );

// Un acorde por compás. El último queda suspendido: el veredicto no se resuelve.
const ACORDES = [
  [53, 60, 64, 69, 72],
  [57, 60, 64, 67, 72],
  [50, 60, 65, 69, 72],
  [48, 59, 64, 67, 74],
  [53, 60, 64, 69, 76],
  [55, 59, 62, 67, 74],
  [57, 60, 64, 67, 72],
  [50, 60, 65, 69, 77],
  [53, 60, 64, 69, 72],
  [55, 59, 62, 67, 74],
  [57, 60, 64, 71, 76],
  [50, 60, 65, 69, 72],
  [55, 60, 62, 67, 74],
];
const PATRON = [1, 3, 2, 4, 3, 2, 4, 3];
ACORDES.forEach((ac, c) => {
  const t0 = c * NEGRA * 4;
  const ultimo = c === ACORDES.length - 1;
  ac.slice(1).forEach((m, i) =>
    colchon(t0, NEGRA * 4, m, 0.022, (i - 1.5) / 2),
  );
  if (c > 0) {
    bajo(t0, NEGRA * 1.8, ac[0] - 12, 0.2);
    if (!ultimo) bajo(t0 + NEGRA * 2.5, NEGRA * 1.4, ac[0] - 12, 0.15);
  }
  PATRON.forEach((k, i) => {
    if (ultimo && i > 3) return;
    kalimba(
      t0 + (i * NEGRA) / 2,
      ac[k] + 12,
      i % 2 ? 0.07 : 0.1,
      i % 2 ? 0.4 : -0.4,
    );
  });
  if (c >= 2 && !ultimo && c !== 11)
    for (let b = 0; b < 4; b++) {
      bombo(t0 + b * NEGRA, b % 2 ? 0.16 : 0.3);
      ruido(
        t0 + (b + 0.5) * NEGRA,
        0.07,
        0.09,
        0.25,
        () => 0.8,
        (u) => (1 - u) ** 3,
      );
    }
});

// Efectos, sincronizados con las escenas.
[
  [4.1, 1],
  [9.95, 0.9],
  [14.95, 0.9],
  [19.95, 0.95],
  [25.3, 1.2],
  [27.45, 0.9],
].forEach(([t, d]) => barrido(t, d, 0.5));
[0, 1, 2].forEach((i) => pop(2.7 + i * 0.16, 72 + i * 4, 0.18, (i - 1) * 0.5));
for (let i = 0; i < 9; i++) pop(5.6 + i * 0.09, 84 + (i % 3) * 2, 0.05, 0.2);
[0.95, 1.12, 1.29, 1.5, 1.75, 2, 2.25, 2.45, 2.65].forEach((t, i) =>
  papel(10.2 + t, 0.32, i % 2 ? 0.4 : -0.4),
);
for (let i = 0; i < 3; i++) tintineo(15 + 2.45 + i * 0.24 + 0.45, 0.05, -0.4);
for (let i = 0; i < 5; i++) tintineo(15 + 2.6 + i * 0.24 + 0.45, 0.05, 0.4);
tintineo(20.7, 0.06);
[0.9, 2.15, 3.4, 4.65].forEach((t, i) => pop(20 + t, 67 + i * 3, 0.2));
for (let i = 0; i < 14; i++)
  pop(25.6 + i * 0.07, 76 + ((i * 5) % 12), 0.05, ((i % 5) - 2) / 3);
for (let i = 0, t = 28; i < 9; i++, t += 0.12 + i * 0.025) pop(t, 79, 0.07);
[67, 72, 74].forEach((m, i) => kalimba(30.8 + i * 0.14, m + 12, 0.12, 0));
pop(30.75, 60, 0.22);

// Eco estéreo, fundido final y normalizado.
const d1 = Math.round(0.47 * SR);
const d2 = Math.round(0.31 * SR);
for (let i = d1; i < N; i++) {
  L[i] += 0.2 * R[i - d1];
  R[i] += 0.2 * L[i - d2];
}
let pico = 0;
for (let i = 0; i < N; i++) {
  const g = Math.min(1, (N - i) / (SR * 1.2)) * Math.min(1, i / (SR * 0.02));
  L[i] = Math.tanh(L[i] * g * 1.5);
  R[i] = Math.tanh(R[i] * g * 1.5);
  pico = Math.max(pico, Math.abs(L[i]), Math.abs(R[i]));
}
const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + N * 4, 4);
buf.write("WAVEfmt ", 8);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write("data", 36);
buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.round((L[i] / pico) * 0.8 * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round((R[i] / pico) * 0.8 * 32767), 46 + i * 4);
}
writeFileSync(
  new URL("../public/tres-formas/musica.wav", import.meta.url),
  buf,
);
console.log("musica.wav lista, pico previo:", pico.toFixed(2));
