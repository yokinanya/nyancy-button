"use client";

import { useEffect } from "react";
import { usePlayerStore } from "@/lib/player-store";
import type { Translation } from "@/lib/types";

export function PageTitleSync({ title }: { title: Translation }) {
  const setPageTitle = usePlayerStore((state) => state.setPageTitle);

  useEffect(() => {
    setPageTitle(title);

    return () => setPageTitle(null);
  }, [setPageTitle, title]);

  return null;
}