"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { getText } from "@/lib/i18n";
import { usePlayerStore } from "@/lib/player-store";

const themeOptions = [
  { value: "system", label: { "zh-CN": "跟随系统", "en-US": "System" }, icon: Monitor },
  { value: "light", label: { "zh-CN": "浅色", "en-US": "Light" }, icon: Sun },
  { value: "dark", label: { "zh-CN": "深色", "en-US": "Dark" }, icon: Moon },
] as const;

export function ThemeToggle() {
  const { resolvedTheme, setTheme, theme } = useTheme();
  const locale = usePlayerStore((state) => state.locale);
  const [isMounted, setIsMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const isDark = resolvedTheme === "dark";
  const CurrentIcon = !isMounted ? Monitor : isDark ? Moon : Sun;

  useEffect(() => {
    const frame = requestAnimationFrame(() => setIsMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        className="control-button"
        onClick={() => setIsOpen((value) => !value)}
        aria-expanded={isOpen}
        aria-label={locale === "zh-CN" ? "切换主题" : "Switch theme"}
      >
        <CurrentIcon className="size-4" aria-hidden="true" />
      </button>
      {isMounted && isOpen ? (
        <div className="surface absolute right-0 top-11 z-50 min-w-36 p-1 shadow-lg">
          {themeOptions.map((option) => {
            const Icon = option.icon;
            const isActive = theme === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  setTheme(option.value);
                  setIsOpen(false);
                }}
                className="motion-press flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-surface-muted"
                aria-pressed={isActive}
              >
                <Icon className="size-4" aria-hidden="true" />
                <span className="flex-1">{getText(option.label, locale)}</span>
                {isActive ? <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}