import { writeFile } from "node:fs/promises";

const legacySources = [
  {
    slug: "miya",
    id: "miya",
    name: "喵田弥夜",
    repo: "yokinanya/miya-button",
    themeColor: "#5f89a4",
    accentColor: "#ff4081",
    buttonColor: "#f4efe4",
    buttonTextColor: "#75675b",
    coverImageUrl: "https://s3.yokina.moe/characters/miya/background-31b1b64a8c36174b.webp",
    categorySlugs: {
      未分类: "uncategorized",
      普通: "normal",
      卖萌: "cute",
      怪叫: "scream",
      阴阳: "sarcasm",
    },
  },
  {
    slug: "monaka",
    id: "monaka",
    name: "桃井最中",
    repo: "yokinanya/monaka-button",
    themeColor: "#f7a7b8",
    accentColor: "#93a3b3",
    buttonColor: "#fbd4dc",
    buttonTextColor: "#5f505f",
    coverImageUrl: "https://s3.yokina.moe/characters/monaka/background-e757ce5c00806800.webp",
    categorySlugs: {
      未分类: "uncategorized",
      问候: "greeting",
      可爱: "cute",
      委屈: "wronged",
      怪话: "weird",
      惊吓: "scare",
      跳脸: "tease",
      唱歌: "singing",
      台词: "lines",
      亲亲猪猪宝贝: "kiss-baby",
    },
  },
];

function translation(value, fallback) {
  const zh = value?.["zh-CN"] || fallback;
  const en = value?.["en-US"] || zh;
  return { "zh-CN": zh, "en-US": en };
}

function compactObject(value) {
  if (Array.isArray(value)) {
    return value.map(compactObject);
  }

  if (!value || typeof value !== "object") {
    return value;
  }

  return Object.fromEntries(
    Object.entries(value)
      .filter(([, entryValue]) => entryValue !== undefined && entryValue !== false)
      .map(([key, entryValue]) => [key, compactObject(entryValue)]),
  );
}

async function fetchJson(repo, filePath, attempt = 1) {
  const url = `https://raw.githubusercontent.com/${repo}/master/${filePath}`;
  let response;

  try {
    response = await fetch(url);
  } catch (error) {
    if (attempt < 3) {
      return fetchJson(repo, filePath, attempt + 1);
    }

    throw error;
  }

  if (!response.ok) {
    if (attempt < 3 && response.status >= 500) {
      return fetchJson(repo, filePath, attempt + 1);
    }

    throw new Error(`Failed to fetch ${repo}/${filePath}: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

async function buildCharacter(source) {
  const [legacyCategories, legacyVoices] = await Promise.all([
    fetchJson(source.repo, "setting/translate/category.json"),
    fetchJson(source.repo, "setting/translate/01_voices.json"),
  ]);

  const categories = legacyCategories.map((category, index) => ({
    id: source.categorySlugs[category.name] || `category-${index + 1}`,
    legacyName: category.name,
    name: translation(category.translate, category.name),
    sortOrder: index + 1,
    hidden: Boolean(category.hide),
  }));
  const categoryByLegacyName = new Map(categories.map((category) => [category.legacyName, category]));

  return compactObject({
    id: source.id,
    slug: source.slug,
    name: { "zh-CN": source.name, "en-US": source.name },
    themeColor: source.themeColor,
    accentColor: source.accentColor,
    buttonColor: source.buttonColor,
    buttonTextColor: source.buttonTextColor,
    coverImageUrl: source.coverImageUrl,
    audioPathPrefix: `voices/${source.slug}`,
    categories: categories.map((category) => {
      const cleanCategory = { ...category };
      delete cleanCategory.legacyName;
      return cleanCategory;
    }),
    voices: legacyVoices.map((voice, index) => {
      const category = categoryByLegacyName.get(voice.category) || categories[0];
      return {
        id: `${source.slug}-${String(index + 1).padStart(3, "0")}`,
        categoryId: category.id,
        title: translation(voice.translate, voice.name),
        audioPath: voice.path,
        duration: 0,
        tags: [voice.category].filter(Boolean),
        source: voice.mark
          ? {
              label: { "zh-CN": voice.mark.title, "en-US": voice.mark.title },
              url: voice.mark.url,
            }
          : undefined,
        createdAt: voice.date || "2026-06-18",
        sortOrder: index + 1,
        hidden: Boolean(voice.hide || category.hidden),
      };
    }),
    links: [
      {
        label: { "zh-CN": "旧版按钮站源码", "en-US": "Legacy button source" },
        url: `https://github.com/${source.repo}`,
      },
    ],
  });
}

const characters = await Promise.all(legacySources.map(buildCharacter));
const file = `import { getAudioSrc } from "./audio-url";\nimport type { Character, Voice } from "./types";\n\ntype LegacyVoice = Omit<Voice, "audioSrc"> & {\n  audioPath: string;\n};\n\ntype LegacyCharacter = Omit<Character, "voices"> & {\n  voices: LegacyVoice[];\n};\n\nconst legacyCharacters: LegacyCharacter[] = ${JSON.stringify(characters, null, 2)};\n\nexport const characters: Character[] = legacyCharacters.map((character) => ({\n  ...character,\n  voices: character.voices.map(({ audioPath, ...voice }) => ({\n    ...voice,\n    audioSrc: getAudioSrc(character.slug, audioPath),\n  })),\n}));\n\nexport function getCharacter(slug: string) {\n  return characters.find((character) => character.slug === slug);\n}\n\nexport function getVoiceCount(character: Character) {\n  return character.voices.length;\n}\n`;
const summaries = characters.map((character) => ({
  id: character.id,
  slug: character.slug,
  name: character.name,
  themeColor: character.themeColor,
  accentColor: character.accentColor,
  buttonColor: character.buttonColor,
  buttonTextColor: character.buttonTextColor,
  coverImageUrl: character.coverImageUrl,
  voiceCount: character.voices.length,
}));
const summariesFile = `import type { CharacterSummary } from "./types";\n\nexport const characterSummaries: CharacterSummary[] = ${JSON.stringify(summaries, null, 2)};\n`;

await Promise.all([
  writeFile(new URL("../lib/button-data.ts", import.meta.url), file, "utf8"),
  writeFile(new URL("../lib/character-summaries.ts", import.meta.url), summariesFile, "utf8"),
]);
console.log(`Generated lib/button-data.ts and lib/character-summaries.ts with ${characters.reduce((count, character) => count + character.voices.length, 0)} voices.`);