"use client";
import { Button } from "@heroui/react";
import { buttonVariants } from "@heroui/styles";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { ErrorPage } from "@/components/error-page";
import { Link } from "@/i18n/navigation";

export default function PageError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("crash");
  useEffect(() => { console.error(error); }, [error]);
  return <ErrorPage model="broken" code={error.digest ? `500 · ${error.digest}` : "500"} title={t("title")} text={t("text")}><Button size="lg" onPress={reset}>{t("retry")}</Button><Link href="/" className={buttonVariants({ variant: "secondary", size: "lg" })}>{t("home")}</Link></ErrorPage>;
}
