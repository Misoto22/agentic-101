"use client";
import { useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Burst } from "@/components/burst";
import { festival, onHatch, regionOf, type Ride } from "@/lib/eggs";
import { cn } from "@/lib/utils";
import type RideAcross from "./rides";

/** Marks this visit as having had this ride. True when it had it already, or when nothing can be stored. */
const seen = (ride: Ride) => { const key = `egg-${ride}`; try { if (sessionStorage.getItem(key)) return true; sessionStorage.setItem(key, "1"); return false; } catch { return true; } };
const region = () => regionOf(Intl.DateTimeFormat().resolvedOptions().timeZone);

/**
 * What crosses the header bar on a festival, behind its words so that every link stays readable and clickable.
 * It comes by itself once a visit. The pictures are only downloaded when one is needed.
 */
export function RideTrack() {
  const still = useReducedMotion(), locale = useLocale(), [now, setNow] = useState<{ Across: typeof RideAcross; ride: Ride; key: number } | null>(null);
  useEffect(() => {
    if (still) return;
    let on = true;
    const go = (ride: Ride) => void import("./rides").then(async (m) => { await m.ready(ride, region() === "au"); if (on) setNow({ Across: m.default, ride, key: Date.now() }); }).catch(() => {});
    const stop = onHatch((egg) => { if (egg !== "loop") go(egg); }), due = festival(new Date(), region(), locale);
    const wait = due && setTimeout(() => { if (document.visibilityState === "visible" && !seen(due)) go(due); }, 3000);
    return () => { on = false; stop(); clearTimeout(wait); };
  }, [still, locale]);
  return now && !still ? <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden max-md:-mx-4 md:rounded-full"><now.Across key={now.key} ride={now.ride} roos={region() === "au"} onDone={() => setNow(null)} /></div> : null;
}
/** Laid over the site mark. The dot leaves its place and runs the loop a few times. */
export function LoopRun() {
  const still = useReducedMotion(), [run, setRun] = useState(0), timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => { const stop = onHatch((egg) => { if (egg !== "loop") return; setRun((n) => n + 1); clearTimeout(timer.current); timer.current = setTimeout(() => setRun(0), 2700); }); return () => { stop(); clearTimeout(timer.current); }; }, []);
  if (!run || still) return null;
  return (
    <span key={run} aria-hidden className="absolute inset-0"><svg viewBox="0 0 64 64" fill="none" className="size-full">
      <rect width="64" height="64" rx="18" fill="#2f6fe4" /><path id="egg-loop" d="M50.5 32C57 38 56.5 43.5 49 45.2 39.5 47.4 24 44.5 14.5 38.8 7.5 34.6 7 29.8 13.5 28.2 24 25.5 42 26 50.5 32Z" stroke="#ffc53d" strokeWidth="4.5" />
      <path d="M18.5 49.5 32 15.5 45.5 49.5" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d="M49 45.200C39.5 47.4 24 44.5 14.5 38.8" stroke="#ffc53d" strokeWidth="4.5" />
      <circle r="5.5" fill="#ff6b4a"><animateMotion dur="0.5s" repeatCount="5" fill="freeze"><mpath href="#egg-loop" /></animateMotion></circle>
    </svg><Burst /></span>
  );
}
/** The one line an egg may say. */
export function EggNote() {
  const t = useTranslations("eggs"), still = useReducedMotion(), [said, setSaid] = useState<"" | "loop" | "parked">(""), [on, setOn] = useState(false), timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => { const stop = onHatch((egg) => { if (egg !== "loop" && !still) return; setSaid(egg === "loop" ? "loop" : "parked"); setOn(true); clearTimeout(timer.current); timer.current = setTimeout(() => setOn(false), 5000); }); return () => { stop(); clearTimeout(timer.current); }; }, [still]);
  return <p role="status" className={cn("pointer-events-none fixed bottom-8 left-1/2 z-50 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-3xl bg-foreground px-5 py-2.5 text-center text-sm font-medium text-background shadow-(--menu-shadow) transition-[opacity,transform] duration-300", !on && "translate-y-2 opacity-0")}>{said && t(said)}</p>;
}
