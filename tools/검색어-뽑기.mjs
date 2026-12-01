/*
  사람들이 실제로 치는 검색어를 긁어 옵니다.

  왜 필요한가
    쪽에 넣을 검색어를 머리로 지어내면 안 됩니다. 아무도 안 치는
    말에 순위가 올라도 사람이 안 옵니다. 네이버와 구글의
    「자동완성」은 많이 친 순서대로 보여 주므로, 그것을 긁으면
    실제로 치는 말과 그 순서를 알 수 있습니다.

  쓰는 법
    node tools/검색어-뽑기.mjs 12대 중과실
    node tools/검색어-뽑기.mjs 뺑소니 도주치상 > /tmp/결과.txt

    씨앗말 뒤에 빈칸과 자모 열넷(ㄱ~ㅎ)을 붙여 열여섯 번씩 물어
    봅니다. 「12대 중과실 ㅎ」 이라고 치면 「12대 중과실 합의금」이
    나오는 식입니다. 그래서 씨앗 하나에 서른~일흔 개가 모입니다.

  ⚠️ 클로드가 클라우드에서 돌릴 때는 앞에 한 마디를 붙여야 합니다.
     밖으로 나가는 길이 프록시를 거치는데, Node 의 fetch 는 그것을
     기본으로 읽지 않습니다. 안 붙이면 「모은 검색어 0개」가 나옵니다.
        NODE_USE_ENV_PROXY=1 node tools/검색어-뽑기.mjs 뺑소니
     보통의 컴퓨터에서는 그냥 돌리면 됩니다.

  읽는 법
    네  네이버 점수   구  구글 점수   합  네이버×1.6 + 구글
    네이버에 1.6배를 주는 까닭은 이 사이트 유입이 네이버에서
    다섯 배 많기 때문입니다(docs/검색어-실적-2026-10.md).

  ⚠️ 점수는 「순위의 합」입니다. 월 몇 번 검색되는지가 아닙니다.
     실제 횟수는 네이버 검색광고 키워드도구에서 보십시오.
     docs/교통사고-검색어-노출.md 에 쓰는 법이 있습니다.

  ⚠️ 긁은 것을 그대로 쪽에 넣지 마십시오. 두 관문을 지나야 합니다.
     ① 의뢰인이 치는 말인가 (「운전자보험 비교」는 보험 사려는 사람)
     ② 그 쪽이 그 질문에 답하는가 (낱말이 본문에 다 있는가)
     까닭은 docs/교통사고-검색어-노출.md 에 적어 두었습니다.
*/
const JAMO = [..."ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ"];
const EXP = ["", " ", ...JAMO.map((j) => " " + j)];

const seeds = process.argv.slice(2);
if (!seeds.length) {
  console.error("씨앗말을 적어 주십시오.  예: node tools/검색어-뽑기.mjs 뺑소니");
  process.exit(1);
}

async function get(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (r.ok) return await r.text();
    } catch { /* 네트워크가 흔들리면 다시 */ }
    await new Promise((r) => setTimeout(r, 800));
  }
  return "";
}

async function google(q) {
  const t = await get("https://suggestqueries.google.com/complete/search?client=firefox"
    + "&hl=ko&gl=kr&q=" + encodeURIComponent(q));
  try { return JSON.parse(t)[1] ?? []; } catch { return []; }
}

async function naver(q) {
  const t = await get("https://ac.search.naver.com/nx/ac?st=100&r_format=json&r_enc=UTF-8"
    + "&r_unicode=0&q_enc=UTF-8&r_lt=100&ans=2&run=2&rev=4&con=0&frm=nv&q="
    + encodeURIComponent(q));
  try {
    return (JSON.parse(t).items ?? []).flat().map((it) => it[0]).filter(Boolean);
  } catch { return []; }
}

const score = new Map();   // 검색어 -> { n, g }
const bump = (q, key, rank) => {
  const e = score.get(q) ?? { n: 0, g: 0 };
  e[key] += Math.max(1, 12 - rank);
  score.set(q, e);
};

const jobs = seeds.flatMap((s) => EXP.map((e) => s + e));
let done = 0;

/* 열씩 나눠 묻습니다. 한꺼번에 다 던지면 막힙니다. */
for (let i = 0; i < jobs.length; i += 10) {
  await Promise.all(jobs.slice(i, i + 10).map(async (q) => {
    const [g, n] = await Promise.all([google(q), naver(q)]);
    g.forEach((s, r) => bump(s.trim(), "g", r));
    n.forEach((s, r) => bump(s.trim(), "n", r));
  }));
  done = Math.min(jobs.length, i + 10);
  process.stderr.write(`\r  ${done}/${jobs.length} …`);
}
process.stderr.write("\n\n");

const rows = [...score.entries()]
  .map(([q, e]) => ({ q, ...e, w: e.n * 1.6 + e.g }))
  .sort((a, b) => b.w - a.w);

console.log(`씨앗: ${seeds.join(", ")}   —   모은 검색어 ${rows.length}개\n`);
for (const [i, r] of rows.entries()) {
  console.log(`${String(i + 1).padStart(3)} ${r.q.padEnd(34)}`
    + ` 네${String(r.n).padStart(4)} 구${String(r.g).padStart(4)}`
    + ` 합${String(Math.round(r.w)).padStart(5)}`);
}
