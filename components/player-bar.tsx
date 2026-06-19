"use client";

import { Download, ListRestart, Repeat, Repeat1, Shuffle, Square, Volume2, Waves } from "lucide-react";
import { useEffect, useRef } from "react";
import { getText } from "@/lib/i18n";
import { usePlayerStore } from "@/lib/player-store";
import type { Character, Voice } from "@/lib/types";

const loopLabels = {
  off: { "zh-CN": "不循环", "en-US": "Off" },
  one: { "zh-CN": "单条", "en-US": "One" },
  category: { "zh-CN": "分类", "en-US": "Category" },
  all: { "zh-CN": "全部", "en-US": "All" },
} as const;

const loopIcons = {
  off: Repeat,
  one: Repeat1,
  category: ListRestart,
  all: Repeat,
} as const;

export type PlaybackStatus = "idle" | "loading" | "playing" | "error";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function getAudioExtension(audioSrc: string) {
  try {
    const { pathname } = new URL(audioSrc, "https://nyancy.local");
    const extension = pathname.match(/\.[a-z0-9]+$/i)?.[0];
    return extension ?? ".mp3";
  } catch {
    return ".mp3";
  }
}

function getDownloadFileName(voice: Voice, locale: ReturnType<typeof usePlayerStore.getState>["locale"]) {
  const title = getText(voice.title, locale)
    .replace(/[\\/:*?"<>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return `${title || voice.id}${getAudioExtension(voice.audioSrc)}`;
}

function getDownloadHref(voice: Voice, locale: ReturnType<typeof usePlayerStore.getState>["locale"]) {
  const params = new URLSearchParams({
    filename: getDownloadFileName(voice, locale),
    src: voice.audioSrc,
  });
  return `/api/download?${params.toString()}`;
}

function getCompactTitle(title: string) {
  return Array.from(title).slice(0, 5).join("");
}

export function PlayerBar({
  currentVoice,
  currentTime,
  duration,
  errorMessage,
  onRandom,
  onStop,
  status,
}: {
  character: Character;
  currentVoice?: Voice;
  currentTime: number;
  duration: number;
  errorMessage?: string;
  onRandom: () => void;
  onStop: () => void;
  status: PlaybackStatus;
}) {
  const locale = usePlayerStore((state) => state.locale);
  const loopMode = usePlayerStore((state) => state.loopMode);
  const overlap = usePlayerStore((state) => state.overlap);
  const volume = usePlayerStore((state) => state.volume);
  const setLoopMode = usePlayerStore((state) => state.setLoopMode);
  const setOverlap = usePlayerStore((state) => state.setOverlap);
  const setVolume = usePlayerStore((state) => state.setVolume);
  const volumeMenuRef = useRef<HTMLDivElement>(null);
  const loopModes = ["off", "one", "category", "all"] as const;
  const nextLoopMode = loopModes[(loopModes.indexOf(loopMode) + 1) % loopModes.length];
  const LoopIcon = loopIcons[loopMode];
  const loopLabel = getText(loopLabels[loopMode], locale);
  const volumeLabel = `${Math.round(volume * 100)}%`;
  const fallbackTitle = locale === "zh-CN" ? "准备播放" : "Ready";
  const currentTitle = currentVoice ? getText(currentVoice.title, locale) : fallbackTitle;
  const displayTitle = currentVoice ? getCompactTitle(currentTitle) : currentTitle;
  const progressLabel = status === "loading"
    ? (locale === "zh-CN" ? "加载中" : "Loading")
    : status === "error"
      ? (locale === "zh-CN" ? "播放失败" : "Playback failed")
      : currentVoice
        ? `${formatTime(currentTime)} / ${formatTime(duration)}`
        : fallbackTitle;

  async function downloadVoice(voice: Voice) {
    const fileName = getDownloadFileName(voice, locale);
    const response = await fetch(getDownloadHref(voice, locale));
    if (!response.ok) {
      throw new Error("Download failed");
    }

    const objectUrl = URL.createObjectURL(await response.blob());
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = fileName;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }

  useEffect(() => {
    const volumeMenu = volumeMenuRef.current;
    if (!volumeMenu) {
      return;
    }

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (event.deltaY === 0) {
        return;
      }

      const { setVolume, volume } = usePlayerStore.getState();
      const nextVolume = volume + (event.deltaY < 0 ? 0.1 : -0.1);
      setVolume(Math.round(nextVolume * 100) / 100);
    };

    volumeMenu.addEventListener("wheel", handleWheel, { passive: false });
    return () => volumeMenu.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center">
      <div className="surface inline-flex max-w-[calc(100vw-1rem)] items-center gap-0.5 overflow-visible p-2 text-left align-middle">
        <div className="grid w-[clamp(7.5rem,16vw,8.25rem)] shrink grid-cols-[minmax(0,1fr)_auto] items-center gap-x-1">
          <p className="truncate text-sm font-semibold" title={currentTitle}>
            {displayTitle}
          </p>
          {currentVoice ? (
            <p
              className={`shrink-0 whitespace-nowrap text-xs font-normal ${status === "error" ? "text-accent" : "text-muted"}`}
              title={status === "error" ? errorMessage : progressLabel}
            >
              {progressLabel}
            </p>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            onClick={() => {
              if (currentVoice) {
                void downloadVoice(currentVoice).catch(() => undefined);
              }
            }}
            disabled={!currentVoice}
            aria-label={locale === "zh-CN" ? "下载当前音频" : "Download current audio"}
            className={`control-button player-control-button ${currentVoice ? "" : "opacity-45"}`}
          >
            <Download className="size-4" />
          </button>
          <button type="button" onClick={onRandom} className="control-button player-control-button" aria-label={locale === "zh-CN" ? "随机播放" : "Shuffle"}>
            <Shuffle className="size-4" />
          </button>
          <button type="button" onClick={onStop} className="control-button player-control-button" aria-label={locale === "zh-CN" ? "停止全部" : "Stop all"}>
            <Square className="size-4" />
          </button>
          <button type="button" onClick={() => setOverlap(!overlap)} className="control-button player-control-button" aria-pressed={overlap} aria-label={locale === "zh-CN" ? "重叠播放" : "Overlap playback"}>
            <Waves className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setLoopMode(nextLoopMode)}
            className="control-button player-control-button"
            aria-pressed={loopMode !== "off"}
            aria-label={locale === "zh-CN" ? `循环模式：${loopLabel}` : `Loop mode: ${loopLabel}`}
            title={loopLabel}
          >
            <LoopIcon className="size-4" />
          </button>
          <div
            ref={volumeMenuRef}
            className="player-volume-menu"
          >
            <button
              type="button"
              className="control-button player-control-button"
              aria-label={locale === "zh-CN" ? `音量：${volumeLabel}` : `Volume: ${volumeLabel}`}
              title={locale === "zh-CN" ? `音量：${volumeLabel}` : `Volume: ${volumeLabel}`}
            >
              <Volume2 className="size-4" aria-hidden="true" />
            </button>
            <div className="player-volume-popover">
              <span className="player-volume-value">{volumeLabel}</span>
              <input
                type="range"
                min="0"
                max="1"
                step="any"
                value={volume}
                onChange={(event) => setVolume(Number(event.target.value))}
                className="player-volume-slider"
                aria-label={locale === "zh-CN" ? "音量" : "Volume"}
                aria-valuetext={volumeLabel}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}