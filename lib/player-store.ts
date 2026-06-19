"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Locale, Translation } from "./types";
import type { LoopMode } from "./playback";

const loopModes: LoopMode[] = ["off", "one", "category", "all"];

function isLocaleValue(value: unknown): value is Locale {
  return value === "zh-CN" || value === "en-US";
}

function isLoopModeValue(value: unknown): value is LoopMode {
  return typeof value === "string" && loopModes.includes(value as LoopMode);
}

function pickPersistedState(value: unknown) {
  const state = value && typeof value === "object" ? value as Partial<PlayerState> : {};

  return {
    locale: isLocaleValue(state.locale) ? state.locale : "zh-CN",
    loopMode: isLoopModeValue(state.loopMode) ? state.loopMode : "off",
    overlap: typeof state.overlap === "boolean" ? state.overlap : false,
    volume: typeof state.volume === "number" ? Math.min(1, Math.max(0, state.volume)) : 0.8,
  };
}

type PlayerState = {
  locale: Locale;
  loopMode: LoopMode;
  overlap: boolean;
  pageTitle: Translation | null;
  volume: number;
  setLocale: (locale: Locale) => void;
  setLoopMode: (loopMode: LoopMode) => void;
  setOverlap: (overlap: boolean) => void;
  setPageTitle: (pageTitle: Translation | null) => void;
  setVolume: (volume: number) => void;
};

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set) => ({
      locale: "zh-CN",
      loopMode: "off",
      overlap: false,
      pageTitle: null,
      volume: 0.8,
      setLocale: (locale) => set({ locale }),
      setLoopMode: (loopMode) => set({ loopMode }),
      setOverlap: (overlap) => set({ overlap }),
      setPageTitle: (pageTitle) => set({ pageTitle }),
      setVolume: (volume) => set({ volume: Math.min(1, Math.max(0, volume)) }),
    }),
    {
      name: "nyancy-button-player",
      version: 1,
      migrate: (persistedState) => pickPersistedState(persistedState),
      merge: (persistedState, currentState) => ({
        ...currentState,
        ...pickPersistedState(persistedState),
      }),
      partialize: (state) => ({
        locale: state.locale,
        loopMode: state.loopMode,
        overlap: state.overlap,
        volume: state.volume,
      }),
    },
  ),
);