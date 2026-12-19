// Motor de videos verticales 1080x1920: graba la app en un "celular" dentro de un estudio con
// título arriba, texto por escena, gancho al inicio y cierre con llamado a la acción.
// Sin voz (OpenAI prohibido, ElevenLabs sin saldo): solo texto en pantalla.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const { chromium } = createRequire('/home/user/')('playwright');

const FUENTES = '/home/user/cayena-sam-travel/expediente/capacitacion/herramienta/fonts';
const VW = 375, VH = 700, DSF = 2.4;

function estudioHTML(o) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:P;font-weight:500;src:url(file://${FUENTES}/poppins-500.ttf)}
@font-face{font-family:P;font-weight:600;src:url(file://${FUENTES}/poppins-600.ttf)}
@font-face{font-family:P;font-weight:700;src:url(file://${FUENTES}/poppins-700.ttf)}
@font-face{font-family:P;font-weight:800;src:url(file://${FUENTES}/poppins-800.ttf)}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1920px;overflow:hidden;font-family:P;color:#fff;
 background:radial-gradient(900px 700px at 50% 62%, ${o.acento}33, transparent 70%),radial-gradient(1px 1px at 0 0,#ffffff14 1px,transparent 1px) 0 0/28px 28px,${o.fondo}}
.cab{position:absolute;left:70px;top:66px;display:flex;gap:24px;align-items:center}
.ico{width:96px;height:96px;border-radius:26px;background:${o.acento};display:grid;place-items:center;font-size:52px;color:${o.tinta};font-weight:800}
.ico img{width:70%;height:70%;object-fit:contain}
.t1{font-size:50px;font-weight:800;line-height:1.05}
.t2{font-size:28px;font-weight:600;color:${o.acento};margin-top:4px}
.cap{position:absolute;left:70px;right:70px;top:205px;height:170px;display:flex;align-items:center;font-size:46px;font-weight:700;line-height:1.18}
.cap b{color:${o.acento}}
.gancho .cap{font-size:62px;font-weight:800;top:190px;height:200px}
.cel{position:absolute;left:50%;top:400px;transform:translateX(-50%);width:780px;height:1420px;border-radius:92px;padding:20px;
 background:linear-gradient(160deg,#3a3a3f,#111 40%,#2a2a2e);box-shadow:0 40px 120px #000c,0 0 0 3px ${o.acento}55,0 0 80px ${o.acento}30}
.pant{width:740px;height:1381px;border-radius:74px;overflow:hidden;background:#000;position:relative}
.pant img{width:740px;height:1381px;display:block}
.pie{position:absolute;left:0;right:0;bottom:34px;text-align:center;font-size:26px;font-weight:600;color:#ffffffa0;letter-spacing:.5px}
.cierre .cel,.cierre .cap,.cierre .pie2{display:none!important}
.pc .cel{top:430px;width:1000px;height:616px;border-radius:30px;padding:20px}
.pc .pant{width:960px;height:576px;border-radius:12px}.pc .pant img{width:960px;height:576px}
.pc .pie2{display:block}.pie2{display:none;position:absolute;left:50%;transform:translateX(-50%);top:1046px;width:300px;height:26px;border-radius:0 0 30px 30px;background:#2a2a2e}
.pc .cap{top:1170px;height:300px;font-size:58px;align-items:flex-start}
.pc.gancho .cap{top:1150px;font-size:72px}
.fin{display:none;position:absolute;inset:0;padding:0 90px;flex-direction:column;justify-content:center;gap:44px}
.cierre .fin{display:flex}
.fin h1{font-size:92px;font-weight:800;line-height:1.05}
.fin h1 b{color:${o.acento}}
.fin p{font-size:40px;font-weight:600;line-height:1.35;color:#ffffffd8}
.fin .bt{align-self:flex-start;background:${o.acento};color:${o.tinta};font-size:42px;font-weight:800;padding:26px 46px;border-radius:60px}
.fin .av{font-size:34px;font-weight:700;color:#fff;opacity:.9}
</style></head><body>
<div class="cab"><div class="ico">${o.icono}</div><div><div class="t1">${o.titulo}</div><div class="t2">${o.subtitulo}</div></div></div>
<div class="cap"><div id="cap"></div></div>
<div class="pie2"></div><div class="cel"><div class="pant"><img id="img"></div></div>
<div class="fin"><h1>¿Quieres una así <b>para tu negocio?</b></h1><p>${o.cierre || 'La hacemos a la medida, con tu nombre, tu logo y tus colores.'}</p>
<div class="bt">Escríbenos: 324 729 0699</div><div class="av">Agencia Vectorial · agenciavectorial.com</div></div>
<div class="pie">Hecho por Agencia Vectorial · datos de ejemplo</div>
</body></html>`;
}

export async function hacerVideo(cfg, guion) {
  const OUT = path.resolve(cfg.salida); const TMP = path.join(OUT, '_tmp');
  fs.rmSync(TMP, { recursive: true, force: true }); fs.mkdirSync(TMP, { recursive: true });
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...(cfg.pc ? { viewport: { width: 1100, height: 654 }, deviceScaleFactor: 1.6 } : { viewport: { width: VW, height: VH }, deviceScaleFactor: DSF, isMobile: true, hasTouch: true }), locale: 'es-CO', timezoneId: 'America/Bogota', ...(cfg.contexto || {}) });
  if (cfg.reemplazos || cfg.ocultar) await ctx.addInitScript(([rep, ocu]) => {
    const fix = () => {
      if (!document.body) return;
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let t;
      while ((t = w.nextNode())) { let v = t.nodeValue, o = v; for (const [a, b] of rep) v = v.split(a).join(b); if (v !== o) t.nodeValue = v; }
      document.querySelectorAll('input,textarea').forEach(i => { for (const [a, b] of rep) if (i.placeholder && i.placeholder.includes(a)) i.placeholder = i.placeholder.split(a).join(b); });
      for (const sel of ocu) document.querySelectorAll(sel).forEach(e => { e.style.setProperty('display', 'none', 'important'); });
    };
    new MutationObserver(fix).observe(document, { childList: true, subtree: true, characterData: true });
    document.addEventListener('DOMContentLoaded', fix);
  }, [cfg.reemplazos || [], cfg.ocultar || []]);
  if (cfg.antes) await cfg.antes(ctx);
  const p = await ctx.newPage();
  const errores = []; p.on('pageerror', e => errores.push(e.message));
  const cuadros = []; let n = 0; let texto = ''; let modo = '';
  const shot = async () => { const f = path.join(TMP, `a${String(++n).padStart(4, '0')}.png`); await p.screenshot({ path: f }); return f; };
  const push = async (dur) => cuadros.push({ img: await shot(), dur, texto, modo });
  const anillo = async (x, y, on) => p.evaluate(([x, y, on]) => {
    let d = document.getElementById('__dedo');
    if (!on) { d && d.remove(); return; }
    if (!d) { d = document.createElement('div'); d.id = '__dedo'; document.documentElement.appendChild(d); }
    d.style.cssText = `position:fixed;z-index:2147483647;pointer-events:none;left:${x - 22}px;top:${y - 22}px;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.35);border:3px solid #fff;box-shadow:0 0 0 6px rgba(255,255,255,.18)`;
  }, [x, y, on]);
  const cap = {
    p, ctx,
    texto: (t, m = '') => { texto = t; modo = m; },
    espera: (ms) => p.waitForTimeout(ms),
    hold: (s) => push(s),
    async ir(url) { await p.goto(url, { waitUntil: 'networkidle' }).catch(() => {}); await p.waitForTimeout(900); },
    async quitar(txt) { await p.evaluate(t => { const x = [...document.querySelectorAll('body *')].filter(e => e.children.length < 6 && e.innerText && e.innerText.trim().startsWith(t)); for (const e of x) { let n = e; while (n.parentElement && n.parentElement.innerText.trim().length < t.length + 260 && n.parentElement !== document.body) n = n.parentElement; n.style.display = 'none'; } }, txt); },
    async hash(h) { await p.evaluate(h => { location.hash = h; window.scrollTo(0, 0); }, h); await p.waitForTimeout(1300); },
    async scroll(dy, seg = 1.6, sel) {
      const pasos = Math.max(4, Math.round(seg * 10));
      for (let i = 0; i < pasos; i++) {
        await p.evaluate(([d, sel]) => { const el = sel ? document.querySelector(sel) : null; (el || document.scrollingElement).scrollBy(0, d); if (!el) window.dispatchEvent(new Event('scroll')); }, [dy / pasos, sel]);
        await p.waitForTimeout(40); await push(seg / pasos);
      }
    },
    async tap(loc, despues = 1.0, { espera = 700 } = {}) {
      const l = typeof loc === 'string' ? p.locator(loc).first() : loc.first();
      await l.scrollIntoViewIfNeeded().catch(() => {});
      const bb = await l.boundingBox({ timeout: 4000 }).catch(() => null);
      if (bb) { await anillo(bb.x + bb.width / 2, bb.y + bb.height / 2, true); await push(0.45); await anillo(0, 0, false); }
      await l.click({ timeout: 5000 }).catch(e => errores.push('clic: ' + e.message.split('\n')[0]));
      await p.waitForTimeout(espera);
      if (despues) await push(despues);
    },
    async escribir(loc, txt, seg = 1.2) {
      const l = typeof loc === 'string' ? p.locator(loc).first() : loc.first();
      await l.click().catch(() => {}); const trozos = Math.min(8, txt.length); const k = Math.ceil(txt.length / trozos);
      for (let i = 0; i < txt.length; i += k) { await l.pressSequentially(txt.slice(i, i + k), { delay: 5 }); await push(seg / trozos); }
    },
  };
  await guion(cap);
  await ctx.close();

  // Estudio
  const est = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  fs.writeFileSync(path.join(TMP, 'estudio.html'), estudioHTML(cfg));
  await est.goto('file://' + path.join(TMP, 'estudio.html')); await est.evaluate(() => document.fonts.ready);
  const lista = [];
  cuadros.push({ img: cuadros.at(-1).img, dur: cfg.durCierre || 3.8, texto: '', modo: 'cierre' });
  let i = 0;
  for (const c of cuadros) {
    await est.evaluate(async ([src, t, m, PC]) => { document.body.className = m + (PC ? ' pc' : ''); document.getElementById('cap').innerHTML = t; const im = document.getElementById('img'); im.src = 'file://' + src; await im.decode().catch(() => {}); }, [c.img, c.texto, c.modo, !!cfg.pc]);
    const f = path.join(TMP, `e${String(++i).padStart(4, '0')}.png`); await est.screenshot({ path: f }); lista.push(`file '${f}'\nduration ${c.dur.toFixed(3)}`);
    if (c.modo === 'gancho' && !fs.existsSync(path.join(OUT, 'portada.jpg'))) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-q:v', '3', path.join(OUT, 'portada.jpg')]);
  }
  lista.push(`file '${path.join(TMP, `e${String(i).padStart(4, '0')}.png`)}'`);
  await b.close();
  fs.writeFileSync(path.join(TMP, 'lista.txt'), lista.join('\n'));
  const mp4 = path.join(OUT, 'video.mp4');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(TMP, 'lista.txt'), '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo',
    '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-c:a', 'aac', '-shortest', '-movflags', '+faststart', mp4]);
  const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).toString());
  if (!cfg.guardarTmp) fs.rmSync(TMP, { recursive: true, force: true });
  return { dur, errores, cuadros: cuadros.length };
}
