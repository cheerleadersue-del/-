/*
  판례 카드를 **두 벌 × 두 크기**로 뽑습니다.

      python3 -m http.server 8080 &
      node docs/card/shot-case.mjs

  card-out/ 아래에 이렇게 나옵니다.

      판례-가-2021도11126/   인스타-1~3.png (1080×1350) · 스레드-1~3.png (1080×1080)
      판례-나-2005헌마764/   (같은 구성)

  ⚠️ 한 벌이 한 판결입니다. 캐러셀 하나에 판결 하나만 담으십시오.
     두 판결을 섞으면 끝까지 안 봅니다.

  ⚠️ 판결 카드의 「저희가 수행한 사건이 아닙니다」 줄을 지우지 마십시오.
     그 줄이 공개 판례와 성공사례 광고를 가릅니다.
     (변호사법 제23조 제2항 · docs/승소사례-적는-법.md)

  ⚠️ 글을 고치셨으면 넘치는지 보십시오. 이 스크립트가 알려 줍니다.
     정사각형(1080)이 더 빠듯하니 그쪽을 보셔야 합니다.
*/
import pkg from '/opt/node22/lib/node_modules/playwright/index.js';
const { chromium } = pkg;
import { mkdirSync } from 'node:fs';

const PORT = process.argv[2] || 8080;
const PAGE = `http://127.0.0.1:${PORT}/docs/card/%ED%8C%90%EB%A1%80%EC%B9%B4%EB%93%9C.html`;

const SETS = [
  { dir: '판례-가-2021도11126', ids: ['a1', 'a2', 'a3'] },
  { dir: '판례-나-2005헌마764', ids: ['b1', 'b2', 'b3'] },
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
  console.log(`${sizeName} 1080×${h} — 두 벌 × 석 장`);
  await pg.close();
}
await b.close();
console.log(`\n모두 ${made}장` + (bad ? `  ⚠️ 넘치는 카드 ${bad}개` : '  넘침 없음 ✓'));
