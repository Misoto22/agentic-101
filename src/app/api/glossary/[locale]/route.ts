import { getGlossary } from "@/content";
import { type Locale, locales } from "@/i18n/routing";
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) { const all = getGlossary((await params).locale as Locale).flatMap((g) => g.terms); return Response.json(Object.fromEntries(all.map((x) => [x.id, x]))); }
