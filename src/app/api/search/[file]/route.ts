import { getSearch } from "@/content";
import { type Locale, locales } from "@/i18n/routing";
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ file: `${locale}.json` }));
export const GET = async (_: Request, { params }: { params: Promise<{ file: string }> }) => Response.json(getSearch((await params).file.replace(".json", "") as Locale));
