# Ilustraciones de los cuentos — guía y prompts

Cada cuento puede tener una ilustración. Si está, se usa como portada en la
pantalla de inicio, en la biblioteca y en la cabecera del lector. Si no está,
sale el tinte de color con el emoji, así que puedes ir añadiéndolas poco a poco.

## 1. Cómo se llaman los archivos

**El nombre del archivo tiene que ser exactamente el identificador del cuento**,
que es la primera columna de la lista de abajo. Nada de acentos, mayúsculas ni
espacios: así el emparejamiento es automático.

```
img/luna-dormida.webp
img/tres-cerditos.webp
img/dinosaurio-parque.webp
```

Formato **WebP** (JPEG también vale), **1200 × 800 px**, proporción 3:2, por
debajo de 150 KB. Luego ejecuta:

```bash
node scripts/vincular-imagenes.mjs
```

Ese script mira qué hay en `img/`, escribe el campo `image` en los cuentos que
ya tienen ilustración y te dice cuántos faltan. Es repetible: puedes lanzarlo
cada vez que añadas unas cuantas.

## 2. Bloque de estilo (va delante de cada escena)

Este bloque traduce el sistema de diseño Irati a instrucciones de imagen:
paleta Berry & Linen, superficies planas, calma de hora de dormir. Pégalo tal
cual, en inglés (los generadores responden mejor), y cámbiale solo la escena.

```text
Children's picture-book illustration for a bedtime story app.
Style: warm editorial storybook art, flat gouache and screen-print textures,
soft paper grain, gentle hand-drawn linework, slightly naive friendly shapes,
no harsh outlines, no glossy 3D.
Palette, used strictly: deep mulberry #5E1736, dusty rose #FFB0CA,
woodland moss #376847, sage #9DD3AA, warm linen #FEF8F3, soft ink #1D1B19.
One extra muted accent only if the scene truly needs it. No neon, no saturated
primaries.
Light: soft and even, late-evening warmth, no harsh shadows, no high contrast.
Mood: quiet, tender, unhurried — a calm bedtime picture, never frantic or scary.
Composition: one clear focal subject, generous negative space, small safe margin
so nothing important touches the edges, horizontal 3:2.
No text, no lettering, no numbers, no logos, no frames or borders.

Scene: <AQUÍ LA ESCENA DE LA LISTA>
```

**Negativo** (donde el generador lo acepte):

```text
text, letters, words, captions, watermark, signature, logo, frame, border,
photorealistic, 3D render, glossy plastic, neon, harsh contrast, scary face,
creepy, gore, deformed hands, extra limbs, cluttered background, busy detail
```

### Ajustes por herramienta
- **Midjourney**: añade `--ar 3:2 --style raw --stylize 150 --no text`.
  Genera primero una imagen que te guste y usa `--sref <url de esa imagen>` en
  todas las demás: es lo que hace que las 62 parezcan del mismo libro.
- **ChatGPT / Gemini**: pega el bloque entero y pide formato horizontal 3:2.
  Para mantener el estilo, adjunta una imagen ya aprobada y di "mismo estilo,
  misma paleta, misma técnica".
- **Flux / Stable Diffusion**: bloque en el prompt positivo, lo de arriba en el
  negativo, y fija la misma *seed* de estilo o un LoRA de ilustración infantil.

**Consejo**: haz primero 4 o 5 cuentos, elige la que mejor encaje con la app y
úsala como referencia de estilo para el resto. Si las generas sueltas sin
referencia, cada una saldrá de un libro distinto.

**Dos cuidados**: que no aparezcan textos ni carteles (en ilustración generada
salen con letras inventadas y cantan mucho), y que las caras no se parezcan a
personas reales.

## 3. Escenas, cuento a cuento

