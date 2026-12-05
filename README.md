# Irati · Cuento del día

PWA que elige un cuento distinto cada noche para leérselo a tu hija.
Interfaz según el sistema de diseño **Irati — Berry & Linen**
(`docs/irati-sistema-de-diseno.md`).

## Cómo funciona la elección
- Hay **62 cuentos**. Cada día le toca uno y **no se repite ninguno hasta pasar
  dos meses**.
- El orden se baraja de nuevo en cada ciclo de 62 días, con una semilla que
  depende del número de ciclo.
- La elección es **determinista**: el mismo día sale el mismo cuento en el
  móvil, en la tablet y en el portátil, sin servidor ni cuentas.
- En Ajustes hay un "Pedirle otro cuento a la coruja" por si ese no apetece.

## Qué tiene
- Lector con Crimson Pro para los títulos y Lato a 18/28 para leer en voz alta,
  cuatro tamaños de texto, modo noche y barra de progreso.
- Biblioteca con los 62 cuentos, filtros (favoritos, sin leer, leídos) y marcas.
- Racha de noches seguidas y contador de cuentos leídos, guardado en el propio
  dispositivo.
- Ilustración por cuento, opcional (ver `PROMPT-IMAGENES.md`).
- Funciona **sin conexión** e **instalable** en la pantalla de inicio.

## Estructura
```
index.html          pantallas: inicio, biblioteca, lector, ajustes
styles.css          tokens del sistema de diseño (color, tipo, espacio, formas)
fonts.css + fonts/  Crimson Pro, Lato y Source Code Pro autoalojadas (146 KB)
stories.js          los 62 cuentos
app.js              elección diaria, lector, favoritos, ajustes
sw.js               caché offline
img/                ilustraciones, una por cuento (opcional)
scripts/            generar-imagenes.mjs, vincular-imagenes.mjs, miniaturas.mjs, escenas.json
docs/               el sistema de diseño
```

## Probarla en local
```
python3 -m http.server 8777
```
y abrir http://localhost:8777

## Publicarla (para usarla en el móvil)
Son archivos estáticos: vale cualquier hosting con HTTPS.
- **Netlify Drop** (`app.netlify.com/drop`): arrastrar la carpeta, listo.
- **GitHub Pages**: subir la carpeta a un repo y activar Pages.
- **Vercel / Cloudflare Pages**: importar la carpeta.

Una vez abierta en el móvil: Compartir → "Añadir a pantalla de inicio" (iPhone)
o menú ⋮ → "Instalar aplicación" (Android).

## Añadir cuentos
Un objeto más en `stories.js`:

```js
{
  id: "identificador-unico",     // también el nombre de su imagen
  title: "Título del cuento",
  emoji: "🐠",
  hue: 190,                      // 0-360, tinte de la portada sin ilustración
  image: "img/identificador-unico.webp",   // opcional
  tags: ["mar", "amistad"],
  text: ["Párrafo 1…", "Párrafo 2…"]
}
```

La rotación se recalcula sola con el número de cuentos que haya.
Al cambiar archivos, sube el número de versión en `sw.js`
(`irati-v4` → `irati-v5`) para que los dispositivos instalados se actualicen.

## Imágenes

- `img/<id>.webp` — ilustración a tamaño completo (1800×1200, 3:2). Se usa en la
  portada del día y en la cabecera del lector.
- `img/thumb/<id>.jpg` — miniatura a 440 px que usa la biblioteca (las fichas se
  ven a ~150 px, así que las 62 juntas pesan ~1 MB en vez de 16 MB).

Flujo al añadir o cambiar ilustraciones:

```bash
node scripts/vincular-imagenes.mjs   # escribe el campo image: en stories.js
node scripts/miniaturas.mjs          # regenera las miniaturas que falten
```

`miniaturas.mjs` usa `sips` (viene con macOS). En Linux, el propio script
documenta el equivalente con `cwebp`/ImageMagick.

Si falta una imagen, la ficha cae a la miniatura, luego al original y por último
al emoji del cuento: nunca se ve un hueco roto.
