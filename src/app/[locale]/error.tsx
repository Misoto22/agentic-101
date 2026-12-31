"use client";
import { Button } from "@misoto22/folio";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { ErrorPage } from "@/components/error-page";
import { Link } from "@/i18n/navigation";

export default function PageError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("crash");
  useEffect(() => { console.error(error); }, [error]);
  return <ErrorPage model="broken" code={error.digest ? `500 · ${error.digest}` : "500"} title={t("title")} text={t("text")}><Button size="lg" onClick={reset}>{t("retry")}</Button><Button asChild size="lg" variant="secondary"><Link href="/">{t("home")}</Link></Button></ErrorPage>;
}
