"use client";
import { Button } from "@misoto22/folio";
import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, useState } from "react";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/icons";

type State = "idle" | "busy" | "joined" | "removed" | "invalid" | "busyServer" | "failed";
/** Asks who would want the full question bank. The Worker keeps the address (worker/waitlist.ts). */
export function Waitlist() {
  const t = useTranslations("interview.waitlist"), tf = useTranslations("footer"), locale = useLocale(), [email, setEmail] = useState(""), [state, setState] = useState<State>("idle");
  const send = async (method: "POST" | "DELETE") => {
    setState("busy");
    try {
      const r = await fetch("/api/waitlist", { method, headers: { "content-type": "application/json" }, body: JSON.stringify({ email, locale }) });
      setState(r.ok ? (method === "POST" ? "joined" : "removed") : r.status === 400 ? "invalid" : r.status === 429 ? "busyServer" : "failed");
    } catch { setState("failed"); }
  };
  const submit = (e: FormEvent) => { e.preventDefault(); void send("POST"); }, bad = state === "invalid" || state === "busyServer" || state === "failed";
  return (
    <section aria-labelledby="waitlist" className="mt-16 rounded-panel bg-surface-secondary p-6 sm:p-9">
      <h2 id="waitlist" className="flex items-center gap-3 text-2xl"><span className="icon-tile size-10 text-human"><Icon name="notebook" weight="fill" className="size-6" /></span>{t("title")}</h2>
      <p className="mt-3 max-w-measure">{t("text")}</p>
      <form onSubmit={submit} className="mt-5 flex max-w-xl flex-wrap gap-2">
        <input type="email" required maxLength={254} autoComplete="email" aria-label={t("email")} placeholder={t("email")} value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} aria-invalid={state === "invalid" || undefined} className="h-10 min-w-0 flex-1 basis-60 rounded-full border border-border bg-background px-4 outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/30" />
        <Button type="submit" className="h-10" disabled={state === "busy"}>{t("join")}</Button>
      </form>
      <p role="status" className={bad ? "mt-3 text-sm text-danger" : "mt-3 text-sm font-medium"}>{state === "joined" || state === "removed" || bad ? t(state as "joined") : ""}</p>
      <p className="mt-2 max-w-measure text-xs text-muted">{t("privacy")} <Link href="/privacy" className="prose-link">{tf("privacy")}</Link> {email ? <button type="button" disabled={state === "busy"} onClick={() => void send("DELETE")} className="prose-link cursor-pointer">{t("remove")}</button> : null}</p>
    </section>
  );
}
