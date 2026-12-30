"use client";
import { useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";
/**
 * A mark that slides to the child of its parent that carries `data-on`. It measures inside the parent only, so the page
 * can jump to the top without moving it, which shared layout animations get wrong in a sticky bar. The parent is `relative`.
 */
export function Glide({ on, className }: { /** Changes whenever another child is marked. */ on?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null), shown = useRef(false);
  useLayoutEffect(() => {
    const el = ref.current!, box = el.parentElement!;
    const place = () => {
      const to = box.querySelector<HTMLElement>("[data-on]"); if (!to?.offsetHeight) { el.style.opacity = "0"; shown.current = false; return; }
      if (!shown.current) el.style.transition = "none"; // Appears in place the first time.
      Object.assign(el.style, { left: `${to.offsetLeft}px`, top: `${to.offsetTop}px`, width: `${to.offsetWidth}px`, height: `${to.offsetHeight}px`, opacity: "1" });
      if (!shown.current) { void el.offsetWidth; el.style.transition = ""; shown.current = true; }
    };
    place(); const watch = new ResizeObserver(place); for (const x of [box, ...box.children]) if (x !== el) watch.observe(x); // Rows can trade height while the box keeps its own.
    return () => watch.disconnect();
  }, [on]);
  return <span ref={ref} aria-hidden className={cn("pointer-events-none absolute opacity-0 transition-[left,top,width,height] duration-300 ease-out motion-reduce:transition-none", className)} />;
}
