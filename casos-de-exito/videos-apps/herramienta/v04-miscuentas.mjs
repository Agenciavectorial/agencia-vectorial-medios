import { hacerVideo } from './motor.mjs';
const B = 'http://localhost:8804';
const cfg = { salida: process.argv[2] || 'v/04-mis-cuentas', titulo: 'Mis Cuentas', subtitulo: 'Tu plata y la de tu negocio, juntas', icono: '💜', acento: '#B57BFF', tinta: '#1d0b33', fondo: '#0d0716', guardarTmp: true, contexto: { serviceWorkers: 'block' },
  reemplazos: [['Cristian', 'Laura'], ['Agencia Vectorial', 'Mi Estudio'], ['The Fedex Barber', 'Barbería Norte'], ['Vegan restaurante', 'Restaurante Verde'], ['Carmen IA', 'Asesoría Carmen'], ['Móvil Shop', 'Tienda Celular'], ['Manhattan', 'Bar Central'], ['La Barbería 2006', 'Barbería Clásica'], ['IA Store Perú', 'Tienda IA'], ['Bi You', 'Lunas Accesorios'], ['La de la llanta', 'Llantera'], ['Cibercellis', 'CiberRed'], ['Marbar', 'Llantas Ruiz'], ['Kath', 'Sofía'], ['Federico', 'Felipe'], ['Jair', 'Óscar'], ['Jonathan', 'Julio'], ['Eros', 'Esteban'], ['Amelia', 'Spa Brisa'], ['Fedex', 'Norte']], ocultar: ['.banner-ej', '.chat .modo, .ia-modo'],
  cierre: 'Una app de finanzas con tu marca para tus clientes, o a la medida para tu negocio.' };
const r = await hacerVideo(cfg, async (c) => {
  const p = c.p; await c.ir(B + '/'); await c.espera(800);
  c.texto('¿Llega fin de mes y no sabes <b>en qué se fue la plata?</b>', 'gancho'); await c.hold(2.7);
  c.texto('Todo lo que tienes, <b>personal y del negocio</b>, en un solo número'); await c.hold(1.4); await c.scroll(420, 1.6);
  c.texto('Te recuerda <b>qué cobrar y qué pagar</b>, a tiempo'); await c.scroll(520, 1.8); await c.hold(0.8);
  await p.evaluate(() => window.scrollTo(0, 0));
  c.texto('Le cuentas al asistente lo que pasó, <b>como a un amigo</b>'); await c.tap(p.locator('.top [data-act="asistente"]'), 0.6);
  await c.escribir(p.locator('#chat-txt'), 'gasté 25 mil en almuerzo con la tarjeta', 1.6); await p.press('#chat-txt', 'Enter'); await c.espera(1200);
  c.texto('Y lo anota <b>solo</b>, en la cuenta y categoría correcta'); await c.hold(2.0);
  await p.locator('.chat header [data-act="cerrar"]').click().catch(() => {}); await c.espera(500);
  c.texto('Ves cómo va <b>tu negocio</b> aparte de tu bolsillo'); await c.tap(p.locator('[data-act="modo"][data-id="negocio"]'), 1.2); await c.scroll(450, 1.4);
  c.texto('Y te explica tus números <b>en palabras simples</b>'); await p.evaluate(() => window.scrollTo(0, 0)); await c.tap(p.locator('[data-act="vista"][data-id="analisis"]'), 1.4); await c.scroll(500, 1.8); await c.hold(0.6);
});
console.log(JSON.stringify(r));
