/*
  카드뉴스를 릴스 영상으로 녹화합니다. 17초.

  먼저 카드를 뽑아 두십시오.
      python3 -m http.server 8080 &
      node docs/card/shot-pi.mjs
      node docs/reel/record-cards.mjs

  vid/ 에 webm 이 생깁니다. MP4 로 바꾸는 명령은
  docs/reel/README.md 를 보십시오.
*/
import pkg from '/opt/node22/lib/node_modules/playwright/index.js';
const { chromium } = pkg;
const PORT = process.argv[2] || 8080;
const SECONDS = 16.5;
const b = await chromium.launch();
const ctx = await b.newContext({
  viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1,
  recordVideo: { dir: 'vid', size: { width: 1080, height: 1920 } },
});
const pg = await ctx.newPage();
const fails = []; pg.on('requestfailed', (r) => fails.push(r.url().split('/').pop()));
await pg.goto(`http://127.0.0.1:${PORT}/docs/reel/%EC%B9%B4%EB%93%9C-%EB%A6%B4%EC%8A%A4-%ED%8B%80.html`, { waitUntil: 'load' });
await pg.evaluate(() => document.fonts.ready);
await pg.waitForTimeout(SECONDS * 1000);
await pg.close(); await ctx.close(); await b.close();
if (fails.length) console.log('⚠️ 못 불러온 그림: ' + fails + '\n   카드를 먼저 뽑으셨습니까? node docs/card/shot-pi.mjs');
else console.log(`vid/ 에 ${SECONDS}초 녹화본이 생겼습니다.`);
