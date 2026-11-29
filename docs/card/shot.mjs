/*
  카드뉴스 여덟 장을 PNG 로 뽑습니다.

  저장소 맨 위에서
      python3 -m http.server 8080 &
      mkdir -p card-out
      node docs/card/shot.mjs

  card-out/ 에 카드01.png ~ 카드08.png 가 생깁니다.
  1080×1350 (인스타 캐러셀에 가장 좋은 4:5) 입니다.

  ⚠️ 글을 고치셨으면 넘치는지 꼭 보십시오. 이 스크립트가
     넘치는 카드를 찾아 알려 줍니다.
*/
import pkg from '/opt/node22/lib/node_modules/playwright/index.js';
const { chromium } = pkg;
const OUT = 'card-out/';
const b=await chromium.launch();
const pg=await (await b.newContext({viewport:{width:1080,height:1350},deviceScaleFactor:1})).newPage();
await pg.goto(`http://127.0.0.1:${process.argv[2]||8080}/docs/card/%EC%B9%B4%EB%93%9C%EB%89%B4%EC%8A%A4-%EC%9A%B4%EC%A0%84%EC%9E%90%EB%B3%B4%ED%97%98.html`,{waitUntil:'load'});
await pg.evaluate(()=>document.fonts.ready);
await pg.waitForTimeout(600);
for (let i=1;i<=8;i++){
  const el=pg.locator('#c'+i);
  await el.screenshot({path:`${OUT}카드${String(i).padStart(2,'0')}.png`});
  // 넘치는지
  const o=await pg.evaluate((n)=>{const e=document.querySelector('#c'+n);
    return {ow:e.scrollWidth-e.clientWidth, oh:e.scrollHeight-e.clientHeight};},i);
  if(o.ow>1||o.oh>1) console.log(`  ⚠️ 카드${i} 넘침 가로${o.ow} 세로${o.oh}`);
}
console.log('카드 8장 뽑음');
await b.close();
