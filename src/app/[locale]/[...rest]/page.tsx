import type { Locale } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import NotFound from "../not-found";
export const metadata = { robots: { index: false } };
/** One page per language, /{locale}/404. The Worker answers with it when an address leads nowhere. */
export const generateStaticParams = () => [{ rest: ["404"] }];
export default async function Missing({ params }: PageProps<"/[locale]/[...rest]">) { setRequestLocale((await params).locale as Locale); return <NotFound />; }
