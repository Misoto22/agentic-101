import maps from "@/data/map.json";
import sizes from "@/data/places.json";
const natural = maps as unknown as Record<string, [number, number]>;

/** Address of a file in public/pictures. The live address holds a fingerprint of all of them, so browsers may keep a copy for good. */
export const picture = (path: string) => `${process.env.NEXT_PUBLIC_PICTURES ?? "/pictures"}/${path}`;
/**
 * Each picture also exists at half its width (scripts/images.mjs). The browser takes the one that fits the screen.
 * `src` is the WebP original for browsers without AVIF. scripts/export.mjs adds it, so it only exists on the built site. Draw these with <Picture>.
 */
const pair = (dir: string, id: string, width: number, sizes: string) => ({ src: picture(`${dir}/${id}.webp`), srcSet: `${picture(`${dir}/half/${id}.avif`)} ${Math.round(width / 2)}w, ${picture(`${dir}/${id}.avif`)} ${width}w`, sizes });
export const artImage = (id: string, sizes = "(min-width: 48rem) 40rem, 100vw") => pair("art", id, 1500, sizes);
export const termImage = (id: string, sizes: string) => pair("terms", id, 704, sizes);
export const orbImage = (id: string, sizes: string) => pair("orbs", id, 512, sizes);
/** `shown` is how wide the picture is drawn, in CSS pixels. */
export const mapImage = (id: string, shown: number) => ({ ...pair("map", id, natural[id]?.[0] ?? 1000, `${Math.ceil(shown)}px`), width: natural[id]?.[0], height: natural[id]?.[1] });
/** A landmark or boat of a market's page, for a box of at most 540 by 240 px. */
export const placeImage = (id: string) => { const [w, h] = (sizes as unknown as Record<string, [number, number]>)[id]; return pair("places", id, w, `${Math.ceil(Math.min(540, (240 * w) / h))}px`); };
