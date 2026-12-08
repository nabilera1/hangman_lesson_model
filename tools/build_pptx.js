// 2026.12.11(금) 행맨 수업 모형 연수 – 2시간 PPT 생성 스크립트
const pptxgen = require("pptxgenjs");
const { applyTheme } = require("/root/.claude/skills/synced/b4b4895a-7553-42e8-a631-02ab5eb94b02_f85b00e0-e3fa-4536-a06b-f192574e74e8/pptx/scripts/apply_theme.js");

// 사용법: 저장소 최상위에서  node tools/build_pptx.js   (pptxgenjs 필요, 테마 적용 스크립트 경로는 환경에 맞게 수정)
const path = require("path");
const ROOT = path.join(__dirname, "..");
const PHOTO = path.join(ROOT, "assets", "photo-class-hangman-1.jpg");
const OUT = path.join(ROOT, "training", "행맨_수업모형_연수_2시간.pptx");
const SITE_QR = path.join(ROOT, "assets", "site-qr.png");
const SITE = "nabilera1.github.io/hangman_lesson_model";
const HEX = { ink: "1B2B22", ink2: "33473B", paper: "FFFFFF", mist: "F1F5EF", leaf: "2F7D4F", sprout: "8CC084", water: "2B7BB9", soil: "A0522D", slate: "6B7280", code: "17231C" };
const THEME = {
  name: "Flowerpot Hangman",
  headFontFace: "Malgun Gothic",
  bodyFontFace: "Malgun Gothic",
  colors: { dk1: HEX.ink, lt1: HEX.paper, dk2: HEX.ink2, lt2: HEX.mist, accent1: HEX.leaf, accent2: HEX.water, accent3: HEX.sprout, accent4: HEX.soil, accent5: "C0392B", accent6: HEX.slate, hlink: "1D6FA5", folHlink: "5B3E96" },
};
const MONO = "Consolas";

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
  pres.title = "행맨 게임으로 배우는 알고리즘과 프로그래밍 – 수업 모형 연수";
  pres.author = "김동균";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;

  // ---------- 레이아웃 ----------
  pres.defineSlideMaster({
    title: "TITLE_DARK", background: { color: HEX.ink },
    objects: [{ placeholder: { options: { name: "title", type: "title", x: 0.7, y: 2.1, w: 7.3, h: 2.0, fontSize: 38, bold: true, color: C.background1, valign: "top", align: "left", margin: 0 }, text: "" } },
              { placeholder: { options: { name: "body", type: "body", x: 0.7, y: 4.25, w: 7.3, h: 1.0, fontSize: 18, color: C.accent3, valign: "top", margin: 0 }, text: "" } }],
  });
  pres.defineSlideMaster({
    title: "SECTION_DARK", background: { color: HEX.ink },
    objects: [{ placeholder: { options: { name: "title", type: "title", x: 0.9, y: 3.0, w: 11.5, h: 1.2, fontSize: 40, bold: true, color: C.background1, valign: "top", align: "left", margin: 0 }, text: "" } },
              { placeholder: { options: { name: "body", type: "body", x: 0.9, y: 4.3, w: 11.5, h: 1.0, fontSize: 18, color: "B7C9BC", valign: "top", margin: 0 }, text: "" } }],
    slideNumber: { x: 12.3, y: 6.95, w: 0.6, h: 0.3, fontSize: 10, color: "B7C9BC", align: "right" },
  });
  pres.defineSlideMaster({
    title: "CONTENT", background: { color: HEX.paper },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.4, w: 12.1, h: 0.85, fontSize: 30, bold: true, color: C.text1, valign: "middle", align: "left", margin: 0 }, text: "" } },
      { text: { text: "행맨 게임으로 배우는 알고리즘과 프로그래밍 · 수업 모형 연수", options: { x: 0.6, y: 6.95, w: 8, h: 0.3, fontSize: 10, color: HEX.slate, margin: 0 } } },
    ],
    slideNumber: { x: 12.3, y: 6.95, w: 0.6, h: 0.3, fontSize: 10, color: HEX.slate, align: "right" },
  });

  // ---------- 도우미 ----------
  let n = 0;
  const name = (s) => `${s}-${++n}`;
  const T = (slide, text, o) => slide.addText(text, { isTextBox: true, margin: 0, objectName: name("text"), ...o });
  const card = (slide, x, y, w, h, fill = C.background2) =>
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.1, fill: { color: fill }, line: { color: fill }, objectName: name("card") });
  // 모티프: 물방울 6개 (남은 기회) – 섹션 구분 슬라이드에서 진행 정도를 표시
  function drops(slide, x, y, filled, size = 0.22) {
    for (let i = 0; i < 6; i++) {
      const on = i < filled;
      slide.addShape(pres.shapes.OVAL, { x: x + i * (size + 0.12), y, w: size, h: size, fill: { color: on ? HEX.water : HEX.ink }, line: { color: HEX.water, width: 1.25 }, objectName: name("drop") });
    }
  }
  // 모티프: 코드 창 (어두운 카드 + 파일명)
  function codebox(slide, x, y, w, h, title, lines, size = 13) {
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.1, fill: { color: HEX.code }, line: { color: HEX.code }, objectName: name("codebox") });
    T(slide, title, { x: x + 0.3, y: y + 0.12, w: w - 0.6, h: 0.3, fontSize: 11, color: "8FA89A", fontFace: MONO });
    const runs = lines.map((l, i) => {
      const text = typeof l === "string" ? l : l.t;
      const isComment = text.trim().startsWith("#");
      const color = typeof l === "string" ? (isComment ? "8FA89A" : "E8EFEA") : l.c;
      return { text: text.length ? text : " ", options: { color, breakLine: i < lines.length - 1 } };
    });
    T(slide, runs, { x: x + 0.3, y: y + 0.5, w: w - 0.5, h: h - 0.65, fontSize: size, fontFace: MONO, valign: "top" });
  }
  function table(slide, rows, x, y, w, colW, fs = 13, h = 4.6, opts = {}) {
    const data = rows.map((r, ri) => r.map((cell) => ({ text: String(cell), options: ri === 0
      ? { bold: true, color: C.background1, fill: { color: C.accent1 }, fontSize: fs }
      : { color: C.text1, fill: { color: ri % 2 ? C.background1 : C.background2 }, fontSize: fs } })));
    slide.addTable(data, { x, y, w, colW, rowH: h / rows.length, border: { type: "solid", pt: 0.5, color: "D5DED7" }, margin: 0.07, valign: "middle", objectName: name("table"), ...opts });
  }
  const bullets = (items) => items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1 } }));
  const sections = {};
  function add(master, section, notes) {
    if (!sections[section]) { pres.addSection({ title: section }); sections[section] = 1; }
    const s = pres.addSlide({ masterName: master, sectionTitle: section });
    if (notes) s.addNotes(notes);
    return s;
  }
  function divider(section, label, title, sub, filled, notes) {
    const s = add("SECTION_DARK", section, notes);
    drops(s, 0.9, 1.75, filled);
    T(s, label, { x: 0.9, y: 2.3, w: 11, h: 0.5, fontSize: 18, bold: true, color: HEX.sprout });
    s.addText(title, { placeholder: "title" });
    s.addText(sub, { placeholder: "body" });
    return s;
  }

  // ===== 1. 표지 (사진은 이 슬라이드에만 1장)
  let s = add("TITLE_DARK", "시작", "인사와 연수 소개. 오늘은 행맨 게임 하나로 8차시 프로젝트 수업의 설계, 본시 수업(5~6차시) 체험, 테스트와 평가 협의까지 2시간 동안 직접 해 봅니다. 실습 노트북과 자료는 깃허브 저장소에서 바로 받을 수 있습니다.");
  T(s, "2026. 12. 11.(금) · 정보교사 연수 · 2시간 실습", { x: 0.7, y: 1.45, w: 7.3, h: 0.45, fontSize: 16, bold: true, color: HEX.sprout });
  s.addText("행맨 게임으로 배우는\n알고리즘과 프로그래밍", { placeholder: "title" });
  s.addText("6단계 문제 해결 수업 모형 · 8차시 프로젝트 수업 설계와 평가", { placeholder: "body" });
  T(s, "김동균 · 김해수남고등학교 정보교사", { x: 0.7, y: 5.7, w: 7, h: 0.4, fontSize: 14, color: "D5DED7" });
  s.addImage({ path: PHOTO, x: 8.5, y: 0.9, w: 4.2, h: 4.2 * 720 / 773, altText: "행맨 게임 코드를 한 줄씩 짚어 가며 설명하는 수업 장면", objectName: name("photo") });
  T(s, "대구과학고등학교 정보과학 수업", { x: 8.5, y: 4.95, w: 4.2, h: 0.3, fontSize: 10, color: "B7C9BC", align: "right" });

  // ===== 2. 진행표
  s = add("CONTENT", "시작", "2시간 진행표. 이론은 짧게, 본시 5~6차시를 선생님들이 학생이 되어 체험하는 데 시간 대부분을 씁니다. 각 세션 옆의 노트북 Part 번호를 미리 안내합니다.");
  s.addText("2시간 진행표", { placeholder: "title" });
  table(s, [
    ["시간", "세션", "주요 활동", "자료"],
    ["0:00~0:15", "여는 활동", "화분 키우기 행맨 함께 플레이, 컴퓨터가 기억해야 하는 것 찾기", "노트북 Part 0"],
    ["0:15~0:35", "수업 모형", "교육과정 분석, 6단계 8차시 흐름, 수행평가 과제", "위키독스 01"],
    ["0:35~1:05", "본시 시연 ①", "5차시: 의사코드 → 리스트·반복문·조건문으로 기본 버전 구현", "노트북 Part 1"],
    ["1:05~1:10", "휴식", "", ""],
    ["1:10~1:35", "본시 시연 ②", "6차시: 함수로 리팩터링, 딕셔너리·2차원 리스트로 확장", "노트북 Part 2"],
    ["1:35~1:55", "테스트와 평가", "테스트 케이스 자동 실행, 상·중·하 채점 협의, 글자 빈도, AI 활용", "노트북 Part 3~4"],
    ["1:55~2:00", "정리", "우리 학교 적용 계획 한 줄 나눔", "노트북 Part 5"],
  ], 0.6, 1.55, 12.1, [1.6, 1.9, 6.6, 2.0], 14, 5.0);

  // ===== 3. 연수 목표
  s = add("CONTENT", "시작", "연수 목표 네 가지. 1번은 1부, 2번은 2부, 3·4번은 3부와 연결됩니다.");
  s.addText("오늘 연수를 마치면", { placeholder: "title" });
  const goals = [
    ["1", "수업 모형", "행맨을 소재로 한 6단계 8차시 수업의 흐름과 설계 의도를 설명할 수 있다"],
    ["2", "단계적 스캐폴딩", "기본 버전 → 함수 버전 → 딕셔너리·2차원 리스트 확장을 체험하고 내 수업에 적용할 수 있다"],
    ["3", "테스트와 평가", "정상·경계·예외 테스트 케이스와 상·중·하 산출물로 채점 기준을 협의할 수 있다"],
    ["4", "AI 활용", "생성형 AI를 '생각을 돕는 도구'로 쓰게 하는 수업·평가 장면을 설계할 수 있다"],
  ];
  goals.forEach(([num, head, body], i) => {
    const x = 0.6 + (i % 2) * 6.15, y = 1.6 + Math.floor(i / 2) * 2.55;
    card(s, x, y, 5.95, 2.3);
    T(s, num, { x: x + 0.35, y: y + 0.3, w: 0.8, h: 0.8, fontSize: 40, bold: true, color: C.accent1 });
    T(s, head, { x: x + 1.25, y: y + 0.35, w: 4.4, h: 0.5, fontSize: 20, bold: true, color: C.text1 });
    T(s, body, { x: x + 1.25, y: y + 0.95, w: 4.4, h: 1.15, fontSize: 15, color: C.text2, valign: "top" });
  });

  // ===== 3-1. 학습 사이트 안내
  s = add("CONTENT", "시작", "오늘 연수는 학습 사이트를 함께 씁니다. QR 코드로 접속해 주세요. 코드 칸의 [실행]을 누르면 설치 없이 브라우저에서 파이썬이 실행되고, input()이 나오면 아래 입력 칸에 쓰면 됩니다. 처음 실행할 때만 몇 초 걸립니다. 질문과 의견은 소통 게시판(퀴즈앤 PIN 1323870)에 올립니다.");
  s.addText("오늘 쓰는 학습 사이트", { placeholder: "title" });
  card(s, 0.6, 1.5, 7.6, 1.2, C.accent1);
  T(s, SITE, { x: 0.95, y: 1.6, w: 7.0, h: 1.0, fontSize: 19, bold: true, color: C.background1, fontFace: MONO, valign: "middle" });
  const feats = [["차시별 학습", "5·6·7차시와 심화 – 설명을 읽고 코드 칸에서 바로 실행"], ["코드 실험실", "예시 코드 9개를 골라 실행하고 고쳐 보기"], ["퀴즈", "학생용 4세트와 교사용 1세트, 풀이와 코드 확인"], ["소통 게시판", "퀴즈앤 보드 PIN 1323870 – 질문, 적용 계획, 채점 의견"]];
  feats.forEach(([h, b], i) => {
    const y = 2.95 + i * 0.93;
    T(s, h, { x: 0.6, y, w: 2.2, h: 0.8, fontSize: 17, bold: true, color: C.accent1, valign: "middle" });
    T(s, b, { x: 2.8, y, w: 5.4, h: 0.8, fontSize: 15, color: C.text1, valign: "middle" });
  });
  card(s, 8.7, 1.5, 4.0, 4.9);
  s.addImage({ path: SITE_QR, x: 9.05, y: 1.8, w: 3.3, h: 3.3, altText: "학습 사이트 QR 코드", objectName: name("qr") });
  T(s, "휴대폰 카메라로 찍으세요", { x: 8.7, y: 5.4, w: 4.0, h: 0.5, fontSize: 14, color: C.text2, align: "center" });

  // ===== 4. 여는 활동
  s = add("CONTENT", "여는 활동", "노트북 Part 0을 실행해 파일을 만들고 플레이() 를 실행합니다. 한 판 해 본 뒤 질문: 게임이 진행되는 동안 컴퓨터는 무엇을 기억하고 있어야 할까요? 비밀 단어, 맞힌 글자, 틀린 글자, 남은 기회(= 틀린 글자 수) 네 가지가 나오면 됩니다. 원래 행맨의 교수형 그림 대신 물방울을 쓴 이유도 함께 이야기합니다.");
  s.addText("여는 활동 – 화분 키우기 행맨 한 판", { placeholder: "title" });
  codebox(s, 0.6, 1.55, 6.3, 5.1, "game_행맨_1_기본.py 실행 화면", [
    "물방울 ●●●●●●  (새싹이 자라요)",
    "틀린 글자:",
    "_ _ _ _ _",
    "알파벳 한 글자 > a",
    "",
    "물방울 ●●●●●●  (새싹이 자라요)",
    "a _ _ _ _",
    "알파벳 한 글자 > z",
    "",
    "물방울 ●●●●●○",
    "틀린 글자: z",
    "a _ _ _ _",
    "...",
    { t: "꽃이 피었어요! 정답은 apple", c: "A7E0A2" },
  ], 14);
  T(s, "함께 생각해 볼 질문", { x: 7.3, y: 1.6, w: 5.4, h: 0.5, fontSize: 20, bold: true, color: C.accent1 });
  T(s, "게임이 진행되는 동안 컴퓨터는 무엇을 기억하고 있어야 할까?", { x: 7.3, y: 2.15, w: 5.4, h: 0.9, fontSize: 18, color: C.text1, valign: "top" });
  card(s, 7.3, 3.25, 5.4, 3.4);
  T(s, bullets(["비밀 단어", "맞힌 글자", "틀린 글자", "남은 기회 = 6 − 틀린 글자 수"]), { x: 7.6, y: 3.5, w: 4.9, h: 1.9, fontSize: 17, color: C.text1, paraSpaceAfter: 6, valign: "top" });
  T(s, "틀릴 때마다 물방울이 하나씩 줄어드는 그림으로 교수형 그림의 부정적 이미지를 피했습니다. 틀린 횟수가 곧 그림 리스트의 인덱스입니다.", { x: 7.6, y: 5.35, w: 4.9, h: 1.2, fontSize: 13, color: C.text2, valign: "top" });

  // ===== 5. 1부 구분
  divider("1부 수업 모형", "1부 · 0:15~0:35", "수업 모형 이해하기", "교육과정 분석 → 6단계 8차시 흐름 → 수행평가 과제", 6, "1부에서는 수업 모형 전체를 20분 안에 훑습니다. 물방울 6개는 오늘 연수의 진행 정도를 나타냅니다.");

  // ===== 6. 핵심 질문과 성취기준
  s = add("CONTENT", "1부 수업 모형", "핵심 질문 하나와 하위 질문 세 개(분해, 추상화·데이터 구조, 테스트·개선)가 8차시 전체를 꿰뚫습니다. 성취기준 3개가 주 성취기준이고 09, 10은 공유·성능 평가 단계와 연결됩니다.");
  s.addText("핵심 질문과 성취기준", { placeholder: "title" });
  card(s, 0.6, 1.5, 12.1, 1.35, C.accent1);
  T(s, "익숙한 놀이(행맨 게임)의 규칙을, 컴퓨터가 이해하고 실행할 수 있는 알고리즘과 프로그램으로 어떻게 바꿀 수 있을까?", { x: 0.95, y: 1.6, w: 11.4, h: 1.15, fontSize: 20, bold: true, color: C.background1, valign: "middle" });
  table(s, [
    ["코드", "성취기준"],
    ["[12정03-01]", "복잡한 문제를 해결 가능한 작은 문제로 분해하고 모델링한다."],
    ["[12정03-06]", "다차원 데이터 구조를 활용한 프로그램을 작성한다."],
    ["[12정03-07]", "다양한 제어 구조를 복합적으로 활용한 프로그램을 작성한다."],
    ["(연계) [12정03-09]", "실생활 및 다양한 학문 분야의 문제 해결을 위한 프로그램을 협력적으로 설계·구현한다."],
    ["(연계) [12정03-10]", "문제 해결을 위한 프로그램의 성능을 평가하고 공유한다."],
  ], 0.6, 3.15, 12.1, [2.4, 9.7], 14, 3.5);

  // ===== 7. 6단계 8차시 흐름
  s = add("CONTENT", "1부 수업 모형", "6단계 흐름. 1~4차시는 코드를 쓰기 전에 문제를 분해하고 의사코드·함수 설계표까지 만듭니다. 그래서 5~6차시 구현이 설계를 코드로 옮기는 시간이 됩니다. 7차시는 오류 메시지가 없어도 틀릴 수 있다는 것을 테스트 케이스로 확인하고, 8차시는 갤러리 워크와 코드 리뷰입니다.");
  s.addText("6단계 문제 해결 수업 모형 – 8차시", { placeholder: "title" });
  const steps = [
    ["1차시", "문제 발견", "놀이 속 알고리즘 찾기\n입력·처리·출력·종료 조건", "활동지 1"],
    ["2차시", "문제 구조화", "분해 트리와 추상화\n필요한 데이터 고르기", "활동지 2"],
    ["3~4차시", "컴퓨팅 설계", "의사코드·순서도\n자료 구조·함수 설계표", "활동지 3"],
    ["5~6차시", "구현 (본시)", "기본 버전 → 함수 버전\n딕셔너리·2차원 리스트", "AI 기록표"],
    ["7차시", "테스트·개선", "정상·경계·예외\n테스트 케이스", "활동지 4"],
    ["8차시", "공유·확장", "게임 시연, 코드 리뷰\n성능 평가", "활동지 5"],
  ];
  steps.forEach(([les, stage, body, ws], i) => {
    const x = 0.6 + i * 2.04, y = 1.7, w = 1.9;
    const main = i === 3;
    card(s, x, y, w, 4.6, main ? C.accent1 : C.background2);
    T(s, les, { x: x + 0.15, y: y + 0.25, w: w - 0.3, h: 0.4, fontSize: 14, bold: true, color: main ? C.background1 : C.accent1 });
    T(s, stage, { x: x + 0.15, y: y + 0.7, w: w - 0.3, h: 0.8, fontSize: 18, bold: true, color: main ? C.background1 : C.text1, valign: "top" });
    T(s, body, { x: x + 0.15, y: y + 1.6, w: w - 0.3, h: 2.0, fontSize: 13, color: main ? C.background1 : C.text2, valign: "top" });
    T(s, ws, { x: x + 0.15, y: y + 3.95, w: w - 0.3, h: 0.4, fontSize: 12, color: main ? "D5EAD9" : HEX.slate });
  });
  T(s, "본시 = 5~6차시 구현 단계", { x: 6.72, y: 6.4, w: 1.9, h: 0.3, fontSize: 11, bold: true, color: C.accent1, align: "center" });

  // ===== 8. 수행평가 과제
  s = add("CONTENT", "1부 수업 모형", "수행평가는 행맨을 확장하거나 행맨 구조를 적용한 텍스트 게임 1종을 만들어 제출합니다. 배점이 가장 큰 요소는 다차원 데이터 구조(25점)입니다. 기본점수 35점. AI는 소스코드 작성과 오류 수정 범위에서만, 기록과 함께 허용합니다.");
  s.addText("수행평가 – 알고리즘 문제 프로그래밍하기", { placeholder: "title" });
  T(s, "과제", { x: 0.6, y: 1.55, w: 5.4, h: 0.4, fontSize: 18, bold: true, color: C.accent1 });
  T(s, "행맨 게임을 확장(주제·난이도·뜻 힌트·기록)하거나 행맨 구조를 적용한 텍스트 게임 1종을 기획하여 분해 → 설계 → 구현 → 테스트 과정을 활동지에 기록하고, 2차원 리스트·딕셔너리·복합 제어 구조·함수를 활용한 프로그램(.py)을 제출", { x: 0.6, y: 2.0, w: 5.4, h: 2.4, fontSize: 15, color: C.text1, valign: "top" });
  card(s, 0.6, 4.6, 5.4, 1.9);
  T(s, [{ text: "AI 활용 규칙", options: { bold: true, breakLine: true } }, { text: "소스코드 작성·오류 수정 범위에서만 활용, 활용 과정을 기록표에 기록, 개인정보 입력 금지", options: {} }], { x: 0.9, y: 4.8, w: 4.9, h: 1.5, fontSize: 14, color: C.text1, valign: "top" });
  s.addChart(pres.charts.BAR, [{ name: "배점", labels: ["문제 분해 및 추상화", "다차원 데이터 구조의 적용", "복합 제어 구조의 설계", "프로그램 구현 및 최적화", "산출물 완성도"], values: [20, 25, 20, 20, 15] }], {
    x: 6.5, y: 1.5, w: 6.2, h: 5.1, barDir: "bar", showTitle: true, title: "평가 요소별 배점 (기본점수 35점)", titleFontSize: 14, titleFontFace: "+mn-lt", titleColor: HEX.ink,
    showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 13, dataLabelFontFace: "+mn-lt", dataLabelColor: HEX.ink,
    chartColors: [HEX.leaf], catAxisLabelColor: HEX.ink, catAxisLabelFontSize: 13, catAxisLabelFontFace: "+mn-lt", catAxisOrientation: "maxMin",
    valAxisHidden: true, valAxisMaxVal: 30, valGridLine: { style: "none" }, catGridLine: { style: "none" }, showLegend: false, barGapWidthPct: 60, objectName: name("chart"),
  });

  // ===== 9. 2부 구분 (5차시)
  divider("2부 본시 ① 5차시", "2부 · 0:35~1:05", "본시 ① 5차시 – 기본 버전 구현", "의사코드 한 줄을 리스트·반복문·조건문으로 옮기기", 5, "지금부터 선생님들이 학생이 됩니다. 노트북 Part 1을 열어 주세요.");

  // ===== 10. 5차시 수업 흐름
  s = add("CONTENT", "2부 본시 ① 5차시", "50분 흐름. 탐구 1~3이 의사코드의 줄 순서와 같습니다: 화면 출력 → 입력과 판정 → 종료 조건. 짝 점검에서는 의사코드 줄마다 대응 코드에 표시하고 승리·패배를 한 번씩 실행합니다.");
  s.addText("5차시 수업 흐름 (50분)", { placeholder: "title" });
  table(s, [
    ["단계", "핵심 질문", "활동", "시간"],
    ["동기 유발", "의사코드 한 줄은 코드 몇 줄이 될까?", "활동지 3 의사코드 + 완성 게임 시연", "5분"],
    ["개념 확인", "필요한 파이썬 도구는?", "random.choice, +, in, len(), while/break 퀴즈", "5분"],
    ["탐구 1 화면 출력", "그림과 밑줄 단어는 어떻게 나타날까?", "화분그림[len(틀린단어)], for + in 으로 밑줄 단어", "10분"],
    ["탐구 2 입력과 판정", "입력한 글자는 어디에 기록할까?", "if guess in 비밀단어 → 맞춘단어 / 틀린단어", "10분"],
    ["탐구 3 종료 조건", "게임은 언제 끝나야 할까?", "깃발 변수 모두맞춤, len(틀린단어) >= 6 → break", "8분"],
    ["짝 점검", "의사코드의 모든 줄을 구현했을까?", "코드 바꿔 읽기, 승리·패배 각 1번 실행", "4분"],
    ["보충·심화", "먼저 끝낸 모둠은?", "빈칸 채우기 ①~⑩ / 남은 기회 표시, lower()", "4분"],
    ["공유 및 정리", "기본 버전의 아쉬운 점은?", "반복되는 코드 찾기 → 6차시 함수 예고", "4분"],
  ], 0.6, 1.5, 12.1, [2.3, 4.0, 4.9, 0.9], 13, 5.2);

  // ===== 11. 의사코드 ↔ 코드
  s = add("CONTENT", "2부 본시 ① 5차시", "학생들이 가장 많이 막히는 곳은 '의사코드를 코드로 옮기는 첫 줄'입니다. 표처럼 한 줄씩 대응시키면 막힌 위치를 바로 찾을 수 있습니다.");
  s.addText("의사코드 한 줄 = 코드 한 덩어리", { placeholder: "title" });
  table(s, [
    ["의사코드 (활동지 3)", "파이썬 코드 (game_행맨_1_기본.py)"],
    ["비밀단어 ← 단어 목록에서 무작위로 하나", "비밀단어 = random.choice(단어목록)"],
    ["맞춘글자 ← \"\", 틀린글자 ← \"\"", "맞춘단어 = ''   틀린단어 = ''"],
    ["반복:", "while True:"],
    ["그림[틀린글자 수] 출력", "print(화분그림[len(틀린단어)])"],
    ["밑줄 단어 출력", "for 글자 in 비밀단어: → 맞춘 글자면 글자, 아니면 _"],
    ["만약 글자가 비밀단어 안에 있으면", "if guess in 비밀단어: 맞춘단어 = 맞춘단어 + guess"],
    ["모든 글자를 맞혔으면 승리 후 종료", "깃발 변수 모두맞춤 → break"],
    ["아니면 틀린글자에 추가, 6번이면 종료", "틀린단어 = 틀린단어 + guess → if len(틀린단어) >= 6: break"],
  ], 0.6, 1.5, 12.1, [5.0, 7.1], 14, 5.2);

  // ===== 12. 핵심 코드
  s = add("CONTENT", "2부 본시 ① 5차시", "핵심 코드 두 곳. 왼쪽은 밑줄 단어를 만드는 반복과 in. 오른쪽은 깃발 변수로 '모두 맞혔는지'를 판단하는 부분과 종료 조건입니다. 기본 버전은 입력 검사가 없어 'ab'처럼 두 글자가 들어오면 틀린 글자가 한 번에 2개 늘 수 있으므로 == 대신 >= 를 씁니다. 이 문제는 7차시 테스트의 재료가 됩니다.");
  s.addText("핵심 코드 – 밑줄 단어와 종료 조건", { placeholder: "title" });
  codebox(s, 0.6, 1.5, 5.9, 4.4, "탐구 1 · 밑줄 단어 만들기", [
    "for 글자 in 비밀단어:",
    "    if 글자 in 맞춘단어:",
    "        print(글자, end=' ')",
    "    else:",
    "        print('_', end=' ')",
    "print()",
    "",
    "# 비밀단어 'apple', 맞춘단어 'ap'",
    { t: "# → a p p _ _", c: "A7E0A2" },
  ], 15);
  codebox(s, 6.8, 1.5, 5.9, 4.4, "탐구 3 · 두 가지 종료 조건", [
    "# 종료 조건 ① 깃발 변수",
    "모두맞춤 = True",
    "for 글자 in 비밀단어:",
    "    if 글자 not in 맞춘단어:",
    "        모두맞춤 = False",
    "        break",
    "",
    "# 종료 조건 ② 6번 틀림",
    "if len(틀린단어) >= len(화분그림) - 1:",
    "    break",
  ], 15);
  T(s, "왜 == 가 아니라 >= 일까?  입력 검사가 없는 기본 버전에 'ab'를 넣으면 틀린 글자가 5개에서 7개로 건너뛸 수 있기 때문입니다.", { x: 0.6, y: 6.1, w: 12.1, h: 0.6, fontSize: 14, color: C.text2 });

  // ===== 13. 실습 안내
  s = add("CONTENT", "2부 본시 ① 5차시", "실습 10분. 연수 노트북 Part 1을 순서대로 실행합니다. 빨리 끝난 분은 빈칸 채우기 파일로 학생 보충 활동을 미리 체험해 보세요. 학생용 5차시 노트북은 실습 칸 아래 확인 셀이 [통과]/[다시]를 알려 줍니다.");
  s.addText("실습 – 노트북 Part 1 (10분)", { placeholder: "title" });
  const tasks = [
    ["1-1", "개념 퀴즈", "'a' in 'panda', len(''), 화분그림[len('ab')] 예측 후 실행"],
    ["1-2", "밑줄 단어 추적", "맞춘단어 값을 바꾸어 가며 출력 변화 관찰"],
    ["1-3", "승리·패배 플레이", "플레이() 로 이기는 판, 지는 판 한 번씩"],
    ["1-4", "깃발 변수", "모두맞춤 코드를 직접 완성하고 확인"],
  ];
  tasks.forEach(([k, h, b], i) => {
    const y = 1.55 + i * 1.15;
    card(s, 0.6, y, 7.6, 1.0);
    T(s, k, { x: 0.85, y: y + 0.25, w: 0.9, h: 0.5, fontSize: 20, bold: true, color: C.accent1 });
    T(s, h, { x: 1.85, y: y + 0.12, w: 6.1, h: 0.4, fontSize: 16, bold: true, color: C.text1 });
    T(s, b, { x: 1.85, y: y + 0.52, w: 6.1, h: 0.4, fontSize: 13, color: C.text2 });
  });
  card(s, 8.5, 1.55, 4.2, 4.45, C.accent2);
  T(s, [{ text: "학생 수업 자료", options: { bold: true, breakLine: true, fontSize: 17 } },
        { text: " ", options: { breakLine: true, fontSize: 8 } },
        { text: "5차시_행맨_기본버전_실습.ipynb", options: { breakLine: true } },
        { text: "실습 5-1~5-6, 자동 확인 셀", options: { breakLine: true, fontSize: 12 } },
        { text: " ", options: { breakLine: true, fontSize: 8 } },
        { text: "game_행맨_빈칸채우기.py", options: { breakLine: true } },
        { text: "보충용 빈칸 ①~⑩ (정답은 teacher 폴더)", options: { fontSize: 12 } }],
    { x: 8.8, y: 1.8, w: 3.7, h: 4.0, fontSize: 14, color: C.background1, valign: "top" });

  // ===== 14. 3부 구분 (6차시)
  divider("2부 본시 ② 6차시", "2부 · 1:10~1:35", "본시 ② 6차시 – 함수와 자료 구조", "하위 문제 하나 = 함수 하나, 딕셔너리와 2차원 리스트로 확장", 4, "휴식 후 6차시. 노트북 Part 2를 엽니다.");

  // ===== 15. 리팩터링 전후
  s = add("CONTENT", "2부 본시 ② 6차시", "동기 유발 질문: 주제를 고르는 기능을 넣으려면 기본 버전의 어디를 고쳐야 할까요? 한 덩어리 코드에서는 찾기 어렵습니다. 2차시 분해 트리의 하위 문제가 그대로 함수가 된다는 것을 보여 줍니다. 리팩터링 = 동작은 같고 구조만 개선. 분리 후 반드시 실행해 확인합니다.");
  s.addText("리팩터링 – 하위 문제 하나 = 함수 하나", { placeholder: "title" });
  table(s, [
    ["하위 문제 (활동지 2)", "기본 버전 (한 덩어리)", "함수 버전 (game_행맨_2_함수.py)"],
    ["게임 소개", "print 여러 줄", "행맨게임소개()"],
    ["단어 고르기", "random.choice(단어목록)", "비밀단어생성(단어목록) → 비밀 단어"],
    ["화면 그리기", "그림 print + for 반복", "게임화면생성(화분그림, 틀린단어, 맞춘단어, 비밀단어)"],
    ["입력 받기·검사", "input() 한 줄 (검사 없음)", "알파벳한글자리턴(단어목록) → 알파벳 한 글자"],
    ["종료 조건 ①", "깃발 변수 + for", "모두맞췄는지(비밀단어, 맞춘단어) → True / False"],
    ["다시 하기", "없음", "게임재실행() → True / False"],
    ["조립", "–", "main() – 바깥 while(여러 판) 안에 안쪽 while(한 판)"],
  ], 0.6, 1.5, 12.1, [2.6, 3.4, 6.1], 14, 5.0);

  // ===== 16. main 구조
  s = add("CONTENT", "2부 본시 ② 6차시", "main()은 하위 문제를 맡은 함수를 순서대로 불러 조립합니다. 바깥 while은 여러 판, 안쪽 while은 한 판. 입력 검사 함수가 한 글자만 돌려주므로 이제 종료 조건을 == 로 써도 안전합니다. if __name__ == '__main__' 덕분에 노트북에서 import 해도 게임이 바로 시작되지 않습니다.");
  s.addText("main() – 함수를 조립하는 중첩 반복", { placeholder: "title" });
  codebox(s, 0.6, 1.5, 7.4, 5.2, "game_행맨_2_함수.py", [
    "def main():",
    "    행맨게임소개()",
    "    while True:                      # 바깥: 여러 판",
    "        비밀단어 = 비밀단어생성(단어목록)",
    "        맞춘단어, 틀린단어 = '', ''",
    "        while True:                  # 안쪽: 한 판",
    "            게임화면생성(화분그림, 틀린단어, 맞춘단어, 비밀단어)",
    "            guess = 알파벳한글자리턴(틀린단어 + 맞춘단어)",
    "            if guess in 비밀단어:",
    "                맞춘단어 = 맞춘단어 + guess",
    "                if 모두맞췄는지(비밀단어, 맞춘단어): break",
    "            else:",
    "                틀린단어 = 틀린단어 + guess",
    "                if len(틀린단어) == 최대틀림: break",
    "        if not 게임재실행(): break",
  ], 12.5);
  T(s, "입력 검사 – 알파벳한글자리턴()", { x: 8.35, y: 1.55, w: 4.4, h: 0.45, fontSize: 18, bold: true, color: C.accent1 });
  table(s, [
    ["입력", "안내 메시지"],
    ["ab, (빈 입력)", "한 글자만 입력해 주세요."],
    ["1, ㄱ", "알파벳(a~z)만 입력해 주세요."],
    ["이미 낸 글자", "이미 입력한 글자입니다."],
    ["A", "lower()로 a로 바꾸어 판정"],
  ], 8.35, 2.1, 4.35, [1.55, 2.8], 13, 2.6);
  T(s, "검사를 통과한 한 글자만 돌려주므로 종료 조건을 == 로 써도 안전합니다.", { x: 8.35, y: 4.95, w: 4.35, h: 1.0, fontSize: 14, color: C.text2, valign: "top" });

  // ===== 17. 딕셔너리와 2차원 리스트
  s = add("CONTENT", "2부 본시 ② 6차시", "탐구 2: 딕셔너리 안의 딕셔너리로 주제별 단어와 뜻을 저장하면 단어사전[주제][비밀단어]로 뜻 힌트가 바로 나옵니다. 탐구 3: 난이도표[행][열]. 학생들이 가장 많이 틀리는 것은 행·열 순서입니다. 교사 순회 때 함께 추적합니다.");
  s.addText("딕셔너리와 2차원 리스트로 확장", { placeholder: "title" });
  codebox(s, 0.6, 1.5, 6.0, 5.2, "딕셔너리 – 주제별 단어와 뜻, 점수", [
    "단어사전 = {",
    "  '동물': {'cat': '고양이', 'tiger': '호랑이'},",
    "  '과일': {'apple': '사과', 'grape': '포도'},",
    "  '정보': {'list': '리스트', 'loop': '반복'},",
    "}",
    "print(단어사전['과일']['grape'])",
    { t: "# 포도", c: "A7E0A2" },
    "",
    "점수 = {'승': 0, '패': 0}",
    "점수['승'] += 1",
  ], 13);
  codebox(s, 6.8, 1.5, 5.9, 5.2, "2차원 리스트 – 난이도표, 기록표", [
    "난이도표 = [['쉬움', 3, 5, True],",
    "          ['보통', 5, 6, False],",
    "          ['어려움', 7, 20, False]]",
    "print(난이도표[2][1])",
    { t: "# 7  (2행 = 어려움, 1열 = 최소 글자 수)", c: "A7E0A2" },
    "",
    "기록표.append([판, 주제, 난이도, 단어, 결과, 틀림])",
    "for 행 in 기록표:          # 중첩 반복으로",
    "    for 칸 in 행:          # 표처럼 출력",
    "        print(str(칸).ljust(10), end='')",
    "    print()",
  ], 13);

  // ===== 18. 버전별 구조 변화 (차트)
  s = add("CONTENT", "2부 본시 ② 6차시", "노트북 Part 2의 구조분석() 결과입니다. ast 모듈로 각 파일의 줄 수와 함수 수를 셉니다. 수업 마무리에서 '우리 게임이 얼마나 성장했나'를 숫자로 보여 주면 학생들이 구조 개선을 실감합니다.");
  s.addText("버전별 코드 구조 변화", { placeholder: "title" });
  s.addChart(pres.charts.BAR, [{ name: "함수 수", labels: ["기본 버전", "함수 버전", "산출물 예시(상)"], values: [0, 7, 12] }], {
    x: 0.6, y: 1.5, w: 6.3, h: 5.1, barDir: "col", showTitle: true, title: "함수 수 (main 포함)", titleFontSize: 14, titleFontFace: "+mn-lt", titleColor: HEX.ink,
    showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 16, dataLabelFontFace: "+mn-lt", dataLabelColor: HEX.ink,
    chartColors: [HEX.leaf], catAxisLabelColor: HEX.ink, catAxisLabelFontSize: 14, catAxisLabelFontFace: "+mn-lt",
    valAxisHidden: true, valAxisMaxVal: 14, valGridLine: { style: "none" }, catGridLine: { style: "none" }, showLegend: false, barGapWidthPct: 70, objectName: name("chart"),
  });
  table(s, [
    ["파일", "줄 수", "함수", "딕셔너리", "2차원 리스트"],
    ["기본 버전", "45", "0", "0", "0"],
    ["함수 버전", "84", "7", "0", "0"],
    ["산출물 예시(상)", "142", "12", "2", "2"],
  ], 7.2, 1.7, 5.5, [1.9, 0.8, 0.8, 1.0, 1.0], 13, 2.2);
  T(s, "산출물 예시(상)의 2차원 리스트는 코드에 직접 적은 난이도표·키보드판 기준이며, 실행 중 만드는 기록표를 포함하면 3개입니다.", { x: 7.2, y: 4.2, w: 5.5, h: 1.2, fontSize: 13, color: C.text2, valign: "top" });

  // ===== 19. 3부 구분
  divider("3부 테스트와 평가", "3부 · 1:35~1:55", "테스트·평가·확장", "7차시 테스트 케이스, 상·중·하 채점 협의, 수학 연계, AI 활용", 2, "3부는 20분입니다. 노트북 Part 3~4.");

  // ===== 20. 테스트 케이스
  s = add("CONTENT", "3부 테스트와 평가", "7차시 핵심 질문: 오류 메시지가 없다고 해서 올바르게 동작한다고 할 수 있을까? 같은 7개 테스트를 자동으로 돌리면 기본 버전은 예외 3개를 통과하지 못하고(4/7), 함수 버전은 모두 통과합니다(7/7). 빈 입력은 '' in 'grape'가 True라서 맞힌 것으로 처리되는 점이 학생들에게 재미있는 발견입니다.");
  s.addText("7차시 – 테스트 케이스 7개 자동 실행", { placeholder: "title" });
  table(s, [
    ["번호", "구분", "입력값", "예상 결과"],
    ["1", "정상", "a (단어에 있는 글자)", "해당 자리에 글자 공개, 기회 유지"],
    ["2", "정상", "z (단어에 없는 글자)", "틀린 글자에 추가, 물방울 1개 줄어듦"],
    ["3", "경계", "마지막 남은 글자", "단어 완성, 승리 메시지 후 종료"],
    ["4", "경계", "6번째 틀린 글자", "정답 공개 후 종료"],
    ["5", "예외", "A (대문자)", "소문자 a로 바꾸어 판정"],
    ["6", "예외", "1 / ab / ㄱ / (빈 입력)", "다시 입력 요청, 기회 유지"],
    ["7", "예외", "이미 입력한 글자", "'이미 입력한 글자' 안내, 기회 유지"],
  ], 0.6, 1.5, 8.2, [0.7, 0.8, 2.8, 3.9], 13, 4.9);
  const stat = (x, y, big, label, fill) => {
    card(s, x, y, 3.6, 2.3, fill);
    T(s, big, { x: x + 0.3, y: y + 0.25, w: 3.0, h: 1.1, fontSize: 54, bold: true, color: C.background1 });
    T(s, label, { x: x + 0.3, y: y + 1.4, w: 3.0, h: 0.7, fontSize: 14, color: C.background1, valign: "top" });
  };
  stat(9.1, 1.5, "4 / 7", "기본 버전 – 예외 5·6·7번 실패", C.accent4);
  stat(9.1, 4.1, "7 / 7", "함수 버전 – 입력 검사로 모두 통과", C.accent1);
  T(s, "행맨_테스트.py · 노트북 Part 3", { x: 0.6, y: 6.5, w: 8, h: 0.3, fontSize: 12, color: HEX.slate });

  // ===== 21. 상중하 산출물
  s = add("CONTENT", "3부 테스트와 평가", "같은 과제를 역량에 따라 다르게 완성한 예시 세 가지. 하 수준은 함수·딕셔너리를 쓰지 못했지만 리스트 인덱스와 반복·조건으로 한 판을 완성하고 순서도 번호(①~⑦)와 코드를 연결해 설명할 수 있습니다. 문법의 양보다 흐름 이해를 목표로 한다는 점을 강조합니다.");
  s.addText("학생 산출물 예시 – 상·중·하", { placeholder: "title" });
  const lv = [
    ["상", "약 140줄", "함수 12개, 딕셔너리(주제별 단어·뜻, 점수), 2차원 리스트(난이도표·키보드판·기록표), 중첩 반복, 입력 검사", "다음 단계: 파일에서 단어 불러오기, 2인용 모드", C.accent1],
    ["중", "약 60줄", "함수 4개, 딕셔너리(단어와 뜻), 2차원 리스트(기록표), 입력 검사 함수 분리", "다음 단계: 난이도표 추가, 화면 출력도 함수로", C.accent2],
    ["하", "약 30줄", "함수 없이 리스트·while·if로 한 판 완성, 순서도 번호(①~⑦)를 주석으로 달고 흐름을 글로 설명", "다음 단계: lower()로 대문자 처리, 바깥 while로 다시 하기", C.accent4],
  ];
  lv.forEach(([g, lines, body, next, col], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.5, 3.9, 5.2);
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.5, w: 3.9, h: 1.0, fill: { color: col }, line: { color: col }, objectName: name("band") });
    T(s, g, { x: x + 0.3, y: 1.6, w: 1.0, h: 0.8, fontSize: 36, bold: true, color: C.background1 });
    T(s, lines, { x: x + 1.4, y: 1.75, w: 2.2, h: 0.5, fontSize: 15, color: C.background1, align: "right" });
    T(s, body, { x: x + 0.3, y: 2.75, w: 3.3, h: 2.5, fontSize: 14, color: C.text1, valign: "top" });
    T(s, next, { x: x + 0.3, y: 5.35, w: 3.3, h: 1.15, fontSize: 13, color: C.text2, valign: "top" });
  });

  // ===== 22. 채점 협의
  s = add("CONTENT", "3부 테스트와 평가", "10분 채점 협의. 상·중·하 코드를 각자 읽고 5개 평가 요소별로 수준을 매긴 뒤, 짝과 판단이 갈린 요소만 골라 근거를 이야기합니다. 정답은 없습니다. 학교의 채점 기준표를 다듬는 출발점으로 쓰세요.");
  s.addText("채점 협의 (10분)", { placeholder: "title" });
  T(s, [{ text: "진행", options: { bold: true, breakLine: true, color: C.accent1 } },
        { text: "1. 상·중·하 코드를 읽고 5개 평가 요소별로 수준 매기기", options: { breakLine: true } },
        { text: "2. 짝과 비교해 판단이 갈린 요소만 근거 나누기", options: {} }],
    { x: 0.6, y: 1.55, w: 4.6, h: 2.0, fontSize: 16, color: C.text1, valign: "top", paraSpaceAfter: 8 });
  const qs = [
    "기록표 하나만 쓴 2차원 리스트(중)를 '목적에 맞게 선택'으로 볼 수 있을까?",
    "중첩 반복이 출력에만 쓰인 경우 복합 제어 구조의 수준은?",
    "테스트 케이스 통과 수를 '구현 및 최적화'의 근거로 쓸 것인가?",
    "AI 활용 기록과 학생의 코드 설명이 다를 때는 어떻게 처리할까?",
  ];
  qs.forEach((q, i) => {
    const y = 1.5 + i * 1.3;
    card(s, 5.6, y, 7.1, 1.15);
    T(s, "Q" + (i + 1), { x: 5.85, y: y + 0.3, w: 0.8, h: 0.55, fontSize: 20, bold: true, color: C.accent1 });
    T(s, q, { x: 6.7, y: y + 0.1, w: 5.8, h: 0.95, fontSize: 15, color: C.text1, valign: "middle" });
  });

  // ===== 23. 글자 빈도
  s = add("CONTENT", "3부 테스트와 평가", "심화 및 수학 연계. 딕셔너리로 각 글자가 들어 있는 단어 수를 셉니다. 동물 단어 64개 중 a는 32개(50.0%), x는 fox 하나(1.6%). 처음 두 글자를 고르는 경우의 수는 26×25=650. 전략 비교에서 '후보 좁히기'는 비밀 단어가 목록 안에 있다는 유리한 조건이지만, 정보가 생길 때마다 빈도를 다시 세면 성능이 크게 좋아진다는 것을 보여 줍니다.");
  s.addText("심화 – 글자 빈도와 확률 (수학 연계)", { placeholder: "title" });
  const big = (x, num, label) => {
    T(s, num, { x, y: 1.55, w: 2.6, h: 1.0, fontSize: 48, bold: true, color: C.accent1 });
    T(s, label, { x, y: 2.6, w: 2.6, h: 0.7, fontSize: 13, color: C.text2, valign: "top" });
  };
  big(0.6, "50.0%", "a가 들어 있는 동물 단어 (32/64)");
  big(3.3, "1.6%", "x가 들어 있는 동물 단어 (1/64)");
  codebox(s, 0.6, 3.6, 5.3, 3.0, "행맨_심화_글자빈도.py", [
    "빈도 = {}",
    "for 단어 in 단어목록:",
    "    for 글자 in set(단어):",
    "        빈도[글자] = 빈도.get(글자, 0) + 1",
    "",
    { t: "# 처음 두 글자: 26 × 25 = 650가지", c: "A7E0A2" },
  ], 13);
  s.addChart(pres.charts.BAR, [{ name: "승률", labels: ["알파벳 순서", "키보드 순서", "빈도 순서(고정)", "후보 좁히기"], values: [0.0, 1.6, 10.9, 100.0] }], {
    x: 6.3, y: 1.5, w: 6.4, h: 5.1, barDir: "bar", showTitle: true, title: "전략별 승률 (%) – 동물 단어 64개", titleFontSize: 14, titleFontFace: "+mn-lt", titleColor: HEX.ink,
    showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 13, dataLabelFontFace: "+mn-lt", dataLabelColor: HEX.ink, dataLabelFormatCode: "0.0",
    chartColors: [HEX.water], catAxisLabelColor: HEX.ink, catAxisLabelFontSize: 13, catAxisLabelFontFace: "+mn-lt", catAxisOrientation: "maxMin",
    valAxisHidden: true, valAxisMaxVal: 120, valGridLine: { style: "none" }, catGridLine: { style: "none" }, showLegend: false, barGapWidthPct: 60, objectName: name("chart"),
  });

  // ===== 24. AI 활용
  s = add("CONTENT", "3부 테스트와 평가", "안내 장치 없이 생성형 AI를 쓰면 연습 성적은 오르지만 AI 없이 치른 시험에서는 오히려 낮아질 수 있다는 연구(Bastani et al., 2025, PNAS 122(26))를 근거로, 먼저 생각하고, AI 결과를 교과 개념으로 확인하고, 과정을 기록하게 합니다. 예시: isalpha()는 한글도 True를 돌려주므로 AI가 알려 준 방법을 직접 실행해 확인한 뒤 테스트를 다시 돌려야 합니다.");
  s.addText("생성형 AI – 정답 기계가 아니라 생각을 돕는 도구", { placeholder: "title" });
  const ai = [["먼저 생각", "의사코드·테스트 케이스를 스스로 작성한 뒤 AI 사용"], ["확인", "AI 답변을 직접 실행하고 교과 개념으로 검증"], ["기록", "AI 활용 기록표 작성, 개인정보 입력 금지"], ["설명", "제출 코드를 교사 질의에 설명할 수 있어야 함"]];
  ai.forEach(([h, b], i) => {
    const y = 1.5 + i * 1.2;
    card(s, 0.6, y, 5.6, 1.05);
    T(s, h, { x: 0.9, y: y + 0.12, w: 5.0, h: 0.4, fontSize: 17, bold: true, color: C.accent1 });
    T(s, b, { x: 0.9, y: y + 0.55, w: 5.0, h: 0.4, fontSize: 13, color: C.text2 });
  });
  T(s, "Bastani et al., 2025, PNAS 122(26)", { x: 0.6, y: 6.4, w: 5.6, h: 0.3, fontSize: 11, color: HEX.slate });
  codebox(s, 6.5, 1.5, 6.2, 2.9, "AI가 알려 준 방법, 직접 확인하기", [
    "for 입력 in ['a', 'ㄱ', '7']:",
    "    print(입력, 입력.isalpha(),",
    "          입력 in 'abcdefghijklmnopqrstuvwxyz')",
    { t: "# a True True", c: "A7E0A2" },
    { t: "# ㄱ True False   ← isalpha()의 함정", c: "A7E0A2" },
    { t: "# 7 False False", c: "A7E0A2" },
  ], 13);
  table(s, [
    ["차시", "목적", "AI에 입력한 내용", "내가 확인·수정한 내용"],
    ["7", "오류 수정", "'ㄱ'.isalpha()가 True가 되는 이유", "in 검사로 바꾸고 테스트 6번 재실행"],
    ["6", "코드 작성", "2차원 리스트를 표처럼 출력하는 예시", "기록표 열 순서에 맞게 바꾸고 칸 폭 조정"],
  ], 6.5, 4.65, 6.2, [0.6, 1.1, 2.2, 2.3], 11, 1.9);

  // ===== 25. 정리 구분
  divider("정리", "정리 · 1:55~2:00", "우리 학교에 적용하기", "한 줄 적용 계획 나눔과 자료 안내", 0, "물방울을 다 썼습니다. 마지막 5분은 적용 계획 한 줄 나눔입니다.");

  // ===== 26. 적용 계획
  s = add("CONTENT", "정리", "노트북 Part 5에 적용 계획을 적고 두세 분이 나눕니다. 행맨 구조(비밀 정보 + 입력 + 판정 + 종료 조건)는 숫자 야구, 영단어 퀴즈, 끝말잇기 등 다른 게임에 그대로 옮길 수 있습니다.");
  s.addText("한 줄 적용 계획", { placeholder: "title" });
  const plan = [["무엇을", "행맨 확장 / 숫자 야구 / 영단어 퀴즈 / 우리 학교 소재"], ["언제", "몇 학년, 몇 차시로 (8차시 전체 또는 5~7차시만)"], ["어떻게 평가", "5개 평가 요소 중 무엇을 중심으로, 테스트 케이스 활용 여부"], ["AI 활용", "허용 범위와 기록 방법"]];
  plan.forEach(([h, b], i) => {
    const y = 1.55 + i * 1.2;
    card(s, 0.6, y, 7.4, 1.05);
    T(s, h, { x: 0.9, y: y + 0.3, w: 1.8, h: 0.45, fontSize: 18, bold: true, color: C.accent1 });
    T(s, b, { x: 2.8, y: y + 0.2, w: 5.0, h: 0.65, fontSize: 15, color: C.text1, valign: "middle" });
  });
  card(s, 8.3, 1.55, 4.4, 4.65, C.accent1);
  T(s, [{ text: "행맨 구조는 다른 게임에도", options: { bold: true, breakLine: true, fontSize: 18 } },
        { text: " ", options: { breakLine: true, fontSize: 8 } },
        { text: "비밀 정보 + 입력 + 판정 + 종료 조건", options: { breakLine: true } },
        { text: " ", options: { breakLine: true, fontSize: 8 } },
        { text: "숫자 야구: 세 자리 숫자 → 스트라이크·볼", options: { breakLine: true, fontSize: 14 } },
        { text: "영단어 퀴즈: 뜻 → 딕셔너리로 정답 비교", options: { breakLine: true, fontSize: 14 } },
        { text: "끝말잇기: 단어 → 첫 글자 검사", options: { fontSize: 14 } }],
    { x: 8.6, y: 1.85, w: 3.9, h: 4.1, fontSize: 15, color: C.background1, valign: "top" });

  // ===== 27. 자료
  s = add("CONTENT", "정리", "모든 자료는 학습 사이트, 깃허브 저장소, 위키독스에 있습니다. Colab 링크로 노트북을 바로 열 수 있습니다.");
  s.addText("학습 사이트와 자료", { placeholder: "title" });
  table(s, [
    ["폴더", "내용"],
    ["source/", "예시 코드 8개 – 기본, 빈칸 채우기, 함수, 산출물(상·중·하), 자동 테스트, 글자 빈도"],
    ["notebooks/", "연수 실습 노트북, 5차시·6차시 학생 실습 노트북 (자동 확인)"],
    ["notebooks/teacher/, teacher/", "교사용 정답 노트북, 빈칸 채우기 정답"],
    ["pages/", "위키독스 페이지 – 수업 모형, 차시별 지도안, 평가, 활동지와 예시 답안"],
    ["training/", "이 연수 PPT"],
  ], 0.6, 1.5, 12.1, [3.4, 8.7], 14, 3.6);
  card(s, 0.6, 5.35, 12.1, 1.3, C.background2);
  T(s, [{ text: SITE, options: { bold: true, breakLine: true, fontFace: MONO } }, { text: "사이트 자료실에서 파일별로, 또는 깃허브 저장소(github.com/nabilera1/hangman_lesson_model)에서 Code → Download ZIP으로 한 번에 받을 수 있습니다.", options: { fontSize: 13, color: C.text2 } }],
    { x: 0.95, y: 5.45, w: 9.6, h: 1.1, fontSize: 18, color: C.text1, valign: "middle" });
  s.addImage({ path: SITE_QR, x: 11.25, y: 5.4, w: 1.2, h: 1.2, altText: "학습 사이트 QR 코드", objectName: name("qr") });

  // ===== 28. 마무리
  s = add("TITLE_DARK", "정리", "감사 인사. 질문은 메일로 받습니다.");
  T(s, "함께해 주셔서 고맙습니다", { x: 0.7, y: 1.5, w: 11, h: 0.5, fontSize: 18, bold: true, color: HEX.sprout });
  s.addText("꽃이 피었어요!", { placeholder: "title" });
  s.addText("질문과 의견은 언제든 메일로 보내 주세요.", { placeholder: "body" });
  card(s, 0.7, 5.05, 8.2, 1.6, HEX.ink2);
  T(s, [{ text: "수업·연수 목적으로 자유롭게 사용하시면 됩니다.", options: { breakLine: true } },
        { text: "김동균(nabilera1@naver.com)", options: { breakLine: true } },
        { text: "블로그 : https://blog.naver.com/nabilera1/100020953719", options: {} }],
    { x: 1.0, y: 5.2, w: 7.7, h: 1.3, fontSize: 14, color: "D5DED7", valign: "middle" });

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("saved", OUT);
})();
