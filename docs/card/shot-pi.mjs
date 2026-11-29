/*
  「피의자 부르는 판」을 두 크기로 뽑습니다.
  표지가 둘(c1 · c1b)이라 한 크기에 다섯 장씩 나옵니다.
  쓰실 표지 하나만 올리시면 됩니다.

      python3 -m http.server 8080 &
      node docs/card/shot-pi.mjs
*/
import pkg from '/opt/node22/lib/node_modules/playwright/index.js';
const { chromium } = pkg;
const OUT = 'card-out/';
import { mkdirSync } from 'fs'; mkdirSync(OUT,{recursive:true});
const ids=['c1','c1b','c2','c3','c4'];
const b=await chromium.launch();
for (const [name,h] of [['인스타',1350],['스레드',1080]]) {
  const pg=await (await b.newContext({viewport:{width:1080,height:h},deviceScaleFactor:1})).newPage();
  const fails=[]; pg.on('requestfailed',r=>fails.push(r.url().split('/').pop()));
  await pg.goto(`http://127.0.0.1:${process.argv[2]||8080}/docs/card/%EC%B9%B4%EB%93%9C%EB%89%B4%EC%8A%A4-%ED%94%BC%EC%9D%98%EC%9E%90%ED%8C%90.html`,{waitUntil:'load'});
  await pg.evaluate(()=>document.fonts.ready);
  await pg.evaluate((hh)=>document.documentElement.style.setProperty('--h',hh+'px'), h);
  await pg.waitForTimeout(700);
  let bad=0;
  for (const id of ids){
    const o=await pg.evaluate((n)=>{const e=document.querySelector('#'+n);
      return {oh:e.scrollHeight-e.clientHeight};},id);
    if(o.oh>1){ console.log(`  ⚠️ ${name} ${id} 넘침 ${o.oh}`); bad++; }
    await pg.locator('#'+id).screenshot({path:`${OUT}${name}-${id}.png`});
  }
  console.log(`${name} 1080×${h}${bad?` ⚠️ ${bad}`:' 넘침 없음'}${fails.length?'  못불러옴:'+fails:''}`);
  await pg.close();
}
await b.close();
