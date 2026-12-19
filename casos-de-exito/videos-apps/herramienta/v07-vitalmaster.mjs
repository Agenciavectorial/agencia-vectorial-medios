import { hacerVideo } from './motor.mjs';
import fs from 'node:fs';
const IMG = '/home/user/agenciavectorial/img/vm-reunion/';
const cfg = { salida: process.argv[2] || 'v/07-crm-vitalmaster', pc: true, titulo: 'CRM para tienda natural', subtitulo: 'Asistente con IA, asesoras y ventas', icono: '🌿', acento: '#7BC96F', tinta: '#0d2a10', fondo: '#07130a', guardarTmp: true,
  cierre: 'Un CRM a la medida, con un asistente que atiende tu página y le pasa el cliente a tu equipo.' };
const r = await hacerVideo(cfg, async (c) => {
  const p = c.p;
  // Escena: muestra una captura y la recorre con un acercamiento suave (de [z0,x0,y0] a [z1,x1,y1]).
  const escena = async (img, seg, a, b) => {
    await p.setContent(`<html><body style="margin:0;overflow:hidden;background:#fff"><img id="i" src="data:image/jpeg;base64,${fs.readFileSync(IMG + img).toString('base64')}" style="width:1100px;transform-origin:0 0;display:block"></body></html>`);
    await p.evaluate(() => document.getElementById('i').decode());
    const n = Math.max(2, Math.round(seg * 8));
    for (let k = 0; k < n; k++) {
      const t = k / (n - 1), e = t * t * (3 - 2 * t), L = (u, v) => u + (v - u) * e;
      await p.evaluate(([z, x, y]) => { document.getElementById('i').style.transform = `translate(${-x}px,${-y}px) scale(${z})`; }, [L(a[0], b[0]), L(a[1], b[1]), L(a[2], b[2])]);
      await c.hold(seg / n);
    }
  };
  c.texto('¿Tu tienda recibe consultas <b>día y noche</b> y nadie alcanza a responder?', 'gancho'); await escena('crm-ventas.jpg', 3.0, [1, 0, 0], [1.15, 40, 30]);
  c.texto('Un <b>asistente con IA</b> atiende la página, arma el pedido y pide el WhatsApp'); await escena('crm-asistente.jpg', 4.0, [1.3, 300, 140], [1.55, 1000, 300]);
  c.texto('El cliente pasa <b>solo</b> a la asesora que le toca, según la etapa'); await escena('crm-reparto.jpg', 3.6, [1.4, 280, 120], [1.6, 450, 320]);
  c.texto('Pegas un chat de WhatsApp y el CRM <b>crea la ficha</b> del cliente'); await escena('crm-pegar.jpg', 3.2, [1.4, 180, 70], [1.6, 250, 140]);
  c.texto('Y ves cada venta en su etapa: <b>de consulta a pagado</b>'); await escena('crm-ventas.jpg', 3.6, [1.6, 160, 130], [1.6, 780, 130]);
  c.texto('Con <b>flujos automáticos</b> por palabra clave y horario'); await escena('crm-flujos.jpg', 3.0, [1.3, 220, 160], [1.45, 380, 210]);
});
console.log(JSON.stringify(r));
