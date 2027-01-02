/** First and last line, counted from 1, of one entry in a content file that holds many: `slug: "x"` in a list, or `"x": {` in a record. */
export function blockLines(text: string, slug: string): [first: number, last: number] | undefined {
  const lines = text.split("\n"), at = lines.findIndex((l) => l.startsWith(`    slug: "${slug}"`) || l.startsWith(`  "${slug}": {`));
  const end = lines.findIndex((l, i) => i > at && /^  \},?$/.test(l));
  return at < 0 || end < 0 ? undefined : [at + 1, end + 1];
}
