// Captura de pantalla en celular de una URL (para explorar antes de grabar).
// Uso: node mirar.cjs url salida.png [alto_total]
const { chromium } = require('playwright');
(async () => {
  const [url, out, full] = process.argv.slice(2);
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
  const p = await ctx.newPage();
  const fallos = new Set();
  p.on('requestfailed', r => fallos.add(new URL(r.url()).host));
  await p.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(e => console.log('goto', e.message));
  await p.waitForTimeout(1500);
  await p.screenshot({ path: out, fullPage: !!full });
  console.log('alto', await p.evaluate(() => document.body.scrollHeight), 'fallos', [...fallos].join(' '));
  await b.close();
})();
