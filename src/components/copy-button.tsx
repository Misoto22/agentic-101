"use client";
import { Button } from "@misoto22/folio";
import { CheckIcon, CopyIcon } from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
/** Copies `text`, or the body of `from` when a URL is given. */
export function CopyButton({ text, from, label, done, iconOnly }: { text?: string; from?: string; label: string; done: string; iconOnly?: boolean }) {
  const [ok, setOk] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(text ?? (await (await fetch(from!)).text())); setOk(true); setTimeout(() => setOk(false), 1800); } catch { /* clipboard blocked: the text stays selectable on the page */ } };
  const I = ok ? CheckIcon : CopyIcon;
  return <><Button size="sm" variant={iconOnly ? "ghost" : "secondary"} iconOnly={iconOnly} className="self-start" aria-label={ok ? done : label} onClick={copy}><I aria-hidden className="size-4" />{iconOnly ? null : ok ? done : label}</Button><span role="status" className="sr-only">{ok ? done : ""}</span></>;
}
