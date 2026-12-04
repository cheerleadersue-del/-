# 판례 카드 — 교통사고 ★ 2026-12-04

**공개된 대법원 · 헌법재판소 판결**을 카드로 만듭니다.
한 벌이 한 판결이고, 카드 석 장입니다.

```
1장  훅     사람들이 궁금해하는 질문
2장  판결   사건번호 + 원문 발췌
3장  뜻     내 사건에 무슨 뜻인가 + 상담
```

| 벌 | 판결 |
|---|---|
| 가 | 대법원 2023. 7. 17. 2021도11126 전원합의체 — 의식 없는 피해자의 처벌불원 |
| 나 | 헌법재판소 2009. 2. 26. 2005헌마764 — 종합보험과 중상해 |

```bash
python3 -m http.server 8080 &
node docs/card/shot-case.mjs
```

## ⚠️⚠️ 「판례」에는 두 가지가 있습니다

| | 쓸 수 있나 |
|---|---|
| **공개된 대법원 · 헌재 판결** | 광고가 아니라 법 정보입니다. 마음껏 쓰십시오 |
| **우리 사무소가 받은 판결문** | 변호사법 제23조 제2항. `승소사례-적는-법.md` 를 먼저 |

**그래서 판결 카드마다 이 줄이 들어 있습니다.**

```
공개된 대법원 판결입니다. 저희가 수행한 사건이 아닙니다.
```

**지우지 마십시오.** 이 줄이 공개 판례와 성공사례 광고를 가릅니다.

## ⚠️ 발췌를 고치지 마십시오

2026-12-04 에 국가법령정보센터 원문에서 한 자씩 대조해 따온 것입니다.
요약하고 싶으시면 발췌 **밖에** 적으십시오. 발췌 안의 「…」는 중간을
줄였다는 표시입니다.

전체 방안은 `docs/교통사고-무자본-광고.md` 에 있습니다.

---

# 카드뉴스 — 운전자보험

**인스타 계정 `@mylawtalk1234`** 가 모든 카드의 단추와 꼬리말에
들어가 있습니다. 계정이 바뀌면 `docs/card/*.html` 과
`docs/reel/릴스-판결문-틀.html` 에서 함께 고치십시오.

---

# 여덟 장 판

인스타 캐러셀 · 네이버 블로그에 올리는 카드뉴스입니다.
**1080×1350** (4:5). 인스타에서 가장 크게 보이는 비율입니다.

---

## ⚠️ 먼저 — AI 그림 도구로 만들지 마십시오

카드뉴스는 **글자가 전부**인데, **AI 그림 도구는 한글을 반드시
깨뜨립니다.** 「변호사비용」이 「변호사비욯」처럼 나옵니다.
지난번 3D 아이콘 때와 같은 이유입니다.

그래서 이렇게 나눕니다.

| | 누가 |
|---|---|
| **글자** | 이 틀로 찍습니다 (한글이 안 깨집니다) |
| **배경 그림** | AI 로 만들어도 됩니다 — 아래 프롬프트 |

---

## 여덟 장의 차례

| | 바탕 | 내용 |
|---|---|---|
| 표지 | 파랑 | 운전자보험, 들어만 두셨습니까? |
| 01 | 흰색 | 종합보험을 들었으니 괜찮다고요? |
| 02 | 파랑 | 12대 중과실이면 보험과 상관없이 |
| 03 | 흰색 | 운전자보험이 덮는 것 셋 |
| 04 | 파랑 | **본인부담금 0원** + 단서 |
| 05 | 남색 | ⚠ 음주 · 무면허 · 뺑소니 · 약물 |
| 06 | 흰색 | 합의부터 하지 마세요 |
| 07 | 파랑 | 증권 한 장이면 확인됩니다 |

**파랑 → 흰색 → 파랑 → 흰색**으로 번갈아 둔 것은 손가락으로
넘길 때 **장이 바뀌는 것이 보이게** 하려는 것입니다.

---

## 그림으로 뽑는 법 — 명령 세 줄

저장소 맨 위에서 실행합니다.

```bash
python3 -m http.server 8080 &
mkdir -p card-out
node docs/card/shot.mjs
```

`card-out/` 에 `카드01.png` ~ `카드08.png` 가 생깁니다.

글을 고치셨으면 **넘치는 카드가 있는지** 스크립트가 알려 줍니다.

