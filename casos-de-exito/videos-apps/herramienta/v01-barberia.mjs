import { hacerVideo } from './motor.mjs';
const B = process.env.BASE || 'http://127.0.0.1:8801';
const cfg = { salida: process.argv[2] || 'v/01-barberia', titulo: 'App para barberías', subtitulo: 'Reservas, agenda y caja en el celular', icono: '💈', acento: '#E5B85C', tinta: '#1a1306', fondo: '#0b0906', guardarTmp: true };
const fuera = async (c) => { for (const t of ['Saltar', 'Ahora no']) { const l = c.p.getByText(t, { exact: true }); if (await l.count()) { await l.first().click().catch(() => {}); await c.espera(400); } } };
const r = await hacerVideo(cfg, async (c) => {
  await c.ir(B + '/reservar/');
  c.texto('¿Tu barbería todavía agenda por <b>WhatsApp y cuaderno?</b>', 'gancho'); await c.hold(2.6);
  c.texto('Tus clientes reservan <b>solos</b>, sin crear cuenta'); await c.scroll(330, 1.4); await c.hold(0.5);
  await c.tap(c.p.getByText('Agendar').nth(1), 0.3);
  c.texto('Escogen su <b>barbero</b>…'); await c.hold(1.0); await c.tap(c.p.getByText('JULIÁN'), 0.3);
  c.texto('…y la <b>hora libre</b>. Las ocupadas se bloquean solas'); await c.hold(1.2); await c.tap(c.p.locator('button:has-text("p. m.")').nth(4), 1.6);
  await c.ir(B + '/panel/?demo=dueno'); await fuera(c);
  c.texto('Tú ves cómo va tu negocio <b>apenas abres</b>'); await c.hold(2.2);
  c.texto('Tu <b>agenda del día</b>: llegó, cobrar, WhatsApp'); await c.hash('#/agenda'); await fuera(c); await c.hold(1.6); await c.scroll(380, 1.4);
  c.texto('Cuánto <b>entró, salió y te quedó</b>, sin calculadora'); await c.hash('#/cuentas'); await c.hold(1.8); await c.scroll(420, 1.5);
  c.texto('Y cuáles clientes <b>vuelven</b> y cuáles no'); await c.hash('#/fidelizacion'); await c.hold(1.6); await c.scroll(450, 1.6); await c.hold(0.7);
});
console.log(JSON.stringify(r));
