import type { L10n } from "../i18n/locale";

export type ProjectCategory = "work" | "game";

export type ProjectMetric = { value: string; label: L10n };

export type PortfolioProject = {
  code: string;
  /** URL segment for /projects/:slug. */
  slug: string;
  category: ProjectCategory;
  title: string;
  period: L10n;
  role: L10n;
  /** Headline numbers shown on the list and detail pages. */
  metrics?: ProjectMetric[];
  meta: L10n;
  status: L10n;
  /** One-line pitch used on cards. */
  summary: L10n;
  /** Problem → what I did → result, shown on /projects. */
  problem: L10n;
  work: L10n[];
  result: L10n;
  tags: string[];
  /** Screenshot path under /public. Projects without one render a paper note placeholder. */
  image?: string;
  /** "contain" letterboxes images whose ratio is far from 16:9 (e.g. a wide result card). */
  imageFit?: "cover" | "contain";
  /** Extra screenshots for the detail page. */
  screens?: { src: string; caption: L10n }[];
  url?: string;
  repo?: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    code: "01",
    slug: "wuwa-dev",
    period: { ko: "2025.05 ~ 운영 중", en: "May 2025 – live" },
    role: { ko: "1인 · 기획, 프론트엔드, 서버, 배포·운영", en: "Solo · planning, frontend, servers, ops" },
    metrics: [
      { value: "10,268", label: { ko: "최근 90일 페이지 조회", en: "page views, last 90 days" } },
      { value: "13건", label: { ko: "사용자 요청 반영", en: "user requests shipped" } },
      { value: "4개", label: { ko: "지원 언어 (KO·EN·JA·ZH)", en: "languages (KO·EN·JA·ZH)" } },
    ],
    category: "work",
    title: "WuWa DEV",
    meta: {
      ko: "wuwa.dev · 명조 스펙카드 생성기",
      en: "wuwa.dev · Wuthering Waves spec card generator",
    },
    status: { ko: "운영 중", en: "Live" },
    summary: {
      ko: "공식 API가 없는 게임에서 스크린샷 OCR로 수작업 입력을 자동화한 웹 서비스.",
      en: "A web service that replaces manual data entry with screenshot OCR, for a game with no public API.",
    },
    problem: {
      ko: "명조는 공식 API가 없어서, 유저가 장비 수치를 하나하나 손으로 옮겨 적어야 스펙을 비교할 수 있었습니다.",
      en: "Wuthering Waves has no public API, so players had to type every equipment stat by hand to compare builds.",
    },
    work: [
      {
        ko: "Fastify 게이트웨이, OCR 서버, 카드 렌더링 서버, Redis 캐시를 직접 만들어 Vercel·Railway·Hugging Face Spaces에 나눠 배포",
        en: "Built the Fastify gateway, OCR server, card render server, and Redis cache, deployed across Vercel, Railway, and Hugging Face Spaces",
      },
      {
        ko: "서버 OCR(PaddleOCR)·브라우저 OCR(tesseract.js)·아이콘 매칭을 함께 돌리고, 게임의 허용값 목록과 대조해 틀린 값이 조용히 들어가지 않게 처리",
        en: "Ran server OCR (PaddleOCR), browser OCR (tesseract.js), and icon matching together, checked against the game's allowed values so wrong numbers never slip in silently",
      },
      {
        ko: "React 19 프론트엔드에서 드래그 앤 드롭 장비 편집과 실시간 스탯 재계산, 빌드 점수, 카드 이미지 생성 구현",
        en: "Built drag-and-drop equipment editing, live stat recalculation, build scoring, and card rendering in a React 19 frontend",
      },
    ],
    result: {
      ko: "2026.06 정식 출시 후 직접 운영 중입니다. 최근 90일 페이지 조회 10,268회, 커뮤니티 요청 13건을 업데이트에 반영했습니다.",
      en: "Launched in June 2026 and still operated by me: 10,268 page views in the last 90 days, 13 community requests shipped.",
    },
    tags: ["React", "TypeScript", "Fastify", "PaddleOCR", "Supabase", "Redis"],
    image: "/wuwadev/card.webp",
    imageFit: "contain",
    screens: [
      {
        src: "/wuwadev/editor.webp",
        caption: {
          ko: "편집 화면: 캐릭터·무기·에코를 고르면 능력치와 점수가 바로 다시 계산됩니다",
          en: "Editor: pick character, weapon, and echoes; stats and scores recalculate instantly",
        },
      },
    ],
    url: "https://www.wuwa.dev",
    repo: "https://github.com/S-Series/wuthering",
  },
  {
    code: "02",
    slug: "alpha-media",
    period: { ko: "2026.10 · 약 33시간", en: "Oct 2026 · ~33 hours" },
    role: { ko: "1인 · 기술 과제 (설계·프론트·백엔드)", en: "Solo · take-home (design, frontend, backend)" },
    metrics: [
      { value: "20건", label: { ko: "동시 요청으로 중복 처리 검증", en: "concurrent requests, no duplicates" } },
      { value: "4종", label: { ko: "통합 테스트 통과", en: "integration tests passing" } },
      { value: "33h", label: { ko: "설계부터 배포까지", en: "from design to deploy" } },
    ],
    category: "work",
    title: "Alpha Media",
    meta: {
      ko: "여행 eSIM 주문·결제·발급 + 운영자 백오피스",
      en: "Travel eSIM ordering, payment, fulfillment + admin back office",
    },
    status: { ko: "라이브 데모 · 채용 과제", en: "Live demo · Hiring assignment" },
    summary: {
      ko: "주문부터 결제, 발급, 환불까지 상태가 꼬이지 않는 주문 시스템과 운영자 복구 화면.",
      en: "An order system that keeps payment, issuance, and refunds consistent, with admin recovery tools.",
    },
    problem: {
      ko: "결제는 됐는데 발급이 안 된 주문, 브라우저를 닫은 사용자, 동시에 들어온 중복 요청처럼 실제 운영에서 생기는 상태 불일치를 다뤄야 했습니다.",
      en: "Real operations produce paid-but-not-issued orders, users who close the tab mid-payment, and duplicate concurrent requests. The system had to stay consistent through all of them.",
    },
    work: [
      {
        ko: "주문 상태와 허용 전이를 먼저 설계하고, 업무를 DB 작업 테이블과 스케줄러·워커로 처리해 서버 재시작 후에도 이어지게 구성",
        en: "Designed order states and allowed transitions first, then processed work through a DB job table with scheduler and workers so it resumes after restarts",
      },
      {
        ko: "유니크 제약·멱등키, 행 잠금, 조건부 갱신을 함께 써서 중복 결제·발급 차단",
        en: "Blocked duplicate payment and issuance with unique keys and idempotency, row locks, and conditional updates",
      },
      {
        ko: "Gateway로 고객·관리자 API와 PG·공급사 웹훅 진입점을 분리하고, 운영자용 실패 복구·환불 화면 구현",
        en: "Split customer/admin APIs and PG/supplier webhooks behind a gateway, and built admin screens for failure recovery and refunds",
      },
    ],
    result: {
      ko: "Vercel·Render·Neon에 배포해 실제 접속 가능한 데모로 제출. 동시 요청 테스트로 중복 처리 방지를 검증했습니다.",
      en: "Shipped as a working demo on Vercel, Render, and Neon, with concurrency tests proving duplicates are blocked.",
    },
    tags: ["Next.js", "Spring Boot", "PostgreSQL", "Flyway", "Back office"],
    url: "https://alpha-media-mauve.vercel.app/",
    repo: "https://github.com/S-Series/alpha-media",
  },
  {
    code: "03",
    slug: "remind",
    period: { ko: "개인 · 장기 진행", en: "Personal · long-running" },
    role: { ko: "1인 · 게임·툴 개발", en: "Solo · game and tool dev" },
    category: "game",
    title: "ReMind",
    meta: {
      ko: "리듬게임 · Unity · 자체 채보 에디터",
      en: "Rhythm game · Unity · in-house chart editor",
    },
    status: { ko: "개발 중", en: "In development" },
    summary: {
      ko: "게임과 채보 에디터가 하나의 채보 코어를 공유하는 리듬게임.",
      en: "A rhythm game whose gameplay and chart editor share one chart core.",
    },
    problem: {
      ko: "게임과 에디터가 채보 규칙을 따로 가지면 에디터에서 만든 채보가 게임에서 다르게 동작합니다.",
      en: "If the game and the editor each own their chart rules, charts made in the editor behave differently in play.",
    },
    work: [
      {
        ko: "채보 코어·노트 규칙을 공용 어셈블리로 분리해 게임과 에디터가 같은 규칙을 쓰도록 구성",
        en: "Split chart core and note rules into shared assemblies used by both game and editor",
      },
      {
        ko: "EditMode 테스트 600여 개로 채보 규칙과 연출 연결을 검증",
        en: "Guarded chart rules and effect wiring with 600+ EditMode tests",
      },
    ],
    result: {
      ko: "프로토타입부터 이어 온 장기 프로젝트로, 현재 Unity 6에서 개발 중입니다.",
      en: "A long-running project grown from earlier prototypes, now in development on Unity 6.",
    },
    tags: ["Unity", "C#", "Tooling", "Testing"],
    repo: "https://github.com/S-Series/remind",
  },
  {
    code: "04",
    slug: "rotline",
    period: { ko: "개인 · 진행 중", en: "Personal · ongoing" },
    role: { ko: "1인 · 게임 개발", en: "Solo · game dev" },
    category: "game",
    title: "Rotline",
    meta: {
      ko: "탑다운 로그라이트 · Unity URP 2D",
      en: "Top-down roguelite · Unity URP 2D",
    },
    status: { ko: "개발 중", en: "In development" },
    summary: {
      ko: "생존 런, 원정 모드, 영구 강화를 갖춘 오프라인 로그라이트.",
      en: "An offline roguelite with survival runs, an expedition mode, and permanent upgrades.",
    },
    problem: {
      ko: "아이템·전투 모듈이 늘어날수록 손으로 플레이해서는 회귀를 잡기 어려워졌습니다.",
      en: "As items and combat modules grew, manual playtesting stopped catching regressions.",
    },
    work: [
      {
        ko: "전투를 모듈 단위로 설계하고, batch-mode Play Mode 자동 검사로 전투·아이템·저장 규칙을 확인",
        en: "Built combat as modules and verified combat, items, and saves with batch-mode Play Mode checks",
      },
    ],
    result: {
      ko: "개발 중입니다.",
      en: "In development.",
    },
    tags: ["Unity", "C#", "Gameplay", "Automated checks"],
    repo: "https://github.com/S-Series/Rotline",
  },
];

export const findProject = (slug: string) => portfolioProjects.find((project) => project.slug === slug);

export const contactEmail = "sseries.dev@gmail.com";

/**
 * Public contact routes, listed in order on Home and Contact.
 * Add X, Discord, LinkedIn, etc. here once the real handles are decided.
 */
export const socialLinks = [
  { label: "Email", handle: contactEmail, url: `mailto:${contactEmail}` },
  { label: "GitHub", handle: "S-Series", url: "https://github.com/S-Series" },
];
