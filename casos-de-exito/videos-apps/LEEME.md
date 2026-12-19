# Videos de las apps de la agencia

Pedido de Christian del 19 de diciembre de 2026. Cada carpeta tiene:
- `video.mp4`: vertical 1080×1920, de 20 a 27 segundos, grabado de la app real con **datos de ejemplo**.
- `portada.jpg`: el primer cuadro, con el gancho.
- `guion.md`: gancho, problema, 3 cosas que hace, cierre y el texto de la voz.
- `texto.txt`: el copy para publicar.

| # | App | Duración | Archivos |
|---|---|---|---|
| 01 | App para barberías | 26 s | [video](01-barberia/video.mp4) · [guion](01-barberia/guion.md) · [texto](01-barberia/texto.txt) |
| 02 | App para spa de uñas | 26 s | [video](02-spa-unas/video.mp4) · [guion](02-spa-unas/guion.md) · [texto](02-spa-unas/texto.txt) |
| 03 | MaxCool · plataforma de ventas | 21 s | [video](03-maxcool/video.mp4) · [guion](03-maxcool/guion.md) · [texto](03-maxcool/texto.txt) |
| 04 | Mis Cuentas | 24 s | [video](04-mis-cuentas/video.mp4) · [guion](04-mis-cuentas/guion.md) · [texto](04-mis-cuentas/texto.txt) |
| 05 | Esencia · tareas y hábitos | 22 s | [video](05-tareas-esencia/video.mp4) · [guion](05-tareas-esencia/guion.md) · [texto](05-tareas-esencia/texto.txt) |
| 06 | CRM para agencia de viajes | 24 s | [video](06-crm-cayenasam/video.mp4) · [guion](06-crm-cayenasam/guion.md) · [texto](06-crm-cayenasam/texto.txt) |
| 07 | CRM para tienda natural | 24 s | [video](07-crm-vitalmaster/video.mp4) · [guion](07-crm-vitalmaster/guion.md) · [texto](07-crm-vitalmaster/texto.txt) |
| 08 | CRM de Agencia Vectorial | 20 s | [video](08-crm-agencia/video.mp4) · [guion](08-crm-agencia/guion.md) · [texto](08-crm-agencia/texto.txt) |

## Cómo se hicieron
- Barbería, spa, MaxCool, Mis Cuentas, Esencia y el CRM de la agencia se grabaron en un servidor de prueba, con los datos de ejemplo de cada app.
- El CRM de Cayenasam se grabó en su modo demostración, con clientes inventados.
- VitalMaster sale de las capturas de la reunión (`img/vm-reunion` del repo agenciavectorial). No se usaron las pantallas con visitantes reales ni la de las claves.
- Los nombres de clientes reales que traían los ejemplos (por ejemplo en Mis Cuentas y Esencia) se cambiaron por nombres inventados.

## Pendiente
- **Voz:** ElevenLabs sin saldo hasta el 5 de enero de 2027 y OpenAI prohibido. El texto de la voz está en cada `guion.md`.
- **Subir a Contenidos del CRM (estado Aprobación):** hace falta la clave de administrador del CRM. Todo queda listo en `contenidos-crm.json`. Para subirlo:
  `CRM_CLAVE=... node subir-al-crm.mjs`
