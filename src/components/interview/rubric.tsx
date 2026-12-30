"use client";
import { useTranslations } from "next-intl";
import { useState } from "react";

/** The reader marks their own answer, one point for each thing it covered. Nothing is saved. */
export function Rubric({ points }: { points: string[] }) {
  const t = useTranslations("interview"), [got, setGot] = useState<number[]>([]);
  return (
    <fieldset className="panel p-5">
      <legend className="sr-only">{t("rubric")}</legend>
      <ul className="space-y-1">{points.map((p, i) => <li key={p}><label className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-1.5 hover:bg-surface-secondary"><input type="checkbox" checked={got.includes(i)} onChange={() => setGot((g) => (g.includes(i) ? g.filter((x) => x !== i) : [...g, i]))} className="mt-1 size-4.5 shrink-0 accent-(--tool)" /><span>{p}</span></label></li>)}</ul>
      <p role="status" className="mt-3 border-t border-border px-2 pt-3 text-sm font-medium">{t("score", { n: got.length, total: points.length })}</p>
    </fieldset>
  );
}
