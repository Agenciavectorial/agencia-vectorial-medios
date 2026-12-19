import { hacerVideo } from './motor.mjs';
const B = 'http://localhost:8807';
const cfg = { salida: process.argv[2] || 'v/06-crm-cayenasam', titulo: 'CRM para agencia de viajes', subtitulo: 'WhatsApp, asesoras e IA en un solo lugar', icono: '✈️', acento: '#F5B820', tinta: '#0b2a6b', fondo: '#06142f', guardarTmp: true,
  reemplazos: [['Elizabeth (demostración)', 'Gerente'], ['Elizabeth', 'Natalia']], ocultar: ['.demo-bar', '.cv-hint'],
  cierre: 'Un CRM a la medida: tus líneas de WhatsApp, tu equipo y tus ventas, ordenados.' };
const r = await hacerVideo(cfg, async (c) => {
  const p = c.p; await p.goto(B + '/crm/'); await c.espera(800); await p.getByText('Probar el CRM ahora').click(); await c.espera(4500);
  const nav = async (t) => { await c.tap(p.locator('button:visible, a:visible').filter({ hasText: t }).first(), 0); await c.espera(600); };
  c.texto('¿Tus asesoras pierden clientes entre <b>tantos chats de WhatsApp?</b>', 'gancho'); await c.hold(2.8);
  c.texto('Todas las líneas de WhatsApp e Instagram en <b>una sola bandeja</b>'); await nav('Bandeja'); await c.hold(1.8); await c.scroll(250, 1.0);
  c.texto('Cada chat queda con su <b>asesora</b> y su historial'); await c.tap(p.getByText('Carla Jiménez').first(), 2.2, { espera: 1200 });
  await p.goBack().catch(() => {}); await c.espera(600);
  c.texto('Todos los clientes, con su <b>etapa</b> y de dónde llegaron'); await nav('Clientes'); await c.hold(1.6); await c.scroll(380, 1.3);
  c.texto('Y el embudo de ventas: de <b>consulta a viaje pagado</b>'); await nav('Ventas'); await c.hold(1.2); await c.scroll(330, 1.1);
  for (let i = 0; i < 6; i++) { await p.evaluate(() => { const k = [...document.querySelectorAll('*')].find(e => e.scrollWidth > e.clientWidth + 50 && getComputedStyle(e).overflowX !== 'visible' && getComputedStyle(e).overflowX !== 'hidden'); k && k.scrollBy(85, 0); }); await c.espera(60); await c.hold(0.22); }
  c.texto('Tu día: qué responder, a quién llamar y <b>cuánto entró</b>'); await nav('Mi día'); await c.hold(1.6); await c.scroll(450, 1.5); await c.hold(0.6);
});
console.log(JSON.stringify(r));
