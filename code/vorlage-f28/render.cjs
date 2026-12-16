// node render.cjs <outDir> <S> <worker> <nWorkers> [frameList.json]  -> PNG frames drawn by scene.js
const { chromium } = require(process.env.HOME + '/tools/node_modules/playwright'); const fs = require('fs'); const path = require('path');
const [dir, S, w, n, list] = process.argv.slice(2);
const font = (f) => fs.readFileSync(path.join(process.env.HOME, 'tools/node_modules/@fontsource/fredoka/files', f)).toString('base64');
(async () => {
  const b = await chromium.launch({executablePath: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']}); const pg = await b.newPage();
  pg.on('pageerror', e => console.error('ERR', e.message)); pg.on('console', m => console.log('LOG', m.text()));
  await pg.setContent('<html><body style="margin:0"></body></html>');
  await pg.evaluate(async ([f6, f7]) => {
    for (const [d, wt] of [[f6, '600'], [f7, '700']]) { const ff = new FontFace('Fredoka', `url(data:font/woff2;base64,${d})`, { weight: wt }); await ff.load(); document.fonts.add(ff); }
  }, [font('fredoka-latin-600-normal.woff2'), font('fredoka-latin-700-normal.woff2')]);
  await pg.addScriptTag({ path: __dirname + '/scene.js' });
  const total = await pg.evaluate(() => window.N6.FRAMES);
  let frames = list ? JSON.parse(fs.readFileSync(list, 'utf8')) : [...Array(total).keys()];
  frames = frames.filter((_, i) => i % Number(n) === Number(w));
  fs.mkdirSync(dir, { recursive: true }); const t0 = Date.now(); let k = 0;
  await pg.evaluate((S) => { const c = document.createElement('canvas'); c.width = 1080 * S; c.height = 1920 * S; window.cv = c; window.cg = c.getContext('2d'); }, Number(S));
  if (frames.length) await pg.evaluate(([f, S]) => { window.N6.drawFrame(window.cg, f, S); }, [frames[0], Number(S)]);   // warm-up frame (first fg pass of a page comes out empty)
  for (const f of frames) {
    const out = `${dir}/${String(f).padStart(5, '0')}.png`; if (fs.existsSync(out)) continue;
    const url = await pg.evaluate(([f, S]) => { window.N6.drawFrame(window.cg, f, S); return window.cv.toDataURL('image/png'); }, [f, Number(S)]);
    fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64'));
    if (++k % 50 === 0) console.log('w' + w, k, '/', frames.length, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  console.log('done w' + w, ((Date.now() - t0) / 1000).toFixed(0) + 's'); await b.close();
})();