---

## 글 고치는 법

`카드뉴스-운전자보험.html` 안에 `id="c1"` 부터 `c8` 까지 여덟 칸이
있습니다. **글만 고치시면 모양은 따라옵니다.**

### ⚠️ 건드리면 안 되는 셋

| 어디 | 무엇 | 까닭 |
|---|---|---|
| `c5` | 단서 두 줄 (특약·한도 / 음주·무면허·뺑소니) | 바로 위에 「본인부담금 0원」을 크게 적었습니다 |
| `c6` | 이 장 자체 | 빠지면 전체가 과장광고가 됩니다 |
| `c8` | 광고책임변호사 정호길 | 변협은 법무법인 광고에 명시를 요구합니다 |

**셋 다 변호사법 제23조 제2항과 닿아 있습니다.**

---

# 배경 그림을 AI 로 만드실 때 — 프롬프트

**글자를 넣지 마십시오.** 글자는 틀이 얹습니다.

## ① 파랑 카드 배경 (표지 · 02 · 04 · 07)

```
A clean abstract background for a Korean legal service card news slide.

- Deep blue gradient only: #072a6e to #1150bd to #1a67e0.
- Very subtle, soft radial glow from the top center.
- Faint geometric line patterns, extremely low contrast,
  like a watermark. Barely visible.
- NO text, letters, numbers or words anywhere.
- NO people, NO cars, NO logos.
- Flat, calm, professional. Not flashy.

Vertical image, 4:5 ratio, high resolution.
```

## ② 흰 카드 배경 (01 · 03 · 06)

```
A clean abstract background for a Korean legal service card news slide.

- Very light background: #f5f9ff to white.
- One soft pale blue shape in a corner, #d9e8fe, low opacity.
- Extremely minimal. Almost empty.
- NO text, letters, numbers or words anywhere.
- NO people, NO cars, NO logos.

Vertical image, 4:5 ratio, high resolution.
```

## ③ 남색 경고 카드 배경 (05)

```
A serious, restrained background for a warning slide.

- Dark navy gradient only: #13233f to #1d3358.
- A single faint diagonal band of slightly lighter navy.
- Sombre and quiet. Not alarming, not red.
- NO text, letters, numbers or words anywhere.
- NO people, NO warning signs, NO icons.

Vertical image, 4:5 ratio, high resolution.
```

## ④ 작은 그림을 더하실 때 (선택)

카드 한쪽에 작게 넣을 3D 아이콘입니다.
**이미 `assets/ins-3d-*.webp` 에 아홉 개가 있으니** 그걸 쓰셔도 됩니다.

```
A single 3D rendered icon on a fully transparent background.

- Soft 3D clay / glossy plastic render, rounded edges.
- Colors ONLY: deep blue #1150bd, bright blue #2f84f5,
  light blue #d9e8fe, white, small gold #ffd84d accents.
- Lighting: one soft key light from the TOP-LEFT.
- NO ground shadow. NO background. NO text or numbers.

The icon is: <여기에 아래에서 고른 것을 적으십시오>
```

| 카드 | 이어 붙이실 말 |
|---|---|
| 01 | `a shield split in two halves` |
| 03 | `a stack of gold and blue coins` |
| 06 | `a handshake above a document` |
| 07 | `an insurance policy certificate with a seal` |

---

## 받으신 배경을 넣는 법

1. 그림을 `assets/card-bg-blue.webp` 처럼 저장소에 넣습니다
2. 틀의 `.blue` `.white` `.dark` 에서
   `background:` 를 `background:url(...) center/cover` 로 바꿉니다

**저에게 그림을 보내 주시면 제가 넣어 드리겠습니다.**

---

## 올리실 때

| | |
|---|---|
| 인스타 | 여덟 장을 **차례대로** 올리십시오 (캐러셀) |
| 네이버 블로그 | 이어 붙여 한 장으로 만드셔도 됩니다 |
| 첫 장 | 표지가 **썸네일**이 됩니다. 가장 중요합니다 |
| 캡션 · 해시태그 | `docs/릴스-대본-10편.md` 의 것을 쓰시면 됩니다 |
| 프로필 링크 | `?from=insta` 를 붙인 주소로 |

---

# 짧은 판 — 넉 장 (인스타 · 스레드용)

