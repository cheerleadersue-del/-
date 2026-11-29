/*
  사이트맵의 수정일(lastmod)을 **git 기록의 실제 수정일**로 맞춥니다.

  왜 필요한가
    검색엔진은 lastmod 를 보고 「이 쪽은 다시 볼 필요가 있나」를
    판단합니다. 쪽을 고쳤는데 날짜가 그대로면 다시 안 옵니다.
    2026-11-29 에 보니 마흔다섯 장이 10월 28일에 멈춰 있었습니다.

  쓰는 법
    node tools/sitemap-date.mjs          날짜만 보여 줍니다
    node tools/sitemap-date.mjs --write  sitemap.xml 에 적습니다

  ⚠️ 커밋한 뒤에 돌리십시오. 아직 커밋 안 한 수정은 git 이 모릅니다.
  ⚠️ 날짜를 손으로 올리지 마십시오. 안 고친 쪽까지 「고쳤다」고 하면
     검색엔진이 사이트맵을 믿지 않게 됩니다.
*/
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const write = process.argv.includes("--write");
let xml = readFileSync("sitemap.xml", "utf8");

/* <loc> 와 바로 뒤의 <lastmod> 를 짝지어 훑습니다 */
const re = /<loc>\s*([^<]+?)\s*<\/loc>\s*<lastmod>\s*([0-9-]+)\s*<\/lastmod>/g;
let changed = 0, same = 0, missing = [];

xml = xml.replace(re, (whole, loc, old) => {
  /* 주소에서 파일 이름을 꺼냅니다. 끝이 / 면 대문입니다 */
  let file = loc.replace(/^https?:\/\/[^/]+\//, "");
  if (file === "" || file.endsWith("/")) file += "index.html";

  let date;
  try {
    date = execSync(`git log -1 --format=%cs -- "${file}"`, { encoding: "utf8" }).trim();
  } catch { date = ""; }

  if (!date) { missing.push(file); return whole; }
  if (date === old) { same++; return whole; }

  changed++;
  console.log(`  ${file.padEnd(30)} ${old} → ${date}`);
  return whole.replace(`<lastmod>${old}</lastmod>`, `<lastmod>${date}</lastmod>`);
});

console.log(`\n바뀐 날짜 ${changed}장 · 그대로 ${same}장`);
if (missing.length) console.log(`⚠️ git 기록을 못 찾은 쪽: ${missing.join(", ")}`);

if (write) { writeFileSync("sitemap.xml", xml); console.log("sitemap.xml 에 적었습니다."); }
else console.log("(적으려면 --write 를 붙이십시오)");
