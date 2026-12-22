module.exports = {
  url: 'http://localhost:8104/index.html',
  esperaInicial: 2200,
  pasos: async (p, h) => {
    h.marca('t1'); await h.espera(1500); await h.baja(330, 1400); await h.espera(1400);
    h.marca('t2'); await h.ir('#trabajos', 40, 1700); await h.espera(900); await h.baja(380, 1500); await h.espera(1500);
    h.marca('t3');
    await p.goto('http://localhost:8104/app-barberias.html', { waitUntil: 'load' }); await h.espera(2000); await h.baja(700, 2200); await h.espera(1200);
    h.marca('t4');
    await p.goto('http://localhost:8104/precios.html', { waitUntil: 'load' }); await h.espera(1800); await h.baja(650, 2200); await h.espera(1500);
  },
};
