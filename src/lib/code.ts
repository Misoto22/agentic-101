/** A title may start with a file name, such as `harness.py (100 lines)`. Returns the name and what follows it. */
export function splitTitle(title: string): [file: string, rest: string] {
  const file = title.match(/^[\w./-]+\.(?:py|ts|json|jsonl|md)(?![\w./-])/)?.[0] ?? "";
  return [file, title.slice(file.length)];
}
/** The commands of a terminal session, without the `$ ` in front and without their output. */
export const commandsOf = (session: string) => session.split("\n").filter((l) => l.startsWith("$ ")).map((l) => l.slice(2)).join("\n");
