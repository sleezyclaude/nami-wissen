const { chromium } = require(process.env.HOME + '/tools/node_modules/playwright'); const fs = require('fs'); const path = require('path');
const font = (f) => fs.readFileSync(path.join(process.env.HOME, 'tools/node_modules/@fontsource/fredoka/files', f)).toString('base64');
(async () => {
  const b = await chromium.launch({executablePath: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']}); const pg = await b.newPage();
  pg.on('pageerror', e => console.error('ERR', e.message));
  await pg.setContent('<html><body style="margin:0"></body></html>');
  await pg.evaluate(async ([f6, f7]) => { for (const [d, wt] of [[f6, '600'], [f7, '700']]) { const ff = new FontFace('Fredoka', `url(data:font/woff2;base64,${d})`, { weight: wt }); await ff.load(); document.fonts.add(ff); } }, [font('fredoka-latin-600-normal.woff2'), font('fredoka-latin-700-normal.woff2')]);
  await pg.addScriptTag({ path: __dirname + '/scene.js' });
  const url = await pg.evaluate(() => { const c = document.createElement('canvas'); c.width = 2160; c.height = 3840; window.N6.cover(c.getContext('2d'), 2); return c.toDataURL('image/png'); });
  fs.writeFileSync('out/cover.png', Buffer.from(url.split(',')[1], 'base64')); await b.close(); console.log('cover ok');
})();
