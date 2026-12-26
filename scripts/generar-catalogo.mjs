// Recorre src/shotcraft/demos y genera src/shotcraft/catalogo.ts.
// Uso: node scripts/generar-catalogo.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const raiz = path.resolve("src/shotcraft/demos");
const tomas = [];
for (const categoria of readdirSync(raiz).sort()) {
  if (categoria.startsWith("_")) continue;
  for (const ficha of readdirSync(path.join(raiz, categoria)).sort()) {
    for (const archivo of readdirSync(path.join(raiz, categoria, ficha)).sort()) {
      if (!archivo.endsWith(".tsx")) continue;
      const id = archivo.slice(0, -4);
      const codigo = readFileSync(path.join(raiz, categoria, ficha, archivo), "utf8");
      const duracion = codigo.match(/^export const ([A-Z0-9_]+_DUR(?:ATION)?)\b/m)?.[1];
      if (!duracion) continue; // pieza auxiliar, no es una toma
      if (!new RegExp(`^export (const|function) ${id}\\b`, "m").test(codigo)) {
        throw new Error(`${archivo} no exporta ${id}`);
      }
      tomas.push({ id, duracion, categoria, ficha });
    }
  }
}
const repetidos = tomas.filter((t, i) => tomas.findIndex((o) => o.id === t.id) !== i);
if (repetidos.length) throw new Error("Ids repetidos: " + repetidos.map((t) => t.id));

const salida = `// Generado por scripts/generar-catalogo.mjs. No editar a mano.
import type { ComponentType } from "react";
${tomas.map((t) => `import { ${t.id}, ${t.duracion} } from "./demos/${t.categoria}/${t.ficha}/${t.id}";`).join("\n")}

export type TomaDeCatalogo = {
  id: string;
  categoria: string;
  ficha: string;
  duracion: number;
  componente: ComponentType;
};

export const catalogo: TomaDeCatalogo[] = [
${tomas.map((t) => `  { id: "${t.id}", categoria: "${t.categoria}", ficha: "${t.ficha}", duracion: ${t.duracion}, componente: ${t.id} },`).join("\n")}
];
`;
writeFileSync("src/shotcraft/catalogo.ts", salida);
console.log(`${tomas.length} tomas en el catálogo`);
