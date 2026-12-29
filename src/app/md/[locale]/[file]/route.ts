import { slugs } from "@/content";
import { locales } from "@/i18n/routing";
import { asLocale, lessonText } from "@/lib/agent-text";
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((locale) => slugs.map((slug) => ({ locale, file: `${slug}.md` })));
/** Every lesson as Markdown. Readers find it at the address of the lesson plus ".md" (scripts/export.mjs moves it there). */
export async function GET(_: Request, { params }: { params: Promise<{ locale: string; file: string }> }) { const { locale, file } = await params; return new Response(lessonText(file.replace(".md", ""), asLocale(locale)), { headers: { "content-type": "text/markdown; charset=utf-8" } }); }
