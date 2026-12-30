/** Small surprises. They start from an event, so the header, the search box and the calendar can all set one off. */
export const rides = ["christmas", "newYear", "lunarNewYear", "dragonBoat", "midAutumn", "easter", "halloween"] as const;
export type Ride = (typeof rides)[number];
export type Egg = Ride | "loop";
const EVENT = "egg";
export const hatch = (egg: Egg) => dispatchEvent(new CustomEvent<Egg>(EVENT, { detail: egg }));
export function onHatch(f: (egg: Egg) => void) {
  const g = (e: Event) => f((e as CustomEvent<Egg>).detail);
  addEventListener(EVENT, g); return () => removeEventListener(EVENT, g);
}

/** Where the reader is, as far as the device's time zone tells. Nothing is looked up or sent. */
export type Region = "au" | "cn" | "hk" | "east" | "west" | "other";
export function regionOf(zone: string): Region {
  if (/^Australia\//.test(zone)) return "au";
  if (/^Asia\/(Shanghai|Urumqi|Chongqing|Harbin|Kashgar)$/.test(zone)) return "cn";
  if (/^Asia\/(Hong_Kong|Macau)$/.test(zone)) return "hk";
  if (/^Asia\/(Taipei|Singapore|Kuala_Lumpur)$/.test(zone)) return "east";
  return /^(Europe|America|Atlantic)\/|^Pacific\/(Auckland|Honolulu)$/.test(zone) ? "west" : "other";
}
const kept: Record<Region, readonly Ride[]> = {
  au: ["christmas", "newYear", "easter", "halloween"],
  cn: ["newYear", "lunarNewYear", "dragonBoat", "midAutumn"],
  hk: rides,
  east: ["christmas", "newYear", "lunarNewYear", "dragonBoat", "midAutumn"],
  west: ["christmas", "newYear", "easter", "halloween"],
  other: ["newYear"],
};
const lunar: readonly Ride[] = ["lunarNewYear", "dragonBoat", "midAutumn"];

/** Easter Sunday, as a day of the year's calendar (the anonymous Gregorian algorithm). */
export function easter(year: number) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7, n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return new Date(year, Math.floor(n / 31) - 1, (n % 31) + 1);
}
const later = (d: Date, days: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + days, 12);
/**
 * First day of the first, fifth and eighth lunar month, from the Hong Kong Observatory's tables
 * (hko.gov.hk/en/gts/time/calendar). The browser's own Chinese calendar is a day late in 2027 and a day early in 2030.
 * Add years here before 2032: without them the lunar festivals only come when called.
 */
const months: Record<number, readonly [string, string, string]> = { 2027: ["2-6", "6-5", "9-1"], 2028: ["1-26", "5-24", "9-19"], 2029: ["2-13", "6-12", "9-8"], 2030: ["2-3", "6-1", "8-29"], 2031: ["1-23", "6-20", "9-17"] };
/** True from day `from` to day `to` of that lunar month. Day 0 is the eve. */
function lunarDays(d: Date, which: 0 | 1 | 2, from: number, to: number) {
  const start = months[d.getFullYear()]?.[which]; if (!start) return false;
  const [m, day] = start.split("-").map(Number), at = later(d, 0).getTime(), first = new Date(d.getFullYear(), m - 1, day);
  return at >= later(first, from - 1).getTime() && at <= later(first, to - 1).getTime();
}
const falls: Record<Ride, (d: Date) => boolean> = {
  christmas: (d) => d.getMonth() === 11 && d.getDate() >= 18 && d.getDate() <= 30,
  newYear: (d) => (d.getMonth() === 11 && d.getDate() === 31) || (d.getMonth() === 0 && d.getDate() <= 2),
  // From New Year's Eve to the Lantern Festival.
  lunarNewYear: (d) => lunarDays(d, 0, 0, 15),
  dragonBoat: (d) => lunarDays(d, 1, 3, 5),
  midAutumn: (d) => lunarDays(d, 2, 13, 15),
  // Good Friday to Easter Monday.
  easter: (d) => { const day = later(d, 0).getTime(), sunday = easter(d.getFullYear()); return day >= later(sunday, -2).getTime() && day <= later(sunday, 1).getTime(); },
  halloween: (d) => d.getMonth() === 9 && d.getDate() >= 29,
};
/** The festival of the day where the reader is. Someone who reads in Chinese gets the lunar ones anywhere. */
export function festival(d: Date, region: Region, locale: string): Ride | undefined {
  const mine = rides.filter((r) => kept[region].includes(r) || (locale.startsWith("zh") && lunar.includes(r)));
  return mine.find((r) => falls[r](d));
}

const words: Record<Ride, RegExp> = {
  christmas: /^((merry )?(christmas|xmas)|santa|sleigh|圣诞(节|快乐|老人)?|聖誕(節|快樂|老人)?|雪橇)$/i,
  newYear: /^((happy )?new year|fireworks?|元旦|新年(快乐|快樂)?|跨年|烟花|煙花)$/i,
  lunarNewYear: /^((happy )?(lunar|chinese) new year|spring festival|春节|春節|过年|過年|恭喜发财|恭喜發財|舞龙|舞龍)$/i,
  dragonBoat: /^(dragon boat( festival)?|端午(节|節|安康)?|龙舟|龍舟|粽子)$/i,
  midAutumn: /^((mid|moon)[- ]?(autumn )?festival|mid[- ]autumn|mooncakes?|中秋(节|節|快乐|快樂)?|月饼|月餅|玉兔)$/i,
  easter: /^((happy )?easter|复活节|復活節)$/i,
  halloween: /^((happy )?halloween|trick or treat|万圣节|萬聖節|不给糖就捣蛋)$/i,
};
/** Typed in full in the search box, a festival's name calls it at any time of the year, and "easter egg" calls them all. */
export const called = (q: string): readonly Ride[] => (/^(easter ?eggs?|彩蛋)$/i.test(q.trim()) ? rides : rides.filter((r) => words[r].test(q.trim())));
/** True on the fifth quick click in a row. */
export function clickCounter(need = 5, gap = 700) {
  let n = 0, last = -Infinity;
  return (at: number) => { n = at - last <= gap ? n + 1 : 1; last = at; if (n < need) return false; n = 0; return true; };
}
