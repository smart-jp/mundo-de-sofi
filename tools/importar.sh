#!/bin/sh
# Importa las imágenes de Higgsfield.
# 1) Guarda tus imágenes en la carpeta  higgsfield/  con el nombre de HIGGSFIELD.md
#    (ej. higgsfield/sofi-princesa.png, higgsfield/cleo.png, higgsfield/corona-rosa.png)
# 2) Corre:  ./tools/importar.sh
# Quita el fondo, encuadra y copia cada una a su carpeta en assets/.
cd "$(dirname "$0")/.."
mkdir -p higgsfield
for f in higgsfield/*; do
  [ -f "$f" ] || continue
  name=$(basename "$f"); base="${name%.*}"
  case "$base" in
    sofi-*)              swift tools/procesar.swift sofi "$f" "assets/sofi/$base.png" ;;
    cleo|cleo-feliz)     swift tools/procesar.swift cleo "$f" "assets/cleo/$base.png" ;;
    cleo-*)              swift tools/procesar.swift accesorio "$f" "assets/cleo/$base.png" ;;
    ines|hana)           sips -s format png -z 600 600 "$f" --out "assets/primas/$base.png" >/dev/null && echo "✓ $base.png" ;;
    *-llamada|*-hola)    cp "$f" "assets/primas/$name" && echo "✓ $name" ;;
    cuarto)              sips -s format png "$f" --out "assets/escenario/cuarto.png" >/dev/null && echo "✓ cuarto.png" ;;
    icono)               sips -s format png "$f" --out "assets/escenario/icono.png" >/dev/null && ./make-icons.sh ;;
    *)                   swift tools/procesar.swift accesorio "$f" "assets/accesorios/$base.png" ;;
  esac
done
