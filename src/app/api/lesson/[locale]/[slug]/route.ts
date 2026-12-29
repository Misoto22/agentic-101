import { slugs } from "@/content";
import { locales } from "@/i18n/routing";
import { asLocale, lessonText } from "@/lib/agent-text";
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
export async function GET(_: Request, { params }: { params: Promise<{ locale: string; slug: string }> }) { const { locale, slug } = await params, text = lessonText(slug, asLocale(locale)); return text ? new Response(text, { headers: { "content-type": "text/markdown; charset=utf-8" } }) : new Response("Not found", { status: 404 }); }
