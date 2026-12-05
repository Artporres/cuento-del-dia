#!/usr/bin/env node
/* ============================================================
   Genera las ilustraciones de los cuentos con tu propia clave
   de API, usando siempre el mismo bloque de estilo y una imagen
   de referencia, para que las 62 parezcan del mismo libro.

   La clave se lee del entorno. No la escribas aquí ni se la des
   a nadie:

     export OPENAI_API_KEY="..."      # o
     export GEMINI_API_KEY="..."

   Uso:
     node scripts/generar-imagenes.mjs                  # las que falten
     node scripts/generar-imagenes.mjs tres-cerditos    # solo esa
     node scripts/generar-imagenes.mjs --proveedor gemini
     node scripts/generar-imagenes.mjs --rehacer luna-dormida
     node scripts/generar-imagenes.mjs --listar

   Cada imagen cuesta dinero en tu cuenta: el script dice cuántas
   va a generar y espera a que escribas "si" antes de empezar.
   ============================================================ */
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline/promises";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { estilo, negativo, cuentos } = JSON.parse(
  readFileSync(resolve(root, "scripts/escenas.json"), "utf8"));

/* ---------- argumentos ---------- */
const CON_VALOR = new Set(["proveedor", "modelo", "calidad", "referencia"]);
const argv = process.argv.slice(2);
const opt = {}, soloIds = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (!a.startsWith("--")) { soloIds.push(a); continue; }
  const n = a.slice(2);
  opt[n] = CON_VALOR.has(n) ? argv[++i] : true;
}

const proveedor = opt.proveedor ||
  (process.env.GEMINI_API_KEY && !process.env.OPENAI_API_KEY ? "gemini" : "openai");
const modelo  = opt.modelo  || (proveedor === "gemini" ? "gemini-2.5-flash-image" : "gpt-image-1");
const calidad = opt.calidad || "medium";
const refPath = opt.referencia || "img/luna-dormida.webp";
const rehacer = !!opt.rehacer;
const sinRef  = !!opt["sin-referencia"];
const auto    = !!opt.si;

/* ---------- qué imágenes hay ya ---------- */
const EXT = [".webp", ".jpg", ".jpeg", ".png"];
function yaTiene(id){
  const dir = resolve(root, "img");
  if (!existsSync(dir)) return false;
  return readdirSync(dir).some(f => EXT.some(e => f.toLowerCase() === id + e));
}

if (opt.listar) {
  cuentos.forEach(c => console.log(`${yaTiene(c.id) ? "\u2713" : " "} ${c.id.padEnd(26)} ${c.titulo}`));
  const faltan = cuentos.filter(c => !yaTiene(c.id)).length;
  console.log(`\n  ${cuentos.length - faltan} con ilustración, ${faltan} por hacer.`);
  process.exit(0);
}

/* ---------- qué falta ---------- */
let lista = cuentos;
if (soloIds.length) {
  lista = cuentos.filter(c => soloIds.includes(c.id));
  const noExisten = soloIds.filter(i => !cuentos.some(c => c.id === i));
  if (noExisten.length) {
    console.error(`\n  No hay ningún cuento con este id: ${noExisten.join(", ")}`);
    console.error(`  Mira la lista con --listar\n`);
    process.exit(1);
  }
}
if (!rehacer) lista = lista.filter(c => !yaTiene(c.id));

if (!lista.length) {
  console.log("\n  Todos los cuentos pedidos ya tienen ilustración. Nada que hacer.");
  console.log("  (Para rehacerlas: --rehacer)\n");
  process.exit(0);
}

/* ---------- clave ---------- */
const clave = proveedor === "gemini" ? process.env.GEMINI_API_KEY : process.env.OPENAI_API_KEY;
if (!clave) {
  const v = proveedor === "gemini" ? "GEMINI_API_KEY" : "OPENAI_API_KEY";
  console.error(`\n  Falta la clave. Antes de lanzarlo:\n\n    export ${v}="tu-clave"\n`);
  console.error(`  (El script solo la lee del entorno; no se guarda en ningún archivo.)\n`);
  process.exit(1);
}

