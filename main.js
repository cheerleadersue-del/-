/* =====================================================================
   법무법인 유일 — main.js

   내용은 아래 세 배열에서 관리합니다.
   ⚠️ 법률 절차를 설명하는 문구(questions)는 반드시 변호사 검토를 거치세요.
===================================================================== */

/* ---------------------------------------------------------------------
   ★ 카카오톡 상담 주소 ★

   여기 한 줄만 고치시면 모든 페이지에 노란 카톡 버튼이 나타납니다.
   HTML 파일은 하나도 손대지 않으셔도 됩니다.

   1. 카카오톡 채널 관리자센터(business.kakao.com)에 들어가십시오.
   2. [채널] → [상세설정] 에 "채널 홈 URL" 이 있습니다.
   3. 그 주소를 아래 따옴표 안에 그대로 붙여 넣으십시오.
      예)  const KAKAO_URL = "https://pf.kakao.com/_abcdEF/chat";

   오픈채팅방을 쓰신다면 그 초대 주소를 넣으셔도 됩니다.

   비워 두면 카톡 버튼이 아예 나오지 않습니다.
   눌리지 않는 버튼을 보여드리는 것보다 없는 편이 낫기 때문입니다.

   지금 들어 있는 주소는 법무법인 유일 채널의 채팅 화면입니다.
   끝의 /chat 이 있으면 채널 소개를 건너뛰고 바로 대화창이 열립니다.
--------------------------------------------------------------------- */
const KAKAO_URL = "https://pf.kakao.com/_YxiDPX/chat";


/* ---------------------------------------------------------------------
   ★ 상담신청 받는 주소 ★

   2026-09-24. 상담신청이 아예 보내지지 않고 있던 것을 고쳤습니다.

   무슨 일이 있었나.
   전에는 주소가 「…github.io」로 끝날 때만 아래 주소로 보내게 되어
   있었습니다. 그런데 지금 홈페이지는 yuillawfirm.com 으로 열립니다.
   이 주소는 깃허브 페이지스가 띄우고 있지만 이름은 github.io 가
   아니어서, 그 판단이 빗나갔습니다. 그래서 신청서가 넷리파이 방식
   그대로 남았고, 깃허브 페이지스는 넷리파이 폼을 받지 못할 뿐
   아니라 글을 보내는 요청(POST) 자체를 거절합니다.
   누르면 아무 데도 가지 않고 오류가 났던 까닭입니다.

   그래서 규칙을 하나로 줄였습니다.

     아래 칸에 주소가 적혀 있으면  → 어디에 떠 있든 그리로 보냅니다.
     아래 칸이 비어 있으면         → 넷리파이 Forms 로 보냅니다.
                                    (넷리파이에 올렸을 때만 됩니다)

   지금은 주소가 적혀 있으므로 깃허브든 넷리파이든 똑같이 됩니다.
   주소를 보고 갈라 쓰는 방식은 다시 쓰지 마십시오. 도메인을 옮길
   때마다 같은 자리에서 또 끊깁니다.

   ⚠️ 첫 한 번은 대표님이 눌러주셔야 합니다.
      formsubmit 은 첫 신청이 들어온 뒤 확인 메일을 한 통 보냅니다.
      그 메일 안의 단추를 누르셔야 그때부터 신청이 들어옵니다.
      누르기 전까지는 신청하신 분이 감사 페이지 대신 formsubmit 의
      확인 안내 화면을 보게 됩니다.
      ★ 홈페이지에서 한 번 시험 신청을 해보시고,
        받은편지함(과 스팸함)에서 그 메일을 눌러주십시오.

   받는 주소를 바꾸시려면:

     1. https://formsubmit.co 에 들어가십시오. 가입은 필요 없습니다.
     2. 상담신청을 받으실 이메일 주소를 넣고 나온 주소를 복사하십시오.
        (형식:  https://formsubmit.co/xxxxxxxxxxxx )
     3. 그 주소를 아래 따옴표 안에 붙여 넣으십시오.
     4. 첫 신청이 오면 확인 메일이 한 번 옵니다. 눌러주시면 그때부터
        모든 신청이 그 이메일로 들어옵니다.

   무료이고, 한 달에 받을 수 있는 건수도 넉넉합니다.

   받는 곳은 2026-09-24 에 대표님이 정하셨습니다. 아래 주소 그대로
   둡니다. 법인 메일(psg8656@naver.com)이 아니라 이쪽입니다.

   2026-09-24. 확인 메일을 누르셨고, formsubmit 이 준 암호 주소로
   바꿔 두었습니다. 아래 줄에 이메일이 드러나 있지 않습니다.
   전에는 지메일 주소가 그대로 적혀 있어 스팸 수집 프로그램이
   긁어갈 수 있었습니다. 이제 받는 곳은 formsubmit 쪽에만 있습니다.

   ⚠️ 그러므로 이 줄을 다시 「formsubmit.co/(이메일)」 꼴로 되돌리지
      마십시오. 되돌리는 순간 이메일이 다시 드러납니다.

   ⚠️ 받는 곳을 바꾸시려면 formsubmit 화면에서 바꾸시거나, 새 주소로
      다시 한 번 만들어 이 줄을 갈아끼우십시오. 새로 만드시면
      확인 메일을 한 번 더 눌러주셔야 합니다.
--------------------------------------------------------------------- */
const FORM_ENDPOINT = "https://formsubmit.co/0e6209c0cf4f12db661fc73a5966e290";


/*
  세부 분야 페이지(criminal-*.html)는 자기 데이터를 window.PAGE_DATA 에
  담아 먼저 불러옵니다. 있으면 그것을 쓰고, 없으면 아래 기본값을 씁니다.
*/
const PAGE = window.PAGE_DATA || {};

const questions = PAGE.questions || [
  {
    tag: "형사",
    q: "수사기관에서 연락이 왔습니다. 변호사는 언제 선임해야 하나요?",
    a: [
      "조사를 받기 전입니다. 첫 진술은 이후 절차 내내 따라다닙니다. " +
      "한 번 조서에 남은 말은 나중에 바꾸기 어렵고, 바꾸면 그 자체가 불리한 사정으로 읽힙니다.",
      "무엇을 말하고 무엇을 말하지 않을지는 사실관계를 정리한 뒤에 정해야 합니다. " +
      "조사 일정이 잡히셨다면 그 전에 연락 주십시오. 변호인은 조사에 함께 들어갈 수 있습니다."
    ]
  },
  {
    tag: "형사",
    q: "구속영장이 청구되었습니다. 영장실질심사는 어떻게 준비하나요?",
    a: [
      "검사가 구속영장을 청구하면 판사가 피의자를 직접 심문합니다. " +
      "청구 다음 날 열리는 것이 보통이어서, 준비할 시간이 하루 남짓입니다.",
      "심사에서 다투는 것은 유무죄가 아니라 <b>구속의 필요성</b>입니다. " +
      "도주하거나 증거를 없앨 우려가 없다는 점을 소명해야 합니다. " +
      "주거와 직업, 가족관계, 피해 회복을 위해 한 일, 신원을 보증할 사람 — " +
      "이런 자료를 하루 안에 모아 의견서로 정리합니다.",
      "심문기일에는 변호인이 출석할 수 있습니다. " +
      "유일은 청구 사실을 확인한 즉시 기록 검토와 의견서 작성에 들어갑니다."
    ]
  },
  {
    tag: "형사",
    q: "경찰이 불송치 결정을 했습니다. 이대로 끝나는 건가요?",
    a: [
      "아닙니다. 이의신청을 할 수 있습니다. " +
      "경찰이 사건을 검찰로 넘기지 않기로 하면 고소인에게 그 이유를 통지하는데, " +
      "여기에 이의를 제기하면 사건이 검사에게 송치되어 다시 판단을 받습니다.",
      "다만 <b>고소인과 피해자</b>가 할 수 있고, 고발인의 이의신청권은 법 개정으로 제외되었습니다. " +
      "고소인이 아닌 지위에서 신고하신 경우라면 다른 방법을 찾아야 합니다.",
      "이의신청서에 무엇을 쓰느냐가 결과를 좌우합니다. " +
      "불송치 이유서를 먼저 받아 어느 지점에서 판단이 갈렸는지 확인하고, " +
      "그 부분을 겨냥한 자료를 붙여야 합니다. 같은 주장을 반복하면 결론도 반복됩니다."
    ]
  },
  {
    tag: "형사",
    q: "성범죄로 조사를 받게 되었습니다. 벌금만 내면 끝나는 것 아닌가요?",
    a: [
      "형벌만 보시면 안 됩니다. 성범죄는 유죄가 인정되면 형과 별도로 " +
      "<b>신상정보 등록, 취업제한, 경우에 따라 신상공개</b>가 따라붙습니다. " +
      "벌금형이라도 이런 처분이 함께 내려질 수 있어, 형량보다 부수처분이 삶에 더 오래 남는 경우가 많습니다.",
      "통신매체이용음란(통매음), 아동·청소년성보호법 위반, 강제추행, 강간 — " +
      "죄명마다 요건과 따라오는 처분이 다릅니다. 어떤 조문으로 의율되는지부터 확인해야 합니다.",
      "억울하게 지목되신 경우도, 실제로 잘못이 있어 수습이 필요한 경우도 " +
      "초기 진술을 어떻게 하느냐가 갈림길입니다. 혼자 조사에 응하지 마십시오."
    ]
  },
  {
    tag: "민사",
    q: "의료사고를 당했습니다. 병원을 상대로 손해배상을 받을 수 있나요?",
    a: [
      "가능하지만, 입증 책임이 원칙적으로 <b>환자 측</b>에 있다는 점이 어렵습니다. " +
      "나쁜 결과가 생겼다는 것만으로는 부족하고, 의료진의 과실과 그 과실이 결과를 불러왔다는 " +
      "연결고리를 함께 보여야 합니다.",
      "가장 먼저 하실 일은 <b>진료기록 확보</b>입니다. 환자와 보호자는 진료기록 사본을 청구할 수 있습니다. " +
      "검사 영상과 간호기록까지 빠짐없이 받아두셔야 합니다. 시간이 지나면 확보가 어려워집니다.",
      "소송 외에 한국의료분쟁조정중재원의 조정 절차도 있습니다. " +
      "비용과 기간이 적게 드는 대신 상대가 응하지 않으면 진행되지 않는 한계가 있어, " +
      "사안에 따라 어느 쪽이 유리한지 먼저 따져봅니다.",
      "손해배상 청구권에는 시효가 있습니다. 늦어질수록 선택지가 줄어듭니다."
    ]
  },
  {
    tag: "민사",
    q: "빌려준 돈을 돌려받지 못하고 있습니다. 차용증이 없어도 되나요?",
    a: [
      "차용증이 없어도 청구할 수 있습니다. 계좌이체 내역, 문자와 메신저 대화, " +
      "통화 녹음처럼 <b>빌려준 사실과 갚기로 한 약속</b>을 보여주는 자료면 됩니다.",
      "실무에서 가장 자주 걸리는 지점은 상대가 <b>“빌린 게 아니라 받은 것”</b>이라고 다투는 경우입니다. " +
      "돈이 오간 사실 자체는 인정하면서 증여라고 주장하는 것이지요. " +
      "그래서 송금 직전후의 대화 내용이 계좌내역보다 중요할 때가 많습니다.",
      "판결을 받아도 상대에게 재산이 없으면 회수하지 못합니다. " +
      "그래서 소송을 걸기 전에 재산을 먼저 파악하고, 필요하면 <b>가압류</b>로 묶어두는 순서를 권합니다. " +
      "이 순서를 바꾸면 이기고도 못 받는 일이 생깁니다.",
      "대여금 채권에도 소멸시효가 있습니다. 오래된 채권일수록 먼저 확인이 필요합니다."
    ]
  },
  {
    tag: "공통",
    q: "비용은 어떻게 정해지나요?",
    a: [
      "사건의 종류와 절차 단계에 따라 다릅니다. " +
      "수사 단계만 대응하는 경우와 재판까지 가는 경우, 심급이 올라가는 경우가 각각 다릅니다.",
      "상담 단계에서 예상되는 절차와 그에 따르는 비용 범위를 먼저 말씀드립니다. " +
      "착수 전에 서면으로 확인되지 않은 비용은 청구하지 않습니다."
    ]
  }
];

