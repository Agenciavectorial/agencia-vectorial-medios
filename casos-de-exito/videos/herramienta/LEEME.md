# Herramienta de los videos de casos (páginas web)

Así se hicieron los videos de The Fedex, Cayenasam y la página nueva de la agencia, con el mismo estilo de los anteriores (gancho, celular con la página real, tarjetas numeradas y cierre de la agencia).

1. `grabar.cjs pasos/<caso>.cjs <carpeta>`: abre la página en formato celular (350×700, pantalla doble) y la graba cuadro por cuadro mientras sigue los pasos. Guarda `grabacion.mp4` y `marcas.json` (el segundo en que empieza cada escena).
2. `armar.py <carpeta> <musica.mp3>`: junta `base.json` (textos) con las marcas, escribe `plan.json`, crea las capas (`capas.cjs`) y monta el video (`montar.py`).

Necesita Node con Playwright, Python 3 y ffmpeg. Todo lo que usa está en esta carpeta: `activos/` tiene las letras (Poppins y Fraunces), `cierre.mp4` (el cierre de 4 s de los videos anteriores) y la música (`musica-a/b/c.mp3`). Si los mueves, usa la variable `ACTIVOS=/ruta`.

## Ponerle la voz a un video (sin volver a grabar)
`grabaciones/<caso>/` guarda la grabación original (`grabacion.mp4`), las marcas y los textos (`base.json`) de cada video nuevo.
1. Genera la voz en ElevenLabs con el «Guion de voz seguido» del `guion.md` del video (voz Valentina).
2. Copia la carpeta `grabaciones/<caso>` a otro lado y pon ahí la voz como `voz.mp3`.
3. `python3 armar.py <esa carpeta> activos/musica-c.mp3`: sale `video.mp4` con la voz encima (entra a los 0,3 s) y la música más baja.
4. Reemplaza el `video.mp4` de `videos/<caso>/`.
Si cambias un texto o una tarjeta, edita `base.json` antes del paso 3.

Música usada: Fedex con `musica-a`, Cayenasam con `musica-b`, la agencia y Amelia con `musica-c` (también queda anotado en su `plan.json`).

## Otras herramientas
- `carrusel.cjs <carrusel.json> <carpeta>`: hace los carruseles de 1080×1350 (ver `casos-de-exito/enero/carruseles/*.json`). Los textos de todos los carruseles están juntos en `enero/copys-carruseles.json`.
- `revisar-web.cjs`: revisa una web en celular (páginas que se salen, errores, enlaces rotos, fotos sin texto, letra pequeña) y saca capturas.
- `mirar.cjs <url> <salida.png> [1]`: captura de una página en celular (con 1, la página completa).
- `medir-saltos.cjs`: mide cuánto «salta» la página al cargar en un celular lento (el CLS de Google).

Las páginas se grabaron servidas desde su propio repositorio (misma página que la publicada).
