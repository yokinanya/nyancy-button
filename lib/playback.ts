export type LoopMode = "off" | "one" | "category" | "all";

export function getNextVoiceId({
  currentId,
  visibleIds,
  categoryIds,
  loopMode,
}: {
  currentId: string;
  visibleIds: string[];
  categoryIds: string[];
  loopMode: LoopMode;
}) {
  if (loopMode === "off" || visibleIds.length === 0) {
    return null;
  }

  if (loopMode === "one") {
    return currentId;
  }

  const candidates = loopMode === "category" ? categoryIds : visibleIds;
  const currentIndex = candidates.indexOf(currentId);

  if (currentIndex === -1 || candidates.length === 0) {
    return candidates[0] ?? null;
  }

  return candidates[(currentIndex + 1) % candidates.length] ?? null;
}

export function getRandomVoiceId(visibleIds: string[], previousId?: string) {
  if (visibleIds.length === 0) {
    return null;
  }

  if (visibleIds.length === 1) {
    return visibleIds[0] ?? null;
  }

  const candidates = visibleIds.filter((voiceId) => voiceId !== previousId);
  return candidates[Math.floor(Math.random() * candidates.length)] ?? visibleIds[0] ?? null;
}