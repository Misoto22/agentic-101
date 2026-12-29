"use client";
import { useCallback, useSyncExternalStore } from "react";
const KEY = "atlas-done", EVENT = "atlas-progress";
const read = () => { try { return localStorage.getItem(KEY) ?? "[]"; } catch { return "[]"; } };
const subscribe = (f: () => void) => { addEventListener("storage", f); addEventListener(EVENT, f); return () => { removeEventListener("storage", f); removeEventListener(EVENT, f); }; };
/** Finished lessons, kept only in this browser. */
export function useProgress() {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  let done: string[] = []; try { done = JSON.parse(raw); } catch { /* unreadable value: start empty */ }
  const toggle = useCallback((slug: string) => {
    let now: string[] = []; try { now = JSON.parse(read()); } catch { /* same */ }
    try { localStorage.setItem(KEY, JSON.stringify(now.includes(slug) ? now.filter((s) => s !== slug) : [...now, slug])); } catch { /* storage blocked */ }
    dispatchEvent(new Event(EVENT));
  }, []);
  return { done, toggle };
}
