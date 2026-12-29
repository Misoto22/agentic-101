import data from "@/data/benchmarks.json";
export const dynamic = "force-static";
export const GET = () => Response.json(data, { headers: { "access-control-allow-origin": "*" } });
