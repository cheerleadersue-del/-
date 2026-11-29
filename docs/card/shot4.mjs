/*
  카드뉴스 짧은 판(넉 장)을 **두 크기로** 뽑습니다.

      인스타 캐러셀  1080 × 1350   out/인스타-1.png ~ 4
      스레드         1080 × 1080   out/스레드-1.png ~ 4

  저장소 맨 위에서
      python3 -m http.server 8080 &
      node docs/card/shot4.mjs

  ⚠️ 글을 고치셨으면 넘치는지 꼭 보십시오. 이 스크립트가 알려 줍니다.
     정사각형(1080)이 더 빠듯하니 그쪽을 보셔야 합니다.
*/
import pkg from '/opt/node22/lib/node_modules/playwright/index.js';
const { chromium } = pkg;
import { mkdirSync } from 'node:fs';

const PORT = process.argv[2] || 8080;
const PAGE = `http://127.0.0.1:${PORT}/docs/card/%EC%B9%B4%EB%93%9C%EB%89%B4%EC%8A%A4-%EC%9A%B4%EC%A0%84%EC%9E%90%EB%B3%B4%ED%97%98-4%EC%9E%A5.html`;
const OUT = 'card-out/';
mkdirSync(OUT, { recursive: true });

const b = await chromium.launch();
let bad = 0;
for (const [name, h] of [['인스타', 1350], ['스레드', 1080]]) {
  const pg = await (await b.newContext({ viewport: { width: 1080, height: h }, deviceScaleFactor: 1 })).newPage();
  await pg.goto(PAGE, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.evaluate((hh) => document.documentElement.style.setProperty('--h', hh + 'px'), h);
  await pg.waitForTimeout(500);
  for (let i = 1; i <= 4; i++) {
    const o = await pg.evaluate((n) => {
      const e = document.querySelector('#c' + n);
      return { ow: e.scrollWidth - e.clientWidth, oh: e.scrollHeight - e.clientHeight };
    }, i);
    if (o.ow > 1 || o.oh > 1) { console.log(`  ⚠️ ${name} 카드${i} 넘침 가로${o.ow} 세로${o.oh}`); bad++; }
    await pg.locator('#c' + i).screenshot({ path: `${OUT}${name}-${i}.png` });
  }
  console.log(`${name} 1080×${h} — 넉 장 뽑음`);
  await pg.close();
}
await b.close();
console.log(bad ? `\n⚠️ 넘치는 카드 ${bad}개. 글을 줄이십시오.` : '\n넘침 없음 ✓');
