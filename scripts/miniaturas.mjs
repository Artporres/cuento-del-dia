#!/usr/bin/env node
/* Genera las miniaturas de la biblioteca a partir de las ilustraciones de img/.
   Las fichas de la biblioteca se ven a ~150 px, así que no tiene sentido
   bajarse la ilustración entera para cada una.

   Usa `sips`, que viene con macOS. En otro sistema, el equivalente sería:
     for f in img/*.webp; do cwebp -q 72 -resize 440 0 "$f" -o "img/thumb/$(basename "${f%.*}").webp"; done
*/
import { readdirSync, mkdirSync, existsSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, resolve, basename, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root  = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src   = resolve(root, "img");
const dest  = resolve(src, "thumb");
const ANCHO = 440, CALIDAD = 72;

if (process.platform !== "darwin") {
  console.error("\n  Este script usa `sips`, que solo está en macOS.");
  console.error("  En otro sistema, usa el comando cwebp del comentario de arriba.\n");
  process.exit(1);
}
mkdirSync(dest, { recursive: true });

const imgs = readdirSync(src).filter(f => /\.(webp|jpe?g|png)$/i.test(f));
let hechas = 0, saltadas = 0, bytes = 0;

for (const f of imgs) {
  const id = basename(f, extname(f));
  const out = resolve(dest, id + ".jpg");
  if (existsSync(out) && statSync(out).mtimeMs > statSync(resolve(src, f)).mtimeMs) { saltadas++; continue; }
  try {
    execFileSync("sips", ["-s","format","jpeg","-s","formatOptions",String(CALIDAD),
                          "-Z",String(ANCHO), resolve(src,f), "--out", out],
                 { stdio:"ignore" });
    bytes += statSync(out).size; hechas++;
  } catch { console.log(`  ! no he podido con ${f}`); }
}
const total = readdirSync(dest).filter(f=>f.endsWith(".jpg"))
  .reduce((a,f)=>a+statSync(resolve(dest,f)).size,0);
console.log(`\n  ${hechas} miniaturas nuevas, ${saltadas} ya estaban.`);
console.log(`  ${ANCHO} px de ancho · ${Math.round(total/1024)} KB en total para la biblioteca.\n`);
