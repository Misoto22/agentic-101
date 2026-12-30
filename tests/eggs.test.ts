import assert from "node:assert/strict";
import test from "node:test";
import { called, clickCounter, easter, festival, regionOf, rides } from "../src/lib/eggs.ts";

const on = (day: string) => { const [y, m, d] = day.split("-").map(Number); return new Date(y, m - 1, d, 12); };
test("each region gets its own festivals", () => {
  for (const [day, zone, locale, want] of [
    ["2026-12-17", "Australia/Sydney", "en", undefined], ["2026-12-18", "Australia/Sydney", "en", "christmas"], ["2026-12-30", "Europe/London", "en", "christmas"], ["2026-12-31", "Australia/Sydney", "en", "newYear"], ["2027-01-03", "Australia/Sydney", "en", undefined],
    ["2026-12-25", "Asia/Shanghai", "zh", undefined], ["2027-01-01", "Asia/Shanghai", "zh", "newYear"], ["2026-12-25", "Asia/Hong_Kong", "zh-Hant", "christmas"],
    // Lunar New Year 2027 is on 6 February, Dragon Boat on 9 June and Mid-Autumn on 15 September.
    ["2027-02-04", "Asia/Shanghai", "zh", undefined], ["2027-02-05", "Asia/Shanghai", "zh", "lunarNewYear"], ["2027-02-20", "Asia/Hong_Kong", "en", "lunarNewYear"], ["2027-02-21", "Asia/Hong_Kong", "en", undefined], ["2027-06-09", "Asia/Shanghai", "en", "dragonBoat"], ["2027-06-10", "Asia/Shanghai", "en", undefined], ["2028-10-03", "Asia/Shanghai", "zh", "midAutumn"], ["2027-09-15", "Asia/Taipei", "zh-Hant", "midAutumn"],
    ["2027-02-06", "Australia/Sydney", "en", undefined], ["2027-02-06", "Australia/Sydney", "zh", "lunarNewYear"],
    ["2027-03-28", "Australia/Perth", "en", "easter"], ["2027-03-28", "Asia/Shanghai", "zh", undefined], ["2026-10-31", "America/New_York", "en", "halloween"], ["2026-10-31", "Asia/Shanghai", "zh", undefined], ["2026-12-25", "Asia/Riyadh", "en", undefined],
  ] as const) assert.equal(festival(on(day), regionOf(zone), locale), want, `${day} ${zone} ${locale}`);
});
test("a leap month does not bring a festival twice", () => {
  // 2028 has a second fifth month.
  let days = 0; for (let d = on("2028-01-01"); d.getFullYear() === 2028; d.setDate(d.getDate() + 1)) if (festival(d, "cn", "zh") === "dragonBoat") days++;
  assert.equal(days, 3);
});
test("Easter Sunday is right", () => {
  for (const day of ["2026-04-05", "2027-03-28", "2028-04-16", "2030-04-21", "2038-04-25"]) assert.equal(easter(on(day).getFullYear()).toDateString(), on(day).toDateString());
});
test("only a festival's whole name calls it, so ordinary searches never show one", () => {
  for (const [q, want] of [["Christmas", "christmas"], [" santa ", "christmas"], ["聖誕", "christmas"], ["春节", "lunarNewYear"], ["端午节", "dragonBoat"], ["中秋", "midAutumn"], ["Halloween", "halloween"], ["元旦", "newYear"], ["easter", "easter"]]) assert.deepEqual(called(q), [want], q);
  assert.deepEqual(called("彩蛋"), rides); assert.deepEqual(called("Easter egg"), rides);
  for (const q of ["", "agent", "santa clara", "圣", "节日", "new"]) assert.deepEqual(called(q), [], q);
});
test("the logo answers the fifth quick click, not five slow ones", () => {
  const quick = clickCounter(); assert.deepEqual([0, 200, 400, 600, 800, 1000].map(quick), [false, false, false, false, true, false]);
  const slow = clickCounter(); assert.ok([0, 1000, 2000, 3000, 4000].map(slow).every((x) => !x));
});
