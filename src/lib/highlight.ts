import { createCssVariablesTheme, createHighlighter, type Highlighter } from "shiki";
let ready: Promise<Highlighter> | undefined;
// Colours come from the --code-* tokens, so one output works in light and dark.
const theme = createCssVariablesTheme({ name: "tokens", variablePrefix: "--shiki-", fontStyle: false });
export async function highlight(code: string, lang: string) {
  ready ??= createHighlighter({ themes: [theme], langs: ["python", "typescript", "json", "bash", "markdown", "console"] });
  return (await ready).codeToHtml(code, { lang, theme: "tokens" });
}
