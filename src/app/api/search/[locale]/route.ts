import { getSearch } from "@/content";
import { type Locale, locales } from "@/i18n/routing";
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export const GET = async (_: Request, { params }: { params: Promise<{ locale: string }> }) => Response.json(getSearch((await params).locale as Locale));
