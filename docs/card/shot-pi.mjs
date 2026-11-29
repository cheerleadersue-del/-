/*
  「피의자 부르는 판」을 **두 벌 × 두 크기**로 뽑습니다.

      python3 -m http.server 8080 &
      node docs/card/shot-pi.mjs

  card-out/ 아래에 이렇게 나옵니다.

      가-피의자-변호사비용0원/
          인스타-1.png ~ 4.png   (1080×1350)
          스레드-1.png ~ 4.png   (1080×1080)
      나-입건-본인부담금0원/
          (같은 구성)

  ★ 두 벌의 차이는 **표지 한 장뿐**입니다. 2~4번은 같습니다.
      가  교통사고 피의자 연락주세요 / 변호사비용 0원
      나  교통사고로 입건되셨습니까  / 본인부담금 0원

  ⚠️ 글을 고치셨으면 넘치는지 보십시오. 이 스크립트가 알려 줍니다.
     정사각형(1080)이 더 빠듯하니 그쪽을 보셔야 합니다.
*/
import pkg from '/opt/node22/lib/node_modules/playwright/index.js';
const { chromium } = pkg;
import { mkdirSync } from 'node:fs';

const PORT = process.argv[2] || 8080;
const PAGE = `http://127.0.0.1:${PORT}/docs/card/%EC%B9%B4%EB%93%9C%EB%89%B4%EC%8A%A4-%ED%94%BC%EC%9D%98%EC%9E%90%ED%8C%90.html`;

/* 두 벌 — 표지만 다르고 나머지는 같습니다 */
const SETS = [
  { dir: '가-피의자-변호사비용0원', ids: ['c1',  'c2', 'c3', 'c4'] },
  { dir: '나-입건-본인부담금0원',   ids: ['c1b', 'c2', 'c3', 'c4'] },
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
  console.log(`${sizeName} 1080×${h} — 두 벌 × 네 장`);
  await pg.close();
}
await b.close();
console.log(`\n모두 ${made}장` + (bad ? `  ⚠️ 넘치는 카드 ${bad}개` : '  넘침 없음 ✓'));
