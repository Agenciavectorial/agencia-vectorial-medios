// Revisa páginas en formato celular: desborde horizontal, errores, enlaces e imágenes locales rotas y captura.
const { chromium } = require('playwright');
const fs = require('fs');
const [base, salida, ...paginas] = process.argv.slice(2);
fs.mkdirSync(salida, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const res = [];
  for (const pg of paginas) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: 'es-CO',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
    const p = await ctx.newPage();
    const r = { pagina: pg, errores: [], rotos: [], desborde: [] };
    p.on('pageerror', e => r.errores.push(e.message.slice(0, 160)));
    p.on('response', x => { const u = x.url(); if (u.startsWith(base) && x.status() >= 400) r.rotos.push(x.status() + ' ' + u.replace(base, '')); });
    try { await p.goto(base + pg, { waitUntil: 'load', timeout: 40000 }); } catch (e) { r.errores.push('carga: ' + e.message.slice(0, 80)); }
    await p.waitForTimeout(1200);
    // bajar toda la página para que aparezca lo que entra al hacer scroll
    const alto = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < alto; y += 700) { await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(120); }
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(500);
    Object.assign(r, await p.evaluate(() => {
      const w = document.documentElement.clientWidth, d = [];
      for (const e of document.querySelectorAll('body *')) {
        const b = e.getBoundingClientRect(); const cs = getComputedStyle(e);
        if (b.width && b.right > w + 2 && cs.position !== 'fixed' && !e.closest('[class*=carr],[class*=track],[class*=reel],[class*=scroll],[style*=overflow],.marquee,[class*=cinta]')) {
          let a = e, oculto = false; while ((a = a.parentElement)) { const s = getComputedStyle(a); if (s.overflowX === 'hidden' || s.overflowX === 'auto' || s.overflowX === 'scroll' || s.overflow === 'hidden') { oculto = true; break; } }
          if (!oculto) d.push((e.tagName + '.' + (e.className && e.className.baseVal === undefined ? e.className : '')).slice(0, 60) + ' →' + Math.round(b.right - w) + 'px');
        }
      }
      const enl = [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => h && !/^(https?:|mailto:|tel:|#|javascript:|data:)/.test(h));
      const imgsSinAlt = [...document.querySelectorAll('img:not([alt])')].length;
      const imgsRotas = [...document.querySelectorAll('img')].filter(i => i.complete && i.naturalWidth === 0 && !/cloudinary|googleusercontent/.test(i.src)).map(i => i.getAttribute('src')).slice(0, 5);
      return { anchoDoc: document.documentElement.scrollWidth, ancho: w, desborde: [...new Set(d)].slice(0, 6), enlaces: [...new Set(enl)], titulo: document.title, imgsSinAlt, imgsRotas,
        textoChico: [...document.querySelectorAll('p,li,a,span,small')].filter(e => e.offsetParent && e.textContent.trim().length > 15 && parseFloat(getComputedStyle(e).fontSize) < 12).length };
    }));
    await p.screenshot({ path: `${salida}/${pg.replace(/[\/.]/g, '_')}.png` });
    await p.screenshot({ path: `${salida}/${pg.replace(/[\/.]/g, '_')}-todo.jpg`, fullPage: true, type: 'jpeg', quality: 60 }).catch(() => {});
    res.push(r);
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync(`${salida}/resultado.json`, JSON.stringify(res, null, 1));
  for (const r of res) console.log(r.pagina, '|', r.titulo, '| ancho', r.anchoDoc, '| err', r.errores.length, '| rotos', r.rotos.length, '| desborde', r.desborde.length, '| sinAlt', r.imgsSinAlt, '| letraChica', r.textoChico);
})();
