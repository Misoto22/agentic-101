"use client";
import { useState } from "react";
import { picture } from "@/lib/picture";
import { cn } from "@/lib/utils";
/** `plain` and `made` are files in public/pictures. */
type Shot = { id: string; name: string; plain: string; made: string; width: number; height: number };
/** Two real screenshots on top of each other. The reader drags the line, or moves it with the arrow keys. */
export function Slider({ shots, plain, made, label }: { shots: Shot[]; plain: string; made: string; label: string }) {
  const [at, setAt] = useState(50), [id, setId] = useState(shots[0].id), s = shots.find((x) => x.id === id)!, tall = s.height > s.width, img = "block size-full object-cover object-top";
  return (
    <div>
      <div role="group" aria-label={label} className="mb-4 flex w-fit gap-1 rounded-full bg-surface-secondary p-1">{shots.map((x) => <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)} className={cn("cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium", x.id === id ? "bg-foreground text-background" : "text-muted hover:text-foreground")}>{x.name}</button>)}</div>
      <div className="rounded-panel bg-plate-4 p-3 sm:p-6">
        <div style={{ aspectRatio: `${s.width}/${s.height}` }} className={cn("relative mx-auto overflow-hidden rounded-2xl shadow-lg select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-plate-ink", tall && "max-w-sm")}>
          {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
          <img src={picture(s.made)} alt={`${made}: ${s.name}`} className={img} loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
          <img src={picture(s.plain)} alt={`${plain}: ${s.name}`} className={cn(img, "absolute inset-0")} style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }} loading="lazy" />
          <span aria-hidden className={cn("absolute bottom-3 left-3 rounded-full bg-black/80 px-3 py-1 text-sm font-medium text-white transition-opacity", at < 22 && "opacity-0")}>{plain}</span>
          <span aria-hidden className={cn("absolute right-3 bottom-3 rounded-full bg-black/80 px-3 py-1 text-sm font-medium text-white transition-opacity", at > 78 && "opacity-0")}>{made}</span>
          <span aria-hidden style={{ left: `${at}%` }} className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow"><span className="absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-white text-lg font-bold text-black shadow-lg">↔</span></span>
          <input type="range" min={0} max={100} value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label={label} className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0" />
        </div>
      </div>
    </div>
  );
}
