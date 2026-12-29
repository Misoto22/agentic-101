import { setRequestLocale } from "next-intl/server";
import { getParts, getPlan } from "@/content";
import type { Locale } from "@/i18n/routing";
import { CourseFrame } from "@/components/lesson/course-nav";
export default async function LearnLayout({ children, params }: LayoutProps<"/[locale]/learn">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale);
  return <CourseFrame parts={getParts(locale)} plan={getPlan(locale)}>{children}</CourseFrame>;
}
