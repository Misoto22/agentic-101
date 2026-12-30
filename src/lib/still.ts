import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
const watch = (on: () => void) => { const m = matchMedia(query); m.addEventListener("change", on); return () => m.removeEventListener("change", on); };
/**
 * True when the reader asks for less motion. The server cannot know that, so the first render says no, like the page
 * it takes over, and React renders again right after. Motion's own hook answers at once, and the two pages then differ.
 */
export const useStill = () => useSyncExternalStore(watch, () => matchMedia(query).matches, () => false);
