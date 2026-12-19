import { hacerVideo } from './motor.mjs';
const B = 'http://localhost:8803';
const cfg = { salida: process.argv[2] || 'v/03-maxcool', titulo: 'MaxCool · granizados', subtitulo: 'Ventas que se registran hablando', icono: '🍧', acento: '#38C6F4', tinta: '#04212c', fondo: '#06121a', guardarTmp: true, contexto: { serviceWorkers: 'block' },
  cierre: 'Una plataforma para tu negocio: ventas, inventario, caja y un asistente que entiende cómo hablas.' };
const r = await hacerVideo(cfg, async (c) => {
  const p = c.p; await p.clock.setFixedTime(new Date('2026-12-19T20:30:00-05:00'));
  await p.goto(B + '/'); await p.getByRole('button', { name: 'Brayan' }).click();
  for (const d of '3333') await p.locator('.pinpad button[data-arg="' + d + '"]').click();
  await p.waitForSelector('#view'); await p.evaluate(() => MC.store.resetToSample()); await c.espera(600);
  await p.evaluate(() => { const st = JSON.parse(JSON.stringify(MC.store.getState())); const ren = { Brayan: 'Andrés' }; const fix = (o) => { if (Array.isArray(o)) o.forEach(fix); else if (o && typeof o === 'object') for (const k in o) { if (typeof o[k] === 'string' && ren[o[k]]) o[k] = ren[o[k]]; else fix(o[k]); } }; fix(st); MC.store.replaceState(st); });
  await p.evaluate(() => { const s = document.createElement('style'); s.textContent = '.toast{display:none!important}'; document.head.appendChild(s); });
  await c.espera(400);
  await c.hash('#chat');
  c.texto('¿Y si registrar una venta fuera tan fácil como <b>decirla?</b>', 'gancho'); await c.hold(2.6);
  c.texto('Le dices al asistente lo que vendiste, <b>como a un hermano</b>');
  const i = p.locator('#view textarea, #view input[type=text]').last();
  await c.escribir(i, 'vendí 3 tamarindo grandes por Nequi', 1.6); await i.press('Enter'); await c.espera(1500);
  c.texto('Y queda <b>registrada al instante</b>, con el aviso del tanque'); await c.scroll(600, 0.6); await c.hold(2.2);
  c.texto('Ventas del día, <b>meta</b> y medios de pago'); await c.hash('#inicio'); await c.hold(2.2); await c.scroll(300, 1.0);
  c.texto('Cuánto queda en cada <b>tanque</b> y para cuántos vasos alcanza'); await c.hash('#tanques'); await c.hold(1.6); await c.scroll(350, 1.2);
  c.texto('Y el <b>cierre de caja</b> se hace solo'); await c.hash('#cierre'); await c.hold(1.8); await c.scroll(450, 1.6); await c.hold(0.6);
});
console.log(JSON.stringify(r));
