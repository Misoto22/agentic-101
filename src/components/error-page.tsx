import { Picture } from "@/components/picture";
import { mapImage } from "@/lib/picture";
/** What a visitor sees when a page is missing or breaks: what happened, and a way on. */
export function ErrorPage({ model, code, title, text, children }: { model: "lost" | "broken"; code: string; title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto grid max-w-page items-center gap-x-16 gap-y-8 px-4 py-14 sm:px-6 md:min-h-[calc(100dvh-var(--header-height))] md:grid-cols-2 md:py-20">
      <div className="grid aspect-square place-items-center rounded-panel bg-(image:--sky) p-10 max-md:max-h-80 max-md:w-full"><Picture {...mapImage(model, 400)} alt="" loading="lazy" className="map-bob h-auto max-h-full w-auto max-w-[80%] object-contain" /></div>
      <div><p className="font-mono text-sm text-muted">{code}</p><h1 className="mt-2 text-4xl text-balance sm:text-5xl">{title}</h1><p className="mt-4 max-w-md text-lg text-muted">{text}</p><div className="mt-8 flex flex-wrap gap-3">{children}</div></div>
    </div>
  );
}
