// Sube los videos de casos de éxito a Contenidos del CRM de la agencia, en estado Aprobación.
//   CRM_CLAVE=<clave de administrador> node subir-al-crm.mjs
// Mismo funcionamiento que el de los videos de las apps (rama de Vectorial).
import fs from 'node:fs';
const clave = process.env.CRM_CLAVE;
if (!clave) { console.error('Falta CRM_CLAVE'); process.exit(1); }
const ops = JSON.parse(fs.readFileSync(new URL('./contenidos-crm.json', import.meta.url), 'utf8'));
for (const op of ops) {
  const r = await fetch('https://agenciavectorial.com/api/crm', { method: 'POST', headers: { 'content-type': 'application/json', 'x-clave': clave }, body: JSON.stringify({ ...op, ahora: new Date().toISOString() }) });
  const j = await r.json().catch(() => ({}));
  console.log(r.ok && j.ok ? '✓' : '✗', op.contenido.titulo, j.error || '');
}
