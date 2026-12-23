// Genera las capas PNG de un video de caso: intro, título, tarjetas y marco del celular.
// Uso: node capas.cjs plan.json carpeta-salida
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const A = process.env.ACTIVOS || path.join(__dirname, 'activos');
const plan = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = path.resolve(process.argv[3]);
fs.mkdirSync(out, { recursive: true });

const fuentes = [500, 600, 700, 800].map(w => `
@font-face{font-family:P;font-weight:${w};src:url(file://${A}/poppins-${w}-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}
@font-face{font-family:P;font-weight:${w};src:url(file://${A}/poppins-${w}-latin-ext.woff2) format('woff2');unicode-range:U+0100-024F,U+1E00-1EFF;}`).join('');

const base = `<style>${fuentes}*{margin:0;box-sizing:border-box}html,body{background:transparent;font-family:P,sans-serif;width:1080px;height:1920px;overflow:hidden}</style>`;
const ac = plan.acento || '#6D28D9';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Medidas del celular (deben coincidir con montar.sh)
const PX = 176, PY = 290, PW = 728, PH = 1428, B = 14;

const paginas = {
  intro: `${base}<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 90px;text-align:center">
    <div style="background:${ac};color:#fff;font-weight:700;font-size:34px;letter-spacing:2px;padding:10px 26px;border-radius:14px;margin-bottom:46px">CASO REAL</div>
    <div style="color:#fff;font-weight:700;font-size:92px;line-height:1.18;text-shadow:0 6px 30px rgba(0,0,0,.45)">${esc(plan.gancho)}</div></div>`,
  titulo: `${base}<div style="position:absolute;left:0;right:0;top:78px;text-align:center;color:#fff;text-shadow:0 4px 18px rgba(0,0,0,.45)">
    <div style="font-weight:700;font-size:68px;line-height:1.1">${esc(plan.cliente)}</div>
    <div style="font-weight:600;font-size:25px;letter-spacing:5px;text-transform:uppercase;opacity:.9;margin-top:14px">${esc(plan.subtitulo)}</div></div>`,
  marco: `${base}<svg width="1080" height="1920" style="position:absolute;inset:0;overflow:visible">
    <path fill="#121212" stroke="#2b2b2b" stroke-width="3" fill-rule="evenodd" d="
      M${PX + 78},${PY} h${PW - 156} a78,78 0 0 1 78,78 v${PH - 156} a78,78 0 0 1 -78,78 h-${PW - 156} a78,78 0 0 1 -78,-78 v-${PH - 156} a78,78 0 0 1 78,-78 Z
      M${PX + B + 64},${PY + B} h${PW - 2 * B - 128} a64,64 0 0 1 64,64 v${PH - 2 * B - 128} a64,64 0 0 1 -64,64 h-${PW - 2 * B - 128} a64,64 0 0 1 -64,-64 v-${PH - 2 * B - 128} a64,64 0 0 1 64,-64 Z"/>
    <rect x="${PX + PW / 2 - 70}" y="${PY + 30}" width="140" height="34" rx="17" fill="#121212"/></svg>`,
  sombra: `${base}<div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:78px;box-shadow:0 40px 90px rgba(0,0,0,.55)"></div>`,
  mascara: `<style>*{margin:0}html,body{background:#000;width:${PW - 2 * B}px;height:${PH - 2 * B}px}</style><div style="width:100%;height:100%;background:#fff;border-radius:64px"></div>`,
};
(plan.tarjetas || []).forEach((t, i) => {
  paginas['tarjeta-' + (i + 1)] = `${base}<div style="position:absolute;left:120px;right:120px;top:1470px;background:#fff;border-radius:26px;
    padding:30px 34px;display:flex;align-items:center;gap:26px;box-shadow:0 18px 50px rgba(0,0,0,.35)">
    <div style="flex:none;width:76px;height:76px;border-radius:50%;background:${ac};color:#fff;font-weight:700;font-size:32px;display:flex;align-items:center;justify-content:center">${String(i + 1).padStart(2, '0')}</div>
    <div style="font-weight:600;font-size:38px;line-height:1.25;color:#141414">${esc(t.t)}</div></div>`;
});

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [n, html] of Object.entries(paginas)) {
    const m = n === 'mascara';
    await p.setViewportSize(m ? { width: PW - 2 * B, height: PH - 2 * B } : { width: 1080, height: 1920 });
    const tmp = path.join(out, '_capa.html');
    fs.writeFileSync(tmp, html);
    await p.goto('file://' + tmp);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(out, n + '.png'), omitBackground: !m });
  }
  await b.close();
  fs.rmSync(path.join(out, '_capa.html'), { force: true });
})();
