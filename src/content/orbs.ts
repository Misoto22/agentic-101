import type { IconName } from "@/components/icons";
import type { Text } from "./types";
import type { paths } from "./paths";

/** Two things steer a career: what a person can do, and what they care about. Colours are the --orb-* tokens. */
export const orbs = [
  { id: "engineering", side: "can", icon: "code", label: { en: "Engineering", zh: "工程能力" } },
  { id: "ai", side: "can", icon: "brain", label: { en: "Knowing AI", zh: "懂 AI" } },
  { id: "data", side: "can", icon: "database", label: { en: "Data", zh: "数据能力" } },
  { id: "systems", side: "can", icon: "server", label: { en: "Operations", zh: "系统运维" } },
  { id: "words", side: "can", icon: "message", label: { en: "Explaining", zh: "沟通表达" } },
  { id: "beauty", side: "love", icon: "sparkle", label: { en: "Beauty", zh: "审美" } },
  { id: "making", side: "love", icon: "hammer", label: { en: "Making", zh: "做出东西" } },
  { id: "automation", side: "love", icon: "robot", label: { en: "Automating", zh: "自动化" } },
  { id: "people", side: "love", icon: "team", label: { en: "People", zh: "理解人" } },
  { id: "rigour", side: "love", icon: "search", label: { en: "Rigour", zh: "较真" } },
] as const satisfies { id: string; side: "can" | "love"; icon: IconName; label: Text }[];
export type OrbId = (typeof orbs)[number]["id"];

/** What each path is made of, most important first. */
export const recipes: { id: (typeof paths)[number]["id"]; made: OrbId[]; why: Text }[] = [
  { id: "software", made: ["engineering", "automation", "ai", "making"], why: { en: "You like handing work to machines, and you can build the machine. An agent is exactly that.", zh: "你喜欢用自动化代替重复工作，也有能力构建这样的系统。Agent 工程与此高度契合。" } },
  { id: "product", made: ["people", "making", "ai", "words"], why: { en: "You notice what people need and want to see it exist. Knowing AI tells you what can really be built.", zh: "你善于发现用户需求，并希望将其实现。了解 AI，有助于判断哪些想法可行。" } },
  { id: "platform", made: ["systems", "engineering", "automation", "ai"], why: { en: "You feel at ease when things keep running. Agents that work for hours need someone like that.", zh: "你重视系统的稳定运行。持续工作数小时的 agent，需要这样的工程师来保障。" } },
  { id: "quality", made: ["rigour", "ai", "engineering", "words"], why: { en: "You cannot let “looks fine” pass. Evals turn that habit into a job.", zh: "你不满足于“看着没问题”，习惯用证据验证结果。评测工作正需要这种习惯。" } },
  { id: "data", made: ["data", "rigour", "ai", "engineering"], why: { en: "You ask where a number came from. An agent that answers from documents depends on that question.", zh: "看到一个数字，你会先核实它的来源。Agent 依据资料回答问题时，同样需要可靠的来源。" } },
  { id: "design", made: ["beauty", "engineering", "making", "ai"], why: { en: "You care how a thing looks and feels, and you can make it work too.", zh: "你在意产品是否美观、易用，并且能够亲自把它实现出来。" } },
];
