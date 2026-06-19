import Fuse from "fuse.js";
import type { Locale, Voice } from "./types";

const fuseCache = new WeakMap<Voice[], Map<Locale, Fuse<Voice>>>();

function getFuse(voices: Voice[], locale: Locale) {
  let localeCache = fuseCache.get(voices);

  if (!localeCache) {
    localeCache = new Map();
    fuseCache.set(voices, localeCache);
  }

  const cachedFuse = localeCache.get(locale);
  if (cachedFuse) {
    return cachedFuse;
  }

  const fuse = new Fuse(voices, {
    threshold: 0.34,
    ignoreLocation: true,
    keys: [
      { name: `title.${locale}`, weight: 0.55 },
      { name: "title.zh-CN", weight: 0.25 },
      { name: "title.en-US", weight: 0.15 },
      { name: "tags", weight: 0.2 },
      { name: "source.label.zh-CN", weight: 0.1 },
    ],
  });

  localeCache.set(locale, fuse);
  return fuse;
}

export function searchVoices(voices: Voice[], query: string, locale: Locale) {
  const normalizedQuery = query.trim();

  if (!normalizedQuery) {
    return voices;
  }

  return getFuse(voices, locale).search(normalizedQuery).map((result) => result.item);
}