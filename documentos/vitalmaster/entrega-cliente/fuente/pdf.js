const { chromium } = require('playwright');
const lista = require(process.argv[2]);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const [h, out] of lista) {
    await p.goto('file://' + h); await p.waitForTimeout(800);
    await p.pdf({ path: out, width: '540px', height: '960px', printBackground: true });
    if (process.argv[3]) await p.setViewportSize({ width: 540, height: 960 });
  }
  await b.close();
})();
