import { FileTextIcon, MarkdownLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { getTranslations } from "next-intl/server";
import type { CodeLang } from "@/content/types";
import { commandsOf, splitTitle } from "@/lib/code";
import { highlight } from "@/lib/highlight";
import { picture } from "@/lib/picture";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icons";

/** `text` has no name: its title already says what it is. A terminal is named in the reader's language. */
const names: Partial<Record<CodeLang, string>> = { python: "Python", typescript: "TypeScript", json: "JSON", bash: "Bash", markdown: "Markdown" };

function LangIcon({ lang }: { lang: CodeLang }) {
  const box = "size-4 shrink-0";
  switch (lang) {
    // eslint-disable-next-line @next/next/no-img-element -- small local vector file; no optimiser needed
    case "python": case "typescript": return <img src={picture(`icons/${lang}.svg`)} alt="" className={box} />;
    case "json": return <Icon name="json" weight="bold" className={box} />;
    case "bash": case "console": return <Icon name="terminal" weight="bold" className={box} />;
    case "markdown": return <MarkdownLogoIcon aria-hidden weight="bold" className={box} />;
    case "text": return <FileTextIcon aria-hidden weight="bold" className={box} />;
  }
}

export async function CodeFrame({ title, code, lang }: { title: string; code: string; lang: CodeLang }) {
  const t = await getTranslations("learn"), session = lang === "console", name = session ? t("terminal") : names[lang], [file, rest] = splitTitle(title);
  return (
    <figure aria-label={title} className="panel relative overflow-hidden bg-code-bg">
      <figcaption className="flex items-center gap-2.5 border-b border-border py-1 pr-1.5 pl-4 text-xs text-muted">
        <LangIcon lang={lang} />
        <span className="min-w-0 flex-1 py-1 wrap-anywhere">{file ? <span className="font-mono text-foreground">{file}</span> : null}{rest}</span>
        {name ? <span className="shrink-0">{name}</span> : null}
        <CopyButton iconOnly text={session ? commandsOf(code) : code} label={t(session ? "copyCommands" : "copyCode")} done={t("copied")} />
      </figcaption>
      <div dangerouslySetInnerHTML={{ __html: await highlight(code, lang) }} />
    </figure>
  );
}
