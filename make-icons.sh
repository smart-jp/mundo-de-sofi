#!/bin/sh
# Genera los iconos de la app a partir de assets/escenario/icono.png (o .svg)
cd "$(dirname "$0")"
SRC=assets/escenario/icono.png
[ -f "$SRC" ] || SRC=assets/escenario/icono.svg
mkdir -p icons
if [ "${SRC##*.}" = "svg" ]; then
  rsvg-convert -w 512 -h 512 "$SRC" -o icons/icon-512.png
else
  sips -z 512 512 "$SRC" --out icons/icon-512.png >/dev/null
fi
sips -z 192 192 icons/icon-512.png --out icons/icon-192.png >/dev/null
sips -z 180 180 icons/icon-512.png --out icons/apple-touch-icon.png >/dev/null
echo "Iconos listos en icons/"
