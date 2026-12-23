const { chromium, devices } = require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});
for (const u of ['index.html','precios.html','portafolio.html','paginas-web.html','apps.html']){const p=await c.newPage();
const cdp=await c.newCDPSession(p);await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:90000});await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
await p.addInitScript(()=>{window.__cls=0;new PerformanceObserver(l=>{for(const e of l.getEntries()) if(!e.hadRecentInput) window.__cls+=e.value}).observe({type:'layout-shift',buffered:true});});
await p.goto('http://localhost:8104/'+u,{waitUntil:'load',timeout:90000});await p.waitForTimeout(4000);
console.log(u,(await p.evaluate(()=>window.__cls)).toFixed(3));await p.close();}
await b.close();})();
