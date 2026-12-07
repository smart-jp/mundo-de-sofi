# El Mundo de Sofi 🩰🦄🐶

Juego para vestir a Sofi y a su perrita Cleo, bailar, tomar fotos y "videollamar" a sus primas Inés y Hana.
Es una PWA: se instala en el iPhone desde Safari y funciona sin internet.

## Probar en la Mac
```bash
python3 -m http.server 8123
```
Abrir http://localhost:8123

## Publicar en GitHub Pages
1. Sube esta carpeta a un repo de GitHub (en el plan gratis, Pages requiere repo **público**).
2. En el repo: Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. Queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Instalar en el iPhone
Abrir el link en **Safari** → botón Compartir → **Agregar a pantalla de inicio**.

## Cosas para papás
- **⚙️ (mantener presionado 1 segundo):** subir un video o nota de voz de cada prima para las llamadas. Se guardan solo en ese iPhone, no en GitHub. Hazlo desde la app ya instalada (Safari y la app instalada guardan cosas por separado).
- Las fotos se guardan en el iPhone (máximo 15) y se pueden enviar con 📤.

## Archivos
- `HIGGSFIELD.md`: lista de imágenes a generar y sus prompts.
- `js/config.js`: catálogo de ropa, posiciones de accesorios, primas y frases.
- `assets/`: imágenes (`.png` de Higgsfield; si falta, usa el `.svg` temporal).
- `sw.js`: modo sin internet. Si cambias el código, sube el número de `CACHE` para forzar la actualización.
