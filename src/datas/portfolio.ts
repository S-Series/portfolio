export type PortfolioProject = {
  code: string;
  title: string;
  meta: string;
  summary: string;
  status: string;
  tags: string[];
  /** Screenshot path under /public. Projects without one render a paper note placeholder. */
  image?: string;
  url?: string;
  repo?: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    code: "01",
    title: "WuWa DEV",
    meta: "wuwa.dev / Wuthering Waves spec card generator",
    summary:
      "Wuthering Waves has no public API, so this service reads stats straight from equipment screenshots. An OCR pipeline extracts and normalizes the text, maps it to game data, recalculates final stats, and renders a shareable spec card.",
    status: "Live",
    tags: ["React", "TypeScript", "Node.js", "OCR", "Firebase"],
    image: "/wuwadev/preview.webp",
    url: "https://www.wuwa.dev",
    repo: "https://github.com/S-Series/wuthering",
  },
  {
    code: "02",
    title: "Alpha Media",
    meta: "Travel eSIM ordering / payment and fulfillment flow",
    summary:
      "An eSIM store covering order, mock payment, issuance, and installation tracking, plus admin recovery tools. Duplicate processing is blocked with unique keys, row locks, and conditional updates, and verified with concurrent request tests.",
    status: "Live demo",
    tags: ["Next.js", "Spring", "PostgreSQL", "Gateway"],
    url: "https://alpha-media-mauve.vercel.app/",
    repo: "https://github.com/S-Series/alpha-media",
  },
  {
    code: "03",
    title: "ReMind",
    meta: "Rhythm game / Unity / in-game chart editor",
    summary:
      "A rhythm game built alongside its own chart editor, sharing one chart core between gameplay and authoring. A long-running project that grew out of earlier prototypes, with an EditMode test suite guarding the chart rules.",
    status: "In development",
    tags: ["Unity", "C#", "Game Tools", "Testing"],
    repo: "https://github.com/S-Series/remind",
  },
  {
    code: "04",
    title: "Rotline",
    meta: "Top-down roguelite survival / Unity URP 2D",
    summary:
      "An offline top-down roguelite with survival runs, an expedition mode, permanent upgrades, and a modular combat system. Gameplay rules are checked by batch-mode Play Mode checks instead of manual playtests alone.",
    status: "In development",
    tags: ["Unity", "C#", "Gameplay", "Systems"],
    repo: "https://github.com/S-Series/Rotline",
  },
];

/**
 * Public profile links. Add Discord, X, email, etc. here once the real handles are decided;
 * every section that lists contact routes reads from this array.
 */
export const socialLinks = [
  { label: "GitHub", handle: "S-Series", url: "https://github.com/S-Series" },
];
