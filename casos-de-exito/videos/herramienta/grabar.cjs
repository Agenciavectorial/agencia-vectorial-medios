// Graba una página en formato celular siguiendo un guion de pasos.
// Uso: node grabar.cjs pasos.cjs carpeta-salida
// pasos.cjs exporta { url, pasos: async (p, h) => {...} }; h.marca('nombre') guarda el segundo exacto.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const guion = require(path.resolve(process.argv[2]));
  const out = process.argv[3];
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const ctx = await b.newContext({
    viewport: { width: 350, height: 700 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    locale: 'es-CO', timezoneId: 'America/Bogota',
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  });
  if (guion.antes) await ctx.addInitScript(guion.antes);
  // Ningún enlace externo sale de la página durante la grabación (WhatsApp, redes).
  await ctx.route(/^https:\/\/(wa\.me|api\.whatsapp\.com|www\.instagram\.com|www\.tiktok\.com)/, r => r.abort());
  const p = await ctx.newPage();
  // Captura nativa del navegador, a resolución real (700×1400), cuadro por cuadro.
  const cdp = await ctx.newCDPSession(p);
  const cuadros = [];
  fs.mkdirSync(path.join(out, 'cuadros'), { recursive: true });
  cdp.on('Page.screencastFrame', async f => {
    const n = path.join(out, 'cuadros', String(cuadros.length).padStart(5, '0') + '.jpg');
    fs.writeFileSync(n, Buffer.from(f.data, 'base64'));
    cuadros.push([n, f.metadata.timestamp]);
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 700, maxHeight: 1400, everyNthFrame: 1 });
  const t0 = Date.now();
  const marcas = {};
  const h = {
    marca: n => { marcas[n] = (Date.now() - t0) / 1000; console.log('marca', n, marcas[n]); },
    espera: ms => p.waitForTimeout(ms),
    // desplazamiento suave de "px" píxeles en "ms" milisegundos
    baja: (px, ms = 1200) => p.evaluate(([px, ms]) => new Promise(res => {
      const y0 = window.scrollY, t0 = performance.now();
      document.documentElement.style.scrollBehavior = 'auto';
      const f = t => { const k = Math.min(1, (t - t0) / ms); window.scrollTo(0, y0 + px * (1 - Math.cos(Math.PI * k)) / 2); k < 1 ? requestAnimationFrame(f) : res(); };
      requestAnimationFrame(f);
    }), [px, ms]),
    // lleva un elemento a la altura "y" de la pantalla (0 = arriba) con movimiento suave
    ir: async (sel, y = 120, ms = 1400) => {
      const d = await p.evaluate(([s, y]) => { const e = document.querySelector(s); if (!e) return null; return e.getBoundingClientRect().top - y; }, [sel, y]);
      if (d === null) { console.log('no existe', sel); return; }
      await h.baja(d, ms);
    },
    toca: async (sel, opc = {}) => {
      const e = typeof sel === 'string' ? p.locator(sel).first() : sel;
      await e.scrollIntoViewIfNeeded().catch(() => {});
      const bb = await e.boundingBox().catch(() => null);
      if (bb) await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2).catch(() => e.click(opc));
      else await e.click(opc).catch(err => console.log('no toca', sel, err.message.split('\n')[0]));
    },
    escribe: async (sel, txt) => { await p.locator(sel).first().click().catch(() => {}); await p.keyboard.type(txt, { delay: 70 }); },
  };
  h.marca('carga');
  await p.goto(guion.url, { waitUntil: 'load', timeout: 60000 });
  await p.waitForTimeout(guion.esperaInicial || 1500);
  h.marca('lista');
  await guion.pasos(p, h);
  h.marca('fin');
  await p.waitForTimeout(600);
  await cdp.send('Page.stopScreencast');
  await ctx.close();
  await b.close();
  // Las marcas quedan en segundos desde el primer cuadro.
  const base = cuadros[0][1], d0 = t0 / 1000 - base;
  for (const k in marcas) marcas[k] = +(marcas[k] + d0).toFixed(3);
  let lista = 'ffconcat version 1.0\n';
  cuadros.forEach(([n, ts], i) => {
    const sig = i + 1 < cuadros.length ? cuadros[i + 1][1] : ts + 0.5;
    lista += `file '${n}'\nduration ${(sig - ts).toFixed(4)}\n`;
  });
  lista += `file '${cuadros[cuadros.length - 1][0]}'\n`;
  fs.writeFileSync(path.join(out, 'cuadros.txt'), lista);
  require('child_process').execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(out, 'cuadros.txt'),
    '-vf', 'fps=30,scale=700:1400:force_original_aspect_ratio=decrease,pad=700:1400:0:0', '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', path.join(out, 'grabacion.mp4')]);
  fs.rmSync(path.join(out, 'cuadros'), { recursive: true });
  fs.writeFileSync(path.join(out, 'marcas.json'), JSON.stringify(marcas, null, 1));
  console.log('cuadros', cuadros.length);
})();
