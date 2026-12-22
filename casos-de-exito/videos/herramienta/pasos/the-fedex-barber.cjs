module.exports = {
  url: 'http://localhost:8102/',
  esperaInicial: 2200,
  pasos: async (p, h) => {
    h.marca('t1'); await h.espera(1800); await h.baja(260, 1200); await h.espera(800);
    h.marca('t2'); await h.ir('#carta', 60, 1600); await h.espera(1400); await h.baja(520, 1800); await h.espera(900);
    h.marca('t3'); await h.ir('#chips', 150, 1700); await h.espera(700);
    await h.toca('#chips .chip[data-item="cejas"]'); await h.espera(700);
    await h.toca('#chips .chip[data-item="pigmentacion"]'); await h.espera(900);
    await h.ir('#ticket', 40, 1500); await h.espera(2600);
    h.marca('t4'); await h.ir('#cortes', 70, 1700); await h.espera(900); await h.ir('#reel', 220, 900); await h.espera(600);
    await p.evaluate(() => document.querySelector('#reel').scrollBy({ left: 300, behavior: 'smooth' })); await h.espera(1300);
    await p.evaluate(() => document.querySelector('#reel').scrollBy({ left: 300, behavior: 'smooth' })); await h.espera(1500);
  },
};
