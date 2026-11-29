/*
  스토리 전용 카드 두 장을 1080×1920 으로 뽑습니다.

      python3 -m http.server 8080 &
      node docs/card/shot-story.mjs

  card-out/ 에 스토리-1.png · 스토리-2.png 가 생깁니다.
  아래 점선 자리에 인스타에서 링크 스티커를 올려 놓으십시오.
  올리는 법은 docs/스토리-올리는-법.md 에 있습니다.
*/
import pkg from '/opt/node22/lib/node_modules/playwright/index.js';
const { chromium } = pkg;
import { mkdirSync } from 'node:fs';
const PORT = process.argv[2] || 8080;
const PAGE = `http://127.0.0.1:${PORT}/docs/card/%EC%8A%A4%ED%86%A0%EB%A6%AC%EC%B9%B4%EB%93%9C.html`;
mkdirSync('card-out', { recursive: true });
const b = await chromium.launch();
const pg = await (await b.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 })).newPage();
const fails = []; pg.on('requestfailed', (r) => fails.push(r.url().split('/').pop()));
await pg.goto(PAGE, { waitUntil: 'load' });
await pg.evaluate(() => document.fonts.ready);
await pg.waitForTimeout(700);
let bad = 0;
for (const id of ['s1', 's2']) {
  const o = await pg.evaluate((n) => {
    const e = document.querySelector('#' + n).querySelector('.safe');
    return { oh: e.scrollHeight - e.clientHeight };
  }, id);
  if (o.oh > 1) { console.log(`  ⚠️ ${id} 안전칸 넘침 ${o.oh} — 글을 줄이십시오`); bad++; }
  await pg.locator('#' + id).screenshot({ path: `card-out/스토리-${id.slice(1)}.png` });
}
await b.close();
console.log('스토리 2장 1080×1920' + (fails.length ? `  ⚠️ 못 불러옴: ${fails}` : '') + (bad ? '' : '  넘침 없음 ✓'));
