import { Button } from "@misoto22/folio";
import { useTranslations } from "next-intl";
import { ErrorPage } from "@/components/error-page";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return <ErrorPage model="lost" code="404" title={t("title")} text={t("text")}><Button asChild size="lg"><Link href="/learn">{t("back")}</Link></Button><Button asChild size="lg" variant="secondary"><Link href="/">{t("home")}</Link></Button></ErrorPage>;
}
