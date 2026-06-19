import type { Character, Voice } from "./types";

export function isHiddenVoice(character: Character, voice: Voice) {
  const category = character.categories.find((item) => item.id === voice.categoryId);
  return Boolean(voice.hidden || category?.hidden);
}

export function getVisibleCategories(character: Character, showHidden: boolean) {
  if (showHidden) {
    return character.categories;
  }

  return character.categories.filter((category) => !category.hidden);
}

export function getVisibleVoices(character: Character, showHidden: boolean) {
  if (showHidden) {
    return character.voices;
  }

  return character.voices.filter((voice) => !isHiddenVoice(character, voice));
}