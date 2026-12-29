"use client";
import { Button } from "@heroui/react";
import { MoonIcon, SunIcon } from "@phosphor-icons/react/dist/ssr";
import { useTranslations } from "next-intl";
import { ThemeProvider as Provider, useTheme } from "next-themes";
import { type ReactNode, useRef } from "react";
import { smooth } from "@/lib/transition";

export const ThemeProvider = ({ children }: { children: ReactNode }) => <Provider attribute={["class", "data-theme"]} defaultTheme="system" enableSystem disableTransitionOnChange>{children}</Provider>;

export function ThemeToggle() {
  const t = useTranslations("nav"), { resolvedTheme, setTheme } = useTheme(), box = useRef<HTMLSpanElement>(null);
  // The new theme opens as a circle from the button. The class is set here as well, so the new picture is ready at once.
  const change = () => { const to = resolvedTheme === "dark" ? "light" : "dark"; smooth(() => { const root = document.documentElement; root.classList.remove("light", "dark"); root.classList.add(to); root.dataset.theme = to; root.style.colorScheme = to; setTheme(to); }, "theme", box.current?.getBoundingClientRect()); };
  return (
    <Button isIconOnly size="sm" variant="ghost" aria-label={t("theme")} onPress={change}><span ref={box} className="grid">
      <SunIcon aria-hidden weight="duotone" className="size-5 dark:hidden" />
      <MoonIcon aria-hidden weight="duotone" className="hidden size-5 dark:block" /></span>
    </Button>
  );
}