| Archivo | Cuento | Escena para el prompt |
|---|---|---|
| `luna-dormida.webp` | La luna se quedó dormida | A sleeping crescent moon curled up on a cloud above a dark little town, a girl in pyjamas on a doorstep looking up, a line of fireflies climbing the air |
| `caracol-mar.webp` | El caracol que quería ver el mar | A tiny snail at the top of a sand dune seeing the huge blue sea for the first time, tall marram grass, late afternoon |
| `tres-cerditos.webp` | Los tres cerditos | Three little pigs standing proudly in front of a small brick house, scattered straw and sticks behind them |
| `ratita-presumida.webp` | La ratita presumida | An elegant little mouse with a red ribbon on her head sharing cheese at a windowsill with a small scruffy mouse |
| `patito-feo.webp` | El patito feo | A grey duckling looking into still spring water and seeing a white swan reflected back |
| `liebre-tortuga.webp` | La liebre y la tortuga | A tortoise sitting at the finish line fanning itself with a leaf while a hare sprints far behind at dusk |
| `leon-raton.webp` | El león y el ratón | A tiny mouse gnawing the ropes of a net wrapped around a huge calm lion at night |
| `caperucita.webp` | Caperucita Roja | A girl in a red hooded cape walking a forest path with a basket, tall trunks, a soft grey shape far among the trees |
| `estrella-brillo.webp` | La estrella que perdió su brillo | A small dim star sitting on a rooftop beside an open window where a sleepless boy leans out |
| `dragon-oscuridad.webp` | El dragón que tenía miedo a la oscuridad | A big friendly green dragon and a small girl lying on a mountain top looking up at a starry sky |
| `ricitos-oro.webp` | Ricitos de Oro y los tres osos | A golden curly-haired girl asleep in a tiny bed while three bears peek around the doorframe, gently funny |
| `zapatero-duendes.webp` | El zapatero y los duendes | Two tiny elves in brand-new clothes dancing on a cobbler's workbench by candlelight at midnight |
| `nina-charcos.webp` | La niña que coleccionaba charcos | A girl in rubber boots crouching over a huge puddle that reflects the whole evening sky |
| `elefante-bailar.webp` | El elefante que no sabía bailar | An elephant drumming the ground with its feet while monkeys, snakes and flamingos dance around it in a night jungle |
| `casita-chocolate.webp` | La casita de chocolate | A gingerbread and chocolate cottage in an autumn forest with two small children at the edge of the clearing |
| `flautista.webp` | El flautista de Hamelín | A piper in patched colourful clothes playing a flute down a cobbled medieval street, children following in a line |
| `sirena-banera.webp` | La sirena de la bañera | A mermaid the size of a spoon sitting on the rim of a foamy bathtub, a rubber duck sailing past |
| `sastrecillo.webp` | El sastrecillo valiente | A tiny tailor perched on a branch dropping a pebble while two huge giants argue below |
| `gato-botas.webp` | El gato con botas | A confident cat in tall boots and a feathered hat holding a sack, a castle far in the distance |
| `viento-invisible.webp` | El viento que quería que lo vieran | Laundry, poplar leaves and a windmill all leaning the same way, a girl's hair flying, the wind itself unseen |
| `abuela-hilo-rojo.webp` | La abuela y el hilo rojo | A grandmother knitting with red wool, a red thread running out of the frame toward a small boy |
| `pinguino-desierto.webp` | El pingüino que soñaba con el desierto | A penguin standing on a golden sand dune at sunset next to a calm camel |
| `musicos-bremen.webp` | Los músicos de Bremen | A donkey, a dog, a cat and a rooster stacked on top of each other peering into a lit cottage window at night |
| `arbol-deseos.webp` | El árbol de los deseos | A huge old tree in a village square covered in small blank paper notes, white blossom falling |
| `nube-llover.webp` | La nube que no sabía llover | One small round cloud raining hard over a dry yellow valley, a girl dancing in the mud below |
| `topo-sol.webp` | El topo que buscaba el sol | A mole lifting its face to the midday sun at the mouth of a molehill, a field mouse beside it in a meadow |
| `robot-cuentos.webp` | El robot que aprendió a contar cuentos | A boxy friendly robot sitting on the edge of a child's bed with most of its lights dimmed, telling a story |
| `ballena-cancion.webp` | La ballena que se tragó una canción | A whale singing in deep blue water, soft ripples of sound travelling far, other whales as distant silhouettes |
| `conejo-dormir.webp` | El conejo que no quería dormir | A mother rabbit and a sleepy little rabbit walking through a moonlit meadow past closed flowers |
| `calcetines-perdidos.webp` | La fiesta de los calcetines perdidos | A ballroom full of odd mismatched socks dancing, seen through the open door of a washing machine |
| `princesa-guisante.webp` | La princesa y el guisante | A girl perched on top of twenty stacked mattresses in a tall candlelit room, one tiny pea at the bottom |
| `pastorcillo.webp` | El pastorcillo y el lobo | A shepherd boy shouting from a hillside at dusk, sheep scattered, a distant village with nobody coming |
| `bandidos-monte-pelado.webp` | Los bandidos del Monte Pelado | Three bandits in black capes and wide-brimmed hats on a night road, facing one small girl who is not afraid |
| `soldadito-plomo.webp` | El soldadito de plomo | A one-legged tin soldier standing firm in a paper boat floating down a rainy gutter stream |
| `pulgarcito.webp` | Pulgarcito | A tiny boy dropping white pebbles along a moonlit forest path, six bigger brothers following behind |
| `traje-emperador.webp` | El traje nuevo del emperador | An emperor parading in his underwear with enormous dignity while one child in the crowd points at him |
| `habichuelas-magicas.webp` | Juan y las habichuelas mágicas | An enormous beanstalk rising through the clouds from a small cottage garden, a boy starting to climb |
| `bella-durmiente.webp` | La Bella Durmiente | A castle swallowed by a thick wall of briars and wild roses, one tower window still glowing |
| `lechera.webp` | La lechera | A milkmaid walking a country road with a pitcher on her head, a daydream of chickens and a calf floating lightly around her |
| `viento-y-sol.webp` | El viento y el sol | A traveller taking off his cloak on a warm road under a gentle sun, the wind puffing itself out in a corner |
| `cigarra-hormiga.webp` | La cigarra y la hormiga | An ant and a cicada with a tiny fiddle sharing hot soup by the fire inside a cosy anthill in winter |
| `zorro-uvas.webp` | El zorro y las uvas | A fox using a long bent reed to pull down a heavy bunch of purple grapes from a vine |
| `principe-rana.webp` | El príncipe rana | A frog sitting politely on the edge of a plate at a royal dinner table, a princess glancing sideways at it |
| `blancanieves.webp` | Blancanieves | Seven dwarfs with lanterns standing around a glass bed among snowy trees |
| `aladino.webp` | Aladino y la lámpara | A boy holding an old oil lamp while an enormous friendly genie unfolds like smoke above him |
| `ali-baba.webp` | Alí Babá y los cuarenta ladrones | A rock door opening in a cliff face revealing piles of treasure, a woodcutter and his donkey peeking in |
| `rey-midas.webp` | El rey Midas | A king pulling his hands back from his little daughter, a golden fountain and a golden apple around him |
| `panadera-nubes.webp` | La panadera que horneaba nubes | A baker pulling fluffy clouds out of a bread oven at dawn, clouds drifting up the chimney |
| `erizo-abrazos.webp` | El erizo que quería dar abrazos | A hedgehog hugging a tortoise's shell among autumn leaves, both looking delighted |
| `biblioteca-faro.webp` | La biblioteca del faro | A lighthouse at night with its spiral staircase lined with books, warm light inside, stormy sea outside |
| `truenos-bote.webp` | El niño que guardaba truenos en un bote | A boy at a window during a thunderstorm holding an open glass jam jar, grinning instead of hiding |
| `semaforo.webp` | El semáforo que se aburría | A traffic light on a quiet empty corner lit in all three colours at once, one small van stopped below |
| `pulpo-orquesta.webp` | El pulpo de la orquesta | An octopus playing eight instruments at once on a coral reef stage with a small audience of fish |
| `abuela-pirata.webp` | La abuela pirata | A grandmother in an armchair wearing a three-cornered pirate hat, a map and a telescope on her lap, a girl beside her |
| `monstruo-armario.webp` | El monstruo del armario | A shy toothy monster inside a wardrobe playing cards with a boy sitting on the bedroom floor |
| `arbol-paraguas.webp` | El árbol que daba paraguas | A tree in a village square growing umbrellas instead of fruit, a wooden box of returned umbrellas at its trunk |
| `estrella-de-mar.webp` | La estrella de mar que quería subir al cielo | A starfish at the surface of a glassy night sea with the whole starry sky reflected around it |
| `tren-medianoche.webp` | El tren de medianoche | A soft cosy night train with a bear driver and glowing windows, crossing a field of low clouds |
| `oveja-cuenta-ninos.webp` | La oveja que contaba niños | A sheep in bed counting children who are climbing and playing on a fence instead of jumping over it |
| `reloj-al-reves.webp` | El reloj que iba al revés | A wall clock with its hands running backwards in a quiet living room, a grandfather and a child looking at it |
| `dinosaurio-parque.webp` | El dinosaurio del parque | A cement dinosaur slide stretching its neck and walking through an empty playground at night |
| `carta-cien-anos.webp` | La carta que tardó cien años | An old yellowed envelope found inside a broken wall, dust in the daylight, a builder's hand holding it |