const practices = [
  /*
    센터 차례. 맨 앞이 대문에서 가장 먼저 펼쳐지는 센터다.
    상단 메뉴(nav-menu)도 이 배열을 그대로 읽으므로,
    여기 순서를 고치면 메뉴 순서도 함께 바뀐다.

    2026-10-20. 법인에서 정하신 차례로 맞추었다.
    형사 · 민사 · 교통사고 · 가사 · 회생 · 공증 · 등기.
    (그 전에는 민사가 맨 앞이었다.)

    같은 날 교통 센터의 옛 이름을 「교통사고」로 바꾸었다.
    홈페이지에 보이는 글만 바꾼 것이고, 바깥 사이트 주소인
    교통형사전문로펌.com 은 실제 도메인이므로 그대로 둔다.

    ⚠️ 2026-10-28. 법인 지시로 공증 · 등기를 여섯째에서 넷째로 올렸다.
       형사 전문 · 민사 전문 · 교통사고 · 공증 · 등기 · 가사 · 회생.
       10-21 에 잠깐 넷째에 두었다가 여섯째로 되돌렸던 자리다.
       ★ index.html 의 knowsAbout 과 docs/검색결과-문구.md 도 같은
         차례를 따른다. 한쪽만 고치지 말 것.
       ★ 검색결과 아래에 뜨는 링크는 검색엔진이 이 메뉴를 보고
         알아서 뽑는다. 차례를 직접 지정할 수는 없다.

    ⚠️ 2026-10-23. 법인 지시로 앞의 둘만 「전문 센터」로 바꾸었다.
       형사 전문 센터 · 민사 전문 센터.
       나머지 넷(교통사고 · 가사 · 회생 · 공증 · 등기)은 그대로다.
       아래 name 을 고치면 대문 칸 · 상단 메뉴 · 알약이 함께 바뀐다.

       ★ 「전문」은 대한변협 전문분야 등록을 마친 분야에만 쓸 수 있다
         (변호사법 제23조 제2항 · 변호사업무광고규정).
         이 홈페이지가 지금까지 확인받은 것은 형사법(2026-10-06)과
         의료(2026-10-09) 둘이다.
         민사는 2026-10-23 에 법인에서 「확실히 인증받았다」고
         알려 주셨다. 등록 공고를 확인한 날짜는 받지 못했다.

       ★ 대한변협 전문분야 분류표의 이름은 「민사법」과 「형사법」이다
         (별표 1. 민사법 1번, 형사법 25번. 2026-10-23 확인).
         「형사 전문」 「민사 전문」은 등록 분야 이름 그대로가 아니다.
         규정은 등록한 분야의 이름으로 표시하도록 하고 있어,
         지적을 받으면 「형사법 전문 센터」 「민사법 전문 센터」로
         고치면 된다.

       ★ 전문분야 등록은 변호사 한 사람에게 하는 것이고 센터나
         법인에 하는 제도가 아니다. 센터 이름에 「전문」을 붙이면
         센터가 등록한 것처럼 읽힐 수 있다.
         위험을 말씀드렸고 법인에서 그대로 두라고 하셨다.
         등록이 풀리면 이 두 이름부터 되돌려야 한다.
  */
  {
    name: "형사 전문",
    slug: "criminal",
    en: "CRIMINAL",
    /* 이 센터의 대문 페이지. 최상단 메뉴가 여기로 간다. */
    page: "criminal.html",
    /* <b class="tint"> 로 감싼 부분만 글자색이 달라진다 */
    /*
      ⚠️ 이 줄은 criminal.html 의 .topic-team 과 글이 같아야 한다.
         한쪽만 고치면 첫 화면과 형사 쪽이 서로 다르게 보인다.
    */
    credit: "<b class=\"tint\">대한변협 등록 형사법 전문변호사</b>와 " +
            "<b class=\"tint\">경찰 경력 18년(광역/마약수사대, 성폭력수사대) 형사전담센터장</b>이 " +
            "사건을 함께 검토합니다.",
    image: "assets/center-criminal.webp",
    /* desc 를 비워두면 그 줄은 아예 나오지 않는다 */
    /*
      태그에 href 를 넣으면 링크가 되고, 없으면 그냥 글자로 나온다.
      상세 페이지를 만들 때마다 href 를 채우면 된다.
    */
    tags: [
      { name: "마약",         href: "criminal-drug.html" },
      { name: "도박",         href: "criminal-gambling.html" },
      { name: "해외조직범죄",  href: "criminal-organized.html" },
      { name: "금융범죄",      href: "criminal-finance.html" },
      { name: "성범죄",       href: "criminal-sex.html" },
      { name: "코인 OTC",     href: "criminal-crypto.html" },
      { name: "성병감염",      href: "criminal-std.html" },
      { name: "학교폭력·교권침해", href: "criminal-school.html" },
      { name: "명예훼손",      href: "criminal-defamation.html" },
      { name: "형사 전문 센터 전체",    href: "criminal.html" }
    ]
  },
  {
    name: "민사 전문",
    slug: "civil",
    en: "CIVIL",
    page: "civil.html",
    /*
      이 줄은 칸 이름 바로 밑에 붙어 "누가 맡는가" 를 먼저 보여준다.
      차례가 곧 무게라서 양진희 변호사를 맨 앞에 두었다.
      ⚠️ 이 줄은 civil.html 의 .topic-team 과 글이 같아야 한다.
         한쪽만 고치면 홈 화면과 민사 쪽이 서로 다르게 보인다.
    */
    /*
      이름 한 사람씩 nb 로 묶어 이름과 괄호가 갈라지지 않게 하고,
      가운뎃점 앞의 빈칸은 &nbsp; 로 앞말에 붙인다.

      그냥 두면 좁은 화면에서 "정주현 변호사 / (부동산)" 처럼 괄호만
      다음 줄로 넘어가거나 "· 김제도 변호사" 처럼 점이 줄머리에 선다.
      이렇게 묶어 두면 줄은 언제나 사람과 사람 사이에서만 넘어간다.
    */
    credit: "<span class=\"nb\">양진희 변호사(일반민사&nbsp;· 의료사고)</span>&nbsp;· " +
            "<span class=\"nb\">정주현 변호사(부동산)</span>&nbsp;· " +
            "<span class=\"nb\">김제도 변호사(의료사고)</span>",
    image: "assets/center-civil.webp",
    desc: "다투기 전에 회수 가능성을 먼저 봅니다. " +
          "이길 수 있는지와 받을 수 있는지는 다른 문제입니다.",
    tags: [
      { name: "부동산",   href: "civil-realestate.html" },
      { name: "건설",     href: "civil-construction.html" },
      { name: "집합건물", href: "civil-building.html" },
      { name: "대여금",   href: "civil-loan.html" },
      { name: "계약분쟁", href: "civil-contract.html" },
      { name: "전세사기", href: "civil-jeonse.html" },
      { name: "손해배상", href: "civil-damages.html" },
      { name: "의료사고", href: "civil-medical.html" },
      { name: "계좌 지급정지", href: "civil-account.html" },
      { name: "민사 전문 센터 전체", href: "civil.html" }
    ]
  },
  /*
    교통사고는 세부 분야가 열두 갈래라 형사에서 떼어 따로 센터를 두었다.
    태그를 열두 개 다 늘어놓으면 칸이 넘치니 자주 찾는 것만 앞에 두고,
    나머지는 traffic.html 로 들어가 보시게 했다.

    2026-09-24. 대문이 홈페이지 안으로 돌아왔다.
    그 전에는 바깥 사이트(교통형사전문로펌.com)가 대문이었는데,
    그 도메인이 업체 서버를 가리키고 있어 업체와 정리되면 링크가
    끊길 자리였다. 도메인 명의를 넘겨받으면서 세부 쪽 열두 장을
    되살리고 대문을 안으로 들였다. 옛 도메인은 이 쪽으로 301 한다.
  */
  {
    name: "교통사고",
    slug: "traffic",
    en: "TRAFFIC ACCIDENT",
    page: "traffic.html",
    credit: "<b class=\"tint\">정호길 대표변호사</b>가 교통사고 사건을 직접 맡습니다.",
    image: "assets/center-traffic.webp",
    desc: "보험 처리와 형사 절차는 별개로 흘러갑니다. " +
          "합의와 공탁의 시기를 놓치면 되돌리기 어렵습니다.",
    tags: [
      /*
        2026-12-01 에 맨 앞에 넣었습니다. 사건의 시간 순서로 가장
        먼저 오는 쪽이고, 「교통사고 경찰조사」로 찾는 분이 많습니다
        (docs/교통사고-검색어-노출.md 4장 ③).
        ⚠️ 이 칸은 모든 쪽의 메뉴에 깔립니다. 사이트 안에서 가장 센
           링크 자리라, 검색엔진이 이 쪽을 중요하게 봅니다.
      */
      { name: "경찰 조사",       href: "traffic-investigation.html" },
      { name: "형사합의 · 공탁",  href: "traffic-settlement.html" },
      { name: "12대 중과실",     href: "traffic-negligence.html" },
      /*
        2026-11-27 에 넣었습니다. 12대 중과실 바로 뒤가 맞습니다 —
        같은 사건을 형사(중과실)와 비용(보험) 두 쪽에서 보는 짝입니다.
        ⚠️ 이 칸은 모든 쪽의 메뉴에 깔립니다. 사이트 안에서 가장 센
           링크 자리라, 검색엔진이 이 쪽을 중요하게 봅니다.
      */
      { name: "운전자보험",      href: "traffic-insurance.html" },
      { name: "뺑소니",          href: "traffic-hitrun.html" },
      { name: "사망사고",        href: "traffic-fatal.html" },
      { name: "중상해사고",      href: "traffic-serious.html" },
      { name: "음주운전",        href: "traffic-dui.html" },
      { name: "스쿨존(민식이법)", href: "traffic-schoolzone.html" },
      { name: "교통사고 센터 전체", href: "traffic.html" }
    ]
  },
  {
    /*
      법인 · 부동산 등기까지 맡지만 이름은 "공증 · 등기" 로 줄여 부른다.
      칸 안에 그대로 쓰면 네 줄로 쪼개지고, 무엇을 하는지는
      아래 세부 분야 알약에 이미 적혀 있다.
    */
    name: "공증 · 등기",
    slug: "notary",
    en: "NOTARY & REGISTRATION",
    page: "notary.html",
    /* 담당 변호사는 미정이다. 대신 2026-10-28 에 법인에서 확인해 주신
       공증인가를 적었다. 법무부장관이 하는 인가이고(공증인법 제15조의2,
       2026-10-28 확인) 법률 용어로는 「인가공증인」이라 한다.
       ⚠️ 인가가 바뀌면 이 줄과 notary.html · notary-deed.html 을
          함께 고쳐야 한다. 세 군데에 같은 말이 들어 있다. */
    credit: "<b class=\"tint\">법무부장관의 인가를 받은 서초동 공증사무소</b>입니다.",
    image: "assets/center-notary.webp",
    desc: "분쟁이 생기기 전에 문서로 정리합니다. " +
          "나중에 다투는 비용보다 지금 확인하는 비용이 적습니다.",
    tags: [
      { name: "공증",           href: "notary-deed.html" },
      /* moadg.com — 법인 · 부동산 등기.
         ⚠️ 법인 소유 사이트가 아니다. 바깥 링크로만 두고,
            이 홈페이지 안으로 내용을 가져오지 않는다.
            (notary-list.js 의 02 번 항목도 같은 곳이다) */
      { name: "법인/부동산 등기", href: "https://moadg.com/" },
      { name: "계약검토",        href: "notary-review.html" },
      { name: "내용증명",        href: "notary-content.html" },
      { name: "임차권등기명령",   href: "notary-lease.html" },
      { name: "공증 · 등기 센터 전체", href: "notary.html" }
    ]
  },
  {
    name: "가사",
    slug: "family",
    en: "FAMILY",
    page: "family.html",
    image: "assets/center-family.webp",
    desc: "재산과 양육은 감정과 분리해 다룹니다. " +
          "합의로 끝낼 수 있는 부분과 아닌 부분을 나눕니다.",
    tags: [
      { name: "이혼",     href: "family-divorce.html" },
      { name: "재산분할", href: "family-property.html" },
      { name: "양육권",   href: "family-custody.html" },
      { name: "상속",     href: "family-inheritance.html" },
      { name: "가사 센터 전체", href: "family.html" }
    ]
  },
  {
    name: "회생",
    slug: "rehab",
    en: "REHABILITATION",
    page: "rehab.html",
    image: "assets/center-recovery.webp",
    desc: "폐업과 회생 사이에서 남길 것을 정합니다. " +
          "채권자 구성과 현금 흐름을 먼저 확인합니다.",
    tags: [
      { name: "법인회생",    href: "rehab-corporate.html" },
      { name: "개인회생",    href: "rehab-personal.html" },
      { name: "파산",        href: "rehab-bankruptcy.html" },
      { name: "복권 · 면책", href: "rehab-discharge.html" },
      { name: "회생 센터 전체", href: "rehab.html" }
    ]
  }
];

