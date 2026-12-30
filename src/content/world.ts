/** The course as a game world. Positions are in world pixels; buildings are in percent of their island's picture. */
export type Spot = { slug: string; x: number; y: number; w: number };
export type Place = { id: string; model: string; x: number; y: number; w: number; /** On a phone the journey runs downwards. */ tall: [x: number, y: number, w: number] };
export const worldSize = { wide: [3180, 1660], tall: [1240, 4000] } as const;

export const islands: (Place & { spots: Spot[] })[] = [
  { id: "basics", model: "isle-basics", x: 460, y: 1120, w: 700, tall: [380, 450, 700], spots: [
    { slug: "frontend-backend", x: 27, y: 33, w: 30 }, { slug: "command-line", x: 58, y: 24, w: 22 }, { slug: "api-and-sdk", x: 76, y: 41, w: 24 }, { slug: "code-to-production", x: 48, y: 53, w: 29 }] },
  { id: "words", model: "isle-words", x: 793, y: 420, w: 700, tall: [860, 1040, 700], spots: [
    { slug: "model-vs-harness", x: 25, y: 38, w: 27 }, { slug: "how-a-model-works", x: 47, y: 55, w: 25 }, { slug: "model-capabilities", x: 73, y: 45, w: 27 }] },
  { id: "inside", model: "isle-inside", x: 1598, y: 815, w: 940, tall: [600, 1770, 1040], spots: [
    { slug: "anatomy-of-a-harness", x: 19, y: 34, w: 17 }, { slug: "prompting", x: 35, y: 23, w: 14 }, { slug: "agent-loop", x: 53, y: 28, w: 23 }, { slug: "tool-calling", x: 76, y: 28, w: 17 },
    { slug: "context-window", x: 84, y: 45, w: 15 }, { slug: "memory", x: 65, y: 49, w: 14 }, { slug: "forgetting", x: 46, y: 47, w: 14 }, { slug: "permissions", x: 30, y: 56, w: 18 }] },
  { id: "extend", model: "isle-extend", x: 2369, y: 400, w: 780, tall: [440, 2500, 780], spots: [
    { slug: "mcp", x: 23, y: 44, w: 27 }, { slug: "skills", x: 45, y: 27, w: 21 }, { slug: "rag", x: 69, y: 27, w: 17 }, { slug: "browser-and-computer-use", x: 77, y: 50, w: 18 }, { slug: "subagents", x: 50, y: 56, w: 24 }] },
  { id: "trust", model: "isle-trust", x: 2737, y: 1000, w: 680, tall: [870, 3080, 690], spots: [
    { slug: "delegate-and-verify", x: 20, y: 44, w: 20 }, { slug: "evals", x: 37, y: 27, w: 22 }, { slug: "observability", x: 58, y: 23, w: 15 }, { slug: "fine-tuning", x: 79, y: 36, w: 20 }, { slug: "cost-and-latency", x: 65, y: 57, w: 22 }, { slug: "long-running", x: 40, y: 58, w: 25 }] },
  { id: "real", model: "isle-real", x: 2070, y: 1335, w: 610, tall: [400, 3650, 680], spots: [
    { slug: "claude-code-dissected", x: 25, y: 41, w: 26 }, { slug: "cloud-and-local", x: 47, y: 25, w: 24 }, { slug: "choosing-tools", x: 73, y: 34, w: 23 }, { slug: "build-your-own", x: 57, y: 57, w: 30 }] },
];
/** The other pages of the site, on small islands around the course. */
export const outposts: Place[] = [
  { id: "history", model: "history", x: 218, y: 545, w: 290, tall: [1010, 450, 330] }, { id: "paths", model: "paths", x: 1104, y: 1390, w: 280, tall: [210, 1030, 320] },
  { id: "insights", model: "insights", x: 1330, y: 320, w: 290, tall: [1010, 2480, 330] }, { id: "reading", model: "reading", x: 2978, y: 520, w: 280, tall: [200, 3080, 320] }, { id: "tools", model: "tools", x: 2691, y: 1440, w: 270, tall: [980, 3660, 330] },
];
