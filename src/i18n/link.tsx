"use client";
import { type ComponentProps, useState } from "react";
import { Link as Base } from "./routes";

/**
 * A page is fetched when the reader points at its link, not when the link scrolls into view.
 * The map alone links to every lesson, and fetching them all cost visitors several megabytes.
 */
export function Link({ prefetch, onPointerEnter, onTouchStart, onFocus, ...rest }: ComponentProps<typeof Base>) {
  const [wanted, setWanted] = useState(false), want = () => setWanted(true);
  return <Base {...rest} prefetch={prefetch ?? (wanted ? null : false)} onPointerEnter={(e) => { want(); onPointerEnter?.(e); }} onTouchStart={(e) => { want(); onTouchStart?.(e); }} onFocus={(e) => { want(); onFocus?.(e); }} />;
}