/*
  ⚠️ "전문" 이라는 표현은 대한변협 전문분야 등록을 마친 경우에만 쓸 수 있습니다.
     2026-10-27 에 정호길 대표변호사의 등록증을 확인했습니다
     (전문분야 형사법 · 등록 제2026-657호 · 등록일 2026. 7. 27.).
     그래서 그분에게만 badge 를 붙였습니다.
     다른 분을 등록하시면 그때 badge 를 붙이시면 됩니다.
  ★ 「공증」은 전문분야 등록이 아니라 법무부장관의 인가입니다.
     그래서 공증 센터에는 badge 가 아니라 credit 줄로 적었습니다.
*/
const attorneys = [
  {
    name: "정호길", role: "대표변호사",
    slug: "jeonghogil",
    page: "lawyer-jeonghogil.html",
    field: "강력범죄 · 형사 · 민사",
    /*
      ⚠️ quote 는 쪽 머리말에 큰 따옴표로 뜨는 한 줄입니다.
         아래 넷은 제가 지금 홈페이지의 말투로 적어 둔 초안입니다.
         법인에서 쓰시는 말로 바꾸셔도 됩니다.
      ⚠️ 결과를 약속하는 말은 쓰지 마십시오(변호사법 제23조 제2항).
         「반드시」 「무조건」 「승소」 같은 말이 그렇습니다.
    */
    quote: "되지 않을 사건을 붙잡고 의뢰인의 시간을 쓰지 않습니다.",
    intro: "법조경력 25년. 강력범죄와 형사사건을 중심으로 민사까지 " +
           "함께 봅니다. 공공기관 법률자문을 오래 해 서류와 절차를 " +
           "다투는 사건에 익숙합니다.",
    /*
      대한변협 전문분야 등록. 등록증을 받아 확인했습니다.
        전문분야 형사법 · 등록 제2026-657호 · 등록일 2026. 7. 27.
      ⚠️ 등록 분야 이름은 「형사법」입니다. 「형사」가 아닙니다.
      ⚠️ 등록이 풀리면 이 줄부터 지워야 합니다.
         (변호사법 제23조 제2항 · 변호사업무광고규정)
      ★ badge 를 적지 않은 분은 이 줄이 아예 나오지 않습니다.
    */
    badge: "대한변협 등록 형사법 전문변호사",
    /*
      lawyer-01-v2.webp 은 전신 컷아웃이라 목록에 넣으면 얼굴이 작아
      다른 분들과 크기가 안 맞는다. 목록에는 상반신 컷을 쓴다.
      전신 컷은 인사말 섹션에서 그대로 쓴다.
    */
    image: "assets/lawyer-01-portrait-v2.webp",
    edu: [
      "한양대학교 법학과"
    ],
    work: [
      "법조경력 25년 차",
      "제40회 사법시험 합격 · 사법연수원 30기",
      "前 주택도시보증공사 고문변호사"
    ],
    advisory: [
      "공무원연금관리공단 · 서울시교육청 법률자문",
      "한국자산관리공사 · 기술신용보증기금 법률자문"
    ],
    wins: []
  },
  {
    name: "양진희", role: "변호사",
    slug: "yangjinhee",
    page: "lawyer-yangjinhee.html",
    field: "건설 · 부동산 · 민사 · 형사",
    quote: "서명하기 전에 보는 것이 가장 쌉니다.",
    intro: "건설과 부동산을 중심으로 민사와 형사를 함께 맡습니다. " +
           "건설 시행사와 부동산 신탁 자문을 오래 해 왔습니다.",
    /* 사진을 올리기 전까지는 자리표시자가 대신 보인다. */
    image: "assets/lawyer-06.webp",
    edu: [
      "고려대학교 법학과",
      "제주대학교 법학전문대학원"
    ],
    work: [
      "건설 · 부동산 연수 11기 수료",
      "前 법률사무소 범우",
      "前 법무법인 송우",
      "現 법무법인 유일"
    ],
    advisory: [
      "방송통신위원회 법률자문",
      "서울시의회 법률자문",
      "자문 — 건설 시행사 · 부동산 신탁 다수"
    ],
    /*
      사건 표시는 '결과' 가 아니라 '무엇을 다뤘는가' 로 적는다.
      당사자 개인의 이름은 넣지 않는다. 사건의 크기는 직위만으로 전해지고,
      실명을 적으면 그분의 개인정보를 우리 광고에 쓰는 셈이 된다.
    */
    /*
      주요 업무사례입니다. 쪽에서는 카드로 한 장씩 나옵니다.
        label  카드 위에 작게 붙는 묶음 이름
        items  그 묶음에서 다룬 사건. 하나씩 알약으로 나옵니다.
      ⚠️ 결과(무죄 · 승소)는 여기에 적지 않습니다. 결과는 wins 입니다.
      ⚠️ 의뢰인의 이름은 적지 않습니다. 사건의 크기는 직위만으로 전해지고,
         실명을 적으면 그분의 개인정보를 우리 광고에 쓰는 셈이 됩니다.
    */
    cases: [
      { label: "가처분", items: ["KBS 사장 직무집행정지 가처분 사건 대리"] },
      { label: "행정",   items: ["서울시 조례안 무효확인 소송"] }
    ],
    wins: []
  },
  {
    name: "정주현", role: "변호사",
    slug: "jeongjuhyeon",
    page: "lawyer-jeongjuhyeon.html",
    field: "부동산 · 민사 · 형사",
    quote: "등기부에 적힌 것과 실제가 다를 때부터 시작입니다.",
    intro: "부동산을 중심으로 민사와 형사를 맡습니다. " +
           "부동산대학원에서 석사를 마치고 박사과정을 수료했습니다.",
    image: "assets/lawyer-03.webp",
    edu: [
      "고려대학교 법학과",
      "건국대학교 부동산대학원 석사",
      "강남대학교 부동산대학원 박사과정 수료"
    ],
    work: [
      "1998년 사법시험 합격 · 사법연수원 30기",
      "前 행정안전부 순직보상심사위원회 위원",
      "前 서울중앙지방법원 조정위원"
    ],
    books: [
      "저서 『헌법 완결』 『행정법 완결』"
    ],
    wins: []
  },
  {
    name: "김제도", role: "변호사",
    slug: "kimjedo",
    page: "lawyer-kimjedo.html",
    field: "의료사고 · 형사 · 민사",
    quote: "진료기록을 먼저 확보하는 일부터 합니다.",
    intro: "의료사고를 중심으로 형사와 민사를 맡습니다. " +
           "검사 직무대리와 법원 조정위원을 지냈습니다.",
    image: "assets/lawyer-04.webp",
    edu: [
      "국민대학교 법학과"
    ],
    work: [
      "사법연수원 47기",
      "前 서울서부지방검찰청 검사 직무대리",
      "前 의정부지방법원 고양지원 조정위원"
    ],
    /*
      수행 사건은 '결과' 가 아니라 '어떤 사건을 다뤘는가' 로 적는다.
      무죄·승소 같은 결과 표현은 광고규정 검토가 필요해 넣지 않는다.
    */
    cases: [
      {
        label: "의료 · 문서",
        items: ["의료법위반", "업무상과실치사상", "사문서위조", "특경법위반(사기)"]
      },
      {
        label: "교통",
        items: ["특가법위반(도주치상)", "도교법위반(사고후미조치)", "교특법위반(치사)"]
      },
      {
        label: "폭력",
        items: ["폭처법위반(공동주거침입 · 공동강요)", "업무방해", "상해", "폭행"]
      },
      {
        label: "마약 · 재산",
        items: ["마약류관리법위반(향정)", "사기", "업무상횡령",
                "특경법위반(알선수재)", "변호사법위반"]
      }
    ],
    advisory: [
      "자문 — 국토교통부 · LH공사 · GH공사 · 주택도시보증공사 · 농협정보시스템",
      "자문 — 충청북도 · 수원시 · 과천시 · 동대문구청",
      "자문 — 집합건물 관리단(인천 · 부산 · 광주), " +
      "영종도 분양형호텔, 부산 엘시티 호텔"
    ],
    wins: []
  }
];

/*
  명단 카드(대문 「구성원」)에 보이는 줄입니다.
  2026-10-29 에 위 자료를 학력 · 경력 · 저서 · 자문 · 수행 사건으로
  나누면서, 카드에 쓰던 career 는 그 묶음을 차례로 이어 붙여 만듭니다.
  ★ 자료를 고치실 때는 위의 묶음만 고치십시오. 여기는 저절로 따라옵니다.
  ★ 변호사 한 분 쪽(lawyer-*.html)도 같은 자료로 만듭니다.
    자료를 고치신 뒤에는 tools/make-lawyer-pages.mjs 를 다시 돌리십시오.
    방법은 docs/변호사-쪽-고치는-법.md 에 적어 두었습니다.
*/
attorneys.forEach((a) => {
  /* cases 는 묶음(label + items)이라 카드 줄로 풀어 적는다 */
  const caseLines = (a.cases || []).map((c) => `수행 — ${c.items.join(" · ")}`);
  a.career = [
    ...(a.work || []),
    ...(a.edu || []),
    ...(a.books || []),
    ...(a.advisory || []),
    ...caseLines
  ];
});


/* ------------------------------------------------------------------ */

const $ = (sel, root = document) => root.querySelector(sel);
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};

const reduceMotion =
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------- 의뢰인의 질문 ---------- */

const qList = $("#qList");

/*
  ⚠️ 2026-12-01 부터 질문과 답은 HTML 안에 이미 그려져 있습니다.
     tools/faq-html.mjs 가 .js 의 questions 를 읽어 미리 박아 둡니다.

     까닭. 네이버는 자바스크립트를 나중에 읽습니다. 가이드에 따르면
     스크립트가 확보되지 않으면 정적인 HTML 을 먼저 색인하고,
     재방문할 때 렌더링합니다. 전에는 HTML 에 빈 껍데기만 있어서
     첫 수집에서 질문과 답을 통째로 놓쳤습니다.

     그래서 아래는 **이미 있는 <li> 에 동작만 붙입니다.**
     <li> 가 없으면(도구를 안 돌린 새 쪽) 전처럼 만들어 둡니다.

     ★ .js 의 글을 고치셨으면 node tools/faq-html.mjs --write 를
       돌리십시오. 안 돌리면 HTML 이 옛 글을 그대로 보여 줍니다.
*/
if (qList) {
  const already = [...qList.querySelectorAll(":scope > li.q-item")];

  const items = already.length
    ? already.map((li) => ({ li, head: li.querySelector(".q-head") }))
    : questions.map((item, i) => buildItem(item, i));

  function buildItem(item, i) {
    const li = el("li", "q-item");
    const open = i === 0;

    const head = el("button", "q-head", `
      <span class="q-no">${String(i + 1).padStart(2, "0")}</span>
      <span class="q-tag">${item.tag}</span>
      <span class="q-q">${item.q}</span>
      <span class="q-mark" aria-hidden="true"></span>
    `);
    head.type = "button";
    head.setAttribute("aria-expanded", String(open));

    const panel = el("div", "q-panel",
      `<div class="q-inner">${item.a.map((p) => `<p>${p}</p>`).join("")}</div>`);

    li.classList.toggle("is-open", open);
    li.append(head, panel);
    return { li, head };
  }

  for (const { li, head } of items) {
    if (!head) continue;

    head.addEventListener("click", () => {
      const nowOpen = head.getAttribute("aria-expanded") !== "true";

      /* 한 번에 하나만 열어 둔다. 여백이 유지되어야 읽힌다. */
      items.forEach(({ li: other, head: otherHead }) => {
        other.classList.remove("is-open");
        otherHead.setAttribute("aria-expanded", "false");
      });

      if (nowOpen) {
        li.classList.add("is-open");
        head.setAttribute("aria-expanded", "true");
      }
    });
  }

  /* 도구를 안 돌린 쪽만 여기서 넣는다. 이미 있으면 건드리지 않는다. */
  if (!already.length) qList.replaceChildren(...items.map((i) => i.li));
}


/* ---------- 최상단 전담센터 메뉴 ---------- */

/*
  머리말의 "전담센터" 에 커서를 올리면 바로 아래로 여섯 센터가 펼쳐진다.

  이 메뉴를 자바스크립트로 만드는 까닭은, 같은 메뉴가 마흔 장이 넘는
  페이지에 똑같이 들어가기 때문이다. 한 곳에서 만들어 두면
  센터가 늘거나 이름이 바뀔 때 practices 하나만 고치면 된다.

  커서를 올리는 것만으로는 손가락으로 쓰는 기기와 키보드에서 열리지 않는다.
  그래서 초점이 들어와도, 눌러도 열리게 해 두었다.
*/
const centerHome = /(^|\/)(index\.html)?$/.test(location.pathname);

/*
  바깥 사이트로 나가는 링크는 새 탭에서 연다.
  보고 있던 페이지를 잃지 않게 하기 위함이고,
  새 창으로 열린다는 것은 화면 낭독기에만 따로 알린다.
*/
function markOutbound(a) {
  if (!/^https?:/i.test(a.getAttribute("href"))) return;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.append(el("span", "sr-only", "(새 창)"));
}

function centerHref(p) {
  /*
    여섯 센터 모두 대문 페이지가 있다.
    새 센터를 만드셨는데 아직 대문이 없다면 page 를 비워두시면 되고,
    그때는 첫 화면의 그 칸이 펼쳐진 채로 열린다.
  */
  if (p.page) return p.page;
  return (centerHome ? "" : "index.html") + "?center=" + p.slug + "#practice";
}

