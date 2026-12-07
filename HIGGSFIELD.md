# El Mundo de Sofi — Assets para Higgsfield

Guarda cada imagen con **exactamente** el nombre indicado dentro de `assets/` (por carpeta).
Cuando tengas una, la pones en su lugar y el juego la usa automáticamente (reemplaza al dibujo temporal).

## Reglas para que todo encaje

1. **Mismo estilo en todo.** Usa siempre el bloque de ESTILO de abajo al inicio del prompt.
2. **Usa a Sofi como referencia.** Genera primero `sofi-leotardo.png`; cuando te guste, úsala como *imagen de referencia / character reference* para todas las demás de Sofi. Igual con Cleo.
3. **Fondo transparente** (PNG) para personajes y accesorios. Si Higgsfield te la da con fondo blanco, quítalo (Higgsfield remove background, remove.bg, o en el iPhone: mantener presionado el sujeto en Fotos → "Copiar" / "Compartir").
4. **Mismo encuadre para todas las Sofis:** vertical 2:3 (ej. 1024×1536), cuerpo completo, de frente, centrada, la cabeza cerca del borde de arriba y los pies cerca del borde de abajo. Así al cambiar de vestido no "salta".
5. **Accesorios sueltos:** cada uno solo, de frente, centrado, cuadrado (1024×1024), llenando ~80% de la imagen. Yo ajusto la posición sobre ella en el código.
6. **Fondos e icono:** sin transparencia.

### Bloque de ESTILO (pegar al inicio de cada prompt)
```
Cute 2D cartoon illustration for a preschool kids mobile game, chibi proportions with big head and big sparkly eyes, soft pastel colors, clean thick outlines, flat colors with soft highlights, gentle and adorable, high quality, centered, plain white background
```

### Descripción de Sofi (pegar en todo lo de Sofi)
```
a 4-year-old girl with fair skin, rosy cheeks, big dark brown eyes, dark brown hair pulled back tightly in a ballet bun, happy open smile, no tiara, no crown, no hair accessories
```

### Descripción de Cleo
```
a fluffy border collie puppy dog, black and white coat (white muzzle, white chest and white blaze down the face, black ears and black back), big friendly eyes, happy expression
```

---

## 1. Sofi — outfits completos (carpeta `assets/sofi/`)

Los vestidos son imágenes de **Sofi completa** ya vestida (es lo que mejor sale con IA). Todas con la misma pose:
`full body, front view, standing in ballet first position, arms slightly open away from the body, feet visible`

| Archivo | Qué es | Prompt (después de ESTILO + descripción de Sofi) |
|---|---|---|
| `sofi-leotardo.png` | **BASE** (la primera que debes hacer) | wearing a simple light pink ballet leotard, cream ballet tights and no shoes, no accessories |
| `sofi-tutu-rosa.png` | El de la foto | wearing a pink sparkly lace ballet leotard with thin straps and a fluffy layered tulle tutu that fades from white to pink, a small pink satin bow with a pink flower at the waist, cream tights, no shoes |
| `sofi-tutu-arcoiris.png` | Tutú arcoíris | wearing a white leotard and a fluffy rainbow layered tulle tutu (pink, orange, yellow, mint, blue, lilac), cream tights, no shoes |
| `sofi-vestido-unicornio.png` | Vestido unicornio | wearing a lilac party dress with a cute unicorn printed on the chest, puffy sleeves and sparkly pastel skirt, cream tights, no shoes |
| `sofi-tutu-lila.png` | Tutú lila con estrellas | wearing a lavender leotard and a lavender tulle tutu with little golden stars, cream tights, no shoes |
| `sofi-princesa.png` | Vestido de princesa | wearing a long pink princess ball gown with puffy sleeves and sparkles, no shoes visible under the gown |

> Importante: **sin zapatos, sin corona y sin accesorios** en estas (la base ya dice `no tiara, no crown`). Los zapatos, coronas y diademas se ponen encima en el juego. Usa como referencia una de las Sofis que ya te gustaron para que salga igual.
> (Si en `sofi-princesa` no se ven pies, está bien.)

---

## 2. Accesorios (carpeta `assets/accesorios/`)

Prompt: ESTILO + `single object only, no character, front view, isolated` + lo de la tabla.

| Archivo | Categoría | Prompt |
|---|---|---|
| `corona-rosa.png` | Cabeza | small princess tiara with pink heart gems and silver, like a little girl's crown |
| `diadema-unicornio.png` | Cabeza | unicorn headband with a golden spiral horn, pastel ears and small flowers |
| `corona-flores.png` | Cabeza | flower crown of pastel pink, lilac and white flowers |
| `mono-rosa.png` | Cabeza | big pink satin hair bow |
| `zapatillas-ballet.png` | Zapatos | ONE single pink satin ballet slipper (only one shoe), seen from the front, toe pointing down |
| `crocs-rosas.png` | Zapatos | ONE single pink kids clog with cute charms (strawberry, flower), only one shoe, seen from the front |
| `botas-brillo.png` | Zapatos | ONE single sparkly silver glitter kids ankle boot, only one, seen from the front |
| `collar-perlas.png` | Cuello | small pearl necklace with a pink heart pendant |
| `collar-arcoiris.png` | Cuello | colorful rainbow bead necklace |
| `alas-unicornio.png` | Espalda | pair of small rainbow pastel fairy wings, spread open, front view |
| `alas-mariposa.png` | Espalda | pair of pink and lilac butterfly wings with sparkles, spread open |
| `varita-estrella.png` | Mano | magic wand with a golden star and pink ribbon, vertical |
| `globo-unicornio.png` | Mano | unicorn shaped balloon on a string |

