/*
  「자주 묻는 것」을 HTML 안에 박아 넣습니다.

  왜 필요한가
    전에는 질문과 답이 쪽마다의 .js 파일에만 있었고, 브라우저가
    쪽을 연 뒤에 자바스크립트로 그려 넣었습니다. HTML 소스에는
    빈 껍데기만 있었습니다.

        <ol class="q-list" id="qList"></ol>      ← 이게 전부였습니다

    네이버 웹마스터 가이드는 이렇게 설명합니다. 자바스크립트가
    수집되어 있지 않으면 **정적인 HTML 의 내용을 먼저 수집하여
    색인**하고, **재방문할 때** 확보된 스크립트로 렌더링한다고.
    그래서 첫 수집에서는 빈 껍데기만 가져갔습니다.
    같은 가이드가 서버 사이드 렌더링을 권장한다고 적어 두었는데,
    이 도구가 그 일을 합니다(쪽을 미리 그려 둡니다).

    「자주 묻는 것」은 긴 검색어의 금광입니다. 「합의하면 처벌을
    면할 수 있습니까?」 같은 말은 사람들이 치는 말 그대로입니다.

  글은 어디서 고치나 — 전과 똑같이 .js 입니다
    쪽마다의 .js 안 window.PAGE_DATA.questions 가 그대로 원본입니다.
    첫 화면(index.html)만 main.js 의 기본값을 씁니다.

    ★ .js 를 고치셨으면 이 도구를 한 번 돌리셔야 합니다.
      돌리지 않으면 사람이 보는 글(HTML)과 원본(.js)이 어긋납니다.

  쓰는 법
    node tools/faq-html.mjs           바꿀 것을 보여만 줍니다
    node tools/faq-html.mjs --write   HTML 에 적습니다
    node tools/faq-html.mjs --check   어긋난 쪽이 있으면 1 로 끝납니다

  ⚠️ HTML 의 <li> 를 손으로 고치지 마십시오. 이 도구가 다시 덮습니다.
  ⚠️ main.js 는 HTML 에 <li> 가 이미 있으면 다시 만들지 않고
     접고 펴는 동작만 붙입니다. 둘 중 하나만 고치면 안 되는 까닭입니다.
  ⚠️ 법률 절차를 설명하는 문구는 반드시 변호사 검토를 거치십시오.
*/
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { readdirSync } from "node:fs";
import vm from "node:vm";

const write = process.argv.includes("--write");
const check = process.argv.includes("--check");

/* ---------- 쪽마다의 .js 에서 questions 를 꺼낸다 ---------- */

/*
  파일을 그대로 실행해서 꺼냅니다. 글자를 정규식으로 뜯으면
  "앞" + "뒤" 처럼 이어 붙인 글에서 틀립니다.
  notary-deed.js 처럼 PAGE_DATA 말고 다른 일도 하는 파일이 있어서,
  document 와 addEventListener 를 가짜로 넣어 둡니다.
*/
function questionsFromJs(file) {
  const fake = {
    window: { addEventListener() {} },
    document: {
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener() {},
      createElement: () => ({ style: {}, classList: { add() {}, remove() {} } }),
    },
  };
  fake.window.document = fake.document;
  const ctx = vm.createContext(fake);
  try {
    vm.runInContext(readFileSync(file, "utf8"), ctx, { timeout: 5000 });
  } catch {
    /* PAGE_DATA 를 넣은 뒤에 터진 것은 괜찮습니다 */
  }
  return ctx.window?.PAGE_DATA?.questions ?? null;
}

/* 첫 화면은 main.js 의 기본값을 씁니다 */
function questionsFromMain() {
  const src = readFileSync("main.js", "utf8");
  const at = src.indexOf("const questions = PAGE.questions || [");
  if (at < 0) throw new Error("main.js 의 기본 questions 를 못 찾았습니다");
  const open = src.indexOf("[", at);
  let depth = 0, end = -1;
  for (let i = open; i < src.length; i++) {
    if (src[i] === "[") depth++;
    else if (src[i] === "]" && --depth === 0) { end = i + 1; break; }
  }
  if (end < 0) throw new Error("main.js 의 기본 questions 가 안 닫혔습니다");
  return vm.runInNewContext("(" + src.slice(open, end) + ")", {}, { timeout: 5000 });
}

/* ---------- main.js 가 만드는 것과 똑같은 모양으로 그린다 ---------- */

/*
  ⚠️ main.js 의 그리는 부분을 고치시면 이 함수도 함께 고쳐야 합니다.
     모양이 어긋나면 CSS 가 안 맞습니다.
*/
function liHtml(item, i) {
  const open = i === 0;
  const no = String(i + 1).padStart(2, "0");
  const ps = item.a.map((p) => `<p>${p}</p>`).join("");
  return `        <li class="q-item${open ? " is-open" : ""}">
          <button class="q-head" type="button" aria-expanded="${open}">
            <span class="q-no">${no}</span>
            <span class="q-tag">${item.tag}</span>
            <span class="q-q">${item.q}</span>
            <span class="q-mark" aria-hidden="true"></span>
          </button>
          <div class="q-panel"><div class="q-inner">${ps}</div></div>
        </li>`;
}

const NOTE = `      <!--
        ⚠️ 손으로 고치지 마십시오. tools/faq-html.mjs 가 만든 것입니다.
           글은 ${"${SRC}"} 에서 고치고 아래를 돌리십시오.
               node tools/faq-html.mjs --write
           까닭은 docs/교통사고-검색어-노출.md 5장에 있습니다.
      -->`;

/* ---------- 쪽마다 돌린다 ---------- */

const htmls = readdirSync(".").filter((f) => f.endsWith(".html")).sort();
let changed = 0, same = 0, missing = 0;

for (const f of htmls) {
  let s = readFileSync(f, "utf8");
  if (!s.includes('id="qList"')) continue;

  const base = f.slice(0, -5);
  const jsFile = base + ".js";
  let qs, src;
  if (existsSync(jsFile) && (qs = questionsFromJs(jsFile))) {
    src = jsFile;
  } else {
    qs = questionsFromMain();
    src = "main.js 의 기본값";
  }
  if (!qs?.length) {
    console.log(`  ✗ ${f} — questions 를 못 꺼냈습니다`);
    missing++;
    continue;
  }

  const inner = "\n" + NOTE.replace("${SRC}", src) + "\n"
    + qs.map(liHtml).join("\n") + "\n      ";

  /* 빈 껍데기든 이미 채워진 것이든 통째로 갈아끼운다 */
  const re = /(<ol class="q-list" id="qList">)[\s\S]*?(<\/ol>)/;
  if (!re.test(s)) {
    console.log(`  ✗ ${f} — qList 를 못 찾았습니다`);
    missing++;
    continue;
  }
  const next = s.replace(re, (_, a, b) => a + inner + b);

  if (next === s) { same++; continue; }
  changed++;
  console.log(`  ${write ? "적었습니다" : "바뀝니다"}  ${f.padEnd(26)} 질문 ${qs.length}개  (원본: ${src})`);
  if (write) writeFileSync(f, next);
}

console.log(`\n바뀜 ${changed} · 그대로 ${same}${missing ? ` · 못한 것 ${missing}` : ""}`);
if (missing) process.exit(1);
if (check && changed) {
  console.log("어긋난 쪽이 있습니다. node tools/faq-html.mjs --write 를 돌리십시오.");
  process.exit(1);
}
if (!write && changed) console.log("적으려면 --write 를 붙이십시오.");