(function buildCenterMenu() {
  const top = $('.nav a[href$="#practice"]');
  if (!top) return;

  const wrap = el("div", "nav-drop");
  top.replaceWith(wrap);
  wrap.append(top);
  top.setAttribute("aria-expanded", "false");
  top.setAttribute("aria-haspopup", "true");

  const menu = el("div", "nav-menu");
  menu.append(...practices.map((p) => {
    const a = el("a", null, p.name + " 센터");
    a.href = centerHref(p);
    markOutbound(a);
    return a;
  }));
  wrap.append(menu);

  let timer = 0;
  const set = (on) => {
    clearTimeout(timer);
    wrap.classList.toggle("is-open", on);
    top.setAttribute("aria-expanded", String(on));
  };

  /*
    닫을 때만 조금 늦춘다. 메뉴로 커서를 옮기는 사이 틈을 지나가면
    그대로 닫혀버려 누를 수 없기 때문이다.
  */
  wrap.addEventListener("mouseenter", () => set(true));
  wrap.addEventListener("mouseleave", () => {
    clearTimeout(timer);
    timer = setTimeout(() => set(false), 160);
  });

  wrap.addEventListener("focusin", () => set(true));
  wrap.addEventListener("focusout", (e) => {
    if (!wrap.contains(e.relatedTarget)) set(false);
  });

  /* 커서가 없는 기기에서는 첫 번째 누름이 메뉴를 여는 몫을 한다 */
  top.addEventListener("click", (e) => {
    if (window.matchMedia("(hover: hover)").matches) return;
    if (wrap.classList.contains("is-open")) return;
    e.preventDefault();
    set(true);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !wrap.classList.contains("is-open")) return;
    set(false);
    top.focus();
  });

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) set(false);
  });
})();

/* 서랍(휴대폰) 메뉴에도 같은 목록을 여섯 줄로 펼쳐 둔다 */
(function buildDrawerCenters() {
  const top = $('.drawer-nav a[href$="#practice"]');
  if (!top) return;

  const list = el("span", "drawer-sub");
  list.append(...practices.map((p) => {
    const a = el("a", null, p.name);
    a.href = centerHref(p);
    markOutbound(a);
    return a;
  }));
  top.after(list);
})();


/* ---------- 전담센터 ---------- */

const panels = $("#panels");

if (panels) {
  panels.replaceChildren(...practices.map((p, i) => {
    /*
      칸 전체는 <div> 이고, 그 위를 덮는 <button> 을 따로 둔다.

      전에는 칸 자체가 <button> 이었고 세부 분야 링크가 그 안에 들어 있었다.
      버튼 안에 링크를 넣는 것은 규칙에 어긋나는 구조라,
      휴대폰에서 칸을 누르려다 링크에 닿아 그대로 다른 페이지로
      넘어가는 일이 있었다. 형사 칸은 아래쪽 38% 가 링크였다.

      이제는 이렇게 나뉜다.
        · 링크 알약을 누르면  → 그 페이지로 간다
        · 그 밖의 아무 데나 누르면 → 칸이 펼쳐진다
    */
    const box = el("div", "panel" + (i === 0 ? " is-open" : ""));

    const btn = el("button", "panel-hit");
    btn.type = "button";
    btn.setAttribute("aria-expanded", i === 0 ? "true" : "false");
    btn.append(el("span", "sr-only", `${p.name} 센터 자세히 보기`));

    const img = el("img", "panel-img");
    img.src = p.image;
    img.alt = "";
    img.width = 1200;
    img.height = 800;
    img.loading = i === 0 ? "eager" : "lazy";

    box.append(
      img,
      el("span", "panel-veil"),
      btn,
      el("span", "panel-body", `
        <span class="panel-en">${p.en}</span>
        <span class="panel-name">${p.name} 센터</span>
        <span class="panel-detail"><span class="panel-detail-in">
          ${p.credit ? `<span class="panel-credit${p.desc ? "" : " panel-credit-solo"}">${p.credit}</span>` : ""}
          ${p.desc ? `<span class="panel-desc">${p.desc}</span>` : ""}
          <span class="panel-tags">${
            p.tags.map((t) => {
              if (typeof t === "string") return `<span>${t}</span>`;
              if (!t.href) return `<span>${t.name}</span>`;

              /*
                바깥 사이트로 나가는 링크는 새 탭에서 연다.
                보고 있던 페이지를 잃지 않게 하기 위함이다.

                화살표는 안쪽 링크와 똑같이 둔다. 배너가 나란히 놓이는
                자리라 표시가 다르면 그것만 눈에 걸린다.
                새 창으로 열린다는 것은 화면 낭독기에만 따로 알린다.
              */
              const out = /^https?:/i.test(t.href);
              return `<a href="${t.href}"${
                out ? ` target="_blank" rel="noopener noreferrer"` : ""
              }>${t.name}${
                out ? `<span class="sr-only">(새 창)</span>` : ""
              }<i aria-hidden="true"></i></a>`;
            }).join("")
          }</span>
        </span></span>
      `)
    );

    btn.addEventListener("click", () => open(i));
    return box;
  }));

  const all = [...panels.children];

  function open(index) {
    all.forEach((node, i) => {
      const on = i === index;
      node.classList.toggle("is-open", on);
      node.querySelector(".panel-hit").setAttribute("aria-expanded", String(on));
    });
  }

  /*
    넓은 화면에서는 마우스를 올리기만 해도 펼쳐진다.
    터치 기기에는 hover 가 없으므로 클릭만 동작한다.
  */
  if (window.matchMedia("(hover: hover) and (min-width: 900px)").matches) {
    all.forEach((node, i) => node.addEventListener("mouseenter", () => open(i)));
  }

  /*
    최상단 전담센터 메뉴에서 넘어오면 주소 끝에 ?center=criminal 처럼 붙는다.
    그 센터의 칸을 펼친 채로 보여준다.
  */
  const want = new URLSearchParams(location.search).get("center");
  if (want) {
    const i = practices.findIndex((p) => p.slug === want);
    if (i > -1) open(i);
  }

  /*
    이미 첫 화면에 있을 때는 페이지를 다시 불러올 것 없이
    그 자리에서 칸만 펼치고 내려간다.
  */
  document.querySelectorAll('.nav-menu a, .drawer-sub a').forEach((a) => {
    const slug = new URL(a.href, location.href).searchParams.get("center");
    const i = slug ? practices.findIndex((p) => p.slug === slug) : -1;
    if (i < 0) return;
    a.addEventListener("click", (e) => {
      e.preventDefault();
      open(i);
      /*
        서랍에서 눌렀다면 서랍이 닫히면서 body 의 스크롤 잠금이 풀린다.
        그 처리가 끝난 뒤에 움직여야 실제로 내려간다.
      */
      requestAnimationFrame(() => {
        document.querySelector("#practice")
          .scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      });
    });
  });
}


/* ---------- 구성원 ---------- */

const roster = $("#roster");

if (roster) {
  /* 세부 분야 페이지에서는 그 분야를 맡는 변호사만 세운다 */
  const people = PAGE.attorneyNames
    ? attorneys.filter((a) => PAGE.attorneyNames.includes(a.name))
    : attorneys;

  roster.replaceChildren(...people.map((person) => {
    const li = el("li", "member");

    const img = el("img", "member-photo");
    img.src = person.image;
    img.alt = `${person.name} ${person.role}`;
    /* 카드 비율(3 : 3.7)과 같은 값. 로딩 중 자리를 미리 잡아준다. */
    img.width = 300;
    img.height = 370;
    img.loading = "lazy";

    /*
      확장자를 바꿔가며 찾는다. .webp 로 적어두어도
      .jpg 나 .png 로 올리시면 그대로 뜬다.
      모두 없으면 깨진 이미지 대신 자리표시자를 보여준다.
    */
    const base = person.image.replace(/\.[a-z]+$/i, "");
    const now = (person.image.match(/\.([a-z]+)$/i) || ["", ""])[1].toLowerCase();
    const rest = ["webp", "jpg", "jpeg", "png"].filter((e) => e !== now);
    let at = 0;

    img.addEventListener("error", () => {
      img.src = at < rest.length
        ? `${base}.${rest[at++]}`
        : "assets/lawyer-placeholder.svg";
    });

    const figure = el("figure", "member-figure");
    figure.append(img);

    /*
      경력이 길면 카드 높이가 제각각이 되어 서로 견주기 어렵다.
      앞의 다섯 줄만 항상 보여주고 나머지는 접어 둔다.

      전에는 세 줄이었다. 명단이 네 분으로 줄면서 한 분에게 주어지는
      자리가 넓어졌으므로, 두 줄을 더 펴 각자를 두툼하게 보여준다.
    */
    const OPEN_COUNT = 5;
    const shown = person.career.slice(0, OPEN_COUNT);
    const hidden = person.career.slice(OPEN_COUNT);

    /*
      이름·분야를 member-head 로 묶어둔다.
      좁은 화면에서 사진 옆에는 이 묶음만 두고,
      경력은 아래 칸으로 내려 가로 폭을 다 쓰게 하기 위해서다.
    */
    const body = el("div", "member-body", `
      <div class="member-head">
        <p class="member-name">${
          person.page
            ? `<a href="${person.page}">${person.name}</a>`
            : person.name
        }<em>${person.role}</em></p>
        <p class="member-field">${person.field}</p>
        ${person.badge ? `<p class="member-badge">${person.badge}</p>` : ""}
      </div>
      <ul class="member-career">${
        shown.map((c) => `<li>${c}</li>`).join("")
      }</ul>
    `);

    if (hidden.length) {
      const id = `more-${person.name}`;

      const wrap = el("div", "member-more",
        `<div class="member-more-in"><ul class="member-career member-career-more">${
          hidden.map((c) => `<li>${c}</li>`).join("")
        }</ul></div>`);
      wrap.id = id;

      const btn = el("button", "member-toggle",
        `<span>경력 더 보기</span><i aria-hidden="true"></i>`);
      btn.type = "button";
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", id);

      btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") !== "true";
        btn.setAttribute("aria-expanded", String(open));
        li.classList.toggle("is-more", open);
        btn.querySelector("span").textContent = open ? "접기" : "경력 더 보기";
      });

      body.append(wrap, btn);
    }

    /*
      2026-10-29. 변호사 한 분 쪽으로 가는 줄.
      실적을 보니 「정호길 변호사」로 열 분, 「양진희 변호사」로 다섯 분이
      이름을 치고 들어오셨다. 그때 보여 드릴 쪽이 대문 명단뿐이었다.
      page 를 적지 않은 분은 이 줄이 아예 나오지 않는다.
    */
    if (person.page) {
      const more = el("p", "member-link",
        `<a href="${person.page}">${person.name} 변호사 소개<i aria-hidden="true"></i></a>`);
      body.append(more);
    }

    li.append(figure, body);
    return li;
  }));
}


/* ---------- 언론보도 ---------- */

/*
  ★ 기사를 늘리거나 고치실 자리 ★

  아래 목록에 한 줄 추가하시면 그대로 화면에 나옵니다. 최신 기사가
  위로 가게 순서대로 적어 주십시오.

    outlet  매체 이름          예) 중앙일보
    date    실린 날짜          예) 2025.12.30   ← 점으로 구분
    title   기사 제목 그대로   ← 임의로 줄이지 마십시오
    url     기사 주소
    image   기사 사진 파일     예) assets/press-drug.webp

  image 는 파일을 올리기만 하면 자동으로 뜹니다. 아직 없으면 사진 없이
  제목만 나옵니다. 확장자는 webp 로 적어두셔도 jpg · png 로 올리시면
  알아서 찾습니다.

    가로 1200px 이상, 200KB 이하를 권합니다.
    세로 사진이든 가로 사진이든 카드 안에서 4 : 3 으로 잘립니다.
    사람 사진이라면 얼굴이 위쪽에 오게 찍힌 것이 잘 나옵니다.

  title 이 비어 있는 기사는 화면에 나오지 않습니다.
  전부 비어 있으면 언론보도 칸 자체가 통째로 사라집니다.
*/
const press = [
  {
    outlet: "중앙일보",
    date: "2025.12.30",
    title: "법무법인 유일, 마약 사건 대응 체계 강화",
    url: "https://www.joongang.co.kr/article/25393910",
    image: "assets/press-drug.webp"
  },
  {
    outlet: "중앙일보",
    date: "2025.12.24",
    title: "법무법인 유일, 형사 전담센터 출범",
    url: "https://www.joongang.co.kr/article/25392580",
    image: "assets/press-center.webp"
  }
];

const pressList = $("#pressList");