## 4. Generarlas todas de una vez

Si prefieres no ir una por una, `scripts/generar-imagenes.mjs` las pide por ti
con tu propia clave de API, usando el mismo bloque de estilo, la misma imagen de
referencia y los nombres de archivo ya correctos.

```bash
export OPENAI_API_KEY="tu-clave"        # o GEMINI_API_KEY
node scripts/generar-imagenes.mjs --listar     # qué hay y qué falta
node scripts/generar-imagenes.mjs              # genera las que falten
```

- La clave **solo se lee del entorno**: no se guarda en ningún archivo del
  proyecto ni se la mandes a nadie.
- Antes de empezar dice cuántas va a generar y espera a que escribas `si`,
  porque cada imagen gasta crédito de tu cuenta.
- Manda `img/luna-dormida.webp` como referencia de estilo en cada petición, que
  es lo que hace que se parezcan entre sí. Se cambia con `--referencia`.
- Si una falla, sigue con las demás y al final te dice cuáles reintentar.
- Las que ya existen se saltan, así que puedes pararlo y retomarlo.

Opciones: `--proveedor openai|gemini`, `--modelo <nombre>`, `--calidad
low|medium|high`, `--rehacer`, `--sin-referencia`, `--si` (sin preguntar), o
pasarle ids sueltos: `node scripts/generar-imagenes.mjs tres-cerditos aladino`.

Los nombres de modelo por defecto son `gpt-image-1` y `gemini-2.5-flash-image`.
Si tu proveedor ha sacado otro más nuevo, pásalo con `--modelo`.

**Cuánto cuesta**: depende del proveedor, el modelo y la calidad, y los precios
cambian; mira la tarifa vigente antes de lanzar las 61. En calidad `medium`
suele ser cuestión de céntimos por imagen, pero compruébalo tú.

## 5. Después de generarlas

Ajustar tamaño y convertir a WebP (en Mac, con `cwebp` de `brew install webp`):

```bash
for f in img/*.png img/*.jpg; do cwebp -q 80 -resize 1200 0 "$f" -o "${f%.*}.webp" && rm "$f"; done
```

Y después, para que la app las recoja:

```bash
node scripts/vincular-imagenes.mjs
```

Cuando añadas o cambies ilustraciones, sube el número de versión de la caché en
`sw.js` (`irati-v4` → `irati-v5`) para que los móviles ya instalados se enteren.
