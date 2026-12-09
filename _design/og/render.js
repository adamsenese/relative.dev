// Render a share card: node _design/og/render.js <home|hire|plan> images/og/<name>.jpg [waitMs]
// Needs the site served at http://localhost:8765 (python3 -m http.server 8765) and Playwright.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
(async () => {
  const [card, out, wait='7000'] = process.argv.slice(2);
  const b = await chromium.launch({ args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport:{ width:1200, height:630 }, deviceScaleFactor: 1 });
  const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
  await p.goto('http://localhost:8765/_design/og/?card='+card, { waitUntil:'networkidle' });
  await p.waitForFunction('window.__ready === true', null, { timeout: 30000 });
  await p.waitForTimeout(+wait);
  await p.screenshot({ path: out, type: out.endsWith('.jpg') ? 'jpeg' : 'png', ...(out.endsWith('.jpg') ? { quality: 88 } : {}) });
  console.log(card, JSON.stringify(errs));
  await b.close();
})();