if (pressList) {
  /* 제목이 채워진 것만 내보낸다. 제목 없는 링크는 손님에게 의미가 없다. */
  const ready = press.filter((item) => item.title && item.url);

  if (!ready.length) {
    /* 하나도 준비되지 않았으면 칸을 통째로 감춘다 */
    const section = pressList.closest(".press");
    if (section) section.remove();
  } else {
    pressList.replaceChildren(...ready.map((item) => {
      const li = el("li", "press-item");
      const a = el("a", "press-link");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      /* 숨은 글자는 화면 낭독기가 읽지 않으므로 이름에 직접 박아 둔다 */
      a.setAttribute("aria-label", `${item.outlet} ${item.title} (새 창)`);

      const meta = el("span", "press-meta");
      meta.append(el("b", "press-outlet", item.outlet));
      if (item.date) meta.append(el("span", "press-date", item.date));

      const body = el("span", "press-body");
      body.append(meta, el("span", "press-title", item.title));

      /*
        사진은 있으면 붙이고 없으면 아예 만들지 않는다.
        빈 회색 네모가 남는 것보다 글자만 있는 편이 낫다.
        제목이 이미 링크 글이므로 사진에는 대체글을 비워 둔다.
      */
      if (item.image) {
        const base = item.image.replace(/\.[a-z]+$/i, "");
        const exts = ["webp", "jpg", "jpeg", "png"];

        (function tryNext(i) {
          if (i >= exts.length) return;
          const probe = new Image();
          probe.onload = () => {
            const img = el("img", "press-photo");
            img.src = probe.src;
            img.alt = "";
            img.width = 1200;
            img.height = 675;
            img.loading = "lazy";
            const figure = el("figure", "press-figure");
            figure.append(img);
            a.prepend(figure);
            li.classList.add("has-photo");
          };
          probe.onerror = () => tryNext(i + 1);
          probe.src = `${base}.${exts[i]}`;
        })(0);
      }

      a.append(body);
      li.append(a);
      return li;
    }));
  }
}


/* ---------- 히어로 배경 갈아끼우기 ---------- */

/*
  assets/hero.webp · hero.jpg · hero.png 가 있으면 그것을 쓰고,
  없으면 지금 걸린 법조타워 사진을 그대로 둔다.
  파일만 올리면 코드를 고치지 않아도 첫 화면이 바뀐다.
*/
const heroBg = $(".hero-bg");

if (heroBg) {
  const candidates = ["assets/hero.webp", "assets/hero.jpg", "assets/hero.png"];

  (function tryNext(i) {
    if (i >= candidates.length) return;
    const probe = new Image();
    probe.onload = () => { heroBg.src = candidates[i]; };
    probe.onerror = () => tryNext(i + 1);
    probe.src = candidates[i];
  })(0);
}



/* ---------- 세부 분야 머리말 배경 ---------- */

/*
  세부 분야 페이지(마약 · 도박 · 성범죄 …)는 지금 모두 같은 사진을 쓴다.
  assets/topic-<이름>.webp · jpg · png 를 올리면 그 페이지만 바뀐다.

  이름은 각 페이지 <img class="topic-hero-bg" data-topic="drug"> 의
  data-topic 값이다. 파일이 없으면 지금 사진이 그대로 남는다.
*/
const topicBg = $(".topic-hero-bg[data-topic]");

if (topicBg) {
  const base = "assets/topic-" + topicBg.dataset.topic;
  const exts = ["webp", "jpg", "png"];

  (function tryNext(i) {
    if (i >= exts.length) return;
    const probe = new Image();
    probe.onload = () => { topicBg.src = probe.src; };
    probe.onerror = () => tryNext(i + 1);
    probe.src = `${base}.${exts[i]}`;
  })(0);
}

/* ---------- 히어로 동영상 ---------- */

/*
  assets/hero.mp4 (또는 hero.webm) 를 올리면 첫 화면이 동영상으로 바뀝니다.
  파일이 없으면 위의 사진이 그대로 남습니다. 코드는 건드리지 않습니다.

  동영상은 "재생이 실제로 시작된 뒤에" 서서히 덮습니다.
  파일이 없거나, 브라우저가 자동재생을 막거나, 통신이 느려 첫 프레임이
  안 나오면 — 사진이 그대로 보입니다. 검은 네모가 뜨는 일은 없습니다.
*/
const heroSlot = $(".hero");

/* ---------------------------------------------------------------------
   ★ 첫 장면이 열리는 때 ★

   첫 장면은 네 걸음으로 열린다.

     1. 어두운 바탕에 Y 로고와 법인 이름만       0 ~ 1.7초
     2. 그 뒤로 파란 빌딩 사진이 떠오른다        1.7 ~ 3.1초
     3. 설명과 상담 버튼이 올라온다              HERO_REVEAL 부터
     4. 영상이 사진을 덮는다                     HERO_VIDEO 부터

   숫자가 둘인 이유.

   전에는 하나였다. 그런데 사진을 더 오래 보여드리려고 그 값을 늘리면
   상담 버튼까지 같이 늦어진다. 전화를 걸려고 들어오신 분을 그만큼
   기다리게 하는 셈이라, 글자와 영상을 갈라 두었다.

     HERO_REVEAL  줄이면 글자가 빨리 올라온다
     HERO_VIDEO   늘리면 빌딩 사진이 오래 남는다

   2026-09-24. 영상 쪽을 6.2초로 미뤄 사진을 더 오래 보여드렸다가,
   같은 날 원래대로 4.2초로 되돌렸다. 지금은 글자와 영상이 같은 때에
   움직인다. 숫자를 둘로 나눠 둔 것은 그대로다 — 다시 사진을 길게
   하고 싶으시면 아래 HERO_VIDEO 만 늘리면 된다.

   1·2번의 시간은 style.css 의 hero-logo / heroBgIn 에 있다.
--------------------------------------------------------------------- */
const HERO_REVEAL = 4200;
const HERO_VIDEO  = 4200;

/*
  때가 되면 .hero 에 is-ready 를 붙인다. 제목 · 설명 · 상담 버튼이
  이 표를 보고 올라온다(style.css).

  영상이 있든 없든, 자동재생이 막히든 말든 반드시 붙인다.
  이것을 영상에 매어두면 영상이 안 뜨는 기기에서 제목도 상담 버튼도
  영영 나오지 않는다. 움직임을 줄이도록 설정하신 분에게는 기다리지 않는다.
*/
if (heroSlot) {
  const noMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (noMotion) {
    heroSlot.classList.add("is-ready");
  } else {
    setTimeout(() => heroSlot.classList.add("is-ready"),
               Math.max(0, HERO_REVEAL - performance.now()));
  }
}

/* ---------------------------------------------------------------------
   ★ 첫 화면 동영상 파일 ★

   올리기만 하면 자동으로 재생됩니다. 코드는 손대지 않으셔도 됩니다.

     assets/hero.mp4          PC · 태블릿용   가로  16:9 권장
     assets/hero-mobile.mp4   휴대폰용        세로  9:16 권장

   휴대폰에서는 hero-mobile 을 먼저 찾고, 없으면 hero 를 씁니다.
   둘 다 없으면 사진이 그대로 남습니다. 검은 네모가 뜨는 일은 없습니다.

   ⚠️ 가로 영상 한 개만 올리시면 휴대폰에서는 가운데만 크게 잘립니다.
      화면이 세로로 길기 때문입니다. 지금 들어 있는 1920×800 영상은
      휴대폰에서 가로폭의 21% 만 보입니다.

   만드실 때 권하는 값
     길이   10 ~ 15초 (짧으면 반복되는 게 눈에 띕니다)
     용량   3MB 이하
     소리   없어야 합니다
     움직임 아주 느리게 — 빠르면 위에 얹힌 글자가 읽히지 않습니다
--------------------------------------------------------------------- */

/*
  ┌─ 손봐도 되는 값 ────────────────────────────────────────────┐
  │ 화면 너비가 이 값보다 좁으면 동영상 대신 사진을 보여준다.   │
  │                                                             │
  │   0    → 휴대폰에서도 동영상 (지금 설정)                    │
  │   820  → 휴대폰은 사진, 태블릿·PC 는 동영상                 │
  └─────────────────────────────────────────────────────────────┘
*/
const HERO_VIDEO_MIN_WIDTH = 0;

/* 세로 화면으로 볼 때는 휴대폰용 영상을 먼저 찾는다 */
const NARROW_SCREEN = window.innerWidth < 820;

const motionOff =
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 데이터 절약 모드를 켜 둔 분에게 몇 MB 를 내려받게 하지 않는다 */
const saveData = !!(navigator.connection && navigator.connection.saveData);

const wideEnough = window.innerWidth >= HERO_VIDEO_MIN_WIDTH;

if (heroSlot && heroBg && wideEnough && !motionOff && !saveData) {
  /*
    앞에서부터 하나씩 찾아본다. 없는 파일은 건너뛴다.
    좁은 화면에서는 휴대폰용을 먼저 보고, 없으면 가로 영상으로 내려간다.
  */
  const clips = NARROW_SCREEN
    ? ["assets/hero-mobile.mp4", "assets/hero-mobile.webm",
       "assets/hero.mp4", "assets/hero.webm"]
    : ["assets/hero.mp4", "assets/hero.webm"];

  (function tryNext(i) {
    if (i >= clips.length) return;

    const v = document.createElement("video");
    v.className = "hero-video";

    /*
      iOS 는 muted / playsinline 이 "속성"으로도 붙어 있어야
      전체화면으로 튀지 않고 조용히 자동재생합니다.
      property 만 넣으면 기기에 따라 막힙니다.
    */
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.autoplay = true;
    v.loop = true;
    v.preload = "auto";
    v.setAttribute("aria-hidden", "true");
    v.src = clips[i];

    let settled = false;

    v.addEventListener("error", () => {
      if (settled) return;
      settled = true;
      v.remove();
      tryNext(i + 1);          /* mp4 가 없으면 webm 을 찾아본다 */
    });

    v.addEventListener("playing", () => {
      settled = true;
      /* performance.now() 는 페이지가 열린 때부터 잰 시간이다.
         글자(HERO_REVEAL)보다 늦게 덮는다. 위 주석을 보십시오. */
      const wait = Math.max(0, HERO_VIDEO - performance.now());
      setTimeout(() => v.classList.add("is-on"), wait);
    }, { once: true });

    heroBg.after(v);           /* 사진 바로 위, 그늘막 아래 */

    /*
      휴대폰은 자동재생을 막을 때가 있다.
      저전력 모드, 절전 설정, 브라우저 정책 등 이유가 여럿이다.

      예전에는 막히면 곧바로 영상을 지워 사진만 남겼는데,
      그러면 손님이 화면을 한 번 만져도 영상이 영영 나오지 않았다.
      이제는 지우지 않고 기다렸다가, 손님이 화면을 처음 만지거나
      넘길 때 한 번 더 재생을 시도한다. 그래도 안 되면 그때 지운다.
    */
    const tryPlay = () => {
      const started = v.play();
      return started && started.catch ? started : Promise.resolve();
    };

    tryPlay().catch(() => {
      if (settled) return;

      const events = ["pointerdown", "touchstart", "keydown", "scroll"];
      let done = false;

      const retry = () => {
        if (done) return;
        done = true;
        events.forEach((e) => window.removeEventListener(e, retry));
        tryPlay().catch(() => {
          if (!settled) { settled = true; v.remove(); }
        });
      };

      events.forEach((e) =>
        window.addEventListener(e, retry, { once: true, passive: true }));

      /* 아무 반응이 없으면 12초 뒤 조용히 사진으로 돌아간다 */
      setTimeout(() => {
        if (!done && !settled) { done = true; settled = true; v.remove(); }
      }, 12000);
    });
  })(0);
}


/* ---------- 헤더 · 모바일 메뉴 ---------- */

const head = $("#head");

if (head) {
  const hero = $(".hero");

  /*
    히어로 위에서는 헤더가 투명하게 떠 있고, 히어로를 지나면
    밝은 막대로 바뀐다. 12px 만에 바꾸면 사진 위에 크림색 막대가
    걸쳐 어색하다.

    세부 분야 페이지에는 .hero 가 없다. 그런 페이지에서는
    처음부터 밝은 막대로 두고 스크롤을 보지 않는다.
  */
  if (!hero) {
    head.classList.add("is-stuck");
  } else {
    const onScroll = () => {
      head.classList.toggle("is-stuck", window.scrollY > hero.offsetHeight - 120);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
  }
}

const burger = $("#burger");
const drawer = $("#drawer");

if (burger && drawer) {
  const setOpen = (on) => {
    document.body.classList.toggle("no-scroll", on);
    drawer.classList.toggle("is-open", on);
    burger.classList.toggle("is-on", on);
    burger.setAttribute("aria-expanded", String(on));
    burger.setAttribute("aria-label", on ? "메뉴 닫기" : "메뉴 열기");

    /*
      닫힌 메뉴는 inert 로 완전히 빼둔다.
      aria-hidden 만 쓰면 링크가 탭 순서에 남아 키보드가 갇힌다.
    */
    if (on) {
      drawer.removeAttribute("inert");
      requestAnimationFrame(() => drawer.querySelector("a")?.focus());
    } else {
      drawer.setAttribute("inert", "");
    }
  };

  burger.addEventListener("click", () =>
    setOpen(burger.getAttribute("aria-expanded") !== "true"));

  drawer.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      setOpen(false);
      burger.focus();
    }
  });
}