/* ---------- referencia de estilo ---------- */
let referencia = null;
if (!sinRef) {
  const p = resolve(root, refPath);
  if (existsSync(p)) {
    referencia = { datos: readFileSync(p), nombre: refPath.split("/").pop() };
  } else {
    console.warn(`\n  Aviso: no encuentro la referencia de estilo (${refPath}).`);
    console.warn(`  Se generarán sin referencia y saldrán menos parecidas entre sí.`);
  }
}

/* ---------- confirmación ---------- */
const prompt = c => `${estilo}\n\nScene: ${c.escena}.\n\nAvoid: ${negativo}`;

console.log(`\n  Proveedor:  ${proveedor} (${modelo})`);
console.log(`  Referencia: ${referencia ? refPath : "ninguna"}`);
console.log(`  A generar:  ${lista.length} ${lista.length === 1 ? "imagen" : "imágenes"}`);
console.log(`\n  Esto consume crédito de tu cuenta de ${proveedor}.`);
if (!auto) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const r = (await rl.question("\n  ¿Seguimos? (si/no) ")).trim().toLowerCase();
  rl.close();
  if (r !== "si" && r !== "sí" && r !== "s") { console.log("\n  Cancelado.\n"); process.exit(0); }
}

/* ---------- generadores ---------- */
async function conOpenAI(c){
  const fd = new FormData();
  fd.append("model", modelo);
  fd.append("prompt", prompt(c));
  fd.append("size", "1536x1024");       // 3:2
  fd.append("quality", calidad);
  fd.append("n", "1");
  let url = "https://api.openai.com/v1/images/generations";
  if (referencia) {
    url = "https://api.openai.com/v1/images/edits";
    fd.append("image[]", new Blob([referencia.datos]), referencia.nombre);
  }
  const res = await fetch(url, { method:"POST", headers:{ Authorization:`Bearer ${clave}` }, body: fd });
  const j = await res.json();
  if (!res.ok) throw new Error(j.error?.message || `HTTP ${res.status}`);
  return { buf: Buffer.from(j.data[0].b64_json, "base64"), ext: ".png" };
}

async function conGemini(c){
  const partes = [];
  if (referencia) partes.push({ inline_data: { mime_type:"image/webp",
    data: referencia.datos.toString("base64") } });
  partes.push({ text: (referencia
      ? "Use the attached image strictly as the style reference: same palette, same technique, same mood. Then draw this new scene.\n\n"
      : "") + prompt(c) });
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`,
    { method:"POST",
      headers:{ "Content-Type":"application/json", "x-goog-api-key": clave },
      body: JSON.stringify({ contents:[{ parts: partes }] }) });
  const j = await res.json();
  if (!res.ok) throw new Error(j.error?.message || `HTTP ${res.status}`);
  const parte = j.candidates?.[0]?.content?.parts?.find(p => p.inline_data || p.inlineData);
  if (!parte) throw new Error("la respuesta no trae ninguna imagen");
  const inline = parte.inline_data || parte.inlineData;
  const mime = inline.mime_type || inline.mimeType || "image/png";
  return { buf: Buffer.from(inline.data, "base64"),
           ext: mime.includes("webp") ? ".webp" : mime.includes("jpeg") ? ".jpg" : ".png" };
}

/* ---------- a trabajar ---------- */
let ok = 0, fallos = [];
for (const [i, c] of lista.entries()) {
  const n = `[${String(i+1).padStart(2)}/${lista.length}]`;
  process.stdout.write(`  ${n} ${c.titulo}… `);
  try {
    const { buf, ext } = proveedor === "gemini" ? await conGemini(c) : await conOpenAI(c);
    writeFileSync(resolve(root, "img", c.id + ext), buf);
    console.log(`img/${c.id}${ext}  (${Math.round(buf.length/1024)} KB)`);
    ok++;
  } catch (e) {
    console.log(`ERROR: ${e.message}`);
    fallos.push(c.id);
  }
  if (i < lista.length - 1) await new Promise(r => setTimeout(r, 1200));
}

console.log(`\n  Listas: ${ok}. Fallidas: ${fallos.length}${fallos.length ? " → " + fallos.join(", ") : ""}.`);
if (fallos.length) console.log(`  Para reintentar solo esas: node scripts/generar-imagenes.mjs ${fallos.join(" ")}`);
console.log(`\n  Ahora:  node scripts/vincular-imagenes.mjs`);
console.log(`  Y sube la versión de la caché en sw.js.\n`);
