"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { EyeOff, Loader2, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { getText } from "@/lib/i18n";
import { getNextVoiceId, getRandomVoiceId } from "@/lib/playback";
import { usePlayerStore } from "@/lib/player-store";
import { searchVoices } from "@/lib/search";
import { getVisibleCategories, getVisibleVoices, isHiddenVoice } from "@/lib/visibility";
import type { Character, Voice } from "@/lib/types";
import { PlaybackStatus, PlayerBar } from "./player-bar";

type ActiveAudio = {
  audio: HTMLAudioElement;
  instanceId: number;
  stopped: boolean;
  voiceId: string;
};

type VoiceProgress = {
  currentTime: number;
  duration: number;
};

type PlaybackState = {
  currentVoiceId?: string;
  currentTime: number;
  duration: number;
  errorMessage?: string;
  status: PlaybackStatus;
};

const maxOverlappingAudios = 6;
const searchDebounceMs = 250;

const defaultPlaybackState: PlaybackState = {
  currentTime: 0,
  duration: 0,
  status: "idle",
};

export function VoiceBoard({ character }: { character: Character }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();
  const [activeIds, setActiveIds] = useState<string[]>([]);
  const [lastPlayedId, setLastPlayedId] = useState<string>();
  const [playbackState, setPlaybackState] = useState<PlaybackState>(defaultPlaybackState);
  const audios = useRef<ActiveAudio[]>([]);
  const audioInstanceId = useRef(0);
  const [voiceProgress, setVoiceProgress] = useState<Record<string, VoiceProgress>>({});
  const locale = usePlayerStore((state) => state.locale);
  const loopMode = usePlayerStore((state) => state.loopMode);
  const overlap = usePlayerStore((state) => state.overlap);
  const volume = usePlayerStore((state) => state.volume);
  const query = searchParams.get("q") ?? "";
  const [searchState, setSearchState] = useState(() => ({ query, value: query }));
  const showHidden = searchParams.get("showHidden") === "1";
  const shouldSyncSearchInput = searchState.query !== query && (
    searchState.value === searchState.query || searchState.value === query
  );
  const searchInput = shouldSyncSearchInput ? query : searchState.value;

  if (shouldSyncSearchInput) {
    setSearchState({ query, value: query });
  }

  const visibleVoices = useMemo(() => getVisibleVoices(character, showHidden), [character, showHidden]);
  const visibleCategories = useMemo(() => {
    const visibleCategoryIds = new Set(visibleVoices.map((voice) => voice.categoryId));
    return getVisibleCategories(character, showHidden).filter((category) => visibleCategoryIds.has(category.id));
  }, [character, showHidden, visibleVoices]);
  const filteredVoices = useMemo(
    () => [...searchVoices(visibleVoices, query, locale)].sort((a, b) => a.sortOrder - b.sortOrder),
    [query, locale, visibleVoices],
  );
  const categorySections = useMemo(() => visibleCategories
    .map((category) => ({
      category,
      voices: filteredVoices.filter((voice) => voice.categoryId === category.id),
    }))
    .filter((section) => section.voices.length > 0), [filteredVoices, visibleCategories]);

  const currentVoice = useMemo(
    () => character.voices.find((voice) => voice.id === playbackState.currentVoiceId),
    [character.voices, playbackState.currentVoiceId],
  );
  const latestPlaybackRef = useRef({ filteredVoices, locale, loopMode, overlap, volume });

  useEffect(() => {
    latestPlaybackRef.current = { filteredVoices, locale, loopMode, overlap, volume };
  }, [filteredVoices, locale, loopMode, overlap, volume]);

  function getAudioProgress(audio: HTMLAudioElement, fallbackDuration = 0) {
    return {
      currentTime: audio.currentTime,
      duration: Number.isFinite(audio.duration) ? audio.duration : fallbackDuration,
    };
  }

  function isActiveAudio(entry: ActiveAudio) {
    return !entry.stopped && audios.current.some((item) => item.instanceId === entry.instanceId);
  }

  function getLatestActiveAudio() {
    return audios.current.findLast((entry) => !entry.stopped);
  }

  function getLatestVoiceProgress(voiceId: string) {
    const latestEntry = audios.current.findLast((entry) => !entry.stopped && entry.voiceId === voiceId);
    return latestEntry ? getAudioProgress(latestEntry.audio) : null;
  }

  const updateUrl = useCallback((updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    for (const [key, value] of Object.entries(updates)) {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    }

    const nextQuery = params.toString();
    startTransition(() => {
      router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, { scroll: false });
    });
  }, [pathname, router, searchParams, startTransition]);

  useEffect(() => {
    if (searchInput === query) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      updateUrl({ q: searchInput || null });
    }, searchDebounceMs);

    return () => window.clearTimeout(timeoutId);
  }, [query, searchInput, updateUrl]);

  function cleanupAudio(entry: ActiveAudio) {
    entry.stopped = true;
    audios.current = audios.current.filter((item) => item.instanceId !== entry.instanceId);
    const hasSameVoiceActive = audios.current.some((item) => !item.stopped && item.voiceId === entry.voiceId);
    const latestEntry = getLatestActiveAudio();

    setActiveIds((ids) => (hasSameVoiceActive ? ids : ids.filter((id) => id !== entry.voiceId)));
    setVoiceProgress((progress) => {
      const nextProgress = { ...progress };
      const remainingProgress = getLatestVoiceProgress(entry.voiceId);

      if (remainingProgress) {
        nextProgress[entry.voiceId] = remainingProgress;
      } else {
        delete nextProgress[entry.voiceId];
      }

      return nextProgress;
    });
    setPlaybackState((state) => (
      state.currentVoiceId === entry.voiceId && state.status !== "error"
        ? latestEntry
          ? { ...state, currentVoiceId: latestEntry.voiceId, ...getAudioProgress(latestEntry.audio), status: "playing" }
          : { ...state, currentTime: 0, status: "idle" }
        : state
    ));
  }

  function stopAll() {
    for (const entry of audios.current) {
      entry.stopped = true;
      entry.audio.pause();
      entry.audio.currentTime = 0;
      entry.audio.removeAttribute("src");
      entry.audio.load();
    }
    audios.current = [];
    setActiveIds([]);
    setVoiceProgress({});
    setPlaybackState(defaultPlaybackState);
  }

  function trimOverlappingAudios() {
    if (audios.current.length < maxOverlappingAudios) {
      return;
    }

    const [oldestAudio, ...remainingAudios] = audios.current;
    if (oldestAudio) {
      oldestAudio.stopped = true;
      oldestAudio.audio.pause();
      oldestAudio.audio.removeAttribute("src");
      oldestAudio.audio.load();
    }
    audios.current = remainingAudios;
    if (oldestAudio) {
      const hasSameVoiceActive = audios.current.some((entry) => !entry.stopped && entry.voiceId === oldestAudio.voiceId);
      setActiveIds((ids) => (hasSameVoiceActive ? ids : ids.filter((id) => id !== oldestAudio.voiceId)));
      setVoiceProgress((progress) => {
        const nextProgress = { ...progress };
        const remainingProgress = getLatestVoiceProgress(oldestAudio.voiceId);

        if (remainingProgress) {
          nextProgress[oldestAudio.voiceId] = remainingProgress;
        } else {
          delete nextProgress[oldestAudio.voiceId];
        }

        return nextProgress;
      });
    }
  }

  function playVoice(voice: Voice) {
    const settings = latestPlaybackRef.current;

    if (!settings.overlap) {
      stopAll();
    } else {
      trimOverlappingAudios();
    }

    const audio = new Audio(voice.audioSrc);
    const entry: ActiveAudio = {
      audio,
      instanceId: audioInstanceId.current + 1,
      stopped: false,
      voiceId: voice.id,
    };
    audioInstanceId.current = entry.instanceId;
    audio.preload = "auto";
    audio.volume = settings.volume;
    setPlaybackState({ currentVoiceId: voice.id, currentTime: 0, duration: voice.duration, status: "loading" });
    const updateProgress = () => {
      if (!isActiveAudio(entry)) {
        return;
      }

      const progress = getAudioProgress(audio, voice.duration);
      setVoiceProgress((state) => ({ ...state, [voice.id]: progress }));
      setPlaybackState((state) => (
        state.currentVoiceId === voice.id
          ? {
              ...state,
              ...progress,
            }
          : state
      ));
    };
    audio.addEventListener("loadedmetadata", updateProgress);
    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("playing", () => {
      if (!isActiveAudio(entry)) {
        return;
      }

      setPlaybackState((state) => (
        state.currentVoiceId === voice.id ? { ...state, status: "playing", errorMessage: undefined } : state
      ));
    });
    audio.addEventListener("error", () => {
      if (!isActiveAudio(entry)) {
        return;
      }

      cleanupAudio(entry);
      setPlaybackState({
        currentVoiceId: voice.id,
        currentTime: 0,
        duration: 0,
        errorMessage: latestPlaybackRef.current.locale === "zh-CN" ? "音频加载失败，请检查 CDN 路径。" : "Audio failed to load. Check the CDN path.",
        status: "error",
      });
    });
    audio.addEventListener("ended", () => {
      if (!isActiveAudio(entry)) {
        return;
      }

      cleanupAudio(entry);
      const { filteredVoices: latestFilteredVoices, loopMode: latestLoopMode } = latestPlaybackRef.current;
      const visibleIds = latestFilteredVoices.map((item) => item.id);
      const categoryIds = latestFilteredVoices.filter((item) => item.categoryId === voice.categoryId).map((item) => item.id);
      const nextId = getNextVoiceId({ currentId: voice.id, visibleIds, categoryIds, loopMode: latestLoopMode });
      const nextVoice = latestFilteredVoices.find((item) => item.id === nextId);
      if (nextVoice) {
        playVoice(nextVoice);
      }
    });
    audios.current.push(entry);
    setActiveIds((ids) => [...new Set([...ids, voice.id])]);
    setVoiceProgress((state) => ({ ...state, [voice.id]: { currentTime: 0, duration: voice.duration } }));
    setLastPlayedId(voice.id);
    void audio.play().catch(() => {
      if (!isActiveAudio(entry)) {
        return;
      }

      cleanupAudio(entry);
      setPlaybackState({
        currentVoiceId: voice.id,
        currentTime: 0,
        duration: 0,
        errorMessage: latestPlaybackRef.current.locale === "zh-CN" ? "浏览器阻止了播放，请再点一次。" : "Playback was blocked. Try tapping again.",
        status: "error",
      });
    });
  }

  function playRandom() {
    const randomId = getRandomVoiceId(filteredVoices.map((voice) => voice.id), lastPlayedId);
    const voice = filteredVoices.find((item) => item.id === randomId);
    if (voice) {
      playVoice(voice);
    }
  }

  useEffect(() => {
    for (const entry of audios.current) {
      entry.audio.volume = volume;
    }
  }, [volume]);

  useEffect(() => () => {
    for (const entry of audios.current) {
      entry.stopped = true;
      entry.audio.pause();
      entry.audio.removeAttribute("src");
      entry.audio.load();
    }
    audios.current = [];
  }, []);

  return (
    <div className="page-shell">
      <section className="surface mb-4 p-3">
        <div className="flex flex-col gap-3 md:flex-row">
          <input
            type="search"
            value={searchInput}
            onChange={(event) => setSearchState({ query, value: event.target.value })}
            aria-label={locale === "zh-CN" ? "搜索按钮、标签、来源" : "Search voices, tags, sources"}
            placeholder={locale === "zh-CN" ? "搜索按钮、标签、来源" : "Search voices, tags, sources"}
            className="ui-focus search-input flex-1 rounded-lg border border-border-subtle bg-surface px-3 text-sm outline-none"
          />
          {showHidden ? (
            <button
              type="button"
              onClick={() => updateUrl({ showHidden: null })}
              className="motion-press inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-accent/40 bg-accent/10 px-3 text-sm text-accent"
            >
              <EyeOff className="size-4" aria-hidden="true" />
              {locale === "zh-CN" ? "隐藏内容已显示" : "Hidden shown"}
            </button>
          ) : null}
        </div>
      </section>

      <div className="space-y-5">
        {categorySections.map(({ category, voices }) => (
          <section key={category.id} className="motion-list-item space-y-2.5">
            <h2 className="flex items-center gap-2 text-base font-semibold" style={{ color: character.themeColor }}>
              {getText(category.name, locale)}
              {category.hidden ? <EyeOff className="size-4" aria-hidden="true" /> : null}
            </h2>
            <div className="flex flex-wrap gap-3">
              {voices.map((voice) => {
                const isActive = activeIds.includes(voice.id);
                const isHidden = isHiddenVoice(character, voice);
                const isLoading = playbackState.currentVoiceId === voice.id && playbackState.status === "loading";
                const isError = playbackState.currentVoiceId === voice.id && playbackState.status === "error";
                const activeProgress = voiceProgress[voice.id];
                const progress = activeProgress && activeProgress.duration > 0
                  ? Math.min(100, (activeProgress.currentTime / activeProgress.duration) * 100)
                  : 0;
                const buttonColor = character.buttonColor ?? `${character.themeColor}26`;
                const buttonTextColor = character.buttonTextColor ?? "rgb(var(--foreground))";
                const buttonStyle = {
                  background: buttonColor,
                  borderColor: isActive ? character.accentColor : `${character.themeColor}66`,
                  color: buttonTextColor,
                  boxShadow: isActive ? `0 0 0 2px ${character.accentColor}44` : undefined,
                };
                return (
                  <button
                    key={voice.id}
                    type="button"
                    onClick={() => playVoice(voice)}
                    className="group relative max-w-full overflow-hidden rounded-full border text-left text-foreground shadow-sm"
                    style={buttonStyle}
                  >
                    <span
                      className="absolute inset-y-0 left-0 w-full origin-left rounded-full opacity-40 transition-[transform] duration-300 ease-out"
                      style={{ background: character.themeColor, transform: `scaleX(${progress / 100})` }}
                      aria-hidden="true"
                    />
                    <span className="relative flex min-h-8 items-center gap-2 px-4 py-1.5">
                      {isLoading ? <Loader2 className="size-4 animate-spin" /> : isActive ? <Pause className="size-4" /> : <Play className="size-4" />}
                      <span className="min-w-0 text-sm leading-5">{getText(voice.title, locale)}</span>
                    </span>
                    <span className="relative flex items-center gap-2 px-4 pb-1">
                      {isHidden ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-[0.68rem] text-accent">
                          <EyeOff className="size-3" aria-hidden="true" />
                          hide
                        </span>
                      ) : null}
                      {isError ? <span className="text-xs text-accent">{locale === "zh-CN" ? "失败" : "Error"}</span> : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {categorySections.length === 0 ? (
        <section className="surface mt-4 p-6 text-center text-sm text-muted">
          {locale === "zh-CN" ? "没有找到匹配的按钮。" : "No matching voices found."}
        </section>
      ) : null}

      <PlayerBar
        character={character}
        currentTime={playbackState.currentTime}
        currentVoice={currentVoice}
        duration={playbackState.duration}
        errorMessage={playbackState.errorMessage}
        onRandom={playRandom}
        onStop={stopAll}
        status={playbackState.status}
      />
    </div>
  );
}