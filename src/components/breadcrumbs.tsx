"use client";
import { Breadcrumbs as Crumbs } from "@heroui/react";
import { useLocale } from "next-intl";
export function Breadcrumbs({ parts }: { parts: { href: string; label: string }[] }) { const locale = useLocale(); return <Crumbs>{parts.map((p) => <Crumbs.Item key={p.href} href={`/${locale}${p.href}`}>{p.label}</Crumbs.Item>)}</Crumbs>; }
