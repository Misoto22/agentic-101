"use client";
import { Button } from "@misoto22/folio";
import { MoonIcon, SunIcon } from "@phosphor-icons/react/dist/ssr";
import { useTranslations } from "next-intl";
import { ThemeProvider as Provider, useTheme } from "next-themes";
import { type ReactNode, useRef } from "react";
import { smooth } from "@/lib/transition";

/** The script that sets the theme before first paint only matters in the server's HTML. In the browser it is marked as data, or React reports it on pages it renders there, such as the 404. */
const script = { type: typeof window === "undefined" ? "text/javascript" : "application/json" };
export const ThemeProvider = ({ children }: { children: ReactNode }) => <Provider attribute={["class", "data-theme"]} defaultTheme="system" enableSystem disableTransitionOnChange scriptProps={script}>{children}</Provider>;

/** Switches between light and dark. The new theme opens as a circle from `from`. The class is set here as well, so the new picture is ready at once. */
export function useThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  return (from?: DOMRect) => { const to = resolvedTheme === "dark" ? "light" : "dark"; smooth(() => { const root = document.documentElement; root.classList.remove("light", "dark"); root.classList.add(to); root.dataset.theme = to; root.style.colorScheme = to; setTheme(to); }, "theme", from); };
}
export function ThemeToggle() {
  const t = useTranslations("nav"), change = useThemeSwitch(), box = useRef<HTMLSpanElement>(null);
  return (
    <Button iconOnly size="sm" variant="ghost" aria-label={t("theme")} onClick={() => change(box.current?.getBoundingClientRect())}><span ref={box} className="grid">
      <SunIcon aria-hidden weight="duotone" className="size-5 dark:hidden" />
      <MoonIcon aria-hidden weight="duotone" className="hidden size-5 dark:block" /></span>
    </Button>
  );
}
