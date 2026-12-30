"use client";
import { useSyncExternalStore } from "react";
const KEY = "atlas-outline", EVENT = "atlas-outline", ROOMY = "(min-width: 94rem)";
type Choice = "open" | "closed";
let chosen: Choice | undefined; // Also holds the choice where storage is blocked.
const read = (): Choice | undefined => { try { const x = localStorage.getItem(KEY); if (x === "open" || x === "closed") return x; } catch { /* storage blocked */ } return chosen; };
const subscribe = (f: () => void) => { const m = matchMedia(ROOMY); m.addEventListener("change", f); addEventListener("storage", f); addEventListener(EVENT, f); return () => { m.removeEventListener("change", f); removeEventListener("storage", f); removeEventListener(EVENT, f); }; };
/** Whether the course contents stay beside the lesson. Until the reader chooses, they do where the lesson keeps its full width (see `.course-frame`). */
export function useOutline() {
  const choice = useSyncExternalStore(subscribe, read, () => undefined), open = useSyncExternalStore(subscribe, () => (read() ?? (matchMedia(ROOMY).matches ? "open" : "closed")) === "open", () => true);
  const toggle = () => { chosen = open ? "closed" : "open"; try { localStorage.setItem(KEY, chosen); } catch { /* storage blocked */ } dispatchEvent(new Event(EVENT)); };
  return { choice, open, toggle };
}
