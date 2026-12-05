/*
  퀴즈 카드를 **세 벌 × 두 크기**로 뽑습니다.

      python3 -m http.server 8080 &
      node docs/card/shot-quiz.mjs

  card-out/ 아래에 이렇게 나옵니다.

      퀴즈-가-제한속도/   인스타-1~3.png · 스레드-1~3.png
      퀴즈-나-종합보험/
      퀴즈-다-공소시효/

  ⚠️ 한 벌이 퀴즈 하나입니다. 두 퀴즈를 한 캐러셀에 넣지 마십시오.
     답을 보고 나면 넘기지 않습니다.

  ⚠️ 올리실 때 캡션 첫 줄을 「댓글에 답을 써 주세요」로 시작하십시오.
     댓글이 이 게시물의 목적입니다.
*/
import pkg from '/opt/node22/lib/node_modules/playwright/index.js';
const { chromium } = pkg;
import { mkdirSync } from 'node:fs';

const PORT = process.argv[2] || 8080;
const PAGE = `http://127.0.0.1:${PORT}/docs/card/%ED%80%B4%EC%A6%88%EC%B9%B4%EB%93%9C.html`;

const SETS = [
  { dir: '퀴즈-가-제한속도', ids: ['a1', 'a2', 'a3'] },
  { dir: '퀴즈-나-종합보험', ids: ['b1', 'b2', 'b3'] },
  { dir: '퀴즈-다-공소시효', ids: ['c1', 'c2', 'c3'] },
];
const SIZES = [['인스타', 1350], ['스레드', 1080]];

const b = await chromium.launch();
let bad = 0, made = 0;

for (const [sizeName, h] of SIZES) {
  const pg = await (await b.newContext({ viewport: { width: 1080, height: h }, deviceScaleFactor: 1 })).newPage();
  const fails = [];
  pg.on('requestfailed', (r) => fails.push(r.url().split('/').pop()));

  await pg.goto(PAGE, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.evaluate((hh) => document.documentElement.style.setProperty('--h', hh + 'px'), h);
  await pg.waitForTimeout(700);

  for (const set of SETS) {
    const out = `card-out/${set.dir}/`;
    mkdirSync(out, { recursive: true });
    for (let i = 0; i < set.ids.length; i++) {
      const id = set.ids[i];
      const o = await pg.evaluate((n) => {
        const e = document.querySelector('#' + n);
        return { oh: e.scrollHeight - e.clientHeight, ow: e.scrollWidth - e.clientWidth };
      }, id);
      if (o.oh > 1 || o.ow > 1) { console.log(`  ⚠️ ${set.dir} ${sizeName} ${i + 1}번(${id}) 넘침 세로${o.oh}`); bad++; }
      await pg.locator('#' + id).screenshot({ path: `${out}${sizeName}-${i + 1}.png` });
      made++;
    }
  }
  if (fails.length) console.log(`  ⚠️ ${sizeName} — 못 불러온 그림: ${fails.join(', ')}`);
  console.log(`${sizeName} 1080×${h} — 세 벌 × 석 장`);
  await pg.close();
}
await b.close();
console.log(`\n모두 ${made}장` + (bad ? `  ⚠️ 넘치는 카드 ${bad}개` : '  넘침 없음 ✓'));
