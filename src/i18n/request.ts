import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { localize } from "@/lib/localize";
import { ui } from "@/messages/ui";
import { routing } from "./routing";
export default getRequestConfig(async ({ requestLocale }) => {
  const asked = await requestLocale;
  const locale = hasLocale(routing.locales, asked) ? asked : routing.defaultLocale;
  return { locale, messages: localize(ui, locale), timeZone: "UTC" };
});
