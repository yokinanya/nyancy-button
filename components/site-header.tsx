"use client";

import Link from "next/link";
import { Languages } from "lucide-react";
import { getText, isLocale } from "@/lib/i18n";
import { usePlayerStore } from "@/lib/player-store";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const locale = usePlayerStore((state) => state.locale);
  const pageTitle = usePlayerStore((state) => state.pageTitle);
  const setLocale = usePlayerStore((state) => state.setLocale);
  const nextLocale = locale === "zh-CN" ? "en-US" : "zh-CN";
  const siteTitle = locale === "zh-CN" ? "猫猫冲按钮站" : "Nyancy Button";
  const title = pageTitle ? `${siteTitle}·${getText(pageTitle, locale)}` : siteTitle;

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle/70 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-semibold">
          <span>{title}</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLocale(isLocale(nextLocale) ? nextLocale : "zh-CN")}
            className="control-button gap-1.5 px-2 text-xs"
            aria-label={locale === "zh-CN" ? "切换语言" : "Switch language"}
          >
            <Languages className="size-4" aria-hidden="true" />
            {locale === "zh-CN" ? "中文" : "English"}
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}