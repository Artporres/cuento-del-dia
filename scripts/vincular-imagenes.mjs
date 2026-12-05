#!/usr/bin/env node
/* Empareja las ilustraciones de img/ con los cuentos de stories.js.
   El nombre del archivo tiene que ser el id del cuento: img/<id>.webp
   Se puede ejecutar tantas veces como quieras: solo escribe lo que cambia. */
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const EXT = [".webp", ".jpg", ".jpeg", ".png", ".avif"];

const imgDir = resolve(root, "img");
const files = existsSync(imgDir) ? readdirSync(imgDir) : [];
const byId = new Map();
for (const f of files) {
  const dot = f.lastIndexOf(".");
  if (dot < 0) continue;
  const id = f.slice(0, dot), ext = f.slice(dot).toLowerCase();
  if (!EXT.includes(ext)) continue;
  if (ext === ".avif") console.warn(`  ! ${f}: AVIF no se ve en todos los navegadores, mejor WebP`);
  if (byId.has(id)) console.warn(`  ! hay más de un archivo para "${id}", uso ${byId.get(id)}`);
  else byId.set(id, `img/${f}`);
}

const path = resolve(root, "stories.js");
const lines = readFileSync(path, "utf8").split("\n");
const out = [];
let id = null, ids = [], añadidas = 0, quitadas = 0;

for (const line of lines) {
  const m = line.match(/^\s*id:\s*"([^"]+)"/);
  if (m) { id = m[1]; ids.push(id); }

  if (/^\s*image:\s*"/.test(line)) {           // se regenera siempre
    if (!byId.has(id)) quitadas++;
    continue;
  }
  out.push(line);

  if (/^\s*emoji:\s*"/.test(line) && id && byId.has(id)) {
    const indent = line.match(/^\s*/)[0];
    out.push(`${indent}image: "${byId.get(id)}",`);
    añadidas++;
  }
}

writeFileSync(path, out.join("\n"));

const sinUsar = [...byId.keys()].filter(k => !ids.includes(k));
const faltan  = ids.filter(k => !byId.has(k));
console.log(`\n  ${añadidas} de ${ids.length} cuentos con ilustración.`);
if (quitadas) console.log(`  ${quitadas} enlaces retirados (ya no estaba el archivo).`);
if (sinUsar.length) {
  console.log(`\n  Estos archivos no corresponden a ningún cuento (¿nombre mal escrito?):`);
  sinUsar.forEach(k => console.log(`    img/${k}  →  no existe un cuento con ese id`));
}
if (faltan.length) {
  console.log(`\n  Faltan ${faltan.length}:`);
  faltan.forEach(k => console.log(`    img/${k}.webp`));
}
console.log(`\n  Recuerda subir la versión de la caché en sw.js al añadir imágenes.\n`);
