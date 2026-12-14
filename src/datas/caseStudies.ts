import type { L10n } from "../i18n/locale";

export type CaseStory = {
  title: L10n;
  problem: L10n;
  cause?: L10n;
  fix: L10n;
  result: L10n;
};

export type FeedbackItem = {
  when: string;
  source: L10n;
  request: L10n;
  change: L10n;
};

export type StackRow = { area: string; items: string; use: L10n };

export type CaseStudy = {
  /** Why the project exists, in one or two sentences. */
  why: L10n;
  flow: L10n[];
  stories: CaseStory[];
  feedback?: { intro: L10n; items: FeedbackItem[] };
  stack: StackRow[];
  lesson?: L10n;
};

const devlog: L10n = { ko: "커뮤니티 개발일지", en: "Community devlog" };
const mail: L10n = { ko: "이용자 메일", en: "User email" };

export const caseStudies: Record<string, CaseStudy> = {
  "wuwa-dev": {
    why: {
      ko: "공식 API가 없는 게임 '명조: 워더링 웨이브'에서, 장비를 바꿀 때마다 게임 화면의 숫자를 직접 옮겨 적어야 하는 불편에서 시작했습니다. 스크린샷을 OCR로 읽어 능력치를 계산하고, 공유용 스펙 카드 이미지로 만들어 줍니다.",
      en: "Wuthering Waves has no public API, so players had to copy every number off the screen whenever they changed gear. WuWa DEV reads screenshots with OCR, calculates stats, and renders a shareable spec card.",
    },
    flow: [
      {
        ko: "장비 스크린샷을 붙여넣거나 여러 장을 한 번에 올립니다.",
        en: "Paste a gear screenshot, or upload several at once.",
      },
      {
        ko: "브라우저 Web Worker가 이미지를 전처리하고 옵션 영역별로 잘라 한 장으로 묶습니다.",
        en: "A Web Worker preprocesses the image and crops each option area into one sheet.",
      },
      {
        ko: "서버 OCR(Fastify → FastAPI·PaddleOCR), 브라우저 OCR(tesseract.js), 아이콘 매칭(OpenCV.js)을 동시에 실행합니다. 하나가 실패해도 계속 진행합니다.",
        en: "Server OCR (Fastify → FastAPI · PaddleOCR), browser OCR (tesseract.js), and icon matching (OpenCV.js) run in parallel. One failing does not stop the rest.",
      },
      {
        ko: "세 결과를 합쳐 게임의 허용값 목록과 대조해 옵션과 수치를 확정하고 능력치를 계산합니다.",
        en: "The three results are merged and checked against the game's allowed values, then stats are calculated.",
      },
      {
        ko: "렌더링 서버(FastAPI·Pillow)가 카드 PNG를 만들고, 로그인하면 기록을 클라우드에 저장합니다.",
        en: "A render server (FastAPI · Pillow) draws the card PNG, and signed-in users get cloud saves.",
      },
    ],
    stories: [
      {
        title: { ko: "드래그 정렬 시 장비가 한 칸씩 밀리는 문제", en: "Gear shifting one slot while dragging" },
        problem: {
          ko: "두 슬롯의 장비 데이터를 맞바꾸는 방식이라, 드래그하는 동안 장비가 순간적으로 밀리고 데이터가 꼬였습니다.",
          en: "Dragging swapped the gear data of two slots, so items flickered one slot over and the data got tangled.",
        },
        cause: {
          ko: "6번째 장비를 앞으로 옮기면 장착 여부만 바뀌고 이름과 옵션은 그대로인데, 바뀌지 않아야 할 데이터까지 옮기고 있었습니다.",
          en: "Moving the 6th item forward only changes whether it is equipped. Its name and options stay the same, yet the code was moving them too.",
        },
        fix: {
          ko: "장비는 제자리에 두고 슬롯 번호만 담은 배열을 재정렬했습니다. 화면은 이 순서로 그리고, 계산은 앞 5개 번호로 장비를 찾습니다.",
          en: "Gear stays in place and only an array of slot indexes is reordered. The UI renders in that order, and stats use the first five indexes.",
        },
        result: {
          ko: "표시 밀림이 사라졌고, 화면에서 장착한 장비가 계산 결과에 그대로 반영됩니다.",
          en: "The flicker is gone, and what is equipped on screen is exactly what the stats use.",
        },
      },
      {
        title: { ko: "OCR이 소수점을 빠뜨리는 문제", en: "OCR dropping decimal points" },
        problem: {
          ko: "이름이 여러 조각으로 읽히면 장비를 못 찾았고, 소수점이 빠지면 수치가 10배로 틀렸습니다. 사용자는 이를 알아차리기 어렵습니다.",
          en: "Names split into fragments failed to match, and a missing decimal made values 10× too large, which users rarely notice.",
        },
        fix: {
          ko: "언어별 오인식 패턴을 보정한 뒤 조각을 다시 묶어 후보 이름과 대조했습니다. 소수점 없는 백분율은 원래 값과 10으로 나눈 값을 모두 후보로 두고, 그 옵션이 실제로 가질 수 있는 값 목록과 대조했습니다.",
          en: "Fixed per-language misreads, rejoined fragments, and matched them to candidate names. For percentages without a decimal, both the raw value and value ÷ 10 are checked against the option's allowed values.",
        },
        result: {
          ko: "후보가 하나만 맞을 때만 자동 채택하고, 여러 값이 가능하면 사용자 확인으로 넘깁니다. 틀린 값이 조용히 카드에 들어가지 않습니다.",
          en: "Values are auto-accepted only when exactly one candidate fits; ambiguous ones go to the user. Wrong numbers never slip silently onto a card.",
        },
      },
      {
        title: { ko: "요청이 몰릴 때의 서버 부하", en: "Server load under bursts" },
        problem: {
          ko: "OCR은 한 건에 수 초가 걸려 요청이 몰리면 서버가 밀렸고, 게시판 목록은 작성자 닉네임을 따로 조회해 요청이 늘어났습니다.",
          en: "One OCR call takes seconds, so bursts backed up the server, and the board list fetched author nicknames one by one.",
        },
        fix: {
          ko: "IP당 분당 30회 제한, OCR은 서버당 동시 2건·대기 2건으로 제한하고 넘치면 503과 Retry-After로 다시 시도할 시점을 알렸습니다. 게시판은 조인으로 닉네임을 한 번에 가져오고 Redis에 30~33초 캐시했습니다.",
          en: "30 requests/min per IP; OCR capped at 2 running + 2 queued per server, with 503 and Retry-After beyond that. The board joins nicknames in one query and caches in Redis for 30–33s.",
        },
        result: {
          ko: "캐시 없는 목록 조회 386ms → 147ms, 캐시 적중 시 1ms 미만 (2026.10 로컬 게이트웨이, 소규모 표본). Redis 장애 시 DB에서 바로 읽습니다.",
          en: "Uncached list load 386ms → 147ms, under 1ms on cache hit (local gateway, Oct 2026, small sample). Falls back to the DB if Redis is down.",
        },
      },
      {
        title: { ko: "로그인 후 기록이 덮어써지는 문제", en: "Saves overwriting each other after sign-in" },
        problem: {
          ko: "비회원으로 편집하던 사람과 새 기기에서 기록을 불러오려는 사람은 로그인 직후 원하는 데이터가 다릅니다.",
          en: "Right after sign-in, someone who was editing as a guest and someone opening a new device want different data.",
        },
        fix: {
          ko: "현재 기기 데이터를 먼저 보여주고 업로드·다운로드를 사용자가 고르게 했습니다. 캐릭터 하나를 저장할 때는 DB 함수 한 번으로 해당 캐릭터만 합칩니다 (총량 2 MiB 제한).",
          en: "Show this device's data first and let the user choose upload or download. Saving one character merges only that character in a single DB function (2 MiB cap).",
        },
        result: {
          ko: "다른 캐릭터의 변경이 덮어써지지 않고, 비회원 기록도 로그인 후 사라지지 않습니다.",
          en: "Other characters' edits are never overwritten, and guest work survives sign-in.",
        },
      },
    ],
    feedback: {
      intro: {
        ko: "2025년 5월부터 게임 커뮤니티에 개발일지 20편을 올리고, 댓글·메일·사이트 게시판으로 받은 의견을 업데이트에 반영했습니다. 업데이트 노트나 코드로 확인한 13건입니다.",
        en: "Since May 2025 I posted 20 devlogs to the game community and shipped feedback from comments, email, and the site board. These 13 items are confirmed in update notes or code.",
      },
      items: [
        {
          when: "2025.05",
          source: devlog,
          request: { ko: "배경 때문에 글씨가 잘 안 보인다", en: "Text is hard to read over the background" },
          change: { ko: "화면 디자인 전면 개편", en: "Full visual redesign" },
        },
        {
          when: "2025.09",
          source: devlog,
          request: { ko: "반응형 지원 계획이 있는지", en: "Any plan for responsive layout?" },
          change: { ko: "반응형 카드 레이아웃과 모바일 대응 (1.1.0, 1.2.0)", en: "Responsive card layout and mobile support (1.1.0, 1.2.0)" },
        },
        {
          when: "2025.09",
          source: devlog,
          request: { ko: "캐릭터 돌파 단계도 표시해 달라", en: "Show character ascension too" },
          change: { ko: "공명 체인 버튼, 돌파 효과를 능력치에 반영 (1.0.0, 1.1.0)", en: "Resonance chain control, effects applied to stats (1.0.0, 1.1.0)" },
        },
        {
          when: "2025.10",
          source: devlog,
          request: { ko: "특정 캐릭터의 스킬 노드 치명 피해가 빠져 있다", en: "A character's skill-node crit damage is missing" },
          change: { ko: "기본 능력치에 노드 수치 반영", en: "Node values added to base stats" },
        },
        {
          when: "2026.03",
          source: devlog,
          request: { ko: "예비 장비 슬롯과 바꿔 끼기 (여러 명 요청)", en: "Spare gear slots and swapping (several users)" },
          change: { ko: "예비 슬롯 추가, 드래그로 착용·예비 교체 (1.0.0, 1.3.0)", en: "Spare slots, drag to swap equipped and spare (1.0.0, 1.3.0)" },
        },
        {
          when: "2026.03",
          source: devlog,
          request: { ko: "고정 방어력 부옵션 최댓값 70이 입력되지 않는다", en: "Flat DEF sub-stat max of 70 is rejected" },
          change: { ko: "옵션 허용값 목록에 70 추가", en: "Added 70 to the allowed values" },
        },
        {
          when: "2026.03",
          source: devlog,
          request: { ko: "공격력 기반 힐러 점수가 체력 기준으로 계산된다", en: "ATK-scaling healer scored on HP" },
          change: { ko: "캐릭터별 점수 가중치 수정", en: "Fixed per-character score weights" },
        },
        {
          when: "2026.06",
          source: devlog,
          request: { ko: "다크 모드만 있어 눈이 아프다", en: "Dark mode only hurts my eyes" },
          change: { ko: "같은 날 라이트 모드 추가", en: "Light mode shipped the same day" },
        },
        {
          when: "2026.06",
          source: devlog,
          request: { ko: "여러 장을 한 번에 등록하고 싶다", en: "Let me register many items at once" },
          change: { ko: "일괄 업로드, 부하 검토 후 OCR 최대 10장 (1.4.0, 1.4.2)", en: "Batch upload, OCR up to 10 images after load review (1.4.0, 1.4.2)" },
        },
        {
          when: "2026.09",
          source: mail,
          request: { ko: "부옵션과 에코 이름까지 한 번에 인식", en: "Read the echo name along with sub-stats" },
          change: { ko: "스크린샷 한 장으로 이름과 옵션 함께 입력 (1.3.0)", en: "Name and options from one screenshot (1.3.0)" },
        },
        {
          when: "2026.09",
          source: mail,
          request: { ko: "인식이 틀렸을 때 바로 수정할 수 있게", en: "Let me fix wrong reads right away" },
          change: { ko: "적용 전 결과 확인·수정, 수치를 못 읽어도 옵션 종류 유지 (1.3.0, 1.4.1)", en: "Review before apply; keep the option type even if the number fails (1.3.0, 1.4.1)" },
        },
        {
          when: "2026.09",
          source: mail,
          request: { ko: "부옵션 5줄이 10번 중 1번 정도만 다 읽힌다", en: "All 5 sub-stats read only ~1 in 10 times" },
          change: { ko: "세 가지 인식 결과를 비교해 더 많이 일치하는 옵션 선택 (1.4.1)", en: "Compare three recognizers and pick the majority option (1.4.1)" },
        },
        {
          when: "2026.10",
          source: devlog,
          request: { ko: "OCR 인식률이 낮아 기능이 있으나 마나다", en: "OCR accuracy is too low to be useful" },
          change: { ko: "세 가지 인식 결과 교차 확인 (1.4.1)", en: "Cross-checking three recognizers (1.4.1)" },
        },
      ],
    },
    stack: [
      { area: "Frontend", items: "React 19, TypeScript, Vite, Zustand, dnd-kit", use: { ko: "장비 편집기, 드래그 정렬, 실시간 능력치 계산, 4개 언어 UI", en: "Gear editor, drag reorder, live stats, 4-language UI" } },
      { area: "Gateway", items: "Node.js, Fastify", use: { ko: "OCR 중계, 업로드 검증, 요청·동시 실행 제한, 게시판·동기화 API", en: "OCR relay, upload checks, rate and concurrency limits, board and sync APIs" } },
      { area: "OCR · Image", items: "FastAPI, PaddleOCR, Pillow, tesseract.js, OpenCV.js", use: { ko: "서버·브라우저 OCR, 아이콘 매칭, 카드 PNG 렌더링", en: "Server and browser OCR, icon matching, card PNG rendering" } },
      { area: "Data", items: "Supabase, Firebase, Redis (Valkey)", use: { ko: "로그인, 클라우드 저장, 게시판, 공유 캐시", en: "Auth, cloud saves, board, shared cache" } },
      { area: "Ops", items: "Vercel, Railway, HF Spaces, GitHub Actions", use: { ko: "분리 배포, OCR 서버 pytest 통과 시 자동 배포", en: "Split deploys, OCR server auto-deploys after pytest passes" } },
    ],
    lesson: {
      ko: "출시 전에는 기능이 돌아가는지가 기준이었지만, 운영을 시작하니 사용자가 어디서 같은 동작을 반복하는지, 틀린 값이 어떻게 조용히 들어가는지가 더 중요해졌습니다. 이제는 무엇이 바뀌어야 하고 무엇이 그대로여야 하는지부터 정리한 뒤 코드를 고칩니다.",
      en: "Before launch, the bar was whether a feature worked. Once real users arrived, what mattered was where they repeat themselves and how wrong values sneak in. Now I first sort out what should change and what must stay, then touch the code.",
    },
  },
  "alpha-media": {
    why: {
      ko: "여행 eSIM의 주문·결제·발급을 다루는 채용 과제입니다. 결제는 됐는데 발급이 안 된 주문, 중간에 창을 닫은 사용자, 동시에 들어온 중복 요청에도 상태가 어긋나지 않아야 했습니다.",
      en: "A take-home for travel eSIM ordering, payment, and issuance. Orders had to stay consistent through paid-but-not-issued cases, closed tabs, and duplicate concurrent requests.",
    },
    flow: [
      { ko: "주문 생성: 멱등 키로 같은 요청이 두 번 들어와도 주문은 하나만 만들어집니다.", en: "Create order: an idempotency key makes a repeated request yield one order." },
      { ko: "결제 시도를 주문과 따로 기록하고, PG 웹훅으로 결제를 확정합니다.", en: "Payment attempts are stored apart from the order and confirmed by the PG webhook." },
      { ko: "발급 작업을 DB 작업 테이블에 넣고, 워커가 SKIP LOCKED로 하나씩 가져가 공급사를 호출합니다.", en: "Issuance jobs go into a DB job table; workers claim them with SKIP LOCKED and call the supplier." },
      { ko: "서버가 재시작돼도 작업 테이블에서 이어서 처리합니다.", en: "After a restart, work resumes from the job table." },
      { ko: "실패한 주문은 운영자 화면에서 재시도하거나 환불합니다.", en: "Failed orders are retried or refunded from the admin screen." },
    ],
    stories: [
      {
        title: { ko: "중복 결제·발급 막기", en: "Blocking duplicate payment and issuance" },
        problem: {
          ko: "같은 요청이 동시에 들어오면 결제나 발급이 두 번 일어날 수 있습니다.",
          en: "Concurrent duplicates could charge or issue twice.",
        },
        fix: {
          ko: "주문 상태와 허용 전이를 먼저 정하고, 유니크 제약·멱등 키·행 잠금·조건부 갱신을 함께 썼습니다.",
          en: "Defined order states and allowed transitions first, then combined unique constraints, idempotency keys, row locks, and conditional updates.",
        },
        result: {
          ko: "동시 요청 20개를 보내는 통합 테스트 4종을 통과했습니다.",
          en: "Four integration tests firing 20 concurrent requests all pass.",
        },
      },
      {
        title: { ko: "외부 호출 실패와 재시작", en: "External failures and restarts" },
        problem: {
          ko: "공급사 호출이 실패하거나 서버가 재시작되면 결제만 되고 발급이 안 된 주문이 남습니다.",
          en: "A failed supplier call or a restart can leave an order paid but not issued.",
        },
        fix: {
          ko: "주문·결제 시도·발급 작업을 따로 저장하고, DB 기반 작업 큐와 스케줄러·워커로 외부 호출을 처리했습니다.",
          en: "Stored orders, payment attempts, and issuance jobs separately, and ran external calls through a DB job queue with a scheduler and workers.",
        },
        result: {
          ko: "재시작 후에도 작업이 이어지고, 남은 실패는 운영자 화면에서 복구할 수 있습니다.",
          en: "Work resumes after restarts, and remaining failures can be recovered from the admin screen.",
        },
      },
    ],
    stack: [
      { area: "Frontend", items: "Next.js", use: { ko: "고객 주문 화면, 운영자 백오피스", en: "Customer ordering, admin back office" } },
      { area: "Backend", items: "Spring Boot, JDK 21", use: { ko: "주문·결제·발급 API, 웹훅, 작업 워커", en: "Order, payment, issuance APIs, webhooks, job workers" } },
      { area: "Data", items: "PostgreSQL, Flyway", use: { ko: "작업 테이블, 멱등 키, SKIP LOCKED, 마이그레이션", en: "Job table, idempotency keys, SKIP LOCKED, migrations" } },
    ],
  },
};