---

## 3. Cleo (carpeta `assets/cleo/`)

Encuadre cuadrado 1024×1024, cuerpo completo, **sentada de frente**, mismo encuadre en todas.

| Archivo | Prompt (ESTILO + descripción de Cleo) |
|---|---|
| `cleo.png` | **BASE**: sitting, front view, tongue slightly out, wagging tail |
| `cleo-feliz.png` | same dog, sitting, eyes closed happy, mouth open barking |

Accesorios de Cleo (carpeta `assets/cleo/`, cuadrados, objeto solo):
| Archivo | Prompt |
|---|---|
| ~~`cleo-mono`, `cleo-corona`, `cleo-cuerno`~~ | Ya no hacen falta: Cleo usa el moño, la tiara y la diadema de unicornio de Sofi |
| `cleo-panoleta.png` | `a single rainbow pastel bandana neckerchief, folded triangle shape, product shot of the object only, no animal, no dog, no character, nobody wearing it, isolated on plain white background` |

> Si Higgsfield insiste en dibujar un perrito, quita la palabra *dog* del prompt y agrega *product shot, object only, no animal*.

---

## 4. Las primas (carpeta `assets/primas/`)

Avatares para la videollamada: **busto (cabeza y hombros), de frente, sonriendo, saludando con la mano**, fondo de color sólido pastel (no transparente), cuadrado.

| Archivo | Prompt |
|---|---|
| `ines.png` | ESTILO + `portrait of a girl named Inés, [EDAD] years old, [COLOR Y PELO], [COLOR DE OJOS], waving hello, pastel mint background` |
| `hana.png` | ESTILO + `portrait of a girl named Hana, [EDAD] years old, [COLOR Y PELO], [COLOR DE OJOS], waving hello, pastel peach background` |

Llena los corchetes con cómo son ellas (edad, pelo, lentes, etc.).

**Opcional (¡muy recomendado!): video de la llamada**
Con image-to-video de Higgsfield, anima cada avatar 5 segundos: `waving hello and talking happily, looping`.
- `ines-llamada.mp4`
- `hana-llamada.mp4`

**Voces:** pídele a cada prima una nota de voz corta (5–10 s) tipo "¡Hola Sofi! ¡Qué bonita estás! ¿Bailamos?". Guárdalas como `ines-hola.m4a` y `hana-hola.m4a`. (Si no hay, el juego usa una voz automática.)

---

## 5. Escenario e icono (carpeta `assets/escenario/`)

| Archivo | Tamaño | Prompt |
|---|---|---|
| `cuarto.png` | vertical 9:16 (1080×1920) | ESTILO + `cozy little girl's bedroom background, pastel pink and lilac walls, a rainbow painted on the wall, a small window with clouds, a unicorn plush toy, a tiny wardrobe, a round fluffy rug, empty space in the center and bottom for characters, no people` |
| `icono.png` | cuadrado 1024×1024, **sin transparencia** | ESTILO + descripción de Sofi + `cute face portrait wearing a pink tiara, rainbow and sparkles behind, pink background, app icon, no text` |

---

## Hecho ✅
Ya están en el juego: las 6 Sofis, `corona-rosa`, `diadema-unicornio`, `corona-flores`, `mono-rosa`, `varita-estrella`, `alas-mariposa`, `alas-unicornio`, `collar-perlas`, `collar-arcoiris`, `zapatillas-ballet`, `crocs-rosas`, `botas-brillo`, `cleo` y `cleo-feliz`. Cleo usa el moño, la tiara y la diadema de Sofi.

**Faltan:** `globo-unicornio`, `cleo-panoleta`, `cuarto` e `icono`. (Inés y Hana ya no: el teléfono está apagado por ahora.)
**Zapatos:** ahora se pide **un solo zapato** (el juego lo pone en cada pie).

## Cuando pongas un PNG nuevo

1. Cópialo a su carpeta con el nombre exacto (ej. `assets/accesorios/corona-rosa.png`). El `.svg` temporal se puede quedar; el juego prefiere el `.png`.
2. Si un accesorio queda chueco sobre Sofi o Cleo, ajusta sus números `place: { x, y, w }` en `js/config.js` (o pídemelo y lo acomodo).
3. Icono nuevo: guarda `assets/escenario/icono.png` y corre `./make-icons.sh`.

## Checklist rápido

- [ ] sofi-leotardo (base) → luego las otras 5 Sofis
- [ ] 13 accesorios
- [ ] cleo + cleo-feliz + 4 accesorios de Cleo
- [ ] ines + hana (+ videos y voces opcionales)
- [ ] cuarto + icono
