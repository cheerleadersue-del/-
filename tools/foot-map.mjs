/*
  바닥글에 「전체 분야」 링크 묶음을 넣습니다.

  왜 필요한가 — 2026-12-03
    구글 서치콘솔이 쪽 서른여덟 장을 「발견됨 - 현재 색인이 생성되지
    않음」으로 적어 두었습니다. 까닭을 재어 보니 이랬습니다.

        첫 화면의 내부 링크   브라우저가 그린 뒤 50개
                             자바스크립트를 끄면  3개

    머리말의 전담센터 메뉴, 센터 칸의 분야 목록, 교통사고 타일,
    구성원 명단을 모두 main.js 가 그립니다. 그래서 HTML 만 읽는
    첫 수집에서는 쪽 서른여섯 장을 가리키는 링크가 **하나도**
    없었습니다. 사이트맵에는 있으니 「발견」은 되는데, 사이트 안에서
    아무도 가리키지 않으니 「중요하지 않은 쪽」으로 보고 수집을
    뒤로 미룬 것입니다.

    네이버 가이드도 같은 말을 적어 두었습니다. 링크를 자바스크립트로만
    만들면 검색로봇이 어떤 URL 인지 알 수 없어 그 뒤의 좋은 정보를
    찾아갈 수 없다고.

    이 도구가 넣는 묶음은 **HTML 에 그대로 박혀** 있어서 자바스크립트
    없이도 읽힙니다.

  쓰는 법
    node tools/foot-map.mjs           바꿀 것을 보여만 줍니다
    node tools/foot-map.mjs --write   바닥글에 적습니다
    node tools/foot-map.mjs --check   어긋난 쪽이 있으면 1 로 끝납니다

  쪽 이름은 어디서 오나
    각 쪽의 위치 표시줄(.crumb)의 <b> 글자를 그대로 씁니다.
    그래서 쪽 제목을 고치면 이 도구를 다시 돌리면 따라옵니다.
    센터 쪽은 「… 센터」를 떼어 묶음의 머리로 씁니다.

  ⚠️ 바닥글의 <nav class="foot-map"> 를 손으로 고치지 마십시오.
     이 도구가 다시 덮습니다.

  ⚠️ 아래 NO_HOST 에 적은 쪽에는 묶음을 넣지 않습니다.
     account*  광고 전용 쪽입니다. 광고로 들어오신 분을 다른 데로
               새게 하면 안 됩니다.
     thanks · 404 · privacy  내용이 없는 쪽입니다.
     traffic-insurance  상담 전용 쪽입니다. 까닭이 셋입니다.
               ① 바닥글 모양이 다릅니다(.foot-legal 이 없습니다)
               ② style.css 가 아니라 insurance.css 를 씁니다.
                 .foot-map 꾸밈이 거기에는 없습니다
               ③ 링크 쉰다섯 개를 깔면 상담을 새게 합니다.
                 이 쪽은 이미 색인에 들어 있고 순위도 있습니다
               대신 그 쪽 바닥글에 홈 · 개인정보 · 12대 중과실
               세 링크가 정적으로 들어 있습니다.
*/
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const write = process.argv.includes("--write");
const check = process.argv.includes("--check");

/*
  둘은 다릅니다. 섞지 마십시오.

  HOST  이 묶음을 **바닥글에 받는** 쪽
  LINK  이 묶음의 **목록에 실리는** 쪽

  운전자보험 상담 쪽이 그 차이입니다. 묶음을 받지는 않지만
  목록에는 실려야 합니다. 링크를 받아야 색인이 되기 때문입니다.
*/
const NO_HOST = new Set([
  "privacy.html", "thanks.html", "404.html",
  "account.html", "account-case.html", "account-freeze.html",
  "traffic-insurance.html",
]);

const NO_LINK = new Set([
  "index.html",        // 모든 쪽의 로고가 이미 가리킵니다
  "privacy.html", "thanks.html", "404.html",
  "account.html", "account-case.html", "account-freeze.html",
]);

/* 묶음의 차례와, 각 묶음에 들어갈 쪽을 고르는 규칙 */
const GROUPS = [
  { head: "criminal.html", pick: (f) => f.startsWith("criminal-") },
  { head: "traffic.html",  pick: (f) => f.startsWith("traffic-") },
  { head: "civil.html",    pick: (f) => f.startsWith("civil-") || f === "medical-advisory.html" },
  { head: "family.html",   pick: (f) => f.startsWith("family-") },
  { head: "rehab.html",    pick: (f) => f.startsWith("rehab-") },
  { head: "notary.html",   pick: (f) => f.startsWith("notary-") },
  { name: "구성원",         pick: (f) => f.startsWith("lawyer-") },
];

