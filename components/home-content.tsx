"use client";

import { usePlayerStore } from "@/lib/player-store";
import { CharacterList } from "./character-list";

export function HomeContent() {
  const locale = usePlayerStore((state) => state.locale);

  return (
    <div className="page-shell flex max-w-6xl flex-col gap-4">
      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold">{locale === "zh-CN" ? "选择角色" : "Choose a character"}</h2>
          </div>
        </div>
        <CharacterList />
      </section>
    </div>
  );
}