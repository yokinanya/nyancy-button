export type Locale = "zh-CN" | "en-US";

export type Translation = Record<Locale, string>;

export type VoiceCategory = {
  id: string;
  name: Translation;
  sortOrder: number;
  hidden?: boolean;
};

export type VoiceSource = {
  label: Translation;
  url?: string;
};

export type Voice = {
  id: string;
  categoryId: string;
  title: Translation;
  audioSrc: string;
  duration: number;
  tags: string[];
  source?: VoiceSource;
  createdAt: string;
  sortOrder: number;
  hidden?: boolean;
};

export type Character = {
  id: string;
  slug: string;
  name: Translation;
  themeColor: string;
  accentColor: string;
  buttonColor?: string;
  buttonTextColor?: string;
  coverImageUrl?: string;
  audioPathPrefix?: string;
  categories: VoiceCategory[];
  voices: Voice[];
  links: VoiceSource[];
};

export type CharacterSummary = Pick<
  Character,
  "id" | "slug" | "name" | "themeColor" | "accentColor" | "buttonColor" | "buttonTextColor" | "coverImageUrl"
> & {
  voiceCount: number;
};