/* =====================================================================
   전화 고르기

   2026-11-04. 법인에 전화 창구가 여섯입니다. 그런데 쪽마다 번호가
   하나씩만 박혀 있어, 교통사고로 들어오신 분이 공증 쪽에 걸거나
   대표번호로 걸어 다시 돌려지는 일이 생깁니다.

   그래서 「대표전화」 · 「무료상담」처럼 창구를 가리지 않는 단추를
   누르면 여섯을 펼쳐 고르게 합니다.

   ⚠️ 창구가 적힌 단추(「공증 무료상담」 · 「교통 무료상담」 …)는
      그대로 바로 걸립니다. 그 쪽에 오신 분은 이미 어디로 걸지
      아시는 분이라, 한 번 더 고르게 하면 성가십니다.
      아래 GENERIC 에 적힌 글자와 똑같을 때만 펼칩니다.

   ⚠️ 광고 전용 쪽(account*.html)의 010 번호는 여기 넣지 않습니다.
      그 번호는 어느 광고에서 왔는지 세는 데 쓰입니다.
===================================================================== */

/*
  ★ 번호를 고치실 자리 ★

  label  목록에 크게 보이는 이름
  tel    실제로 걸리는 번호

  ⚠️ 번호를 고치시면 쪽에 박혀 있는 번호도 함께 고쳐야 합니다.
     머리띠 · 아래 막대 · 본문 단추 · 오시는 길 · 바닥글에 있습니다.
  ⚠️ 차례는 홈페이지의 전담센터 차례를 따릅니다.
  ★ 가사 사건은 따로 번호가 없어 형사 · 민사와 같은 번호를 씁니다.

  2026-11-04 (두 번째). 법인 지시로 설명 글을 모두 뺐습니다.
  「어디로 걸까요」 제목과 「어느 쪽인지 모르시면…」 안내,
  번호마다 달려 있던 작은 설명까지 지웠습니다.
  이름과 번호만 크게 둡니다.
*/
const phones = [
  { label: "대표번호",          tel: "02-563-0625" },
  { label: "형사 · 민사 무료상담", tel: "02-6254-8485" },
  { label: "교통사고",          tel: "02-597-4977" },
  { label: "공증",             tel: "02-567-4377" },
  { label: "등기",             tel: "02-522-2006" },
  { label: "회생",             tel: "02-523-5237" }
];

(function buildCallMenu() {
  /*
    ⚠️ 광고 전용 쪽은 건너뛴다. 그 쪽의 010 번호는 어느 광고에서
       왔는지 세는 데 쓰이므로, 다른 번호를 섞어 보여 주면 안 된다.
       그 쪽들은 모두 noindex 가 박혀 있어 그것으로 가린다.
       (없는 주소 안내 · 상담 접수 완료 쪽도 함께 빠진다. 그래도 된다.)
  */
  if ($('meta[name="robots"][content*="noindex"]')) return;

  /* 창구를 가리지 않는 단추의 글자. 이것과 똑같을 때만 펼친다. */
  const GENERIC = /^(대표전화|무료상담|무료상담전화|무료 전화상담|상담|상담전화)$/;

  const labelOf = (a) => {
    if (a.classList.contains("head-call")) {
      return (a.querySelector(".head-call-label")?.textContent || "").trim();
    }
    if (a.classList.contains("rail-tel")) {
      return (a.getAttribute("aria-label") || "").trim();
    }
    /* 화면낭독기용 숨은 글자는 빼고 읽는다 */
    const c = a.cloneNode(true);
    c.querySelectorAll(".sr-only").forEach((x) => x.remove());
    return c.textContent.trim();
  };

  const isButton = (a) =>
    a.classList.contains("btn") || a.classList.contains("head-call") ||
    a.classList.contains("bar-call") || a.classList.contains("rail-tel");

  /*
    바닥글에 「다른 번호 보기」를 한 줄 붙인다.

    공증 쪽처럼 창구가 적힌 단추만 있는 쪽에는 펼칠 자리가 없다.
    그 쪽에 오셨다가 다른 일로 걸고 싶으신 분이 길을 잃는다.
    쪽마다 손으로 넣지 않고 여기서 한 번에 붙인다.
  */
  const footSlot = $(".foot-addr") || $(".foot-col dd");
  if (footSlot) {
    const more = el("a", "foot-callmore", "다른 번호 보기");
    more.href = `tel:${phones[0].tel}`;      /* 자바스크립트가 꺼져 있어도 걸린다 */
    more.dataset.callmenu = "";
    footSlot.append(document.createTextNode(" "), more);
  }

  /* ---------- 고르는 칸을 한 번만 만든다 ---------- */
  const sheet = el("div", "callsheet");
  /*
    ⚠️ 눈에 보이는 제목이 없습니다. 그래도 화면낭독기에는 이 칸이
       무엇인지 알려 줘야 해서 aria-label 로 이름을 답니다.
  */
  sheet.innerHTML = `
    <div class="callsheet-scrim" data-close></div>
    <div class="callsheet-box" role="dialog" aria-modal="true"
         aria-label="전화 걸 곳 고르기">
      <button class="callsheet-x" type="button" aria-label="닫기" data-close>
        <i aria-hidden="true"></i><i aria-hidden="true"></i>
      </button>
      <ul class="callsheet-list">${
        phones.map((p) => `
        <li>
          <a href="tel:${p.tel}">
            <span class="callsheet-label">${p.label}</span>
            <span class="callsheet-num">${p.tel}</span>
          </a>
        </li>`).join("")
      }</ul>
      <p class="callsheet-foot">평일 09:00 – 18:00 · 주말 · 야간은 사전 예약</p>
    </div>`;
  sheet.setAttribute("inert", "");
  document.body.append(sheet);

  let opener = null;

  const setOpen = (on) => {
    document.body.classList.toggle("no-scroll", on);
    sheet.classList.toggle("is-on", on);
    if (on) {
      sheet.removeAttribute("inert");
      requestAnimationFrame(() => sheet.querySelector(".callsheet-list a")?.focus());
    } else {
      sheet.setAttribute("inert", "");
      opener?.focus();
    }
  };

  /*
    ⚠️ 단추 하나하나에 거는 대신 문서 전체에서 받는다.
       오른쪽 빠른 상담 단추(.rail)는 이 묶음보다 늦게 만들어진다.
       먼저 걸어 두면 그 단추에는 걸리지 않는다. 실제로 그랬다.
  */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="tel:"]');
    if (!a || sheet.contains(a)) return;
    const wants = a.dataset.callmenu !== undefined ||
                  (isButton(a) && GENERIC.test(labelOf(a)));
    if (!wants) return;
    e.preventDefault();
    opener = a;
    setOpen(true);
  });

  sheet.addEventListener("click", (e) => {
    /* 바깥을 누르거나 닫기를 누르면 닫는다. 번호를 고르면 걸리고 닫는다. */
    if (e.target.closest("[data-close]") || e.target.closest("a[href^='tel:']")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sheet.classList.contains("is-on")) setOpen(false);
  });
})();


/* =====================================================================
   어디에서 오셨는지 — 유입경로 꼬리표

   광고를 여러 곳에 걸면 「어느 광고가 사람을 데려왔는가」를 알아야
   다음 달 광고비를 어디에 더 쓸지 정할 수 있습니다.
   그런데 이 사이트에는 방문자 통계 도구가 붙어 있지 않습니다.

   그래서 통계 도구 대신 상담신청서에 실어 보냅니다.
   광고에 거는 주소 끝에 꼬리표를 붙여 두면,

       yuillawfirm.com/civil-account.html?from=insta-a

   그 주소로 들어오신 분이 상담을 신청하실 때
   메일 제목과 표에 「인스타그램 · insta-a」가 함께 옵니다.
   제목에 들어가므로 메일함 목록만 훑어도 어느 광고인지 보입니다.

   ── 쓰는 법 ──────────────────────────────────────────────────
   ?from=이름      가장 간단합니다. 이름은 마음대로 정하십시오.
                   (insta-a · insta-b · naver-0927 …)
   ?utm_source=…   구글·네이버 광고가 자동으로 붙이는 꼴도 그대로
   &utm_medium=…   읽습니다. 둘을 섞어 쓰셔도 됩니다.
   &utm_campaign=…

   ⚠️ 이름은 영문과 숫자, 붙임표(-)로만 지으십시오.
      한글을 넣으면 주소가 %EC%9D%B8… 처럼 길게 변합니다.

   ⚠️ 광고마다 이름을 다르게 지으셔야 뜻이 있습니다.
      같은 이름을 두 광고에 쓰면 둘을 구별할 수 없습니다.

   ── 이 코드가 지키는 것 ──────────────────────────────────────
   ⚠️ 처음 들어오신 자리의 꼬리표를 기억합니다(첫 접점).
      계좌 지급정지 쪽으로 들어와 이 쪽 저 쪽 둘러보시다가
      상담을 신청하셔도, 데려온 것은 그 광고이기 때문입니다.

   ⚠️ 방문자를 뒤쫓는 것이 아닙니다. 브라우저를 닫으면 지워지는
      자리(sessionStorage)에 꼬리표만 잠시 두고, 바깥 어디로도
      보내지 않습니다. 상담을 신청하실 때 그 한 줄이 우리 메일로
      함께 올 뿐입니다.

   ⚠️ 꼬리표는 읽고 나면 주소창에서 지웁니다. 주소가 깨끗해야
      그 분이 주소를 복사해 남에게 보내도 꼬리표가 따라가지
      않습니다. 남의 유입이 이 광고 것으로 잘못 세어집니다.
===================================================================== */

const adEntry = (function readEntry() {
  const KEY = "yuil.entry";

  /* 광고 쪽 이름을 우리말로 적는다. 목록에 없으면 적힌 그대로 둔다. */
  const NAMES = {
    instagram: "인스타그램", insta: "인스타그램", ig: "인스타그램",
    facebook: "페이스북", fb: "페이스북",
    naver: "네이버", google: "구글", daum: "다음", bing: "빙",
    kakao: "카카오", youtube: "유튜브", yt: "유튜브",
    blog: "블로그", band: "밴드", threads: "스레드", x: "엑스",

    /*
      2026-11-27 에 더했습니다. 네이버는 카페와 블로그가 따로
      움직이는데 「naver」 하나로는 구별이 안 됐습니다.
      ⚠️ 「cafe」가 「naver」보다 뒤에 있어도 상관없습니다.
         통째로 먼저 찾고 없으면 첫 낱말로 찾기 때문입니다.
    */
    cafe: "네이버 카페", navercafe: "네이버 카페", ncafe: "네이버 카페",
    naverblog: "네이버 블로그", nblog: "네이버 블로그",
    tistory: "티스토리", brunch: "브런치",
    threads_: "스레드", th: "스레드",
    twitter: "엑스", tw: "엑스",
  };

  /* 비공개 모드에서는 저장 자리가 막혀 있다. 막혀도 죽지 않게 한다. */
  const load = () => {
    try { return JSON.parse(sessionStorage.getItem(KEY) || "null"); }
    catch (e) { return null; }
  };
  const save = (v) => {
    try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
  };

  /* 이미 기억해 둔 것이 있으면 그것을 쓴다 — 첫 접점을 지킨다 */
  const kept = load();
  if (kept && kept.label) return kept;

  const q = new URLSearchParams(location.search);
  const pick = (k) => (q.get(k) || "").trim().slice(0, 60);

  const src = pick("from") || pick("utm_source");
  const medium = pick("utm_medium");
  const camp = pick("utm_campaign") || pick("utm_content");

  let label;
  if (src) {
    /*
      「insta-a」처럼 붙임표로 이어 지으시는 경우가 많다.
      통째로 찾아보고 없으면 첫 낱말로 한 번 더 찾는다.
      그래야 insta-a · insta-b 가 모두 「인스타그램」으로 읽힌다.
    */
    const low = src.toLowerCase();
    if (NAMES[low]) {
      /* 「google」처럼 이름만 적으신 경우 — 우리말 이름 하나면 된다 */
      label = NAMES[low];
    } else if (NAMES[low.split(/[-_.]/)[0]]) {
      /* 「insta-a」 — 뒤의 「-a」가 어느 광고인지를 가르므로 함께 적는다 */
      label = NAMES[low.split(/[-_.]/)[0]] + " · " + src;
    } else {
      label = src;
    }
    if (camp) label += " · " + camp;
    if (medium) label += " (" + medium + ")";
  } else {
    /*
      꼬리표가 없으면 어디서 넘어왔는지라도 적어 둔다.
      검색으로 들어오셨는지 남의 글을 타고 오셨는지가 보인다.
    */
    let from = "";
    try {
      if (document.referrer) {
        const h = new URL(document.referrer).hostname;
        if (h && h !== location.hostname) from = h;
      }
    } catch (e) {}
    label = from ? from + " 에서 넘어옴" : "표시 없음";
  }

  const page = (location.pathname.replace(/^\/+/, "") || "index.html");
  const rec = { label, page, tag: src };
  save(rec);

  /*
    읽었으면 주소창에서 꼬리표만 걷어낸다.
    다른 물음표 값(있다면)은 그대로 둔다.
  */
  if (src || medium || camp) {
    ["from", "utm_source", "utm_medium", "utm_campaign",
     "utm_content", "utm_term"].forEach((k) => q.delete(k));
    const rest = q.toString();
    try {
      history.replaceState(null, "",
        location.pathname + (rest ? "?" + rest : "") + location.hash);
    } catch (e) {}
  }

  return rec;
})();


