import { hacerVideo } from './motor.mjs';
import fs from 'node:fs';
const B = 'http://localhost:8808';
const datos = fs.readFileSync(new URL('./av-crm/datos.json', import.meta.url), 'utf8');
const cfg = { salida: process.argv[2] || 'v/08-crm-agencia', titulo: 'CRM para tu negocio', subtitulo: 'Clientes, cobros y contenido en orden', icono: '🚀', acento: '#A78BFA', tinta: '#1a0b3b', fondo: '#0d0820', guardarTmp: true,
  reemplazos: [['Cristian', 'Laura']], ocultar: ['.aviso'],
  antes: async (ctx) => ctx.addInitScript((d) => { localStorage.setItem('crm_local', d); }, datos),
  cierre: 'El mismo CRM que usamos en la agencia, adaptado a cómo vende tu negocio.' };
const r = await hacerVideo(cfg, async (c) => {
  const p = c.p; await p.clock.setFixedTime(new Date('2026-12-19T15:00:00-05:00'));
  await p.goto(B + '/crm.html'); await c.espera(2000);
  const nav = async (t) => { await c.tap(p.locator('nav button:visible, nav a:visible, button:visible').filter({ hasText: t }).last(), 0); await c.espera(700); await p.evaluate(() => window.scrollTo(0, 0)); };
  c.texto('¿Se te olvida a quién <b>escribirle</b> y a quién <b>cobrarle?</b>', 'gancho'); await c.hold(2.7);
  c.texto('Cada mañana te dice <b>qué hacer hoy</b> y quién espera respuesta'); await c.scroll(480, 1.8); await c.hold(0.6);
  c.texto('Tu embudo: de <b>nuevo contacto</b> a <b>cliente que paga</b>'); await nav('Embudo'); await c.hold(1.6); await c.scroll(420, 1.4);
  c.texto('Los <b>cobros</b> con fecha, y el recordatorio por WhatsApp listo'); await nav('Cobros'); await c.hold(2.0); await c.scroll(250, 1.0);
  c.texto('Y el <b>contenido</b> de tus redes, de la idea a publicado'); await nav('Contenido'); await c.hold(1.8); await c.scroll(380, 1.4); await c.hold(0.5);
});
console.log(JSON.stringify(r));
