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
  { id: "making", side: "love", icon: "hammer", label: { en: "Making", zh: "动手做东西" } },
  { id: "automation", side: "love", icon: "robot", label: { en: "Automating", zh: "自动化" } },
  { id: "people", side: "love", icon: "team", label: { en: "People", zh: "理解人" } },
  { id: "rigour", side: "love", icon: "search", label: { en: "Rigour", zh: "较真" } },
] as const satisfies { id: string; side: "can" | "love"; icon: IconName; label: Text }[];
export type OrbId = (typeof orbs)[number]["id"];

/** What each path is made of, most important first. */
export const recipes: { id: (typeof paths)[number]["id"]; made: OrbId[]; why: Text }[] = [
  { id: "software", made: ["engineering", "automation", "ai", "making"], why: { en: "You like handing work to machines, and you can build the machine. An agent is exactly that.", zh: "你喜欢把重复的活交给机器，也有能力把这台机器造出来。Agent 正是这样的机器。" } },
  { id: "product", made: ["people", "making", "ai", "words"], why: { en: "You notice what people need and want to see it exist. Knowing AI tells you what can really be built.", zh: "你看得出用户需要什么，也想把它做出来。懂 AI，就能判断哪些想法真的做得成。" } },
  { id: "platform", made: ["systems", "engineering", "automation", "ai"], why: { en: "You feel at ease when things keep running. Agents that work for hours need someone like that.", zh: "系统稳定运行，你才安心。一干就是几小时的 agent，正需要你这样的人来保障。" } },
  { id: "quality", made: ["rigour", "ai", "engineering", "words"], why: { en: "You cannot let “looks fine” pass. Evals turn that habit into a job.", zh: "“看着没问题”说服不了你，你要看证据。评测就是把这个习惯变成一份工作。" } },
  { id: "data", made: ["data", "rigour", "ai", "engineering"], why: { en: "You ask where a number came from. An agent that answers from documents depends on that question.", zh: "看到一个数字，你会先问它从哪里来。依据资料回答问题的 agent，最需要有人这样追问。" } },
  { id: "design", made: ["beauty", "engineering", "making", "ai"], why: { en: "You care how a thing looks and feels, and you can make it work too.", zh: "你在意一样东西好不好看、好不好用，还能亲手把它做出来。" } },
];
