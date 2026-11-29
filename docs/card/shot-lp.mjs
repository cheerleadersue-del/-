/*
  카드뉴스 랜딩판(다섯 장)을 두 크기로 뽑습니다.

      python3 -m http.server 8080 &
      node docs/card/shot-lp.mjs

  card-out/ 에 인스타-1~5.png 와 스레드-1~5.png 가 생깁니다.
  ⚠️ 글을 고치셨으면 넘치는지 보십시오. 정사각형이 더 빠듯합니다.
*/
import pkg from '/opt/node22/lib/node_modules/playwright/index.js';
const { chromium } = pkg;
const OUT = 'card-out/';
import { mkdirSync } from 'fs'; mkdirSync(OUT,{recursive:true});
const b=await chromium.launch();
for (const [name,h] of [['인스타',1350],['스레드',1080]]) {
  const pg=await (await b.newContext({viewport:{width:1080,height:h},deviceScaleFactor:1})).newPage();
  const fails=[]; pg.on('requestfailed',r=>fails.push(r.url().split('/').pop()));
  await pg.goto(`http://127.0.0.1:${process.argv[2]||8080}/docs/card/%EC%B9%B4%EB%93%9C%EB%89%B4%EC%8A%A4-%EB%9E%9C%EB%94%A9%ED%8C%90.html`,{waitUntil:'load'});
  await pg.evaluate(()=>document.fonts.ready);
  await pg.evaluate((hh)=>document.documentElement.style.setProperty('--h',hh+'px'), h);
  await pg.waitForTimeout(700);
  let bad=0;
  for (let i=1;i<=5;i++){
    const o=await pg.evaluate((n)=>{const e=document.querySelector('#c'+n);
      return {ow:e.scrollWidth-e.clientWidth, oh:e.scrollHeight-e.clientHeight};},i);
    if(o.ow>1||o.oh>1){ console.log(`  ⚠️ ${name} 카드${i} 넘침 세로${o.oh}`); bad++; }
    await pg.locator('#c'+i).screenshot({path:`${OUT}${name}-${i}.png`});
  }
  console.log(`${name} 1080×${h} — 다섯 장${bad?` ⚠️ ${bad}`:' 넘침 없음'}${fails.length?'  못불러옴:'+fails:''}`);
  await pg.close();
}
await b.close();
