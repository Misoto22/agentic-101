import { TooltipProvider } from "@misoto22/folio";
import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Figtree, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { Footer } from "@/components/shell/footer";
import { getParts, getPlan } from "@/content";
import { Header } from "@/components/shell/header";
import { MotionRoot } from "@/components/motion";
import { ThemeProvider } from "@/components/theme";
import { languageTag } from "@/lib/seo";
import { author, siteUrl } from "@/lib/site";
import "../globals.css";

const sans = Figtree({ subsets: ["latin"], variable: "--font-text" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", preload: false });
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" }] };
export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params, t = await getTranslations({ locale: locale as "en", namespace: "site" });
  return { metadataBase: new URL(siteUrl), title: { default: `${t("name")} · ${t("tagline")}`, template: `%s · ${t("name")}` }, description: t("description"), applicationName: t("name"), robots: { index: true, follow: true, "max-image-preview": "large" }, authors: [{ name: author.name, url: author.links.find((l) => l.id === "website")!.url }], icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/icon-96.png", sizes: "96x96", type: "image/png" }], apple: "/apple-icon.png" } };
}
export default async function Layout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  return (
    <html data-look="capsule" data-scroll-behavior="smooth" lang={languageTag[locale]} suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <body>
        <NextIntlClientProvider><ThemeProvider><MotionRoot><TooltipProvider delayDuration={1500} skipDelayDuration={500}>
          <a href="#main" className="sr-only z-50 rounded bg-accent px-3 py-2 text-accent-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2">{t("skip")}</a>
          <Header plan={getPlan(locale as Locale)} parts={getParts(locale as Locale).map(({ id, icon, title, text }) => ({ id, icon, title, text }))} /><main id="main">{children}</main><Footer />
        </TooltipProvider></MotionRoot></ThemeProvider></NextIntlClientProvider>
      </body>
    </html>
  );
}
