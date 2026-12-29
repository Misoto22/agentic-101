"use client";
import { Breadcrumbs as Crumbs } from "@heroui/react";
import { useLocale } from "next-intl";
export function Breadcrumbs({ parts }: { parts: { href?: string; label: string }[] }) { const locale = useLocale(); return <Crumbs className="min-w-0 flex-1 flex-nowrap">{parts.map((p, i) => <Crumbs.Item key={p.label} href={p.href && `/${locale}${p.href}`} className={i < parts.length - 1 ? "shrink-0 max-sm:first:hidden" : "min-w-0 flex-1 justify-start *:block *:w-fit *:max-w-full *:truncate"}>{p.label}</Crumbs.Item>)}</Crumbs>; }
