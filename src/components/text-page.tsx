import type { Localized } from "@/lib/localize";
import type { TextPage as Content } from "@/content/about";
import { Inline } from "@/components/lesson/inline";

/** A page of plain text, such as the one about the course. */
export function TextPage({ page, children }: { page: Localized<Content>; children?: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-page px-4 py-10 sm:px-8 lg:py-16">
      <h1 className="text-4xl sm:text-5xl">{page.title}</h1><p className="mt-5 max-w-measure text-xl text-pretty">{page.lead}</p>{children}
      {page.sections.map((s) => <section key={s.id} aria-labelledby={s.id} className="mt-12"><h2 id={s.id} className="scroll-mt-24 text-2xl">{s.title}</h2>{s.text.map((x) => <p key={x} className="mt-3 max-w-measure text-lg/8"><Inline text={x} /></p>)}</section>)}
    </article>
  );
}
