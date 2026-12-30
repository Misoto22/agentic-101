type Files = { src: string; srcSet: string; sizes: string };
/**
 * One of our own pictures, from the helpers in src/lib/picture.ts. Browsers take the AVIF files; one that cannot
 * read AVIF, such as an older Safari or the Kitesurf engine that agents browse with, takes the WebP original.
 * Neither the wrapper nor the source has a box of its own, so `className` lays the picture out as if it were a plain img.
 */
export const Picture = ({ src, srcSet, sizes, ...img }: Files & Omit<React.ComponentProps<"img">, keyof Files>) => <picture className="contents"><source className="hidden" type="image/avif" srcSet={srcSet} sizes={sizes} /><img {...img} src={src} /></picture>;
