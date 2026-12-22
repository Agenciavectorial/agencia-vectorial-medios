module.exports = {
  url: 'http://localhost:8105/',
  esperaInicial: 2200,
  antes: `try{localStorage.setItem('amelia-promo-visto', String(Date.now()))}catch(e){}`,
  pasos: async (p, h) => {
    h.marca('t1'); await h.espera(1800); await h.baja(300, 1300); await h.espera(700);
    h.marca('t2'); await h.ir('#servicios', 30, 1800); await h.espera(1000); await h.baja(560, 2000); await h.espera(1200);
    h.marca('t3'); await h.ir('#galeria', 30, 1800); await h.espera(1000); await h.baja(520, 1800); await h.espera(1000);
    h.marca('t4'); await h.ir('#testimonios', 30, 1800); await h.espera(500); await h.ir('#testimonios', 30, 500); await h.espera(1600); await h.baja(300, 1300); await h.espera(900);
    h.marca('t5'); await h.ir('#agenda-cta', 60, 1700); await h.espera(2200);
  },
};
