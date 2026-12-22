// Genera las láminas de un carrusel (JPG 1080×1350) con el estilo de los carruseles de la agencia.
// Uso: node carrusel.cjs carrusel.json carpeta-salida
// En los textos, *palabra* sale en cursiva y con el color de la serie; **palabra** en negrita.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const A = process.env.ACTIVOS || '/tmp/claude-0/s/749370703498/scratchpad/assets';
const c = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = path.resolve(process.argv[3]);
fs.mkdirSync(out, { recursive: true });
const ac = c.color || '#7C3AED', ac2 = c.color2 || '#0F766E';
const f = (fam, file, w, st = 'normal') => `@font-face{font-family:${fam};font-weight:${w};font-style:${st};src:url(file://${A}/${file}-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+2000-206F,U+20AC,U+2192,U+2212;}@font-face{font-family:${fam};font-weight:${w};font-style:${st};src:url(file://${A}/${file}-latin-ext.woff2) format('woff2');unicode-range:U+0100-024F,U+1E00-1EFF;}`;
const fuentes = [500, 600, 700, 800].map(w => f('P', `poppins-${w}`, w)).join('') + f('F', 'fraunces-500-900-italic', '500 900', 'italic');
const md = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
const marca = `<svg width="46" height="46" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7C3AED"/><stop offset="1" stop-color="#22C55E"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><path d="M14 46L30 18l8 14 6-10 8 24" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const css = `${fuentes}*{margin:0;box-sizing:border-box}html,body{width:1080px;height:1350px;overflow:hidden}
body{font-family:P,sans-serif;color:#141432;background:radial-gradient(900px 700px at 90% 0%, ${ac}22, transparent 60%),radial-gradient(800px 700px at 0% 100%, ${ac2}22, transparent 60%),#F7F6FB;position:relative}
em{font-family:F,serif;font-style:italic;font-weight:700;color:${ac}}b{font-weight:700;color:${ac2}}
.top{position:absolute;top:56px;left:80px;right:80px;display:flex;align-items:center;justify-content:space-between;font-weight:600;font-size:28px}
.top .m{display:flex;align-items:center;gap:14px}.cont{background:#fff;border-radius:30px;padding:8px 20px;font-size:24px;box-shadow:0 4px 16px #0001}
.pie{position:absolute;bottom:56px;left:80px;right:80px;display:flex;justify-content:space-between;font-weight:600;font-size:24px;letter-spacing:3px;color:#6b6b8a;text-transform:uppercase}
.cuerpo{position:absolute;left:80px;right:80px;top:200px;bottom:170px;display:flex;flex-direction:column;justify-content:center;gap:34px}
.eti{display:inline-block;align-self:flex-start;background:${ac}1f;color:${ac};font-weight:700;font-size:26px;letter-spacing:3px;padding:10px 22px;border-radius:12px;text-transform:uppercase}
h1{font-weight:800;font-size:92px;line-height:1.04;letter-spacing:-2px}h2{font-weight:800;font-size:70px;line-height:1.08;letter-spacing:-1.5px}
p{font-size:38px;line-height:1.38;color:#3b3b5c}
.lista{display:flex;flex-direction:column;gap:22px}.it{display:flex;gap:24px;align-items:flex-start;background:#fff;border-radius:26px;padding:26px 30px;box-shadow:0 10px 30px #0000000d;font-size:34px;line-height:1.3}
.it .n{flex:none;width:58px;height:58px;border-radius:50%;background:${ac};color:#fff;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center}
.dato{background:#fff;border-radius:30px;padding:34px 40px;box-shadow:0 14px 40px #0000000f;font-size:34px;line-height:1.35;border-left:10px solid ${ac2}}
.precio{font-weight:800;font-size:110px;letter-spacing:-3px;color:${ac}}
.cta{align-self:flex-start;background:#22C55E;color:#fff;font-weight:700;font-size:34px;padding:22px 38px;border-radius:60px}
.portada{background:linear-gradient(160deg,${ac} 0%, #1E1B4B 100%);color:#fff}.portada h1{color:#fff}.portada em{color:#FDE68A}.portada p{color:#E9E7FF}.portada .pie{color:#cfc8ff}.portada .eti{background:#ffffff26;color:#fff}.portada .top{color:#fff}.portada .cont{background:#ffffff26;color:#fff;box-shadow:none}
.rejilla{display:grid;grid-template-columns:1fr 1fr;gap:16px}.rejilla div{background:#fff;border-radius:20px;padding:18px 22px;font-size:27px;font-weight:600;box-shadow:0 6px 20px #0000000d}.rejilla small{display:block;font-weight:500;font-size:22px;color:#6b6b8a}`;

const total = c.laminas.length;
const lamina = (l, i) => {
  const port = l.tipo === 'portada' || l.tipo === 'cierre';
  let h = '';
  if (l.etiqueta) h += `<div class="eti">${md(l.etiqueta)}</div>`;
  if (l.titulo) h += l.tipo === 'portada' ? `<h1>${md(l.titulo)}</h1>` : `<h2>${md(l.titulo)}</h2>`;
  if (l.precio) h += `<div class="precio">${md(l.precio)}</div>`;
  if (l.texto) h += `<p>${md(l.texto)}</p>`;
  if (l.items) h += `<div class="lista">${l.items.map((t, k) => `<div class="it"><div class="n">${k + 1}</div><div>${md(t)}</div></div>`).join('')}</div>`;
  if (l.rejilla) h += `<div class="rejilla">${l.rejilla.map(([a, b]) => `<div>${md(a)}<small>${md(b)}</small></div>`).join('')}</div>`;
  if (l.dato) h += `<div class="dato">${md(l.dato)}</div>`;
  if (l.boton) h += `<div class="cta">${md(l.boton)}</div>`;
  return `<!doctype html><meta charset="utf-8"><style>${css}</style><body class="${port ? 'portada' : ''}">
  <div class="top"><div class="m">${marca}@agencia.vectorial</div><div class="cont">${String(i + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</div></div>
  <div class="cuerpo">${h}</div>
  <div class="pie"><span>${md(c.serie || '')}</span><span>${i + 1 < total ? 'Desliza →' : 'agenciavectorial.com'}</span></div></body>`;
};
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (let i = 0; i < total; i++) {
    const tmp = path.join(out, '_l.html');
    fs.writeFileSync(tmp, lamina(c.laminas[i], i));
    await p.goto('file://' + tmp);
    await p.evaluate(() => document.fonts.ready);
    const sobra = await p.evaluate(() => { const e = document.querySelector('.cuerpo'); return e.scrollHeight - e.clientHeight; });
    if (sobra > 2) console.log('AVISO: la lámina', i + 1, 'se pasa por', sobra, 'px');
    await p.screenshot({ path: path.join(out, String(i + 1).padStart(2, '0') + '.jpg'), type: 'jpeg', quality: 92 });
  }
  fs.rmSync(path.join(out, '_l.html'), { force: true });
  await b.close();
})();
