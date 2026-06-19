import type { Translation } from "./types";

export type FriendLink = {
  id: string;
  name: Translation;
  description: Translation;
  href: string;
};

export const friendLinks: FriendLink[] = [
  {
    id: "vtuber-voice-button-collection",
    name: {
      "zh-CN": "VTuber按钮集合",
      "en-US": "VTuber Button Collection",
    },
    description: {
      "zh-CN": "VTuberの音声ボタンコレクション",
      "en-US": "VTuberの音声ボタンコレクション",
    },
    href: "https://vbup-osc.github.io/vtuber-voice-button-collection/",
  },
  {
    id: "kaguranana-button",
    name: {
      "zh-CN": "七奈按钮",
      "en-US": "Nana Button",
    },
    description: {
      "zh-CN": "神乐七奈",
      "en-US": "Kagura Nana.",
    },
    href: "https://kaguranana-button-blacktunes.vercel.app/",
  },
  {
    id: "ayame-button",
    name: {
      "zh-CN": "余按钮",
      "en-US": "Ayame Button",
    },
    description: {
      "zh-CN": "百鬼绫目",
      "en-US": "Nakiri Ayame",
    },
    href: "https://ayame.ruau.top/",
  },
  {
    id: "taffy-button",
    name: {
      "zh-CN": "塔菲按钮",
      "en-US": "Taffy Button",
    },
    description: {
      "zh-CN": "永雏塔菲",
      "en-US": "Ace Taffy",
    },
    href: "https://github.com/ChowDPa02k/taffy-button",
  },
];