/* 위치 표시줄에서 쪽 이름을 꺼낸다 */
const OVERRIDE = { "traffic-insurance.html": "운전자보험" };

function nameOf(file) {
  if (OVERRIDE[file]) return OVERRIDE[file];
  const s = readFileSync(file, "utf8");
  const m = s.match(/<nav class="crumb"[\s\S]*?<b>([\s\S]*?)<\/b>/);
  if (!m) return null;
  return m[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

const htmls = readdirSync(".").filter((f) => f.endsWith(".html")).sort();
const named = new Map();
for (const f of htmls) {
  const n = nameOf(f);
  if (n) named.set(f, n);
}

/* 묶음을 짠다 */
const cols = [];
for (const g of GROUPS) {
  const items = htmls.filter((f) => g.pick(f) && named.has(f) && !NO_LINK.has(f));
  if (!items.length) continue;
  let head = g.name, href = null;
  if (g.head) {
    head = (named.get(g.head) ?? g.head).replace(/\s*(전문\s*)?센터$/, "").trim();
    href = g.head;
  }
  cols.push({ head, href, items });
}

const total = cols.reduce((n, c) => n + c.items.length + (c.href ? 1 : 0), 0);

function block(indent) {
  const p = " ".repeat(indent);
  const out = [
    `${p}<!--`,
    `${p}  전체 분야 — tools/foot-map.mjs 가 만든 것입니다.`,
    `${p}  손으로 고치지 마십시오. 쪽 이름을 고치셨으면 아래를 돌리십시오.`,
    `${p}      node tools/foot-map.mjs --write`,
    `${p}`,
    `${p}  ⚠️ 이 묶음은 꾸밈이 아니라 **검색엔진이 쪽을 찾아가는 길**입니다.`,
    `${p}     지우면 쪽 서른여섯 장이 다시 「아무도 가리키지 않는 쪽」이`,
    `${p}     됩니다. 까닭은 docs/교통사고-검색어-노출.md 에 있습니다.`,
    `${p}-->`,
    `${p}<nav class="foot-map" aria-label="전체 분야">`,
  ];
  for (const c of cols) {
    out.push(`${p}  <div class="foot-map-col">`);
    out.push(c.href
      ? `${p}    <b><a href="${c.href}">${c.head}</a></b>`
      : `${p}    <b>${c.head}</b>`);
    for (const f of c.items) out.push(`${p}    <a href="${f}">${named.get(f)}</a>`);
    out.push(`${p}  </div>`);
  }
  out.push(`${p}</nav>`);
  return out.join("\n");
}

/* 쪽마다 넣는다 — .foot-legal 의 맨 앞 */
let changed = 0, same = 0, missed = 0;
const targets = htmls.filter((f) => !NO_HOST.has(f));

for (const f of targets) {
  let s = readFileSync(f, "utf8");

  /* 이미 들어 있으면 통째로 갈아끼운다 */
  s = s.replace(/\n[ ]*<!--\n[ ]*전체 분야 —[\s\S]*?<\/nav>/, "");

  const anchor = s.match(/([ ]*)<div class="shell foot-legal">\n/);
  if (!anchor) { console.log(`  ✗ ${f} — foot-legal 을 못 찾았습니다`); missed++; continue; }
  const indent = anchor[1].length + 2;
  const at = anchor.index + anchor[0].length;
  const next = s.slice(0, at) + block(indent) + "\n" + s.slice(at);

  const before = readFileSync(f, "utf8");
  if (next === before) { same++; continue; }
  changed++;
  console.log(`  ${write ? "적었습니다" : "바뀝니다"}  ${f}`);
  if (write) writeFileSync(f, next);
}

console.log(`\n묶음 ${cols.length}개 · 링크 ${total}개 · 쪽 ${changed + same}장`);
console.log(cols.map((c) => `  ${c.head} ${c.items.length + (c.href ? 1 : 0)}`).join("\n"));
console.log(`\n바뀜 ${changed} · 그대로 ${same}${missed ? ` · 못한 것 ${missed}` : ""}`);
if (missed) process.exit(1);
if (check && changed) {
  console.log("어긋난 쪽이 있습니다. node tools/foot-map.mjs --write 를 돌리십시오.");
  process.exit(1);
}
if (!write && changed) console.log("적으려면 --write 를 붙이십시오.");
