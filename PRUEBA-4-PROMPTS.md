# Las 4 primeras ilustraciones — prompts listos para pegar

Cuatro cuentos distintos a propósito: una escena nocturna, un clásico con
personajes, un interior con atmósfera y el cuento que sale hoy en portada. Si el
estilo aguanta en estos cuatro, aguanta en los 62.

**Orden recomendado**: genera el nº 1, elige la versión que más te guste y úsala
como referencia de estilo para las otras tres (`--sref <url>` en Midjourney, o
adjuntándola en ChatGPT/Gemini diciendo "mismo estilo, misma paleta, misma
técnica"). Es lo que hace que parezcan del mismo libro.

Guarda cada una como `img/<nombre>.webp`, 1200 × 800 px, y después:

```bash
node scripts/vincular-imagenes.mjs
```

---

## 1 · `img/luna-dormida.webp` — La luna se quedó dormida

```text
Children's picture-book illustration for a bedtime story app.
Style: warm editorial storybook art, flat gouache and screen-print textures, soft paper grain, gentle hand-drawn linework, slightly naive friendly shapes, no harsh outlines, no glossy 3D.
Palette, used strictly: deep mulberry #5E1736, dusty rose #FFB0CA, woodland moss #376847, sage #9DD3AA, warm linen #FEF8F3, soft ink #1D1B19. One extra muted accent only if the scene truly needs it. No neon, no saturated primaries.
Light: soft and even, late-evening warmth, no harsh shadows, no high contrast.
Mood: quiet, tender, unhurried — a calm bedtime picture, never frantic or scary.
Composition: one clear focal subject, generous negative space, small safe margin so nothing important touches the edges, horizontal 3:2.
No text, no lettering, no numbers, no logos, no frames or borders.

Scene: A sleeping crescent moon curled up on a cloud above a dark little town, a girl in pyjamas on a doorstep looking up, a line of fireflies climbing the air.
```

## 2 · `img/tres-cerditos.webp` — Los tres cerditos

```text
Children's picture-book illustration for a bedtime story app.
Style: warm editorial storybook art, flat gouache and screen-print textures, soft paper grain, gentle hand-drawn linework, slightly naive friendly shapes, no harsh outlines, no glossy 3D.
Palette, used strictly: deep mulberry #5E1736, dusty rose #FFB0CA, woodland moss #376847, sage #9DD3AA, warm linen #FEF8F3, soft ink #1D1B19. One extra muted accent only if the scene truly needs it. No neon, no saturated primaries.
Light: soft and even, late-evening warmth, no harsh shadows, no high contrast.
Mood: quiet, tender, unhurried — a calm bedtime picture, never frantic or scary.
Composition: one clear focal subject, generous negative space, small safe margin so nothing important touches the edges, horizontal 3:2.
No text, no lettering, no numbers, no logos, no frames or borders.

Scene: Three little pigs standing proudly in front of a small brick house, scattered straw and sticks behind them.
```

## 3 · `img/biblioteca-faro.webp` — La biblioteca del faro

```text
Children's picture-book illustration for a bedtime story app.
Style: warm editorial storybook art, flat gouache and screen-print textures, soft paper grain, gentle hand-drawn linework, slightly naive friendly shapes, no harsh outlines, no glossy 3D.
Palette, used strictly: deep mulberry #5E1736, dusty rose #FFB0CA, woodland moss #376847, sage #9DD3AA, warm linen #FEF8F3, soft ink #1D1B19. One extra muted accent only if the scene truly needs it. No neon, no saturated primaries.
Light: soft and even, late-evening warmth, no harsh shadows, no high contrast.
Mood: quiet, tender, unhurried — a calm bedtime picture, never frantic or scary.
Composition: one clear focal subject, generous negative space, small safe margin so nothing important touches the edges, horizontal 3:2.
No text, no lettering, no numbers, no logos, no frames or borders.

Scene: A lighthouse at night with its spiral staircase lined with books, warm light inside, stormy sea outside.
```

## 4 · `img/dinosaurio-parque.webp` — El dinosaurio del parque

```text
Children's picture-book illustration for a bedtime story app.
Style: warm editorial storybook art, flat gouache and screen-print textures, soft paper grain, gentle hand-drawn linework, slightly naive friendly shapes, no harsh outlines, no glossy 3D.
Palette, used strictly: deep mulberry #5E1736, dusty rose #FFB0CA, woodland moss #376847, sage #9DD3AA, warm linen #FEF8F3, soft ink #1D1B19. One extra muted accent only if the scene truly needs it. No neon, no saturated primaries.
Light: soft and even, late-evening warmth, no harsh shadows, no high contrast.
Mood: quiet, tender, unhurried — a calm bedtime picture, never frantic or scary.
Composition: one clear focal subject, generous negative space, small safe margin so nothing important touches the edges, horizontal 3:2.
No text, no lettering, no numbers, no logos, no frames or borders.

Scene: A cement dinosaur slide stretching its neck and walking through an empty playground at night.
```

---

## Negativo (donde el generador lo acepte)

```text
text, letters, words, captions, watermark, signature, logo, frame, border, photorealistic, 3D render, glossy plastic, neon, harsh contrast, scary face, creepy, gore, deformed hands, extra limbs, cluttered background, busy detail
```

## Si usas Midjourney

Añade al final de cada prompt:

```text
--ar 3:2 --style raw --stylize 150 --no text
```

Y en las tres siguientes, `--sref <url de la primera que te haya gustado>`.

## Dónde se recorta cada imagen

La imagen se usa en tres sitios y solo se recorta en uno:

- **Portada de inicio** y **biblioteca**: 3:2 exacto, se ve entera.
- **Cabecera del lector**: 16:9, se recorta por arriba y por abajo.

O sea que **el 84 % central de la altura es zona segura** y lo de los bordes
superior e inferior es prescindible. En la nº 1 funciona: la luna queda dentro
y la casa con la niña también.

## Qué mirar al revisarlas

- Que **no haya letras** por ningún lado (es el fallo más típico y canta mucho).
- Que el fondo no se coma al protagonista: en la biblioteca salen a 150 px de
  ancho, así que la silueta principal tiene que leerse pequeñita.
- Que los colores sean los de la paleta y no unos primarios chillones.
- Que nada importante toque el borde: las portadas se recortan a 3:2 arriba y a
  una banda más estrecha en la cabecera del lector.
