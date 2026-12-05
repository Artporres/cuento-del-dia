# Ilustraciones

Aquí van las imágenes de los cuentos, una por cuento, con **el nombre del id
del cuento**: `luna-dormida.webp`, `tres-cerditos.webp`, etc.

- Formato: WebP (o JPEG), 1200 × 800 px (3:2), menos de 150 KB.
- Los nombres exactos y la escena de cada una están en `../PROMPT-IMAGENES.md`.
- Después de añadirlas: `node scripts/vincular-imagenes.mjs` y luego `node scripts/miniaturas.mjs`
  (el segundo genera `img/thumb/<id>.jpg` a 440 px, que es lo que carga la biblioteca)

Un cuento sin imagen no da ningún error: sale su tinte de color con el emoji.
