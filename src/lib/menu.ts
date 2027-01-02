import type { IconName } from "@/components/icons";

/** Every page of the site, sorted by what the reader wants to do. The menu at the top and the footer both read this list; the names are in nav in messages/ui.ts. */
export const menu = [
  { id: "study", pages: ["learn", "glossary", "reading", "history"] },
  { id: "work", pages: ["paths", "interview", "insights"] },
  { id: "use", pages: ["tools", "skills", "agents"] },
] as const;
export type MenuGroup = (typeof menu)[number];
export type MenuPage = MenuGroup["pages"][number];
/** The icon of each page, the same in the menu, the footer and the search. */
export const looks: Record<MenuPage, { icon: IconName; tone: string }> = {
  learn: { icon: "map", tone: "text-model" }, glossary: { icon: "text", tone: "text-human" }, reading: { icon: "books", tone: "text-data" }, history: { icon: "hourglass", tone: "text-harness" },
  paths: { icon: "compass", tone: "text-harness" }, interview: { icon: "chats", tone: "text-tool" }, insights: { icon: "chart", tone: "text-model" },
  tools: { icon: "tool", tone: "text-tool" }, skills: { icon: "puzzle", tone: "text-human" }, agents: { icon: "robot", tone: "text-model" },
};
