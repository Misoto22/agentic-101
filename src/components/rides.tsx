"use client";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import type { Ride } from "@/lib/eggs";

/** A small deer at a gallop, facing left. `lead` has the red nose. */
function Deer({ x, lead }: { x: number; lead?: boolean }) {
  return (
    <g transform={`translate(${x} 0)`}><g className="egg-trot" style={{ animationDelay: lead ? "0s" : "-0.2s" }}>
      <g stroke="#8a5a33" strokeWidth="2.4" strokeLinecap="round" fill="none"><path className="egg-leg" d="M14 27 8 34" /><path className="egg-leg egg-leg-2" d="M17 27 18 35" /><path className="egg-leg egg-leg-2" d="M29 27 25 35" /><path className="egg-leg" d="M31 26 38 33" /></g>
      <ellipse cx="23" cy="23" rx="11" ry="6" fill="#b27a48" /><path d="M12 24 7 13 13 11 20 19Z" fill="#b27a48" /><path d="M33 20q4-2 4-5" stroke="#f4e3cf" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <ellipse cx="7" cy="12.5" rx="6" ry="4" fill="#b27a48" transform="rotate(-14 7 12.5)" /><circle cx="6.5" cy="11.5" r="1" fill="#2a1a0e" />
      <path d="M10 9C9 5 11 3 10 1M10 5 6 2M12 9C14 6 17 6 18 3M14.5 6.5 14 3" stroke="#8a5a33" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <circle cx="1.5" cy="14" r={lead ? 2.4 : 1.5} fill={lead ? "#ff4b3a" : "#2a1a0e"} /><path d="M15 17.5 18 28" stroke="#e5383b" strokeWidth="2" />
    </g></g>
  );
}
/** In Australia kangaroos pull the sleigh, as in the old Christmas song. */
function Roo({ x, lead }: { x: number; lead?: boolean }) {
  return (
    <g transform={`translate(${x} 0)`}><g className="egg-hop" style={{ animationDelay: lead ? "0s" : "-0.25s" }}>
      <path d="M27 27Q35 38 47 35 40 33 33 22Z" fill="#b8693a" stroke="#b8693a" strokeWidth="2" strokeLinejoin="round" /><path d="M13 10Q15 14 14 20 14 32 24 33 35 32 32 22 28 14 19 9Z" fill="#c97a48" /><path d="M14.5 17Q14 29 21 31 21 22 14.5 17Z" fill="#f3dcc2" />
      <ellipse cx="27" cy="27" rx="6" ry="6.5" fill="#b8693a" /><path d="M26 31 20 38H11" stroke="#a0562c" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M16 18 9 20 7 23" stroke="#a0562c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M13 5Q10-3 13-5 17-3 16 5ZM17 5Q18-3 22-4 23 1 19 7Z" fill="#c97a48" /><path d="M14 3Q12.5-1 13.3-3 15-1 15 3Z" fill="#ffb9b0" /><path d="M2 10Q8 3 15 3 21 4 20 10 17 14 10 13.5 4 14 2 10Z" fill="#c97a48" /><circle cx="12" cy="7.5" r="1.2" fill="#2a1a0e" /><circle cx="3" cy="10" r={lead ? 2.4 : 1.6} fill={lead ? "#ff4b3a" : "#2a1a0e"} /><path d="M13 14 21 12" stroke="#e5383b" strokeWidth="2.6" strokeLinecap="round" />
    </g></g>
  );
}
/** The driver of most rides. `children` is what it wears. */
const Robot = ({ x, y, children }: { x: number; y: number; children?: ReactNode }) => <g transform={`translate(${x} ${y})`}><rect width="17" height="13" rx="4.5" fill="#f5f7fb" stroke="#9aa6bb" /><rect x="2.5" y="3" width="11" height="6" rx="3" fill="#22304d" /><circle cx="5.5" cy="6" r="1.2" fill="#7fe3ff" /><circle cx="10.5" cy="6" r="1.2" fill="#7fe3ff" />{children}</g>;
const Badge = ({ x, y }: { x: number; y: number }) => <g transform={`translate(${x} ${y}) scale(.16)`}><rect width="64" height="64" rx="18" fill="#2f6fe4" /><path d="M50 32C57 38 56 43 49 45 39 47 24 44 14 39" stroke="#ffc53d" strokeWidth="5" strokeLinecap="round" fill="none" /><path d="M18 50 32 15 46 50" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" /></g>;
const Sparks = ({ x, colors = ["#2f6fe4", "#ffc53d", "#ff6b4a", "#2fa46a", "#8b6cf0", "#ffc53d"] }: { x: number; colors?: string[] }) => <>{colors.map((c, i) => <circle key={i} className="egg-spark" cx={x + i * 9} cy={18 + ((i * 7) % 15)} r={2.2 - i * 0.2} fill={c} style={{ animationDelay: `${i * -0.23}s` }} />)}</>;
const Lantern = ({ x, y }: { x: number; y: number }) => <g transform={`translate(${x} ${y})`}><g className="egg-swing"><path d="M0-6V0M0 11v5" stroke="#e0a526" strokeWidth="1.4" /><ellipse cx="0" cy="5.5" rx="7" ry="5.5" fill="#e5383b" /><path d="M-3 .7Q-5 5.5-3 10.3M3 .7Q5 5.5 3 10.3" stroke="#ff8a70" strokeWidth=".9" fill="none" /><rect x="-3" y="-1" width="6" height="2" rx="1" fill="#ffc53d" /><rect x="-3" y="10" width="6" height="2" rx="1" fill="#ffc53d" /></g></g>;

