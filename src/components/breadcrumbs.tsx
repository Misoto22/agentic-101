"use client";
import { Breadcrumb } from "@misoto22/folio";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useLocale, useTranslations } from "next-intl";
export function Breadcrumbs({ parts }: { parts: { href?: string; label: string }[] }) {
  const locale = useLocale(), t = useTranslations("nav");
  return <Breadcrumb label={t("breadcrumbs")} className="min-w-0 flex-1 [&>ol]:flex-nowrap max-sm:[&>ol>li:nth-child(2)]:hidden" separator={<CaretRightIcon aria-hidden weight="bold" className="size-3" />} items={parts.map((p, i) => ({ label: p.label, href: p.href && `/${locale}${p.href}`, className: i < parts.length - 1 ? "shrink-0 max-sm:first:hidden" : "min-w-0 flex-1 truncate" }))} />;
}
