# Herramienta para grabar los videos

- `motor.mjs`: abre la app en un celular dentro de un "estudio" vertical (título, texto por escena, gancho y cierre) y arma el MP4 con ffmpeg. No usa voz.
- `v01-…` a `v08-…`: el guion de cada video (qué pantallas, qué toques y qué texto).
- `srv-barb.mjs`: levanta la app de barbería o de uñas en local con los datos de ejemplo al día.
- `semilla.mjs`: datos inventados para el CRM de la agencia en modo local.

Cada guion espera su app corriendo en local (puertos 8801 a 8808). Ninguno llama a OpenAI: los asistentes corren sin llave, en modo local.