const Sleigh = ({ roos }: { roos?: boolean }) => (
  <><path d="M16 20C40 27 70 18 112 25" stroke="#e5383b" strokeWidth="1.4" fill="none" />{roos ? <><Roo x={0} lead /><Roo x={50} /></> : <><Deer x={0} lead /><Deer x={48} /></>}
    <rect x="138" y="9" width="13" height="13" rx="2" fill="#2fa46a" /><path d="M144.5 9v13M138 15h13" stroke="#ffe9a8" strokeWidth="2" /><rect x="149" y="13" width="11" height="10" rx="2" fill="#8b6cf0" /><path d="M154.5 13v10" stroke="#ffe9a8" strokeWidth="2" />
    <Robot x={119} y={10}><path d="M.5.5C2-7 12-9 20-4L16.5.5Z" fill="#e5383b" /><circle cx="21" cy="-3" r="2.4" fill="#fff" stroke="#c9d1de" strokeWidth=".6" /><rect x="-1" y="-1" width="19" height="3.6" rx="1.8" fill="#fff" stroke="#c9d1de" strokeWidth=".6" /></Robot>
    <path d="M112 20C113 31 119 35 128 35H155C164 35 168 27 167 13 160 14 160 22 153 22H121C117 22 116 20 112 20Z" fill="#d62f35" /><path d="M121 22H153C160 22 160 14 167 13" stroke="#ffc53d" strokeWidth="2" strokeLinecap="round" fill="none" /><path d="M107 34C108 41 114 41 120 41H164M126 35v6M154 35v6" stroke="#ffc53d" strokeWidth="2.2" strokeLinecap="round" fill="none" /><Badge x={135} y={23.5} /><Sparks x={172} /></>
);
/** A rocket with a banner of light, and fireworks opening behind it. */
const Rocket = () => (
  <>{[[118, 14, "#ffc53d"], [146, 27, "#8b6cf0"], [170, 13, "#ff6b4a"]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`}><g className="egg-bloom" style={{ animationDelay: `${i * -0.55}s` }}>{Array.from({ length: 10 }, (_, k) => <path key={k} d="M0-4V-10" transform={`rotate(${k * 36})`} stroke={c as string} strokeWidth="2.2" strokeLinecap="round" />)}</g></g>)}
    <path className="egg-flame" d="M72 15 98 22 72 29Z" fill="#ffc53d" /><path className="egg-flame" d="M72 18 87 22 72 26Z" fill="#ff6b4a" />
    <path d="M56 13 70 3 74 13ZM56 31 70 41 74 31Z" fill="#ff6b4a" /><path d="M6 22Q24 8 48 10H74V34H48Q24 36 6 22Z" fill="#f5f7fb" stroke="#9aa6bb" /><path d="M6 22Q13 16 22 13V31Q13 28 6 22Z" fill="#2f6fe4" /><Robot x={29} y={15.5} /><Badge x={56} y={17} /></>
);
/** The dragon dance: a pearl in front, a body that waves, lanterns under it. */
const Dragon = () => (
  <><circle cx="6" cy="20" r="5" fill="#ffc53d" /><circle cx="4.5" cy="18.5" r="1.5" fill="#fff3c9" /><Lantern x={78} y={27} /><Lantern x={126} y={27} />
    {Array.from({ length: 17 }, (_, i) => i).reverse().map((i) => <g key={i} className="egg-wave" style={{ animationDelay: `${i * -0.13}s` }}><path d={`M${50 + i * 7.5} ${13 + i * 0.25} l4-6 3 7Z`} fill="#ffc53d" /><circle cx={51 + i * 7.5} cy="20" r={8.5 - i * 0.32} fill={i % 2 ? "#e5383b" : "#cf2a30"} /><path d={`M${47 + i * 7.5} ${24 - i * 0.1}q4 3 8 0`} stroke="#ffc53d" strokeWidth="1.6" fill="none" /></g>)}
    <g className="egg-wave"><path d="M44 8Q54 2 58 6 53 9 50 14ZM40 30Q50 38 56 33 50 30 48 24Z" fill="#ffc53d" /><path d="M36 9 42 0M42 9 50 0" stroke="#e0a526" strokeWidth="2.4" strokeLinecap="round" /><path d="M18 17Q20 10 32 8 48 7 50 20 48 31 36 31L20 31Q17 28 26 26L18 23Z" fill="#e5383b" /><path d="M22 26 24 28 27 25.5 30 28 33 25" stroke="#fff" strokeWidth="1.8" fill="none" /><circle cx="33" cy="14.5" r="4" fill="#fff" /><circle cx="32" cy="14.5" r="2" fill="#22304d" /><circle cx="20.5" cy="17" r="1.2" fill="#8f1a1f" /><path d="M20 21Q10 24 12 32M22 13Q14 10 12 4" stroke="#ffc53d" strokeWidth="1.6" strokeLinecap="round" fill="none" /></g></>
);
const Boat = () => (
  <><path d="M-28 38Q-20 34-12 38T4 38 20 38 36 38 52 38 68 38 84 38 100 38 116 38 132 38 148 38 164 38 180 38" stroke="#3aa0d8" strokeWidth="2.6" strokeLinecap="round" fill="none" className="egg-water" />
    {[52, 78, 104].map((x, i) => <Robot key={x} x={x} y={11}><path d="M-1 1.5Q8-3 18 1.5V3.5H-1Z" fill={["#ffc53d", "#2fa46a", "#ff6b4a"][i]} /></Robot>)}<g transform="translate(133 8)"><ellipse cx="7" cy="15" rx="8" ry="3" fill="#ffe9a8" /><path d="M-1 5V14Q7 19 15 14V5Z" fill="#e5383b" /><ellipse cx="7" cy="5" rx="8" ry="3" fill="#ffe9a8" stroke="#e0a526" /></g>
    <path d="M26 23Q36 26 46 25H150Q160 24 166 12 174 15 170 25 164 37 150 37H48Q32 36 26 23Z" fill="#2fa46a" /><path d="M36 28Q44 30 52 30H150Q160 29 166 20" stroke="#ffc53d" strokeWidth="2" strokeLinecap="round" fill="none" /><path d="M165 13Q172 4 178 7 174 10 177 14 172 14 170 19Z" fill="#ffc53d" />
    <path d="M26 6 32 0M32 7 40 1" stroke="#e0a526" strokeWidth="2.4" strokeLinecap="round" /><path d="M7 15Q9 7 24 6 38 6 38 18L42 28 30 30 26 24H12Q8 22 16 20Z" fill="#2fa46a" /><path d="M36 8Q44 10 42 18L46 24 38 24Z" fill="#ffc53d" /><circle cx="24" cy="12" r="3.4" fill="#fff" /><circle cx="23" cy="12" r="1.7" fill="#22304d" /><path d="M12 20 14 22 17 20" stroke="#fff" strokeWidth="1.5" fill="none" />
    {[58, 84, 110].map((x) => <path key={x} className="egg-oar" d={`M${x + 6} 21 ${x} 40`} stroke="#8a5a33" strokeWidth="2.6" strokeLinecap="round" />)}</>
);
/** The jade rabbit on its moon, with clouds and a lantern behind. */
const Moon = () => (
  <><circle cx="60" cy="22" r="21" fill="#ffd970" /><circle cx="50" cy="13" r="3" fill="#f3c24b" /><circle cx="72" cy="31" r="4" fill="#f3c24b" /><circle cx="73" cy="13" r="2" fill="#f3c24b" />
    <g className="egg-bob"><path d="M55 14Q49 0 53-1 58 1 59 13ZM61 13Q62-1 66 0 68 4 64 15Z" fill="#fff" stroke="#c9c2d6" /><path d="M56 10Q53 3 54 2 56 4 57.5 11Z" fill="#ffb9b0" /><ellipse cx="67" cy="30" rx="11" ry="8.5" fill="#fff" stroke="#c9c2d6" /><circle cx="78" cy="28" r="3.5" fill="#fff" stroke="#c9c2d6" /><circle cx="58" cy="20" r="8.5" fill="#fff" stroke="#c9c2d6" /><circle cx="54.5" cy="19" r="1.4" fill="#d6455a" /><path d="M50 22.5h1.5" stroke="#d6455a" strokeWidth="1.6" strokeLinecap="round" /><circle cx="46" cy="32" r="6" fill="#d98e36" stroke="#a9651c" /><path d="M43 32h6M46 29v6" stroke="#a9651c" strokeWidth="1.2" /></g>
    <path d="M22 41Q14 41 15 35 17 30 23 32 27 25 35 29 41 28 42 34 49 35 47 41Z" fill="#dfe8f8" stroke="#b4c3dd" /><path d="M78 42Q72 41 74 36 77 32 82 34 86 28 93 32 99 31 100 36 106 37 104 42Z" fill="#dfe8f8" stroke="#b4c3dd" /><path d="M80 12H108" stroke="#8a5a33" strokeWidth="2" strokeLinecap="round" /><Lantern x={108} y={18} /><Lantern x={134} y={14} /><Lantern x={158} y={19} /></>
);
const Egg = ({ x, y, c, d }: { x: number; y: number; c: string; d: string }) => <g transform={`translate(${x} ${y})`}><path d="M0 8C0 2 4-4 7-4S14 2 14 8 11 16 7 16 0 14 0 8Z" fill={c} /><path d="M.6 5 4 8 7 5 10 8 13.5 5" stroke={d} strokeWidth="2" fill="none" /></g>;
const Bunny = () => (
  <><g className="egg-hop"><path d="M22 13Q30-2 36 1 38 5 28 15ZM16 12Q17-3 23-2 26 2 22 13Z" fill="#c99a6b" /><path d="M24 11Q30 3 33 3 32 7 26 13Z" fill="#ffb9b0" /><ellipse cx="38" cy="26" rx="16" ry="10" fill="#c99a6b" /><circle cx="54" cy="23" r="4.5" fill="#fff" stroke="#d8c7b2" /><circle cx="19" cy="19" r="9" fill="#c99a6b" /><circle cx="15.5" cy="17.5" r="1.5" fill="#2a1a0e" /><circle cx="10.5" cy="20.5" r="1.6" fill="#ff7f8f" /><path d="M46 33 38 38M28 33 20 37" stroke="#a97a4c" strokeWidth="4" strokeLinecap="round" /><path d="M24 25 34 18" stroke="#2f6fe4" strokeWidth="3" /></g>
    <path d="M52 28 82 31" stroke="#8a5a33" strokeWidth="2" strokeLinecap="round" /><Egg x={88} y={11} c="#8b6cf0" d="#ffe9a8" /><Egg x={128} y={11} c="#ff6b4a" d="#fff" /><Robot x={106} y={10}><path d="M3 0Q0-9 4-9 7-8 7 0ZM10 0Q10-9 14-8 16-5 14 0Z" fill="#fff" stroke="#9aa6bb" /></Robot><Egg x={143} y={13} c="#2f9fd6" d="#ffe9a8" />
    <path d="M80 23H162L156 37H88Z" fill="#e2b26a" /><path d="M82 28H160M86 33H158" stroke="#b98236" strokeWidth="1.5" /><path d="M80 23H162" stroke="#8a5a33" strokeWidth="2.6" strokeLinecap="round" />{[98, 146].map((x) => <g key={x}><circle cx={x} cy="37" r="5.5" fill="#fff" stroke="#8a5a33" strokeWidth="2.2" /><path className="egg-wheel" d={`M${x} 32.5v9M${x - 4.5} 37h9`} stroke="#8a5a33" strokeWidth="1.4" /></g>)}<Sparks x={170} colors={["#8b6cf0", "#ffc53d", "#2fa46a", "#ff6b4a"]} /></>
);
const Pumpkin = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M13 5Q12 0 16-2" stroke="#3f8f4f" strokeWidth="3" strokeLinecap="round" fill="none" /><ellipse cx="7" cy="15" rx="8" ry="10" fill="#e8721c" /><ellipse cx="20" cy="15" rx="8" ry="10" fill="#e8721c" /><ellipse cx="13.5" cy="15" rx="8" ry="11" fill="#ff8d2e" /><path d="M5 12 8 7 11 12ZM16 12 19 7 22 12ZM4 17Q13 25 23 17L19 18 17 16 14 19 11 16 8 18Z" fill="#ffe37a" /></g>;
/** A ghost, a robot dressed as one, and a pumpkin with bats. */
const Ghosts = () => (
  <><g className="egg-trot"><path d="M12 38Q8 24 14 12 20 2 30 5 41 9 42 22 43 32 50 37 43 40 39 36 36 41 31 37 26 42 22 37 17 41 12 38Z" fill="#f4f1ff" stroke="#b3a9d6" /><ellipse cx="20" cy="16" rx="2" ry="3" fill="#2b2348" /><ellipse cx="28" cy="16" rx="2" ry="3" fill="#2b2348" /><ellipse cx="23.5" cy="24" rx="3" ry="4" fill="#2b2348" /></g><Pumpkin x={62} y={12} />
    <g className="egg-trot" style={{ animationDelay: "-0.3s" }}><path d="M104 40V20Q104 6 117 6T130 20V40L125 36 121 40 117 36 113 40 109 36Z" fill="#f4f1ff" stroke="#b3a9d6" /><rect x="108" y="13" width="15" height="9" rx="4.5" fill="#22304d" /><circle cx="112.5" cy="17.5" r="1.7" fill="#7fe3ff" /><circle cx="119" cy="17.5" r="1.7" fill="#7fe3ff" /><Badge x={112} y={25} /></g>
    {[[146, 10, 1], [164, 24, 0.75], [172, 6, 0.6]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><path className="egg-flap" style={{ animationDelay: `${i * -0.13}s` }} d="M0 4Q-6-4-13-1-10 2-11 6-7 4-5 8-2 6 0 10 2 6 5 8 7 4 11 6 10 2 13-1 6-4 0 4Z" fill="#7a5cc9" /></g>)}</>
);
const scenes: Record<Ride, (props: { roos?: boolean }) => ReactNode> = { christmas: Sleigh, newYear: Rocket, lunarNewYear: Dragon, dragonBoat: Boat, midAutumn: Moon, easter: Bunny, halloween: Ghosts };

/** One trip across the box it sits in, from right to left. */
export default function RideAcross({ ride, roos, onDone }: { ride: Ride; roos?: boolean; onDone: () => void }) {
  const Scene = scenes[ride];
  return (
    <motion.div initial={{ left: "100%", x: "0%" }} animate={{ left: "0%", x: "-130%" }} transition={{ duration: 8, ease: "linear" }} onAnimationComplete={onDone} className="absolute top-1/2 -mt-5.5 h-11 w-46">
      <svg viewBox="0 0 184 44" data-ride={ride} className="egg-bob size-full overflow-visible"><Scene roos={roos} /></svg>
    </motion.div>
  );
}
