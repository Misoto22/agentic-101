import { countries, marketSummary } from "@/lib/jobs";
export const dynamic = "force-static";
export const dynamicParams = false;
const all = "all";
export const generateStaticParams = () => [all, ...countries].map((c) => ({ file: `${c.toLowerCase()}.json` }));
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) { const c = (await params).file.replace(".json", ""); return Response.json(marketSummary(c === all ? undefined : c.toUpperCase())); }
