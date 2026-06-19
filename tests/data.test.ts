import assert from "node:assert/strict";
import test from "node:test";
import { characters } from "@/lib/button-data";
import { characterSummaries } from "@/lib/character-summaries";
import { getAudioBaseUrl, getAudioSrc } from "@/lib/audio-url";
import { getVisibleCategories, getVisibleVoices } from "@/lib/visibility";
import type { Character } from "@/lib/types";

test("voice ids are unique and categories exist", () => {
  const voiceIds = new Set<string>();

  for (const character of characters) {
    const categoryIds = new Set(character.categories.map((category) => category.id));

    for (const voice of character.voices) {
      assert.equal(voiceIds.has(voice.id), false, `duplicate voice id: ${voice.id}`);
      assert.equal(categoryIds.has(voice.categoryId), true, `missing category for ${voice.id}`);
      assert.ok(voice.audioSrc.length > 0, `missing audio source for ${voice.id}`);
      assert.equal(voice.audioSrc.startsWith("data:audio"), false, `placeholder audio source for ${voice.id}`);
      voiceIds.add(voice.id);
    }
  }
});

test("legacy data migration includes both source characters", () => {
  const miya = characters.find((character) => character.slug === "miya");
  const monaka = characters.find((character) => character.slug === "monaka");

  assert.ok(miya, "missing Miya character");
  assert.ok(monaka, "missing Monaka character");
  assert.equal(miya.voices.length, 56);
  assert.equal(monaka.voices.length, 106);
});

test("character summaries stay in sync with full data", () => {
  assert.deepEqual(
    characterSummaries.map((character) => ({ slug: character.slug, voiceCount: character.voiceCount })),
    characters.map((character) => ({ slug: character.slug, voiceCount: character.voices.length })),
  );
});

test("audio urls use encoded character voice paths", () => {
  assert.equal(getAudioSrc("miya", "0.mp3"), "https://s3.yokina.moe/voices/miya/0.mp3");
  assert.equal(
    getAudioSrc("monaka", "monaka没有摸.mp3"),
    "https://s3.yokina.moe/voices/monaka/monaka%E6%B2%A1%E6%9C%89%E6%91%B8.mp3",
  );
});

test("audio base url normalizes scheme-less object storage host", () => {
  const previousBaseUrl = process.env.NEXT_PUBLIC_AUDIO_CDN_BASE_URL;
  process.env.NEXT_PUBLIC_AUDIO_CDN_BASE_URL = "s3.yokina.moe/";

  try {
    assert.equal(getAudioBaseUrl(), "https://s3.yokina.moe");
    assert.equal(getAudioSrc("miya", "0.mp3"), "https://s3.yokina.moe/voices/miya/0.mp3");
  } finally {
    if (previousBaseUrl === undefined) {
      delete process.env.NEXT_PUBLIC_AUDIO_CDN_BASE_URL;
    } else {
      process.env.NEXT_PUBLIC_AUDIO_CDN_BASE_URL = previousBaseUrl;
    }
  }
});

test("hidden categories and voices stay marked consistently", () => {
  for (const character of characters) {
    const categoriesById = new Map(character.categories.map((category) => [category.id, category]));

    for (const voice of character.voices) {
      const category = categoriesById.get(voice.categoryId);
      assert.ok(category, `missing category for ${voice.id}`);
      if (category.hidden) {
        assert.equal(voice.hidden, true, `voice ${voice.id} should inherit hidden category`);
      }
    }
  }
});

test("hidden visibility helpers default to public content", () => {
  const fixture: Character = {
    id: "fixture",
    slug: "fixture",
    name: { "zh-CN": "测试", "en-US": "Fixture" },
    themeColor: "#000000",
    accentColor: "#ffffff",
    categories: [
      { id: "public", name: { "zh-CN": "公开", "en-US": "Public" }, sortOrder: 1 },
      { id: "hidden", name: { "zh-CN": "隐藏", "en-US": "Hidden" }, sortOrder: 2, hidden: true },
    ],
    voices: [
      {
        id: "public-voice",
        categoryId: "public",
        title: { "zh-CN": "公开", "en-US": "Public" },
        audioSrc: "/voices/public.mp3",
        duration: 0,
        tags: [],
        createdAt: "2026-06-18",
        sortOrder: 1,
      },
      {
        id: "hidden-voice",
        categoryId: "hidden",
        title: { "zh-CN": "隐藏", "en-US": "Hidden" },
        audioSrc: "/voices/hidden.mp3",
        duration: 0,
        tags: [],
        createdAt: "2026-06-18",
        sortOrder: 2,
        hidden: true,
      },
    ],
    links: [],
  };

  assert.deepEqual(getVisibleCategories(fixture, false).map((category) => category.id), ["public"]);
  assert.deepEqual(getVisibleVoices(fixture, false).map((voice) => voice.id), ["public-voice"]);
  assert.deepEqual(getVisibleCategories(fixture, true).map((category) => category.id), ["public", "hidden"]);
  assert.deepEqual(getVisibleVoices(fixture, true).map((voice) => voice.id), ["public-voice", "hidden-voice"]);
});