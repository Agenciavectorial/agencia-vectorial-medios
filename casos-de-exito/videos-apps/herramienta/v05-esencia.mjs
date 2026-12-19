import { hacerVideo } from './motor.mjs';
const B = 'http://localhost:8805';
const cfg = { salida: process.argv[2] || 'v/05-tareas-esencia', titulo: 'Esencia · tareas', subtitulo: 'Tu día organizado, 1 % mejor cada día', icono: '✨', acento: '#8B7BFF', tinta: '#140d33', fondo: '#0a0816', guardarTmp: true, contexto: { colorScheme: 'dark' },
  reemplazos: [['Amelia Nails Spa', 'Spa Brisa'], ['Barbería Fedex', 'Barbería Norte'], ['Veterinaria Patitas', 'Veterinaria Huellitas'], ['Patitas', 'Huellitas'], ['Fedex', 'Norte'], ['Amelia', 'Brisa']],
  cierre: 'Una app a la medida para organizar tu equipo, tus clientes o tu propio día.' };
const r = await hacerVideo(cfg, async (c) => {
  const p = c.p; await p.clock.setFixedTime(new Date('2026-12-19T08:40:00-05:00'));
  await p.goto(B + '/#hoy'); await p.waitForSelector('.onboard');
  await p.click('[data-act=obNext]'); await p.fill('#ob-name', 'Laura'); await p.click('[data-act=obNext]');
  await p.click('[data-act=obNext]'); await p.click('[data-act=obNext]'); await p.click('[data-act=obNext]').catch(() => {}); await p.click('[data-act=obFinish]').catch(() => {}); await c.espera(300);
  await p.evaluate(async () => (await import('/js/demo.js')).loadDemo()); await c.espera(400);
  const ir = async (v) => { await p.evaluate((v) => window.__esencia.go(v), v); await c.espera(700); };
  await ir('hoy');
  c.texto('¿Empiezas el día sin saber <b>por dónde arrancar?</b>', 'gancho'); await c.hold(2.6);
  c.texto('La app <b>arma tu día</b> y te dice a qué hora terminas'); await c.scroll(260, 1.2); await c.hold(1.0);
  c.texto('Tareas por cliente, por <b>urgencia</b> y por lo que <b>genera dinero</b>'); await ir('tareas'); await c.hold(1.4); await c.scroll(380, 1.4);
  c.texto('Modo <b>enfoque</b> con pomodoro, para no distraerte'); await ir('enfoque'); await c.hold(1.0);
  await c.tap(p.getByText('Empezar', { exact: true }).first(), 0); for (let i = 0; i < 5; i++) { await p.clock.setFixedTime(new Date(Date.parse('2026-12-19T08:40:00-05:00') + (i + 1) * 1000)); await c.espera(1050); await c.hold(0.5); }
  c.texto('Tus <b>hábitos</b> con racha, buenos y malos'); await ir('habitos'); await c.hold(1.6); await c.scroll(300, 1.1);
  c.texto('Y ves tu <b>evolución</b>: tu figura se llena con lo que haces'); await ir('evolucion'); await c.hold(1.6); await c.scroll(350, 1.3); await c.hold(0.6);
});
console.log(JSON.stringify(r));
