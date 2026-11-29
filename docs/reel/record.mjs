/*
  릴스 틀을 20초 녹화합니다.

  쓰기 전에 저장소 맨 위에서 쪽을 띄워 두십시오.
      python3 -m http.server 8080 &

  그 다음
      node docs/reel/record.mjs
  하면 vid/ 에 webm 이 하나 생깁니다. README 의 ③번으로 MP4 를 만드십시오.

  ⚠️ 길이를 바꾸시려면 아래 20000(밀리초)과 틀 안의 animation 시각을
     함께 고치셔야 합니다. 한쪽만 고치면 끝이 잘립니다.
*/
import pkg from '/opt/node22/lib/node_modules/playwright/index.js';
const { chromium } = pkg;

const PORT = process.argv[2] || 8080;
const SECONDS = 20;

const b = await chromium.launch();
const ctx = await b.newContext({
  viewport: { width: 1080, height: 1920 },
  deviceScaleFactor: 1,
  recordVideo: { dir: 'vid', size: { width: 1080, height: 1920 } },
});
const pg = await ctx.newPage();
await pg.goto(`http://127.0.0.1:${PORT}/docs/reel/%EB%A6%B4%EC%8A%A4-%ED%8C%90%EA%B2%B0%EB%AC%B8-%ED%8B%80.html`,
              { waitUntil: 'load' });
await pg.evaluate(() => document.fonts.ready);   /* 글꼴이 다 와야 글자가 안 깨집니다 */
await pg.waitForTimeout(SECONDS * 1000);
await pg.close();
await ctx.close();
await b.close();
console.log(`vid/ 에 ${SECONDS}초 녹화본이 생겼습니다.`);
