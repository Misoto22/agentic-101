"use client";
import { motion } from "motion/react";
import { type ReactNode, useId, useState } from "react";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";
import { useStill } from "@/lib/still";

/** Opens and closes smoothly. The closed part is still in the page, so search engines and readers without scripts get it. */
export function Reveal({ show, hide, small, children }: { show: string; hide: string; small?: boolean; children: ReactNode }) {
  const id = useId(), still = useStill(), [open, setOpen] = useState(false), [free, setFree] = useState(false);
  return (
    <>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => { setFree(false); setOpen(!open); }} className={cn("flex cursor-pointer items-center gap-2 font-medium", small ? "text-link" : "rounded-full bg-accent px-5 py-2.5 text-accent-foreground transition-transform active:scale-97")}>{open ? hide : show}<motion.span aria-hidden initial={false} animate={{ rotate: open ? -90 : 90 }} transition={{ duration: still ? 0 : 0.35 }} className="grid"><Icon name="right" weight="bold" className="size-4" /></motion.span></button>
      <noscript><style>{".reveal-body{height:auto!important;opacity:1!important}"}</style></noscript>
      {/* Clipped only while it moves, so shadows and focus rings are whole once it is open. */}
      <motion.div id={id} inert={!open} initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: still ? 0 : small ? 0.3 : 0.55, ease: [0.16, 1, 0.3, 1] }} onAnimationComplete={() => setFree(open)} className={cn("reveal-body", !(open && free) && "overflow-hidden")}>{children}</motion.div>
    </>
  );
}
