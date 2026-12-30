"use client";
import type { ReactNode } from "react";
import ratios from "@/data/eggs.json";
import type { Ride } from "@/lib/eggs";
import { picture } from "@/lib/picture";
import { cn } from "@/lib/utils";

type Name = keyof typeof ratios;
const src = (name: Name) => picture(`eggs/${name}.avif`);
type Part = { name: Name; /** Height in px. */ h: number; className?: string; delay?: number };
/** One cut-out, moving in its own way. The outer span holds its place in the row, the picture inside it moves. */
const Piece = ({ name, h, className, move, delay = 0 }: Part & { move?: string }) => <span className={cn("block shrink-0", className)}><img src={src(name)} alt="" width={Math.round(h * ratios[name])} height={h} className={cn("block max-w-none", move)} style={{ animationDelay: `${-delay}s` }} /></span>;
/** A long picture cut into upright strips that rise and fall one after another, so that the body ripples. */
function Ripple({ name, h }: Part) {
  const strips = 28, width = Math.round((h * ratios[name]) / strips) * strips, one = width / strips;
  return <span className="flex shrink-0" style={{ height: h }}>{Array.from({ length: strips }, (_, i) => <span key={i} className="egg-wave block h-full" style={{ width: one + 1, marginRight: -1, backgroundImage: `url(${src(name)})`, backgroundSize: `${width}px ${h}px`, backgroundPosition: `${-i * one}px 0`, animationDelay: `${i * -0.07}s` }} />)}</span>;
}

/** Animals on the move: 30 frames of one hop side by side (scripts/hop.py). `stride` is the ground under one hop as a share of the frame's height, `time` how long the hop takes. */
const runs = { kangaroo: { w: 68, h: 50, stride: 1.858, time: 0.55 }, reindeer: { w: 60, h: 50, stride: 1.4, time: 0.42 }, bunny: { w: 56, h: 49, stride: 1.369, time: 0.42 } };
type Animal = keyof typeof runs;
const Runner = ({ name, delay = 0, className }: { name: Animal; delay?: number; className?: string }) => { const { w, h, time } = runs[name]; return <span className={cn("block shrink-0 overflow-hidden", className)} style={{ width: w, height: h }}><img src={src(name)} alt="" width={w * 30} height={h} className="egg-frames block max-w-none" style={{ animationDuration: `${time}s`, animationDelay: `${-delay * time}s` }} /></span>; };
const paceOf = (name: Animal) => (runs[name].h * runs[name].stride) / runs[name].time;

/** `pace` in px a second, for legs that touch the ground: at any other speed the feet would slide. */
type Scene = { parts: Name[]; draw: ReactNode; pace?: number };
const team = (name: Animal): Scene => ({ parts: [name, "sleigh"], pace: paceOf(name), draw: <><Runner name={name} /><Runner name={name} delay={0.45} className="-ml-3" /><Piece name="sleigh" h={48} move="egg-trot" className="-ml-1" /></> });
const scenes: Record<Exclude<Ride, "christmas">, Scene> = {
  newYear: { parts: ["rocket", "firework-a", "firework-b"], draw: <><Piece name="rocket" h={40} move="egg-trot" className="self-center" /><Piece name="firework-a" h={44} move="egg-bloom" className="ml-3 self-center" /><Piece name="firework-b" h={34} move="egg-bloom" delay={0.6} className="ml-1 self-start" /><Piece name="firework-a" h={28} move="egg-bloom" delay={1.1} className="ml-1" /></> },
  lunarNewYear: { parts: ["dragon", "lantern"], draw: <><Ripple name="dragon" h={50} /><Piece name="lantern" h={40} move="egg-swing" className="ml-3 self-start" /><Piece name="lantern" h={32} move="egg-swing" delay={0.5} className="ml-2 self-start" /></> },
  dragonBoat: { parts: ["dragonboat"], draw: <Piece name="dragonboat" h={50} move="egg-row" /> },
  midAutumn: { parts: ["moon", "lantern"], draw: <><Piece name="moon" h={52} /><Piece name="lantern" h={38} move="egg-swing" className="ml-3 self-start" /><Piece name="lantern" h={30} move="egg-swing" delay={0.5} className="ml-2 self-start" /></> },
  easter: { parts: ["bunny", "eggcart"], pace: paceOf("bunny"), draw: <><Runner name="bunny" /><Piece name="eggcart" h={48} move="egg-trot" className="ml-1" /></> },
  halloween: { parts: ["ghost", "pumpkin", "ghost-robot", "bat"], draw: <><Piece name="ghost" h={46} move="egg-float" /><Piece name="pumpkin" h={30} className="ml-2" /><Piece name="ghost-robot" h={46} move="egg-float" delay={0.7} className="ml-2" /><Piece name="bat" h={24} move="egg-flap" className="ml-3 self-start" /><Piece name="bat" h={17} move="egg-flap" delay={0.13} className="ml-2 self-center" /></> },
};
const sceneOf = (ride: Ride, au?: boolean) => (ride === "christmas" ? team(au ? "kangaroo" : "reindeer") : scenes[ride]);

/** Fetches the pictures of a ride, so that nothing sets off half drawn. Fails when one of them does not arrive. */
export const ready = (ride: Ride, au?: boolean) => Promise.all(sceneOf(ride, au).parts.map((name) => { const img = new Image(); img.src = src(name); return img.decode(); }));

/** One trip across the box it sits in, from right to left. CSS moves it, so that a trip costs the page no layout and no repaint. */
export default function RideAcross({ ride, au, onDone }: { ride: Ride; au?: boolean; onDone: () => void }) {
  const { draw, pace } = sceneOf(ride, au);
  return (
    <div ref={(box) => { if (box && pace) box.style.animationDuration = `${(box.parentElement!.clientWidth + box.offsetWidth * 1.1) / pace}s`; }} onAnimationEnd={(e) => { if (e.target === e.currentTarget) onDone(); }} data-ride={ride} className="egg-ride absolute top-1/2 left-0 -mt-6.5 flex h-13 w-max items-end">
      {draw}
    </div>
  );
}