여덟 장이 길다는 말씀에 **핵심만 넷으로** 줄인 것입니다.

| | 내용 |
|---|---|
| 1 | 종합보험 들었으니 괜찮다고요? **(훅)** |
| 2 | 12대 중과실이면 보험과 상관없이 **(왜)** |
| 3 | 변호사비용 · 합의금 · 벌금 → **본인부담금 0원** + 단서 |
| 4 | 증권 한 장이면 확인됩니다 **(마무리)** |

## 한 벌로 두 크기가 나옵니다

```
인스타 캐러셀   1080 × 1350  (4:5)
스레드         1080 × 1080  (정사각형)
```

**스레드는 피드에서 세로로 긴 그림을 잘라 버립니다.** 그래서
정사각형을 따로 뽑습니다. 글자 크기는 **가로(1080) 기준**이라
두 크기에서 똑같이 보이고, 내용은 **짧은 쪽(1080)에 맞춰** 짰습니다.

## 뽑는 법

```bash
python3 -m http.server 8080 &
node docs/card/shot4.mjs
```

`card-out/` 에 `인스타-1~4.png` 와 `스레드-1~4.png` 가 생깁니다.

## ⚠️ 3번 카드에서 지우면 안 되는 것 둘

| | 까닭 |
|---|---|
| **「본인부담금」** | 「0원」만 크게 쓰면 **사건 전체가 공짜**라는 말로 읽힙니다 |
| **단서 두 줄** | 특약·한도 / 음주·무면허·뺑소니·약물 |

4번 카드의 **「광고책임변호사 정호길」**도 지우지 마십시오.

## 여덟 장 판과 어떻게 나눠 쓰나

| | 어디에 |
|---|---|
| **넉 장** | 인스타 캐러셀 · 스레드 — 넘기는 수가 적을수록 끝까지 봅니다 |
| **여덟 장** | 네이버 블로그 · 포스트 — 길어도 됩니다. 설명이 많을수록 좋습니다 |

---

# 랜딩판 — 다섯 장 ★ 권해 드립니다

**운전자보험 랜딩페이지의 색 · 그림 · 문구를 그대로 가져온** 판입니다.
광고를 보고 들어오신 분이 **「같은 집이구나」** 하고 바로 알아봅니다.

| 가져온 것 | 어디서 |
|---|---|
| 색 | `insurance.css` 의 `:root` 값 그대로 |
| 그림 | 3D 아이콘 · 실제 판결문 · 머리말 배경 |
| 문구 | 머리말 · 형사절차 · 보장 · 성공사례 · 맺음말 |
| 꾸밈 | 흰 상자 · 금색 받침줄 · 둥근 번호 알약 |

## 다섯 장

| | 내용 |
|---|---|
| 1 | **머리말 그대로** — 운전자보험만 가입되어 있으면! + 흰 상자 |
| 2 | 종합보험에 가입했어도, 형사 절차는 남습니다 (3D 아이콘 둘) |
| 3 | 보장 셋 → **본인부담금 0원** + 단서 |
| 4 | **실제 판결문** |
| 5 | 변호사비 걱정 때문에 미루고 계십니까 + 프로필 링크 |

## 뽑는 법

```bash
python3 -m http.server 8080 &
node docs/card/shot-lp.mjs
```

인스타(1080×1350)와 스레드(1080×1080)가 **한 번에** 나옵니다.

## ⚠️ 지우면 안 되는 다섯

| 어디 | 무엇 |
|---|---|
| 1 · 3번 | 단서 (특약·한도 / 음주·무면허·뺑소니·약물) |
| 3번 | **「본인부담금」** — 「0원」만 크게 쓰면 안 됩니다 |
| 4번 | 「교통사고 **손해배상** 사건에서 받은 실제 판결입니다」 |
| 4번 | 「같은 결과를 약속드리는 것이 아닙니다」 |
| 5번 | 광고책임변호사 정호길 |

## 세 판 중 어느 것을 쓰나

| 판 | 장수 | 어디에 |
|---|---|---|
| **랜딩판** | 5 | **인스타 · 스레드 — 가장 눈에 띕니다** |
| 짧은 판 | 4 | 글이 중심일 때. 그림 없이 빠르게 |
| 여덟 장 판 | 8 | 네이버 블로그 · 포스트 |
