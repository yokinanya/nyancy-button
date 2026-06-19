"use client";

import Link from "next/link";
import { usePlayerStore } from "@/lib/player-store";

export default function NotFound() {
  const locale = usePlayerStore((state) => state.locale);

  return (
    <div className="page-shell">
      <div className="surface mx-auto max-w-md p-6 text-center">
        <h1 className="text-2xl font-semibold">
          {locale === "zh-CN" ? "没有找到这个按钮面板" : "Voice board not found"}
        </h1>
        <p className="mt-3 text-sm text-muted">
          {locale === "zh-CN" ? "可能还没有收录，先回首页看看已有角色。" : "This character is not available yet. Head home to see the current boards."}
        </p>
        <Link className="mt-5 inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground" href="/">
          {locale === "zh-CN" ? "返回首页" : "Back home"}
        </Link>
      </div>
    </div>
  );
}