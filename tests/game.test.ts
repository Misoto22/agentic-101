import assert from "node:assert/strict";
import { test } from "node:test";
import { course } from "../src/content/course.ts";
import { levels } from "../src/content/levels.ts";
import { door, settle, solid, stride } from "../src/lib/walk.ts";

test("every level can be walked from start to finish", () => {
  for (const l of levels) {
    const blocks = [...l.stations, ...(l.board ? [{ x: 0, z: -1.5 }] : [])], at = (id: string) => l.stations.find((s) => s.id === id);
    for (const s of l.steps) assert.ok(at(s.at), `${l.id}: no ${s.at}`);
    for (const a of l.stations) for (const b of l.stations) {
      if (a === b) continue; const goal = door(b); let p = door(a), n = 0;
      assert.deepEqual(settle(goal, blocks), goal, `${l.id}: the door of ${b.id} is blocked`);
      while (Math.hypot(p.x - goal.x, p.z - goal.z) > 0.6 && n++ < 700) { p = stride(p, goal, 0.1, blocks); for (const o of blocks) assert.ok(Math.hypot(p.x - o.x, p.z - o.z) > solid - 0.01, "walks through a wall"); }
      assert.ok(n < 700, `${l.id}: stuck between ${a.id} and ${b.id}`);
    }
  }
});
test("levels: every question has one right answer, and links lead to lessons", () => {
  for (const l of levels) { for (const s of l.steps) if (s.choice) assert.equal(s.choice.options.filter((o) => o.ok).length, 1); for (const x of l.lessons) assert.ok(course.some((c) => c.slug === x), x); }
});
