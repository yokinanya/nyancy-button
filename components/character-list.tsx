"use client";

import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { characterSummaries } from "@/lib/character-summaries";
import { getText } from "@/lib/i18n";
import { usePlayerStore } from "@/lib/player-store";

export function CharacterList() {
  const locale = usePlayerStore((state) => state.locale);

  return (
    <div className="flex min-h-[calc(100dvh-9rem)] flex-col gap-3">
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
      <Link
        href="/friends"
        className="surface motion-press group mt-auto flex min-h-14 items-center justify-between gap-3 p-4 hover:border-primary/45 hover:bg-surface-raised"
      >
        <span className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
            <HeartHandshake className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">{locale === "zh-CN" ? "友链" : "Friends"}</span>
            <span className="block truncate text-xs text-muted">{locale === "zh-CN" ? "看看其他按钮站" : "Visit other button sites"}</span>
          </span>
        </span>
        <ArrowRight className="size-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
      </Link>
    </div>
  );
}

function escapeCssUrl(url: string) {
  return url.replaceAll("\\", "\\\\").replaceAll("\"", "\\\"");
}