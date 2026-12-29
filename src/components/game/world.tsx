"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo, useRef } from "react";
import { type DirectionalLight, type Group, MathUtils, type Mesh, Vector3 } from "three";
import type { Level, StationKind } from "@/content/levels";
import type { Localized } from "@/lib/localize";
import { door, settle, type Spot, stride } from "@/lib/walk";
import { Ball, Box, Building, Page, Tube } from "./buildings";
import { light, paint } from "./palette";

export type LocalLevel = Localized<Level>;
export type Item = Spot & { label: string; got: boolean };
export type Controls = { goal: Spot | null; keys: Set<string> };
type Props = { level: LocalLevel; night: boolean; still: boolean; frozen: boolean; target: StationKind | null; here: StationKind | null; items: Item[]; carry?: string; site: number; controls: RefObject<Controls>; run: boolean; onArrive: () => void; onItem: (i: number) => void; onWalk: (to: Spot) => void };
const board = { x: 0, z: -1.5 }, speed = 5.4;

/** The figure the player steers. */
function Hero({ level, frozen, still, target, items, carry, controls, onArrive, onItem }: Props) {
  const body = useRef<Group>(null), legs = useRef<Group>(null), look = useRef(0), told = useRef(false), { camera, size } = useThree(), start = door(level.stations[0]), pos = useRef<Spot>({ x: start.x * 0.6, z: start.z * 0.75 }), eye = useRef(new Vector3(pos.current.x, 0, pos.current.z));
  const blocks = useMemo(() => [...level.stations.map(({ x, z }) => ({ x, z })), ...(level.board ? [board] : [])], [level]);
  useEffect(() => { told.current = false; }, [target, items.length, frozen]);
  useFrame(({ clock }, dt) => {
    const c = controls.current, d = Math.min(dt, 0.05), k = c.keys, p = pos.current; let to = c.goal;
    if (!frozen) {
      const kx = (k.has("right") ? 1 : 0) - (k.has("left") ? 1 : 0), kz = (k.has("down") ? 1 : 0) - (k.has("up") ? 1 : 0);
      if (kx || kz) { c.goal = null; const n = Math.hypot(kx, kz); to = null; const q = settle({ x: p.x + (kx / n) * speed * d, z: p.z + (kz / n) * speed * d }, blocks); look.current = Math.atan2(q.x - p.x, q.z - p.z); pos.current = q; }
      else if (to) { const q = stride(p, to, speed * d, blocks); if (Math.hypot(q.x - p.x, q.z - p.z) > 0.001) look.current = Math.atan2(q.x - p.x, q.z - p.z); pos.current = q; if (Math.hypot(to.x - q.x, to.z - q.z) < 0.05) c.goal = null; }
      const now = pos.current; items.forEach((x, i) => { if (!x.got && Math.hypot(x.x - now.x, x.z - now.z) < 0.85) onItem(i); });
      const s = level.stations.find((x) => x.id === target);
      if (s && !told.current && items.every((x) => x.got)) { const g = door(s); if (Math.hypot(g.x - now.x, g.z - now.z) < 1.15) { told.current = true; c.goal = null; onArrive(); } }
    }
    const g = body.current, now = pos.current, moving = !frozen && Math.hypot(now.x - (g?.position.x ?? 0), now.z - (g?.position.z ?? 0)) > 0.004, t = clock.elapsedTime;
    if (g) { g.position.x = now.x; g.position.z = now.z; const turn = MathUtils.euclideanModulo(look.current - g.rotation.y + Math.PI, Math.PI * 2) - Math.PI; g.rotation.y += turn * Math.min(1, d * 10); g.position.y = moving && !still ? Math.abs(Math.sin(t * 11)) * 0.12 : MathUtils.lerp(g.position.y, 0, 0.2); }
    legs.current?.children.forEach((l, i) => { l.rotation.x = moving ? Math.sin(t * 11 + i * Math.PI) * 0.7 : 0; });
    // The camera trails behind; a narrow screen looks from further away.
    const tall = size.width / size.height < 0.9, far = tall ? 19 : 14; eye.current.lerp(new Vector3(now.x * 0.82, 0.6, now.z * 0.8 - (frozen && tall ? -3.4 : 0)), still ? 1 : 1 - Math.exp(-d * 3));
    const side = frozen && !tall ? 2.6 : 0; camera.position.lerp(new Vector3(eye.current.x + side, far * 0.72, eye.current.z + far), still ? 1 : 1 - Math.exp(-d * 3.4)); camera.lookAt(eye.current.x + side * Math.min(1, 1), 0.7, eye.current.z);
  });
  const bot = level.hero === "robot";
  return (
    <group ref={body} position={[pos.current.x, 0, pos.current.z]}>
      <group ref={legs}>{[-0.17, 0.17].map((x) => <group key={x} position={[x, 0.36, 0]}><Box at={[0, -0.18, 0.04]} size={[0.2, 0.34, 0.28]} color={bot ? paint.navy : paint.blue} /></group>)}</group>
      <Box at={[0, 0.72, 0]} size={[0.68, 0.66, 0.5]} color={bot ? paint.white : paint.yellow} round={0.16} />
      {bot ? <><Box at={[0, 1.32, 0]} size={[0.8, 0.58, 0.6]} color={paint.red} round={0.2} /><Box at={[0, 1.3, 0.27]} size={[0.6, 0.36, 0.1]} color={paint.dark} round={0.12} />{[-0.14, 0.14].map((x) => <Ball key={x} at={[x, 1.32, 0.32]} r={0.055} color={paint.glow} glow={1.4} />)}<Tube at={[0, 1.72, 0]} r={0.03} h={0.26} color={paint.dark} /><Ball at={[0, 1.88, 0]} r={0.09} color={paint.yellow} glow={0.7} /></> : <><Ball at={[0, 1.36, 0]} r={0.36} color="#f0c49a" /><Ball at={[0, 1.5, -0.06]} r={0.37} color={paint.trunk} flat={[1.03, 0.8, 1]} />{[-0.12, 0.12].map((x) => <Ball key={x} at={[x, 1.36, 0.34]} r={0.04} color={paint.dark} />)}</>}
      {[-0.43, 0.43].map((x) => <Box key={x} at={[x, carry ? 0.95 : 0.72, carry ? 0.2 : 0]} size={[0.17, 0.5, 0.17]} turn={carry ? [-1.2, 0, 0] : [0, 0, x > 0 ? 0.12 : -0.12]} color={bot ? paint.red : paint.yellow} />)}
      {carry ? <group position={[0, 0.98, 0.58]}><Box size={[0.52, 0.42, 0.42]} color={paint.wood} /><Box size={[0.54, 0.1, 0.44]} color={paint.cream} /></group> : null}
    </group>
  );
}
/** A soft pillar of light over the place to go next. */
function Beacon({ at }: { at: Spot }) {
  const ring = useRef<Mesh>(null), arrow = useRef<Group>(null);
  useFrame(({ clock }) => { const t = clock.elapsedTime; ring.current?.scale.setScalar(1 + Math.sin(t * 3) * 0.09); if (arrow.current) { arrow.current.position.y = 2.5 + Math.sin(t * 3) * 0.16; arrow.current.rotation.y = t * 1.2; } });
  return <group position={[at.x, 0, at.z]}><mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}><ringGeometry args={[0.72, 0.95, 40]} /><meshBasicMaterial color={paint.yellow} transparent opacity={0.95} /></mesh><group ref={arrow}><mesh rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.32, 0.6, 4]} /><meshStandardMaterial color={paint.yellow} emissive={paint.yellow} emissiveIntensity={0.55} flatShading /></mesh></group></group>;
}
function Pickup({ item }: { item: Item }) {
  const g = useRef<Group>(null); useFrame(({ clock }) => { if (g.current) { g.current.rotation.y = clock.elapsedTime * 1.4; g.current.position.y = 0.75 + Math.sin(clock.elapsedTime * 2.4 + item.x) * 0.1; } });
  if (item.got) return null;
  return <group position={[item.x, 0, item.z]}><group ref={g}><Box size={[0.5, 0.62, 0.12]} color={paint.white} glow={0.35} />{[0.14, 0, -0.14].map((y) => <Box key={y} at={[0, y, 0.07]} size={[0.32, 0.05, 0.03]} color={paint.blue} />)}</group></group>;
}
const random = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
function Nature({ level }: { level: LocalLevel }) {
  const trees = useMemo(() => { const used = [...level.stations.flatMap((s) => [s, door(s)]), ...(level.board ? [board, { x: 0, z: 1.5 }] : [])], out: (Spot & { s: number; k: number })[] = []; for (let i = 0; i < 260 && out.length < 40; i++) { const a = random(i) * Math.PI * 2, r = 4 + random(i + 500) * 9.4, p = { x: Math.sin(a) * r, z: Math.cos(a) * r }; if (p.z > 8.6 || used.some((u) => Math.hypot(u.x - p.x, u.z - p.z) < 2.7) || level.stations.some((u) => Math.abs(u.x - p.x) < 2.3 && p.z > u.z && p.z - u.z < 6.4) || out.some((u) => Math.hypot(u.x - p.x, u.z - p.z) < 1.15)) continue; out.push({ ...p, s: 0.5 + random(i + 90) * 0.32, k: i % 5 }); } return out; }, [level]);
  return <>{trees.map((t, i) => <group key={i} position={[t.x, 0, t.z]} scale={t.s}>{t.k === 4 ? <><Ball at={[0, 0.3, 0]} r={0.55} color={paint.grey} flat={[1.2, 0.7, 1]} /><Ball at={[0.55, 0.16, 0.2]} r={0.28} color={paint.grey} /></> : <><Tube at={[0, 0.4, 0]} r={0.15} top={0.11} h={0.8} color={paint.trunk} />{t.k % 2 ? [0, 1, 2].map((j) => <mesh key={j} position={[0, 1 + j * 0.52, 0]} castShadow><coneGeometry args={[0.82 - j * 0.2, 0.95, 10]} /><meshStandardMaterial color={paint.leaf} roughness={0.9} /></mesh>) : <><Ball at={[0, 1.35, 0]} r={0.72} color={t.k ? paint.autumn : paint.leafLight} /><Ball at={[0.42, 1.05, 0.2]} r={0.42} color={t.k ? paint.autumn : paint.leafLight} /></>}</>}</group>)}</>;
}
function Paths({ level }: { level: LocalLevel }) {
  const hub = level.board ? { x: 0, z: 2.6 } : door(level.stations[1]);
  return <>{level.stations.map((s) => { const d = door(s), dx = d.x - hub.x, dz = d.z - hub.z, n = Math.max(1, Math.floor(Math.hypot(dx, dz) / 0.95)); return Array.from({ length: n + 1 }, (_, i) => { const x = hub.x + (dx * i) / n, z = hub.z + (dz * i) / n; if (level.board && Math.hypot(x - board.x, z - board.z) < 2.2) return null; return <mesh key={`${s.id}${i}`} position={[x + (random(i + s.x) - 0.5) * 0.25, 0.015, z + (random(i + s.z) - 0.5) * 0.25]} rotation={[-Math.PI / 2, 0, i]} receiveShadow><circleGeometry args={[0.36 + random(i) * 0.1, 9]} /><meshStandardMaterial color={paint.path} roughness={1} /></mesh>; }); })}</>;
}
function Sun({ night }: { night: boolean }) {
  const l = night ? light.night : light.day, sun = useRef<DirectionalLight>(null);
  return <><hemisphereLight args={[l.sky, l.ground, l.hemi]} /><directionalLight ref={sun} position={[-9, 15, 9]} intensity={l.sun} color={l.sunColor} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.03}><orthographicCamera attach="shadow-camera" args={[-16, 16, 16, -16, 1, 45]} /></directionalLight></>;
}
type Sign = Spot & { key: string; y: number; text: string; look: string };
/** Keeps the signs, which are ordinary page text, over the things they name. */
function Signs({ signs, box }: { signs: Sign[]; box: RefObject<HTMLDivElement | null> }) {
  const v = useMemo(() => new Vector3(), []);
  useFrame(({ camera, size }) => { const all = box.current?.children; if (!all) return; signs.forEach((s, i) => { const el = all[i] as HTMLElement | undefined; if (!el) return; v.set(s.x, s.y, s.z).project(camera); const x = ((v.x + 1) / 2) * size.width, y = ((1 - v.y) / 2) * size.height, half = el.offsetWidth / 2 + 8; el.style.visibility = v.z < 1 && x > -40 && x < size.width + 40 && y < size.height + 20 ? "visible" : "hidden"; el.style.transform = `translate(${MathUtils.clamp(x, half, Math.max(half, size.width - half))}px, ${Math.max(y, 16)}px) translate(-50%, -50%)`; }); });
  return null;
}
export function World(props: Props) {
  const { level, night, here, target, items, site, run, frozen, onWalk } = props, next = items.find((x) => !x.got), goal = level.stations.find((s) => s.id === target);
  const box = useRef<HTMLDivElement>(null), signs: Sign[] = [...level.stations.map((s) => ({ key: s.id, x: s.x, z: s.z, y: s.id === "launch" || s.id === "model" ? 4.4 : 3.7, text: s.label, look: s.id === target ? "bg-foreground text-background" : "bg-background text-foreground" })), ...items.filter((x) => !x.got).map((x) => ({ key: `item-${x.label}`, x: x.x, z: x.z, y: 1.6, text: x.label, look: "bg-accent text-accent-foreground" }))];
  return (<>
    <Canvas flat shadows="soft" dpr={[1, 1.75]} frameloop={run ? "always" : "never"} camera={{ fov: 38, position: [0, 9, 15] }} style={{ touchAction: "pan-y" }}>
      <Sun night={night} />
      <group>
        <mesh position={[0, -0.35, 0]} receiveShadow onClick={(e) => { if (!frozen && e.delta < 8) onWalk({ x: e.point.x, z: e.point.z }); }}><cylinderGeometry args={[13.6, 13.2, 0.7, 72]} /><meshStandardMaterial color={paint.grass} roughness={1} /></mesh>
        <mesh position={[0, -0.95, 0]}><cylinderGeometry args={[13.3, 12.4, 0.7, 60]} /><meshStandardMaterial color={paint.grassDark} roughness={1} /></mesh>
        <mesh position={[0, -3.7, 0]}><cylinderGeometry args={[12.4, 6.5, 5, 13]} /><meshStandardMaterial color={paint.rock} roughness={1} flatShading /></mesh>
      </group>
      <Paths level={level} /><Nature level={level} />
      {level.stations.map((s) => <group key={s.id} position={[s.x, 0, s.z]} onClick={(e) => { e.stopPropagation(); if (!frozen && e.delta < 8) onWalk(door(s)); }}><Building kind={s.id} night={night} busy={s.id === "model" && here === "model"} online={s.id === "launch" && site === 4} /></group>)}
      {level.board ? <group position={[board.x, 0, board.z]}>{[-1.4, 1.4].map((x) => <Tube key={x} at={[x, 0.75, -0.1]} r={0.1} h={1.5} color={paint.wood} />)}<group position={[0, 2.35, 0]} rotation={[-0.08, 0, 0]}><Page stage={site} phoneFault={site === 2} /></group></group> : null}
      {items.map((x, i) => <Pickup key={i} item={x} />)}
      {frozen ? null : next ? <Beacon at={next} /> : goal ? <Beacon at={door(goal)} /> : null}
      <Hero key={level.id} {...props} />
      <Signs signs={signs} box={box} />
    </Canvas>
    <div ref={box} className="pointer-events-none absolute inset-0 overflow-hidden">{signs.map((s) => <span key={s.key} className={`invisible absolute top-0 left-0 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap shadow-(--sticker-shadow) sm:text-sm ${s.look}`}>{s.text}</span>)}</div></>
  );
}