/* ---------- 상담 폼 ---------- */

const form = $("#form");
const formStatus = $("#formStatus");

if (form && formStatus) {
  const say = (msg, ok) => {
    formStatus.textContent = msg;
    formStatus.classList.toggle("is-ok", !!ok);
    formStatus.classList.toggle("is-bad", !ok);
  };

  /*
    받아줄 주소가 정해져 있으면 어디에 떠 있든 그리로 보낸다.

    ⚠️ 전에는 location.hostname 이 「…github.io」인지 보고 갈라 썼다.
       yuillawfirm.com 을 붙인 뒤로 그 판단이 빗나가 신청이 아무
       데도 가지 않았다(2026-09-24 에 고침). 주소로 호스팅을 알아
       맞히려 하지 마십시오. 도메인을 옮기면 또 끊긴다.
       파일 첫머리 FORM_ENDPOINT 주석에 자세히 적어 두었다.
  */
  const useEndpoint = !!FORM_ENDPOINT;

  if (useEndpoint) {
    form.setAttribute("action", FORM_ENDPOINT);
    form.setAttribute("method", "POST");

    /*
      넷리파이 폼 표시를 떼어낸다. 남겨 두면 넷리파이에 올렸을 때
      넷리파이가 이 폼을 가로채려 해 두 곳으로 갈린다.
    */
    form.removeAttribute("data-netlify");
    form.removeAttribute("netlify-honeypot");

    const hidden = (name, value) => {
      const i = document.createElement("input");
      i.type = "hidden";
      i.name = name;
      i.value = value;
      form.append(i);
    };
    /* 보내고 나면 감사 페이지로 돌려보낸다 */
    hidden("_next", new URL("thanks.html", location.href).href);

    /*
      제목에 광고 꼬리표를 함께 적는다.
      메일함 목록만 훑어도 어느 광고에서 온 신청인지 보이게 하기
      위해서다. 꼬리표가 없으면 전과 똑같은 제목이 된다.
    */
    hidden("_subject",
      adEntry.tag ? "홈페이지 상담신청 — " + adEntry.label : "홈페이지 상담신청");
    hidden("_template", "table");
    /* formsubmit 쪽 스팸 거르개. 빈 칸으로 두어야 사람이 보낸 것으로 본다 */
    hidden("_honey", "");
    /* 보내기 전에 한 번 더 묻는 화면을 띄우지 않는다 */
    hidden("_captcha", "false");

    /*
      어디에서 오셨는지. 메일 표의 맨 아래 두 줄로 붙는다.
      formsubmit 은 칸 이름을 그대로 표에 적으므로 우리말로 짓는다.
    */
    hidden("유입경로", adEntry.label);
    hidden("처음 연 쪽", adEntry.page);
  }

  /*
    검증만 여기서 하고, 통과하면 브라우저가 그대로 제출한다.
  */
  form.addEventListener("submit", (event) => {
    /*
      받아줄 주소도 없고 넷리파이도 아니면, 눌러도 아무 일이 없다.
      조용히 실패시키지 않고 다른 길을 알려드린다.
    */
    const onNetlify = /(^|\.)netlify\.app$/i.test(location.hostname);
    if (!useEndpoint && !onNetlify) {
      event.preventDefault();
      say("지금은 상담신청서를 받을 수 없습니다. 전화 02-6254-8485 또는 카톡으로 연락 주세요.");
      return;
    }

    const name = $("#fName").value.trim();
    const tel = $("#fTel").value.replace(/\D/g, "");
    const agreed = $("#fAgree").checked;

    /*
      빠뜨린 칸을 막을 때.

      ⚠️ 2026-11-27 에 고쳤습니다. 전에는 빨간 안내만 띄우고 끝냈는데,
         그 안내는 「상담 신청하기」 단추 **아래**에 있습니다. 휴대폰에서
         위쪽 칸(이름 · 연락처)이 잘못되면 안내가 화면 밖에 있었습니다
         (화면 높이 664px 인데 안내는 929px 자리에 있었습니다).

         누르신 분 눈에는 **아무 일도 안 일어난 것처럼** 보입니다.
         그래서 「보냈다」고 생각하고 기다리시게 됩니다.

      이제 세 가지를 함께 합니다.
        ① 잘못된 칸에 빨간 테두리를 두릅니다 (is-bad)
        ② 그 칸으로 화면을 옮깁니다
        ③ 그 칸에 커서를 둡니다
      빨간 테두리는 다시 손대시면 바로 지워집니다.
    */
    const stop = (msg, field) => {
      event.preventDefault();
      say(msg);

      field.classList.add("is-bad");

      /* 동의 네모는 칸이 작으니 감싼 글까지 함께 표시합니다 */
      const box = field.closest(".f-agree, .agree, .f-row, .field") || field;
      box.classList.add("is-bad");

      const clear = () => {
        field.classList.remove("is-bad");
        box.classList.remove("is-bad");
      };
      field.addEventListener("input", clear, { once: true });
      field.addEventListener("change", clear, { once: true });

      field.focus({ preventScroll: true });

      /*
        화면에 안 보이면 그 자리로 옮깁니다.

        ⚠️ 두 가지를 지켜야 합니다.

        ① **다음 그림틀에서 재야 합니다** (requestAnimationFrame).
           빨간 안내 글이 생기면서 쪽의 높이가 달라집니다. 그 전에
           재면 「보이는 자리」로 나오는데, 글이 들어간 뒤에 화면이
           밀려 칸이 위로 벗어납니다. 2026-11-27 에 실제로 동의
           네모가 화면 위 87px 로 밀려났습니다.

        ② behavior 를 "smooth" 로 두지 마십시오. 스르르 움직이는
           동안 다른 것이 끼어들어 중간에 끊깁니다. 잘못된 칸은
           곧바로 보여 드리는 편이 낫습니다.
      */
      const bring = () => {
        try {
          const r = box.getBoundingClientRect();
          if (r.top < 70 || r.bottom > window.innerHeight - 70) {
            box.scrollIntoView({ block: "center" });
          }
        } catch (e) { /* 옛 브라우저. 그냥 넘어갑니다 */ }
      };

      if (typeof requestAnimationFrame === "function") {
        requestAnimationFrame(() => requestAnimationFrame(bring));
      } else {
        bring();
      }
    };

    if (name.length < 2) return stop("성함을 입력해 주세요.", $("#fName"));
    if (tel.length < 9 || tel.length > 11)
      return stop("연락처를 숫자 9~11자리로 입력해 주세요.", $("#fTel"));
    if (!agreed) return stop("개인정보 수집·이용에 동의해 주세요.", $("#fAgree"));

    say("보내는 중입니다…", true);
  });
}


/* ---------- 등장 ---------- */

if (!reduceMotion && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  document.querySelectorAll(".sec-head, .q-item, .member, .principle-list li")
    .forEach((node) => { node.classList.add("rise"); io.observe(node); });
}


/* =====================================================================
   카카오톡 상담 버튼

   맨 위의 KAKAO_URL 이 채워져 있을 때만 만들어진다.
   비어 있으면 아무것도 하지 않는다 — 눌리지 않는 버튼은 없느니만 못하다.

   버튼이 들어가는 자리는 셋이다.
     · 아래 고정 막대 (휴대폰에서만 보인다)
     · 페이지 머리말의 큰 버튼 줄
     · 맨 아래 상담 안내의 버튼 줄
   HTML 을 고치지 않고 여기서 한 번에 넣는 이유는,
   주소가 바뀌었을 때 고칠 곳을 한 군데로 두기 위해서다.
===================================================================== */

if (KAKAO_URL) {
  const kakaoLink = (cls, label, arrow) => {
    const a = document.createElement("a");
    a.className = cls;
    a.href = KAKAO_URL;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = label;

    /* 새 창으로 열린다는 것은 화면 낭독기에만 따로 알린다 */
    const note = document.createElement("span");
    note.className = "sr-only";
    note.textContent = "(새 창)";
    a.append(note);

    if (arrow) {
      const i = document.createElement("i");
      i.setAttribute("aria-hidden", "true");
      a.append(i);
    }
    return a;
  };

  /* ----- 큰 버튼 줄 -----
     맨 뒤가 아니라 전화 버튼 바로 뒤에 넣는다.
     줄 끝에는 "전담센터 보기" 같은 둘러보기 버튼이 오는데,
     그 뒤에 노란 버튼을 두면 순서가 어색해진다.

     전화 버튼이 둘인 줄도 있다(공증 · 등기 센터). 그때는 마지막
     전화 버튼 뒤에 넣어야 두 번호가 붙어 있는다. 첫 버튼 뒤에 넣으면
     노란 버튼이 두 번호 사이를 갈라놓는다. */
  /*
     버튼에 적히는 말은 보통 "카톡 상담" 입니다. 쪽마다 달리 적어야
     할 때가 있어(예: 랜딩 쪽의 "카톡으로 증권 보내기") 버튼 줄에
     data-kakao-label="..." 을 붙이면 그 말로 바뀝니다.
     주소(KAKAO_URL)는 여기 한 곳에만 둡니다. HTML 에 적지 마십시오. */
  document.querySelectorAll(".topic-acts, .topic-cta-act, .hero-acts, .done-back")
    .forEach((row) => {
      const kakao = kakaoLink("btn btn-kakao",
                              row.dataset.kakaoLabel || "카톡 상담", true);
      const tels = [...row.children]
        .filter((c) => (c.getAttribute("href") || "").startsWith("tel:"));
      const anchor = tels.length ? tels[tels.length - 1] : row.firstElementChild;
      if (anchor) anchor.after(kakao);
      else row.append(kakao);
    });
}


/* =====================================================================
   첫 화면 문구 — 두 마디를 번갈아 보여준다

   첫째 마디에서 왜 사건을 맡는지를 말하고,
   둘째 마디에서 어떻게 하는지를 말한다.

   문구 자체는 index.html 의 hero-beat 에 있다. 여기서는 순서만 돌린다.
   마디를 더 넣으셔도 이 코드는 고치지 않아도 된다.

   ⚠️ 순서를 바꾸고 싶으시면 index.html 에서 두 hero-beat 의 자리를
      맞바꾸고, is-on 을 맨 앞 것에 붙이시면 된다.
===================================================================== */

const heroBeats = [...document.querySelectorAll(".hero-beats")];

if (heroBeats.length) {
  const count = Math.min(...heroBeats.map((g) => g.children.length));

  /*
    한 마디를 6초씩 보여준다.
    처음 글자가 떠오르는 데 2.8초쯤 걸리므로 첫 교체는 그 뒤에 온다.
  */
  if (count > 1) {
    let at = 0;
    setInterval(() => {
      at = (at + 1) % count;
      heroBeats.forEach((g) => {
        [...g.children].forEach((c, i) => c.classList.toggle("is-on", i === at));
      });
    }, 6000);
  }
}


/* =====================================================================
   사진 띠

   data-photo="이름" 이 붙은 자리에 assets/이름.jpg 를 찾아 넣는다.
   webp · jpg · jpeg · png 를 차례로 시도하고, 없으면 글자만 남는다.
   그래서 사진을 나중에 올리셔도 되고, 코드는 고치지 않는다.

   전에는 페이지마다 이 코드가 하나씩 들어 있었다(아홉 벌).
   같은 내용이라 이리로 모았다. 고칠 일이 생기면 여기 한 곳만 고친다.
===================================================================== */

document.querySelectorAll("[data-photo]").forEach((band) => {
  const base = "assets/" + band.dataset.photo;
  const exts = ["webp", "jpg", "jpeg", "png"];

  (function tryNext(i) {
    if (i >= exts.length) return;
    const probe = new Image();
    probe.onload = () => {
      const img = document.createElement("img");
      img.className = "band-photo";
      img.src = probe.src;
      img.alt = "";
      img.loading = "lazy";
      band.prepend(img);
      band.classList.add("has-photo");
    };
    probe.onerror = () => tryNext(i + 1);
    probe.src = `${base}.${exts[i]}`;
  })(0);
});


