import { buttonVariants } from "@heroui/styles";
import { useTranslations } from "next-intl";
import { ErrorPage } from "@/components/error-page";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return <ErrorPage model="lost" code="404" title={t("title")} text={t("text")}><Link href="/learn" className={buttonVariants({ variant: "primary", size: "lg" })}>{t("back")}</Link><Link href="/" className={buttonVariants({ variant: "secondary", size: "lg" })}>{t("home")}</Link></ErrorPage>;
}
