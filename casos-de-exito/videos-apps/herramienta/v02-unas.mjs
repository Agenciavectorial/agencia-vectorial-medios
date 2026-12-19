import { hacerVideo } from './motor.mjs';
const B = process.env.BASE || 'http://127.0.0.1:8802';
const cfg = { salida: process.argv[2] || 'v/02-spa-unas', titulo: 'App para spa de uñas', subtitulo: 'Reservas, comisiones y clientas fieles', icono: '💅', acento: '#F0A6C4', tinta: '#2a0f1c', fondo: '#120a0e', guardarTmp: true, contexto: { permissions: ['notifications'] } };
const fuera = async (c) => { for (const t of ['Saltar', 'Ahora no', 'Entendido']) { const l = c.p.getByText(t, { exact: true }); if (await l.count()) { await l.first().click().catch(() => {}); await c.espera(400); } } };
const r = await hacerVideo(cfg, async (c) => {
  await c.ir(B + '/reservar/');
  c.texto('¿Tus clientas te escriben a las <b>11 de la noche</b> para pedir cita?', 'gancho'); await c.hold(2.8);
  c.texto('Con esta app reservan <b>solas</b>, a cualquier hora'); await c.scroll(300, 1.3); await c.hold(0.4);
  await c.tap(c.p.getByText('Agendar').first(), 0.3);
  c.texto('Escogen <b>quién las atiende</b>…'); await c.hold(0.9); await c.tap(c.p.getByText('Valentina').first(), 0.3);
  c.texto('…y la <b>hora libre</b>. Sin chats eternos'); await c.hold(1.0); await c.tap(c.p.locator('button:has-text("a. m.")').nth(5), 1.5);
  await c.ir(B + '/panel/?demo=dueno'); await fuera(c); await c.quitar('Activa tus avisos'); await c.espera(300);
  c.texto('Tú ves <b>cómo va el mes</b> en un vistazo'); await c.hold(2.2);
  c.texto('La <b>agenda de todo el equipo</b>, con WhatsApp a un toque'); await c.hash('#/agenda'); await fuera(c); await c.hold(1.5); await c.scroll(360, 1.3);
  c.texto('Ingresos, gastos y <b>comisiones</b> calculadas solas'); await c.hash('#/cuentas'); await c.hold(2.0); await c.scroll(380, 1.4);
  c.texto('Y te avisa a qué clientas <b>escribirles para que vuelvan</b>'); await c.hash('#/fidelizacion'); await c.hold(1.6); await c.tap(c.p.getByText('Recuperar', { exact: false }).first(), 1.8);
});
console.log(JSON.stringify(r));
