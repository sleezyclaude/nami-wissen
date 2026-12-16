// node stills.cjs out.png S t1 t2 ... -> sheet of frames (with caption band lines)
const { chromium } = require(process.env.HOME + '/tools/node_modules/playwright'); const fs = require('fs'); const path = require('path');
const [out, S, ...ts] = process.argv.slice(2);
const font = (f) => fs.readFileSync(path.join(process.env.HOME, 'tools/node_modules/@fontsource/fredoka/files', f)).toString('base64');
(async () => {
  const b = await chromium.launch({executablePath: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']}); const pg = await b.newPage();
  pg.on('pageerror', e => console.error('ERR', e.message)); pg.on('console', m => console.log('LOG', m.text()));
  await pg.setContent('<html><body style="margin:0"></body></html>');
  await pg.evaluate(async ([f6, f7]) => { for (const [d, wt] of [[f6, '600'], [f7, '700']]) { const ff = new FontFace('Fredoka', `url(data:font/woff2;base64,${d})`, { weight: wt }); await ff.load(); document.fonts.add(ff); } }, [font('fredoka-latin-600-normal.woff2'), font('fredoka-latin-700-normal.woff2')]);
  await pg.addScriptTag({ path: __dirname + '/scene.js' });
  const url = await pg.evaluate(([ts, S]) => {
    const n = ts.length, cols = Math.min(n, 6), rows = Math.ceil(n / cols), w = 1080 * S, h = 1920 * S;
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    const sh = document.createElement('canvas'); sh.width = cols * w; sh.height = rows * (h + 30); const q = sh.getContext('2d'); q.fillStyle = '#111'; q.fillRect(0, 0, sh.width, sh.height);
    ts.forEach((t, i) => { window.N6.drawFrame(g, Math.round(t * 30), S); g.setTransform(1,0,0,1,0,0);
      if (t >= 0) { g.strokeStyle = 'rgba(255,0,0,0.8)'; g.lineWidth = 2; for (const y of [1000, 1250]) { g.beginPath(); g.moveTo(0, y * S); g.lineTo(w, y * S); g.stroke(); } }
      const x = (i % cols) * w, y = Math.floor(i / cols) * (h + 30); q.drawImage(c, x, y); q.fillStyle = '#fff'; q.font = '20px sans-serif'; q.fillText(String(t), x + 6, y + h + 22); });
    return sh.toDataURL('image/png');
  }, [ts.map(Number), Number(S)]);
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); await b.close();
})();
