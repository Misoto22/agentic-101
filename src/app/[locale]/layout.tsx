import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Figtree, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { Footer } from "@/components/shell/footer";
import { getParts, getRoutes } from "@/content";
import { Header } from "@/components/shell/header";
import { MotionRoot } from "@/components/motion";
import { ThemeProvider } from "@/components/theme";
import { siteUrl } from "@/lib/site";
import "../globals.css";

const sans = Figtree({ subsets: ["latin"], variable: "--font-text" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" }] };
export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params, t = await getTranslations({ locale: locale as "en", namespace: "site" });
  return { metadataBase: new URL(siteUrl), title: { default: `${t("name")} · ${t("tagline")}`, template: `%s · ${t("name")}` }, description: t("description"), icons: { icon: "/icon.svg" }, openGraph: { siteName: t("name"), type: "website", locale, images: [{ url: "/og.jpg", width: 1200, height: 630 }] } };
}
export default async function Layout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  return (
    <html data-scroll-behavior="smooth" lang={locale === "zh" ? "zh-Hans" : locale} suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <body>
        <NextIntlClientProvider><ThemeProvider><MotionRoot>
          <a href="#main" className="sr-only z-50 rounded bg-accent px-3 py-2 text-accent-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2">{t("skip")}</a>
          <Header routes={getRoutes(locale as Locale)} parts={getParts(locale as Locale).map(({ id, icon, title, text }) => ({ id, icon, title, text }))} /><main id="main">{children}</main><Footer />
        </MotionRoot></ThemeProvider></NextIntlClientProvider>
      </body>
    </html>
  );
}
