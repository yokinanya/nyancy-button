"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { characterSummaries } from "@/lib/character-summaries";
import { getText } from "@/lib/i18n";
import { usePlayerStore } from "@/lib/player-store";

export function CharacterList() {
  const locale = usePlayerStore((state) => state.locale);

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {characterSummaries.map((character) => (
        <Link
          key={character.id}
          href={`/${character.slug}`}
          className="surface motion-press group relative flex aspect-21/9 min-h-32 flex-col justify-between gap-4 overflow-hidden p-4 hover:border-primary/45 hover:bg-surface-raised"
          style={{ borderColor: `${character.themeColor}55` }}
        >
          {character.coverImageUrl ? (
            <>
              <div
                className="absolute inset-0 bg-cover bg-center opacity-90 transition duration-200 group-hover:scale-[1.02] group-hover:opacity-100"
                style={{ backgroundImage: `url("${escapeCssUrl(character.coverImageUrl)}")` }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/72 via-black/36 to-black/12" />
            </>
          ) : (
            <div
              className="absolute inset-0 opacity-70"
              style={{ background: `linear-gradient(135deg, ${character.themeColor}dd, ${character.accentColor}99)` }}
            />
          )}
          <div className="relative flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold text-white">{getText(character.name, locale)}</h2>
              <p className="mt-1 font-mono text-[11px] text-white/75">{character.slug}</p>
            </div>
            <span className="rounded-md border border-white/30 bg-black/30 px-2 py-1 text-xs text-white shadow-sm">
              {locale === "zh-CN" ? `${character.voiceCount} 个` : `${character.voiceCount} voices`}
            </span>
          </div>
          <div className="relative flex items-center justify-between text-sm text-white/85">
            <span>{locale === "zh-CN" ? "进入按钮面板" : "Open board"}</span>
            <ArrowRight className="size-5 text-white transition group-hover:translate-x-0.5" aria-hidden="true" />
          </div>
        </Link>
      ))}
    </div>
  );
}

function escapeCssUrl(url: string) {
  return url.replaceAll("\\", "\\\\").replaceAll("\"", "\\\"");
}