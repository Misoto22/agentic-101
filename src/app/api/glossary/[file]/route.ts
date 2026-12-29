import { getGlossary } from "@/content";
import { type Locale, locales } from "@/i18n/routing";
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ file: `${locale}.json` }));
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) { const all = getGlossary((await params).file.replace(".json", "") as Locale).flatMap((g) => g.terms); return Response.json(Object.fromEntries(all.map((x) => [x.id, x]))); }
