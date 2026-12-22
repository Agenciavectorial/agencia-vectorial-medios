# Herramienta de los videos de casos (páginas web)

Así se hicieron los videos de The Fedex, Cayenasam y la página nueva de la agencia, con el mismo estilo de los anteriores (gancho, celular con la página real, tarjetas numeradas y cierre de la agencia).

1. `grabar.cjs pasos/<caso>.cjs <carpeta>`: abre la página en formato celular (350×700, pantalla doble) y la graba cuadro por cuadro mientras sigue los pasos. Guarda `grabacion.mp4` y `marcas.json` (el segundo en que empieza cada escena).
2. `armar.py <carpeta> <musica.mp3>`: junta `base.json` (textos) con las marcas, escribe `plan.json`, crea las capas (`capas.cjs`) y monta el video (`montar.py`).

Necesita Node con Playwright, Python 3 y ffmpeg. En `capas.cjs` y `montar.py` la carpeta `A` apunta a los activos: letras Poppins (las de la web de la agencia), `cierre.mp4` (el cierre de 4 s de los videos anteriores) y la música (sacada de los videos anteriores). Cámbiala a donde los tengas.

Las páginas se grabaron servidas desde su propio repositorio (misma página que la publicada).
