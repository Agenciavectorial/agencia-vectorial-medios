import * as O from './crm-ops.js';
import fs from 'node:fs';
const D = O.vacio();
const hoy = new Date('2026-12-19T15:00:00Z'); let n = 0;
const at = (h) => new Date(hoy.getTime() - h * 3600e3).toISOString();
const dia = (d) => new Date(hoy.getTime() + d * 864e5 - 5 * 3600e3).toISOString().slice(0, 10);
const ap = (op, h = 1) => { const r = O.aplicar(D, { autor: 'Equipo', ahora: at(h), nuevo_id: 'x' + (++n), ...op }); if (!r.ok) console.error(op.accion, r.error); return r; };
const L = [
  ['573015550301', 'Sofía Ramírez', 'Café Aroma', 'Cafetería', 'Medellín', 'Instagram', 'Página web + catálogo', 1200000, 'propuesta', 30],
  ['573025550302', 'Juan Esteban Ríos', 'Barbería Norte', 'Barbería', 'Envigado', 'WhatsApp', 'App de citas', 450000, 'ganado', 80],
  ['573035550303', 'Paula Henao', 'Lunas Accesorios', 'Joyería', 'Bello', 'Facebook', 'Tienda online', 1900000, 'reunion', 20],
  ['573045550304', 'Andrés Toro', 'Taller Toro', 'Taller', 'Itagüí', 'TikTok', 'Página web', 890000, 'conversacion', 6],
  ['573055550305', 'Mariana López', 'Spa Brisa', 'Spa', 'Medellín', 'Instagram', 'App de citas + página', 990000, 'cierre', 12],
  ['573065550306', 'Carlos Mejía', 'Pizzería Don Carlo', 'Restaurante', 'Sabaneta', 'Google', 'Catálogo digital', 350000, 'nuevo', 1],
  ['573075550307', 'Daniela Gómez', 'Dulce Hogar', 'Repostería', 'Medellín', 'Instagram', 'Redes sociales', 600000, 'contactado', 3],
  ['573085550308', 'Felipe Arango', 'Gym Fuerza', 'Gimnasio', 'Rionegro', 'WhatsApp', 'Página web + agenda', 1100000, 'propuesta', 40],
  ['573095550309', 'Laura Vélez', 'Óptica Visión', 'Óptica', 'Medellín', 'Facebook', 'Tienda online', 2100000, 'ganado', 150],
  ['573105550310', 'Tomás Restrepo', 'Ferretería El Tornillo', 'Ferretería', 'La Estrella', 'Google', 'Catálogo digital', 400000, 'nuevo', 0.4],
];
const ids = [];
for (const [w, nom, neg, tipo, ciudad, canal, serv, valor, etapa, h] of L) {
  const r = ap({ accion: 'entrada', whatsapp: w, nombre: nom, negocio: neg, tipo, ciudad, canal, servicio: serv, valor, mensaje: 'Hola, quiero información de ' + serv.toLowerCase() }, h);
  ids.push(r.lead.id);
  if (etapa !== 'nuevo') ap({ accion: 'etapa', id: r.lead.id, etapa }, h - 0.2);
}
ap({ accion: 'pago_guardar', id: ids[1], pago: { concepto: 'Anticipo app', monto: 225000, fecha: dia(-2), estado: 'pagado', medio: 'Nequi' } });
ap({ accion: 'pago_guardar', id: ids[1], pago: { concepto: 'Saldo app', monto: 225000, fecha: dia(3), estado: 'pendiente' } });
ap({ accion: 'pago_guardar', id: ids[8], pago: { concepto: 'Anticipo tienda', monto: 1050000, fecha: dia(-6), estado: 'pagado', medio: 'Transferencia' } });
ap({ accion: 'pago_guardar', id: ids[8], pago: { concepto: 'Segunda cuota', monto: 1050000, fecha: dia(1), estado: 'pendiente' } });
ap({ accion: 'pago_guardar', id: ids[4], pago: { concepto: 'Anticipo', monto: 495000, fecha: dia(0), estado: 'pendiente' } });
const C = [['Tu barbería con su propia app', 'Reel', 'publicado'], ['3 errores de una página lenta', 'Carrusel', 'programado'], ['Caso de éxito: spa de uñas', 'Caso de éxito', 'aprobar'], ['Cuánto cuesta una tienda online', 'Reel', 'editar'], ['Detrás de cámaras del equipo', 'Historia', 'grabar'], ['Catálogo para restaurantes', 'Post', 'guion'], ['Ideas para diciembre', 'Reel', 'idea']];
for (const [t, f, e] of C) ap({ accion: 'contenido_guardar', contenido: { titulo: t, formato: f, red: 'Instagram', estado: e, fecha: dia(Math.floor(Math.random() * 10) - 2) } });
fs.writeFileSync('datos.json', JSON.stringify(D));
console.log('leads', D.leads.length, 'contenidos', D.contenidos.length);
