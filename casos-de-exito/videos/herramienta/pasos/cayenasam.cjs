module.exports = {
  url: 'http://localhost:8103/index.html',
  esperaInicial: 2000,
  antes: () => { try { localStorage.setItem('cs-welcome', '1'); localStorage.setItem('cs-zone', 'medellin'); } catch (e) {} },
  pasos: async (p, h) => {
    h.marca('t1'); await h.espera(1600); await h.baja(420, 1500); await h.espera(900);
    h.marca('t2');
    await p.goto('http://localhost:8103/en/index.html', { waitUntil: 'load' }); await h.espera(2300);
    await p.goto('http://localhost:8103/fr/index.html', { waitUntil: 'load' }); await h.espera(2300);
    h.marca('t3');
    await p.goto('http://localhost:8103/arma-tu-viaje.html', { waitUntil: 'load' }); await h.espera(1200);
    await h.ir('.js-place[data-id="punta-cana"]', 260, 1300); await h.espera(500);
    await h.toca('.js-place[data-id="punta-cana"]'); await h.espera(700);
    await h.toca('.js-place[data-id="samana"]'); await h.espera(700);
    await h.toca('.js-place[data-id="santo-domingo"]'); await h.espera(900);
    h.marca('t4'); await h.ir('#route', 90, 1700); await h.espera(2200); await h.ir('#sendWa', 420, 1200); await h.espera(1800);
  },
};