/* =====================================================================
   넓은 화면의 빠른 상담 (오른쪽 아래)

   전화 · 카톡 · 상담신청 세 개와 맨 위로 버튼을 세워 둔다.

   번호와 주소는 새로 적지 않고 그 페이지의 아래 막대(.bar)에서
   그대로 가져온다. 페이지마다 상담 번호가 다르고(첫 화면은 상담,
   공증 페이지는 공증 상담), 나중에 번호를 고칠 때 두 군데를
   고쳐야 하는 일을 만들지 않기 위해서다.

   첫 화면을 보고 계실 때는 나오지 않는다.
   머리말을 지나 내려가면 그때 올라온다.
===================================================================== */

(function buildRail() {
  const bar = $(".bar");
  if (!bar) return;

  const tels = [...bar.querySelectorAll(".bar-call")];
  const src = { form: $(".bar-form", bar) };
  if (!tels.length || !src.form) return;

  const rail = el("aside", "rail");
  rail.setAttribute("aria-label", "빠른 상담");

  const tile = (cls, href, label, out, tag) => {
    const a = el("a", "rail-btn " + cls);
    a.href = href;
    /*
      tag 가 있으면 수화기 그림 대신 그 글자를 단추에 박는다.
      전화 창구가 둘 이상인 페이지에서만 쓴다.
    */
    if (tag) {
      a.classList.add("rail-btn-named");
      a.append(el("b", "rail-tag", tag));
    }
    /*
      이름을 aria-label 로도 박아 둔다.
      안쪽 이름표는 손가락으로 쓰는 기기에서 숨는데(hover 가 없다),
      숨은 글자는 화면 낭독기도 읽지 않아 이름 없는 단추가 되어 버린다.
    */
    a.setAttribute("aria-label", label + (out ? " (새 창)" : ""));
    if (out) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.append(el("span", "", label));
    return a;
  };

  /*
    전화 — 번호는 그 페이지의 것을 그대로 쓴다.

    창구가 하나인 페이지(거의 전부)는 이름을 "무료상담" 으로 고정한다.
    아래 막대의 이름("상담")을 그대로 가져오면
    바로 밑의 "상담신청" 과 헷갈리기 때문이다.

    창구가 둘 이상인 페이지(공증 · 등기 센터)는 이름을 고정할 수 없다.
    같은 수화기 그림이 둘 나란히 서면 어느 쪽이 무엇인지 알 길이 없다.
    그래서 막대에 적힌 이름("공증 상담")을 그대로 이름표로 쓰고,
    앞 낱말("공증")을 그림 대신 단추에 박는다.
  */
  const many = tels.length > 1;

  tels.forEach((t) => {
    const name = t.textContent.trim();          /* 예: "공증 상담" */
    const short = name.split(/\s+/)[0];          /* 예: "공증" */
    rail.append(tile("rail-tel", t.getAttribute("href"),
                     many ? name : "무료상담",
                     false,
                     many ? short : null));
  });

  /* 카톡 — 주소가 채워져 있을 때만 */
  if (KAKAO_URL) {
    rail.append(tile("rail-kakao", KAKAO_URL, "카톡상담", true));
  }

  rail.append(tile("rail-form", src.form.getAttribute("href"), "상담신청"));

  /* 맨 위로 */
  const top = el("button", "rail-top");
  top.type = "button";
  top.setAttribute("aria-label", "맨 위로");
  top.append(el("i", ""));
  top.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
  rail.append(top);

  document.body.append(rail);

  /*
    머리말이 화면에서 사라지면 나타난다.
    머리말이 없는 페이지(개인정보처리방침 등)에서는 바로 보인다.
  */
  /* ⚠️ 머리말 묶음을 새로 만드시면 여기에도 더해 주십시오.
         빠지면 쪽 맨 위에서부터 단추가 떠 글을 가립니다.
         2026-10-29 에 변호사 쪽(.lw-hero)이 그래서 가려졌습니다. */
  const hero = $(".hero") || $(".topic-hero") || $(".lw-hero") || $(".doc-head");
  if (!hero || !("IntersectionObserver" in window)) {
    rail.classList.add("is-on");
    return;
  }

  new IntersectionObserver((entries) => {
    entries.forEach((e) => rail.classList.toggle("is-on", !e.isIntersecting));
  }, { threshold: 0 }).observe(hero);
})();


/* =====================================================================
   긴 쪽을 읽기 쉽게 — 목차와 진행 막대

   쪽이 길어지면 지금 어디쯤 읽고 있는지, 앞으로 무엇이 남았는지를
   알 수 없습니다. 성병감염 쪽은 2만 5천 px 가 넘습니다.

   두 가지를 붙입니다.
     1) 목차 — 쪽 안의 절 제목을 모아 바로가기를 만듭니다.
        HTML 에 <nav class="toc"></nav> 를 두신 쪽에서만 생깁니다.
        제목은 이미 있는 id 를 그대로 쓰므로 따로 적으실 것이 없습니다.
     2) 진행 막대 — 머리글 아래에 가는 선으로 얼마나 읽었는지 보입니다.
        목차가 있는 쪽에만 붙입니다. 짧은 쪽에는 군더더기입니다.

   ⚠️ 자바스크립트가 꺼져 있어도 쪽은 그대로 읽힙니다.
      목차 자리는 비어 있을 뿐이고 CSS 가 그 자리를 감춥니다.
===================================================================== */

(function buildToc() {
  const box = document.querySelector(".toc");
  if (!box) return;

  /*
    절의 제목을 모읍니다. aria-labelledby 가 가리키는 제목에는
    이미 id 가 붙어 있어 그 자리로 바로 갈 수 있습니다.
  */
  const items = [];
  const own = box.closest("section");      /* 목차가 들어 있는 절 */
  document.querySelectorAll("main section[aria-labelledby]").forEach((sec) => {
    if (sec === own) return;               /* 자기 자신은 넣지 않는다 */
    const id = sec.getAttribute("aria-labelledby");
    const h = document.getElementById(id);
    if (!h) return;
    /* 제목 안의 <br> 때문에 줄바꿈이 섞입니다. 한 줄로 폅니다. */
    const name = h.textContent.replace(/\s+/g, " ").trim();
    if (name) items.push({ id, name });
  });

  /* 서넛밖에 안 되는 쪽에 목차를 두면 오히려 걸리적거립니다 */
  if (items.length < 6) return;

  const head = el("p", "toc-head");
  head.textContent = "목차";

  const list = el("ol", "toc-list");
  items.forEach((it, i) => {
    const a = el("a", "");
    a.href = "#" + it.id;
    const no = el("span", "toc-no");
    no.textContent = String(i + 1).padStart(2, "0");
    a.append(no, document.createTextNode(it.name));
    const li = document.createElement("li");
    li.append(a);
    list.append(li);
  });

  box.append(head, list);
  box.classList.add("is-on");

  /* ── 진행 막대 ────────────────────────────────────────────────── */
  const head_el = document.querySelector(".head");
  if (!head_el) return;
  const bar = el("span", "read-bar");
  bar.setAttribute("aria-hidden", "true");
  head_el.append(bar);

  let ticking = false;
  const draw = () => {
    const h = document.documentElement;
    const run = h.scrollHeight - h.clientHeight;
    const done = run > 0 ? Math.min(1, Math.max(0, h.scrollTop / run)) : 0;
    bar.style.transform = "scaleX(" + done + ")";
    ticking = false;
  };
  const ask = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(draw);
  };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  draw();
})();


/* =====================================================================
   본문에 섞인 법률 용어에 뜻을 달아 줍니다

   쪽마다 아래쪽에 「말 / 뜻」 표가 있습니다. 거기 적힌 뜻을 그대로
   끌어와, 본문에서 그 말이 처음 나오는 자리에 점선 밑줄을 긋고
   눌렀을 때 뜻이 뜨게 합니다.

   ⚠️ 뜻을 여기에 다시 적지 않습니다. 표에서 꺼내 씁니다.
      표를 고치면 뜻풀이도 저절로 따라옵니다.

   ⚠️ 한 낱말에 한 번만 답니다. 나올 때마다 달면 본문이 점선 밭이 됩니다.

   ⚠️ 한국어에는 낱말 사이 띄어쓰기가 늘 있지 않아, 「감정」이
      「신체감정」 안에서 잘못 걸릴 수 있습니다. 그래서 앞뒤 글자를
      봅니다 — 앞이 한글이면 건너뛰고, 뒤는 조사만 허용합니다.
===================================================================== */

(function buildTerms() {
  /* 「말 / 뜻」 표를 찾습니다 */
  let table = null;
  document.querySelectorAll("table caption").forEach((c) => {
    if (!table && /쓰는 말과 그 뜻/.test(c.textContent)) table = c.closest("table");
  });
  if (!table) return;

  /* 말 → 뜻. 한 칸에 「청구취지 ·<br>청구원인」처럼 둘이 들어가기도 합니다 */
  const book = new Map();
  table.querySelectorAll("tbody tr").forEach((tr) => {
    const th = tr.querySelector("th");
    const td = tr.querySelector("td");
    if (!th || !td) return;
    /*
      <br> 은 칸이 좁아 줄을 바꾼 것일 뿐이므로 빈칸으로 바꿉니다.
      「강제집행 인낙(認諾)<br>문구」를 쪼개면 「문구」가 낱말이 되어
      엉뚱한 자리에 걸립니다. 낱말을 가르는 것은 가운뎃점뿐입니다.
    */
    const cell = th.innerHTML.replace(/<br\s*\/?>/gi, " ");
    const parts = cell.split("·");
    parts.forEach((raw) => {
      const word = raw.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
      const bare = word.replace(/\s*\([^)]*\)\s*/g, "").trim();
      /*
        두 글자도 받습니다 — 면책 · 송치 · 기소 · 소장처럼 그 자체로
        법률 용어인 것이 많습니다. 「지급정지」 안의 「정지」처럼
        낱말 안쪽에 걸리는 것은 아래에서 앞뒤 글자를 보아 막습니다.
      */
      if (bare.length >= 2) book.set(bare, td.innerHTML);
      const alt = (word.match(/\(([^)]+)\)/) || [])[1];
      if (alt && alt.trim().length >= 2) book.set(alt.trim(), td.innerHTML);
    });
  });
  if (!book.size) return;

  /* 긴 말부터 찾습니다. 「소멸시효」가 「시효」에 먼저 먹히지 않게. */
  const words = [...book.keys()].sort((a, b) => b.length - a.length);

  const HANGUL = /[가-힣]/;
  /* 뒤에 붙어도 같은 낱말인 것들 — 조사와 흔한 어미 */
  const JOSA = /^(이|가|은|는|을|를|에|의|와|과|도|만|로|으로|부터|까지|라|란|이란|에서|에게|보다|처럼|마저|조차|밖에|이나|나|든|이든|요|입니다|이다|라고|이라고)/;

  const SKIP = new Set(["A", "BUTTON", "H1", "H2", "H3", "H4", "CAPTION",
                        "SCRIPT", "STYLE", "TH", "NAV"]);

  const done = new Set();
  const main = document.querySelector("main");
  if (!main) return;

  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      for (let el = node.parentElement; el && el !== main; el = el.parentElement) {
        if (SKIP.has(el.tagName)) return NodeFilter.FILTER_REJECT;
        if (el === table) return NodeFilter.FILTER_REJECT;      /* 표 자신 */
        if (el.classList.contains("flag")) return NodeFilter.FILTER_REJECT;
        if (el.classList.contains("t-sub")) return NodeFilter.FILTER_REJECT;
        if (el.classList.contains("term")) return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const texts = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) texts.push(n);

  texts.forEach((node) => {
    for (const word of words) {
      if (done.has(word)) continue;
      const txt = node.nodeValue;
      const at = txt.indexOf(word);
      if (at < 0) continue;

      const before = at > 0 ? txt[at - 1] : "";
      const after = txt.slice(at + word.length);
      if (HANGUL.test(before)) continue;                 /* 낱말 안쪽이다 */
      if (HANGUL.test(after[0] || "") && !JOSA.test(after)) continue;

      /* 쪼갠다 — 앞 / 말 / 뒤 */
      const tail = node.splitText(at);
      tail.splitText(word.length);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "term";
      btn.textContent = word;
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", word + " 뜻 보기");

      const pop = document.createElement("span");
      pop.className = "term-pop";
      pop.innerHTML = "<b>" + word + "</b> " + book.get(word);

      const wrap = document.createElement("span");
      wrap.className = "term-wrap";
      wrap.append(btn, pop);
      tail.parentNode.replaceChild(wrap, tail);

      done.add(word);
      return;        /* 이 글조각에서는 하나만 */
    }
  });

  if (!done.size) return;

  /* 열고 닫기 */
  const shut = (except) => {
    document.querySelectorAll('.term[aria-expanded="true"]').forEach((b) => {
      if (b !== except) b.setAttribute("aria-expanded", "false");
    });
  };
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".term");
    if (!btn) { shut(null); return; }
    const open = btn.getAttribute("aria-expanded") === "true";
    shut(btn);
    btn.setAttribute("aria-expanded", open ? "false" : "true");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") shut(null);
  });
})();
