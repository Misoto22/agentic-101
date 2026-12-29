"use client";
import { useState } from "react";
/** The preview image a publisher offers for its own article. Falls back to our illustration. */
export function Cover({ src, fallback }: { src: string | null; fallback: string }) {
  const [bad, setBad] = useState(!src);
  // An image can fail before React attaches onError, so check once on mount as well.
  return <img ref={(el) => { if (el?.complete && !el.naturalWidth && el.currentSrc) setBad(true); }} src={bad ? `/art/${fallback}.webp` : src!} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setBad(true)} className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />;
}
