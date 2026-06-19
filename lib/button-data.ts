import { getAudioSrc } from "./audio-url";
import type { Character, Voice } from "./types";

type LegacyVoice = Omit<Voice, "audioSrc"> & {
  audioPath: string;
};

type LegacyCharacter = Omit<Character, "voices"> & {
  voices: LegacyVoice[];
};

const legacyCharacters: LegacyCharacter[] = [
  {
    "id": "miya",
    "slug": "miya",
    "name": {
      "zh-CN": "喵田弥夜",
      "en-US": "喵田弥夜"
    },
    "themeColor": "#5f89a4",
    "accentColor": "#ff4081",
    "buttonColor": "#f4efe4",
    "buttonTextColor": "#75675b",
    "coverImageUrl": "https://s3.yokina.moe/characters/miya/background-31b1b64a8c36174b.webp",
    "audioPathPrefix": "voices/miya",
    "categories": [
      {
        "id": "uncategorized",
        "name": {
          "zh-CN": "未分类",
          "en-US": "未分类"
        },
        "sortOrder": 1
      },
      {
        "id": "normal",
        "name": {
          "zh-CN": "普通",
          "en-US": "普通"
        },
        "sortOrder": 2
      },
      {
        "id": "cute",
        "name": {
          "zh-CN": "卖萌",
          "en-US": "卖萌"
        },
        "sortOrder": 3
      },
      {
        "id": "scream",
        "name": {
          "zh-CN": "怪叫",
          "en-US": "怪叫"
        },
        "sortOrder": 4
      },
      {
        "id": "sarcasm",
        "name": {
          "zh-CN": "阴阳",
          "en-US": "阴阳"
        },
        "sortOrder": 5
      }
    ],
    "voices": [
      {
        "id": "miya-001",
        "categoryId": "normal",
        "title": {
          "zh-CN": "表演绝活",
          "en-US": "表演绝活"
        },
        "audioPath": "0.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 1
      },
      {
        "id": "miya-002",
        "categoryId": "cute",
        "title": {
          "zh-CN": "iloveyou",
          "en-US": "iloveyou"
        },
        "audioPath": "1.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 2
      },
      {
        "id": "miya-003",
        "categoryId": "normal",
        "title": {
          "zh-CN": "你才千岁幼猫",
          "en-US": "你才千岁幼猫"
        },
        "audioPath": "2.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 3
      },
      {
        "id": "miya-004",
        "categoryId": "cute",
        "title": {
          "zh-CN": "坏蛋",
          "en-US": "坏蛋"
        },
        "audioPath": "3.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 4
      },
      {
        "id": "miya-005",
        "categoryId": "normal",
        "title": {
          "zh-CN": "我信了你的鬼话",
          "en-US": "我信了你的鬼话"
        },
        "audioPath": "4.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 5
      },
      {
        "id": "miya-006",
        "categoryId": "normal",
        "title": {
          "zh-CN": "来打我",
          "en-US": "来打我"
        },
        "audioPath": "5.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 6
      },
      {
        "id": "miya-007",
        "categoryId": "normal",
        "title": {
          "zh-CN": "说别人憨的人",
          "en-US": "说别人憨的人"
        },
        "audioPath": "6.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 7
      },
      {
        "id": "miya-008",
        "categoryId": "cute",
        "title": {
          "zh-CN": "欸嘿",
          "en-US": "欸嘿"
        },
        "audioPath": "7.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 8
      },
      {
        "id": "miya-009",
        "categoryId": "scream",
        "title": {
          "zh-CN": "nya",
          "en-US": "nya"
        },
        "audioPath": "8.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 9
      },
      {
        "id": "miya-010",
        "categoryId": "normal",
        "title": {
          "zh-CN": "啊我输了",
          "en-US": "啊我输了"
        },
        "audioPath": "9.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 10
      },
      {
        "id": "miya-011",
        "categoryId": "scream",
        "title": {
          "zh-CN": "嗷",
          "en-US": "嗷"
        },
        "audioPath": "10.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 11
      },
      {
        "id": "miya-012",
        "categoryId": "scream",
        "title": {
          "zh-CN": "嗷嗷",
          "en-US": "嗷嗷"
        },
        "audioPath": "11.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 12
      },
      {
        "id": "miya-013",
        "categoryId": "normal",
        "title": {
          "zh-CN": "变八嘎太",
          "en-US": "变八嘎太"
        },
        "audioPath": "12.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 13
      },
      {
        "id": "miya-014",
        "categoryId": "normal",
        "title": {
          "zh-CN": "憋气",
          "en-US": "憋气"
        },
        "audioPath": "13.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 14
      },
      {
        "id": "miya-015",
        "categoryId": "scream",
        "title": {
          "zh-CN": "喵啊啊",
          "en-US": "喵啊啊"
        },
        "audioPath": "14.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 15
      },
      {
        "id": "miya-016",
        "categoryId": "scream",
        "title": {
          "zh-CN": "喵啊啊啊",
          "en-US": "喵啊啊啊"
        },
        "audioPath": "15.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 16
      },
      {
        "id": "miya-017",
        "categoryId": "cute",
        "title": {
          "zh-CN": "喵呜",
          "en-US": "喵呜"
        },
        "audioPath": "16.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 17
      },
      {
        "id": "miya-018",
        "categoryId": "normal",
        "title": {
          "zh-CN": "那怎么可能笨蛋表",
          "en-US": "那怎么可能笨蛋表"
        },
        "audioPath": "17.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 18
      },
      {
        "id": "miya-019",
        "categoryId": "normal",
        "title": {
          "zh-CN": "那怎么可能笨蛋里",
          "en-US": "那怎么可能笨蛋里"
        },
        "audioPath": "18.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 19
      },
      {
        "id": "miya-020",
        "categoryId": "normal",
        "title": {
          "zh-CN": "勝負あったな",
          "en-US": "勝負あったな"
        },
        "audioPath": "19.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 20
      },
      {
        "id": "miya-021",
        "categoryId": "scream",
        "title": {
          "zh-CN": "哇啊啊",
          "en-US": "哇啊啊"
        },
        "audioPath": "20.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 21
      },
      {
        "id": "miya-022",
        "categoryId": "scream",
        "title": {
          "zh-CN": "汪",
          "en-US": "汪"
        },
        "audioPath": "21.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 22
      },
      {
        "id": "miya-023",
        "categoryId": "scream",
        "title": {
          "zh-CN": "呀",
          "en-US": "呀"
        },
        "audioPath": "22.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 23
      },
      {
        "id": "miya-024",
        "categoryId": "sarcasm",
        "title": {
          "zh-CN": "miya起床",
          "en-US": "miya起床"
        },
        "audioPath": "23.mp3",
        "duration": 0,
        "tags": [
          "阴阳"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 24
      },
      {
        "id": "miya-025",
        "categoryId": "scream",
        "title": {
          "zh-CN": "啊啊啊",
          "en-US": "啊啊啊"
        },
        "audioPath": "24.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 25
      },
      {
        "id": "miya-026",
        "categoryId": "scream",
        "title": {
          "zh-CN": "嗝~啊",
          "en-US": "嗝~啊"
        },
        "audioPath": "25.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 26
      },
      {
        "id": "miya-027",
        "categoryId": "cute",
        "title": {
          "zh-CN": "喵~~",
          "en-US": "喵~~"
        },
        "audioPath": "26.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 27
      },
      {
        "id": "miya-028",
        "categoryId": "cute",
        "title": {
          "zh-CN": "喵~",
          "en-US": "喵~"
        },
        "audioPath": "27.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 28
      },
      {
        "id": "miya-029",
        "categoryId": "cute",
        "title": {
          "zh-CN": "喵~~~",
          "en-US": "喵~~~"
        },
        "audioPath": "28.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 29
      },
      {
        "id": "miya-030",
        "categoryId": "cute",
        "title": {
          "zh-CN": "喵喵喵喵喵喵喵喵喵",
          "en-US": "喵喵喵喵喵喵喵喵喵"
        },
        "audioPath": "29.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 30
      },
      {
        "id": "miya-031",
        "categoryId": "cute",
        "title": {
          "zh-CN": "嗯小哥哥人家不要了",
          "en-US": "嗯小哥哥人家不要了"
        },
        "audioPath": "30.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 31
      },
      {
        "id": "miya-032",
        "categoryId": "cute",
        "title": {
          "zh-CN": "嗯~",
          "en-US": "嗯~"
        },
        "audioPath": "31.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 32
      },
      {
        "id": "miya-033",
        "categoryId": "sarcasm",
        "title": {
          "zh-CN": "你花呗还没还",
          "en-US": "你花呗还没还"
        },
        "audioPath": "32.mp3",
        "duration": 0,
        "tags": [
          "阴阳"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 33
      },
      {
        "id": "miya-034",
        "categoryId": "sarcasm",
        "title": {
          "zh-CN": "你快点啊我等的花儿都谢了",
          "en-US": "你快点啊我等的花儿都谢了"
        },
        "audioPath": "33.mp3",
        "duration": 0,
        "tags": [
          "阴阳"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 34
      },
      {
        "id": "miya-035",
        "categoryId": "sarcasm",
        "title": {
          "zh-CN": "起床了大笨蛋",
          "en-US": "起床了大笨蛋"
        },
        "audioPath": "34.mp3",
        "duration": 0,
        "tags": [
          "阴阳"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 35
      },
      {
        "id": "miya-036",
        "categoryId": "sarcasm",
        "title": {
          "zh-CN": "起来了dd",
          "en-US": "起来了dd"
        },
        "audioPath": "35.mp3",
        "duration": 0,
        "tags": [
          "阴阳"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 36
      },
      {
        "id": "miya-037",
        "categoryId": "sarcasm",
        "title": {
          "zh-CN": "作业写了吗",
          "en-US": "作业写了吗"
        },
        "audioPath": "36.mp3",
        "duration": 0,
        "tags": [
          "阴阳"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 37
      },
      {
        "id": "miya-038",
        "categoryId": "cute",
        "title": {
          "zh-CN": "异世相遇尽享美味",
          "en-US": "异世相遇尽享美味"
        },
        "audioPath": "37.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 38
      },
      {
        "id": "miya-039",
        "categoryId": "sarcasm",
        "title": {
          "zh-CN": "猫猫坏笑",
          "en-US": "猫猫坏笑"
        },
        "audioPath": "38.mp3",
        "duration": 0,
        "tags": [
          "阴阳"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 39
      },
      {
        "id": "miya-040",
        "categoryId": "sarcasm",
        "title": {
          "zh-CN": "猫猫反派笑",
          "en-US": "猫猫反派笑"
        },
        "audioPath": "39.mp3",
        "duration": 0,
        "tags": [
          "阴阳"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 40
      },
      {
        "id": "miya-041",
        "categoryId": "sarcasm",
        "title": {
          "zh-CN": "猫猫反派笑2",
          "en-US": "猫猫反派笑2"
        },
        "audioPath": "40.mp3",
        "duration": 0,
        "tags": [
          "阴阳"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 41
      },
      {
        "id": "miya-042",
        "categoryId": "sarcasm",
        "title": {
          "zh-CN": "猫猫反派笑3",
          "en-US": "猫猫反派笑3"
        },
        "audioPath": "41.mp3",
        "duration": 0,
        "tags": [
          "阴阳"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 42
      },
      {
        "id": "miya-043",
        "categoryId": "cute",
        "title": {
          "zh-CN": "niya异世相遇",
          "en-US": "niya异世相遇"
        },
        "audioPath": "42.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 43
      },
      {
        "id": "miya-044",
        "categoryId": "scream",
        "title": {
          "zh-CN": "啊啊啊啊~",
          "en-US": "啊啊啊啊~"
        },
        "audioPath": "43.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 44
      },
      {
        "id": "miya-045",
        "categoryId": "normal",
        "title": {
          "zh-CN": "这游戏有问题",
          "en-US": "这游戏有问题"
        },
        "audioPath": "44.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 45
      },
      {
        "id": "miya-046",
        "categoryId": "scream",
        "title": {
          "zh-CN": "嗷呜",
          "en-US": "嗷呜"
        },
        "audioPath": "45.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 46
      },
      {
        "id": "miya-047",
        "categoryId": "normal",
        "title": {
          "zh-CN": "不要吃我",
          "en-US": "不要吃我"
        },
        "audioPath": "46.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 47
      },
      {
        "id": "miya-048",
        "categoryId": "normal",
        "title": {
          "zh-CN": "不要打我",
          "en-US": "不要打我"
        },
        "audioPath": "47.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 48
      },
      {
        "id": "miya-049",
        "categoryId": "scream",
        "title": {
          "zh-CN": "别别别",
          "en-US": "别别别"
        },
        "audioPath": "48.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 49
      },
      {
        "id": "miya-050",
        "categoryId": "normal",
        "title": {
          "zh-CN": "擦盘子",
          "en-US": "擦盘子"
        },
        "audioPath": "49.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 50
      },
      {
        "id": "miya-051",
        "categoryId": "cute",
        "title": {
          "zh-CN": "吵死了",
          "en-US": "吵死了"
        },
        "audioPath": "50.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 51
      },
      {
        "id": "miya-052",
        "categoryId": "scream",
        "title": {
          "zh-CN": "打嗝",
          "en-US": "打嗝"
        },
        "audioPath": "51.mp3",
        "duration": 0,
        "tags": [
          "怪叫"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 52
      },
      {
        "id": "miya-053",
        "categoryId": "normal",
        "title": {
          "zh-CN": "打哈欠",
          "en-US": "打哈欠"
        },
        "audioPath": "52.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 53
      },
      {
        "id": "miya-054",
        "categoryId": "normal",
        "title": {
          "zh-CN": "打嗝嗷嗷",
          "en-US": "打嗝嗷嗷"
        },
        "audioPath": "53.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 54
      },
      {
        "id": "miya-055",
        "categoryId": "normal",
        "title": {
          "zh-CN": "喵喵喵喵喵喵",
          "en-US": "喵喵喵喵喵喵"
        },
        "audioPath": "54.mp3",
        "duration": 0,
        "tags": [
          "普通"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 55
      },
      {
        "id": "miya-056",
        "categoryId": "cute",
        "title": {
          "zh-CN": "晚安臭DD",
          "en-US": "晚安臭DD"
        },
        "audioPath": "55.mp3",
        "duration": 0,
        "tags": [
          "卖萌"
        ],
        "createdAt": "2021-02-06",
        "sortOrder": 56
      }
    ],
    "links": [
      {
        "label": {
          "zh-CN": "旧版按钮站源码",
          "en-US": "Legacy button source"
        },
        "url": "https://github.com/yokinanya/miya-button"
      }
    ]
  },
  {
    "id": "monaka",
    "slug": "monaka",
    "name": {
      "zh-CN": "桃井最中",
      "en-US": "桃井最中"
    },
    "themeColor": "#f7a7b8",
    "accentColor": "#93a3b3",
    "buttonColor": "#fbd4dc",
    "buttonTextColor": "#5f505f",
    "coverImageUrl": "https://s3.yokina.moe/characters/monaka/background-e757ce5c00806800.webp",
    "audioPathPrefix": "voices/monaka",
    "categories": [
      {
        "id": "uncategorized",
        "name": {
          "zh-CN": "不知道怎么分的分类",
          "en-US": "不知道怎么分的分类"
        },
        "sortOrder": 1
      },
      {
        "id": "greeting",
        "name": {
          "zh-CN": "问候",
          "en-US": "问候"
        },
        "sortOrder": 2
      },
      {
        "id": "cute",
        "name": {
          "zh-CN": "可爱",
          "en-US": "可爱"
        },
        "sortOrder": 3
      },
      {
        "id": "wronged",
        "name": {
          "zh-CN": "委屈",
          "en-US": "委屈"
        },
        "sortOrder": 4
      },
      {
        "id": "weird",
        "name": {
          "zh-CN": "怪话",
          "en-US": "怪话"
        },
        "sortOrder": 5
      },
      {
        "id": "scare",
        "name": {
          "zh-CN": "惊吓",
          "en-US": "惊吓"
        },
        "sortOrder": 6
      },
      {
        "id": "tease",
        "name": {
          "zh-CN": "跳脸",
          "en-US": "跳脸"
        },
        "sortOrder": 7
      },
      {
        "id": "singing",
        "name": {
          "zh-CN": "唱歌",
          "en-US": "唱歌"
        },
        "sortOrder": 8
      },
      {
        "id": "lines",
        "name": {
          "zh-CN": "台词",
          "en-US": "台词"
        },
        "sortOrder": 9
      },
      {
        "id": "kiss-baby",
        "name": {
          "zh-CN": "亲亲猪猪宝贝",
          "en-US": "亲亲猪猪宝贝"
        },
        "sortOrder": 10
      }
    ],
    "voices": [
      {
        "id": "monaka-001",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "monaka没有摸",
          "en-US": "monaka没有摸"
        },
        "audioPath": "monaka没有摸.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 1
      },
      {
        "id": "monaka-002",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "mnk的腿是真的废了",
          "en-US": "mnk的腿是真的废了"
        },
        "audioPath": "mnk的腿是真的废了.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 2
      },
      {
        "id": "monaka-003",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "哎呀我是个废物",
          "en-US": "哎呀我是个废物"
        },
        "audioPath": "哎呀我是个废物.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 3
      },
      {
        "id": "monaka-004",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "啊那就不好玩了",
          "en-US": "啊那就不好玩了"
        },
        "audioPath": "啊那就不好玩了.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 4
      },
      {
        "id": "monaka-005",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "这事没完",
          "en-US": "这事没完"
        },
        "audioPath": "这事没完.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 5
      },
      {
        "id": "monaka-006",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "还剩一点点，快，快打他",
          "en-US": "还剩一点点，快，快打他"
        },
        "audioPath": "还剩一点点，快，快打他.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 6
      },
      {
        "id": "monaka-007",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "DJ，换歌",
          "en-US": "DJ，换歌"
        },
        "audioPath": "DJ，换歌.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 7
      },
      {
        "id": "monaka-008",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "他喵的燃起来",
          "en-US": "他喵的燃起来"
        },
        "audioPath": "他喵的燃起来.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 8
      },
      {
        "id": "monaka-009",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "他喵的燃起来哦快走快走",
          "en-US": "他喵的燃起来哦快走快走"
        },
        "audioPath": "他喵的燃起来哦快走快走.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 9
      },
      {
        "id": "monaka-010",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "这也太怪了吧",
          "en-US": "这也太怪了吧"
        },
        "audioPath": "这也太怪了吧.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 10
      },
      {
        "id": "monaka-011",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "mnk没用的家伙",
          "en-US": "mnk没用的家伙"
        },
        "audioPath": "mnk没用的家伙.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 11
      },
      {
        "id": "monaka-012",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "嗯——怪怪的，我觉得怪怪的",
          "en-US": "嗯——怪怪的，我觉得怪怪的"
        },
        "audioPath": "嗯——怪怪的，我觉得怪怪的.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 12
      },
      {
        "id": "monaka-013",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "什么玩意，大白天的干嘛呢",
          "en-US": "什么玩意，大白天的干嘛呢"
        },
        "audioPath": "什么玩意，大白天的干嘛呢.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 13
      },
      {
        "id": "monaka-014",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "我不行，我不能辱薯，我是孝子",
          "en-US": "我不行，我不能辱薯，我是孝子"
        },
        "audioPath": "我不行，我不能辱薯，我是孝子.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 14
      },
      {
        "id": "monaka-015",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "mnknb",
          "en-US": "mnknb"
        },
        "audioPath": "mnknb.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 15
      },
      {
        "id": "monaka-016",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "蛋白质女王mnk",
          "en-US": "蛋白质女王mnk"
        },
        "audioPath": "蛋白质女王mnk.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 16
      },
      {
        "id": "monaka-017",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "mnk!寂しい！",
          "en-US": "mnk!寂しい！"
        },
        "audioPath": "mnk!寂しい！.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 17
      },
      {
        "id": "monaka-018",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "你搁这搁这呢？",
          "en-US": "你搁这搁这呢？"
        },
        "audioPath": "你搁这搁这呢？.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 18
      },
      {
        "id": "monaka-019",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "对涩图没兴趣",
          "en-US": "对涩图没兴趣"
        },
        "audioPath": "对涩图没兴趣.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 19
      },
      {
        "id": "monaka-020",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "火箭队出场台词薯条mnk版",
          "en-US": "火箭队出场台词薯条mnk版"
        },
        "audioPath": "火箭队出场台词薯条mnk版.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 20
      },
      {
        "id": "monaka-021",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "烦死了，全是片假名",
          "en-US": "烦死了，全是片假名"
        },
        "audioPath": "烦死了，全是片假名.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 21
      },
      {
        "id": "monaka-022",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "啊！！我怎么把游戏弄没了",
          "en-US": "啊！！我怎么把游戏弄没了"
        },
        "audioPath": "啊！！我怎么把游戏弄没了.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 22
      },
      {
        "id": "monaka-023",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "mnk怕黄爪，懂的都懂！",
          "en-US": "mnk怕黄爪，懂的都懂！"
        },
        "audioPath": "mnk怕黄爪，懂的都懂！.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 23
      },
      {
        "id": "monaka-024",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "你要看？不给看！",
          "en-US": "你要看？不给看！"
        },
        "audioPath": "你要看？不给看！.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 24
      },
      {
        "id": "monaka-025",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "你怕狗？薯条也怕狗",
          "en-US": "你怕狗？薯条也怕狗"
        },
        "audioPath": "你怕狗？薯条也怕狗.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 25
      },
      {
        "id": "monaka-026",
        "categoryId": "greeting",
        "title": {
          "zh-CN": "こんにちは",
          "en-US": "こんにちは"
        },
        "audioPath": "こんにちは.mp3",
        "duration": 0,
        "tags": [
          "问候"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 26
      },
      {
        "id": "monaka-027",
        "categoryId": "greeting",
        "title": {
          "zh-CN": "下午花",
          "en-US": "下午花"
        },
        "audioPath": "下午花.mp3",
        "duration": 0,
        "tags": [
          "问候"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 27
      },
      {
        "id": "monaka-028",
        "categoryId": "greeting",
        "title": {
          "zh-CN": "下午花~",
          "en-US": "下午花~"
        },
        "audioPath": "下午花~.mp3",
        "duration": 0,
        "tags": [
          "问候"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 28
      },
      {
        "id": "monaka-029",
        "categoryId": "greeting",
        "title": {
          "zh-CN": "下午花下午花（阴间）",
          "en-US": "下午花下午花（阴间）"
        },
        "audioPath": "下午花下午花（阴间）.mp3",
        "duration": 0,
        "tags": [
          "问候"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 29
      },
      {
        "id": "monaka-030",
        "categoryId": "greeting",
        "title": {
          "zh-CN": "拜拜拜拜",
          "en-US": "拜拜拜拜"
        },
        "audioPath": "拜拜拜拜.mp3",
        "duration": 0,
        "tags": [
          "问候"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 30
      },
      {
        "id": "monaka-031",
        "categoryId": "greeting",
        "title": {
          "zh-CN": "祝大家牛年大吉吧",
          "en-US": "祝大家牛年大吉吧"
        },
        "audioPath": "祝大家牛年大吉吧.mp3",
        "duration": 0,
        "tags": [
          "问候"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 31
      },
      {
        "id": "monaka-032",
        "categoryId": "greeting",
        "title": {
          "zh-CN": "干杯~",
          "en-US": "干杯~"
        },
        "audioPath": "干杯~.mp3",
        "duration": 0,
        "tags": [
          "问候"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 32
      },
      {
        "id": "monaka-033",
        "categoryId": "greeting",
        "title": {
          "zh-CN": "（奥数感）你们早点睡啊，晚安",
          "en-US": "（奥数感）你们早点睡啊，晚安"
        },
        "audioPath": "（奥数感）你们早点睡啊，晚安.mp3",
        "duration": 0,
        "tags": [
          "问候"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 33
      },
      {
        "id": "monaka-034",
        "categoryId": "greeting",
        "title": {
          "zh-CN": "有事早起上奏，无事卷帘退朝",
          "en-US": "有事早起上奏，无事卷帘退朝"
        },
        "audioPath": "有事早起上奏，无事卷帘退朝.mp3",
        "duration": 0,
        "tags": [
          "问候"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 34
      },
      {
        "id": "monaka-035",
        "categoryId": "greeting",
        "title": {
          "zh-CN": "(奥数感)其实我要去吃独食啦",
          "en-US": "(奥数感)其实我要去吃独食啦"
        },
        "audioPath": "(奥数感)其实我要去吃独食啦.mp3",
        "duration": 0,
        "tags": [
          "问候"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 35
      },
      {
        "id": "monaka-036",
        "categoryId": "greeting",
        "title": {
          "zh-CN": "尼玛死了",
          "en-US": "尼玛死了"
        },
        "audioPath": "尼玛死了.mp3",
        "duration": 0,
        "tags": [
          "问候"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 36
      },
      {
        "id": "monaka-037",
        "categoryId": "cute",
        "title": {
          "zh-CN": "钉宫三连",
          "en-US": "钉宫三连"
        },
        "audioPath": "钉宫三连.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 37
      },
      {
        "id": "monaka-038",
        "categoryId": "cute",
        "title": {
          "zh-CN": "笨蛋欧尼酱rua",
          "en-US": "笨蛋欧尼酱rua"
        },
        "audioPath": "笨蛋欧尼酱rua.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 38
      },
      {
        "id": "monaka-039",
        "categoryId": "cute",
        "title": {
          "zh-CN": "喵喵喵，喵喵喵",
          "en-US": "喵喵喵，喵喵喵"
        },
        "audioPath": "喵喵喵，喵喵喵.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 39
      },
      {
        "id": "monaka-040",
        "categoryId": "cute",
        "title": {
          "zh-CN": "那个叔叔在和纸片人合影！",
          "en-US": "那个叔叔在和纸片人合影！"
        },
        "audioPath": "那个叔叔在和纸片人合影！.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 40
      },
      {
        "id": "monaka-041",
        "categoryId": "cute",
        "title": {
          "zh-CN": "老公老公老公",
          "en-US": "老公老公老公"
        },
        "audioPath": "老公老公老公.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 41
      },
      {
        "id": "monaka-042",
        "categoryId": "cute",
        "title": {
          "zh-CN": "老婆老婆老婆",
          "en-US": "老婆老婆老婆"
        },
        "audioPath": "老婆老婆老婆.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 42
      },
      {
        "id": "monaka-043",
        "categoryId": "cute",
        "title": {
          "zh-CN": "你向猫猫又近了一步",
          "en-US": "你向猫猫又近了一步"
        },
        "audioPath": "你向猫猫又近了一步.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 43
      },
      {
        "id": "monaka-044",
        "categoryId": "cute",
        "title": {
          "zh-CN": "（拍肚子）哎哟，吃太饱",
          "en-US": "（拍肚子）哎哟，吃太饱"
        },
        "audioPath": "（拍肚子）哎哟，吃太饱.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 44
      },
      {
        "id": "monaka-045",
        "categoryId": "cute",
        "title": {
          "zh-CN": "喵~喵~",
          "en-US": "喵~喵~"
        },
        "audioPath": "喵~喵~.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 45
      },
      {
        "id": "monaka-046",
        "categoryId": "cute",
        "title": {
          "zh-CN": "肥肠抱歉，本视频无法播放",
          "en-US": "肥肠抱歉，本视频无法播放"
        },
        "audioPath": "肥肠抱歉，本视频无法播放.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 46
      },
      {
        "id": "monaka-047",
        "categoryId": "cute",
        "title": {
          "zh-CN": "这个世界不能对我温柔一点吗？",
          "en-US": "这个世界不能对我温柔一点吗？"
        },
        "audioPath": "这个世界不能对我温柔一点吗？.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 47
      },
      {
        "id": "monaka-048",
        "categoryId": "cute",
        "title": {
          "zh-CN": "我这张脸你还不忍心下手？",
          "en-US": "我这张脸你还不忍心下手？"
        },
        "audioPath": "我这张脸你还不忍心下手？.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 48
      },
      {
        "id": "monaka-049",
        "categoryId": "cute",
        "title": {
          "zh-CN": "你报我身份证得了！",
          "en-US": "你报我身份证得了！"
        },
        "audioPath": "你报我身份证得了！.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 49
      },
      {
        "id": "monaka-050",
        "categoryId": "cute",
        "title": {
          "zh-CN": "好甜，像你一样",
          "en-US": "好甜，像你一样"
        },
        "audioPath": "好甜像你一样.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-03",
        "sortOrder": 50
      },
      {
        "id": "monaka-051",
        "categoryId": "wronged",
        "title": {
          "zh-CN": "都不理mnk了",
          "en-US": "都不理mnk了"
        },
        "audioPath": "都不理mnk了.mp3",
        "duration": 0,
        "tags": [
          "委屈"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 51
      },
      {
        "id": "monaka-052",
        "categoryId": "wronged",
        "title": {
          "zh-CN": "不能讲不能讲不能讲",
          "en-US": "不能讲不能讲不能讲"
        },
        "audioPath": "不能讲不能讲不能讲.mp3",
        "duration": 0,
        "tags": [
          "委屈"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 52
      },
      {
        "id": "monaka-053",
        "categoryId": "wronged",
        "title": {
          "zh-CN": "不要不要，不不再也不敢了，不敢了",
          "en-US": "不要不要，不不再也不敢了，不敢了"
        },
        "audioPath": "不要不要，不不再也不敢了，不敢了.mp3",
        "duration": 0,
        "tags": [
          "委屈"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 53
      },
      {
        "id": "monaka-054",
        "categoryId": "wronged",
        "title": {
          "zh-CN": "不要不要，不讲了，再也不敢了，不敢了",
          "en-US": "不要不要，不讲了，再也不敢了，不敢了"
        },
        "audioPath": "不要不要，不讲了，再也不敢了，不敢了.mp3",
        "duration": 0,
        "tags": [
          "委屈"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 54
      },
      {
        "id": "monaka-055",
        "categoryId": "weird",
        "title": {
          "zh-CN": "我好想闻闻言子身上的味道",
          "en-US": "我好想闻闻言子身上的味道"
        },
        "audioPath": "我好想闻闻言子身上的味道.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 55
      },
      {
        "id": "monaka-056",
        "categoryId": "weird",
        "title": {
          "zh-CN": "欣赏翘臀",
          "en-US": "欣赏翘臀"
        },
        "audioPath": "欣赏翘臀.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 56
      },
      {
        "id": "monaka-057",
        "categoryId": "weird",
        "title": {
          "zh-CN": "mnk想被塔打",
          "en-US": "mnk想被塔打"
        },
        "audioPath": "mnk想被塔打.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 57
      },
      {
        "id": "monaka-058",
        "categoryId": "weird",
        "title": {
          "zh-CN": "mnk打你，你别打mnk",
          "en-US": "mnk打你，你别打mnk"
        },
        "audioPath": "mnk打你，你别打mnk.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 58
      },
      {
        "id": "monaka-059",
        "categoryId": "weird",
        "title": {
          "zh-CN": "健身环去你mua的_01",
          "en-US": "健身环去你mua的_01"
        },
        "audioPath": "健身环去你mua的_01.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 59
      },
      {
        "id": "monaka-060",
        "categoryId": "weird",
        "title": {
          "zh-CN": "健身环去你mua的_02",
          "en-US": "健身环去你mua的_02"
        },
        "audioPath": "健身环去你mua的_02.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 60
      },
      {
        "id": "monaka-061",
        "categoryId": "weird",
        "title": {
          "zh-CN": "哪来的狗，qnmd",
          "en-US": "哪来的狗，qnmd"
        },
        "audioPath": "哪来的狗，qnmd.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 61
      },
      {
        "id": "monaka-062",
        "categoryId": "weird",
        "title": {
          "zh-CN": "你能教我骂人吗？",
          "en-US": "你能教我骂人吗？"
        },
        "audioPath": "你能教我骂人吗？.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 62
      },
      {
        "id": "monaka-063",
        "categoryId": "weird",
        "title": {
          "zh-CN": "电他牛子！",
          "en-US": "电他牛子！"
        },
        "audioPath": "电他牛子！.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 63
      },
      {
        "id": "monaka-064",
        "categoryId": "weird",
        "title": {
          "zh-CN": "服务员！这里有变态啊！！！救命啊！！！",
          "en-US": "服务员！这里有变态啊！！！救命啊！！！"
        },
        "audioPath": "服务员！这里有变态啊！！！救命啊！！！.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 64
      },
      {
        "id": "monaka-065",
        "categoryId": "weird",
        "title": {
          "zh-CN": "薯条屁股手感可好了",
          "en-US": "薯条屁股手感可好了"
        },
        "audioPath": "薯条屁股手感可好了.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 65
      },
      {
        "id": "monaka-066",
        "categoryId": "weird",
        "title": {
          "zh-CN": "差点读成铁娘nai头",
          "en-US": "差点读成铁娘nai头"
        },
        "audioPath": "差点读成铁娘nai头.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 66
      },
      {
        "id": "monaka-067",
        "categoryId": "weird",
        "title": {
          "zh-CN": "你们不要当太监啊",
          "en-US": "你们不要当太监啊"
        },
        "audioPath": "你们不要当太监啊.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 67
      },
      {
        "id": "monaka-068",
        "categoryId": "weird",
        "title": {
          "zh-CN": "哼哼哼啊啊啊啊啊啊",
          "en-US": "哼哼哼啊啊啊啊啊啊"
        },
        "audioPath": "目力mnk.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-03",
        "sortOrder": 68
      },
      {
        "id": "monaka-069",
        "categoryId": "weird",
        "title": {
          "zh-CN": "你是一个一个一个",
          "en-US": "你是一个一个一个"
        },
        "audioPath": "你是一个一个.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-03",
        "sortOrder": 69
      },
      {
        "id": "monaka-070",
        "categoryId": "scare",
        "title": {
          "zh-CN": "啊！",
          "en-US": "啊！"
        },
        "audioPath": "啊！.mp3",
        "duration": 0,
        "tags": [
          "惊吓"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 70
      },
      {
        "id": "monaka-071",
        "categoryId": "scare",
        "title": {
          "zh-CN": "啊——昂",
          "en-US": "啊——昂"
        },
        "audioPath": "啊——昂.mp3",
        "duration": 0,
        "tags": [
          "惊吓"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 71
      },
      {
        "id": "monaka-072",
        "categoryId": "scare",
        "title": {
          "zh-CN": "woc好高",
          "en-US": "woc好高"
        },
        "audioPath": "woc好高.mp3",
        "duration": 0,
        "tags": [
          "惊吓"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 72
      },
      {
        "id": "monaka-073",
        "categoryId": "scare",
        "title": {
          "zh-CN": "你别乱说啊啊！！",
          "en-US": "你别乱说啊啊！！"
        },
        "audioPath": "你别乱说啊啊.mp3",
        "duration": 0,
        "tags": [
          "惊吓"
        ],
        "createdAt": "2023-02-03",
        "sortOrder": 73
      },
      {
        "id": "monaka-074",
        "categoryId": "tease",
        "title": {
          "zh-CN": "薯条不行",
          "en-US": "薯条不行"
        },
        "audioPath": "薯条不行.mp3",
        "duration": 0,
        "tags": [
          "跳脸"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 74
      },
      {
        "id": "monaka-075",
        "categoryId": "tease",
        "title": {
          "zh-CN": "薯条8行~",
          "en-US": "薯条8行~"
        },
        "audioPath": "薯条8行~.mp3",
        "duration": 0,
        "tags": [
          "跳脸"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 75
      },
      {
        "id": "monaka-076",
        "categoryId": "tease",
        "title": {
          "zh-CN": "（lol）在你们面前放眼，哈哈",
          "en-US": "（lol）在你们面前放眼，哈哈"
        },
        "audioPath": "（lol）在你们面前放眼，哈哈.mp3",
        "duration": 0,
        "tags": [
          "跳脸"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 76
      },
      {
        "id": "monaka-077",
        "categoryId": "tease",
        "title": {
          "zh-CN": "哈哈哈，vtb天狗",
          "en-US": "哈哈哈，vtb天狗"
        },
        "audioPath": "哈哈哈，vtb天狗.mp3",
        "duration": 0,
        "tags": [
          "跳脸"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 77
      },
      {
        "id": "monaka-078",
        "categoryId": "tease",
        "title": {
          "zh-CN": "哈哈该你啦",
          "en-US": "哈哈该你啦"
        },
        "audioPath": "哈哈该你啦.mp3",
        "duration": 0,
        "tags": [
          "跳脸"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 78
      },
      {
        "id": "monaka-079",
        "categoryId": "tease",
        "title": {
          "zh-CN": "你们说不准吃我就要吃！",
          "en-US": "你们说不准吃我就要吃！"
        },
        "audioPath": "你们说不准吃我就要吃！.mp3",
        "duration": 0,
        "tags": [
          "跳脸"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 79
      },
      {
        "id": "monaka-080",
        "categoryId": "tease",
        "title": {
          "zh-CN": "嘲讽薯条的流氓猫",
          "en-US": "嘲讽薯条的流氓猫"
        },
        "audioPath": "嘲讽薯条的流氓猫.mp3",
        "duration": 0,
        "tags": [
          "跳脸"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 80
      },
      {
        "id": "monaka-081",
        "categoryId": "tease",
        "title": {
          "zh-CN": "心情不好吃肉喵",
          "en-US": "心情不好吃肉喵"
        },
        "audioPath": "心情不好吃肉喵.mp3",
        "duration": 0,
        "tags": [
          "跳脸"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 81
      },
      {
        "id": "monaka-082",
        "categoryId": "tease",
        "title": {
          "zh-CN": "清晨~",
          "en-US": "清晨~"
        },
        "audioPath": "清晨~.mp3",
        "duration": 0,
        "tags": [
          "跳脸"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 82
      },
      {
        "id": "monaka-083",
        "categoryId": "singing",
        "title": {
          "zh-CN": "《爱河》",
          "en-US": "《爱河》"
        },
        "audioPath": "《爱河》.mp3",
        "duration": 0,
        "tags": [
          "唱歌"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 83
      },
      {
        "id": "monaka-084",
        "categoryId": "singing",
        "title": {
          "zh-CN": "mnk首播生日歌",
          "en-US": "mnk首播生日歌"
        },
        "audioPath": "mnk首播生日歌.mp3",
        "duration": 0,
        "tags": [
          "唱歌"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 84
      },
      {
        "id": "monaka-085",
        "categoryId": "singing",
        "title": {
          "zh-CN": "当当当当当当当~",
          "en-US": "当当当当当当当~"
        },
        "audioPath": "当当当当当当当~.mp3",
        "duration": 0,
        "tags": [
          "唱歌"
        ],
        "createdAt": "2023-02-02",
        "sortOrder": 85
      },
      {
        "id": "monaka-086",
        "categoryId": "singing",
        "title": {
          "zh-CN": "Last Christmas",
          "en-US": "Last Christmas"
        },
        "audioPath": "Last Christmas.mp3",
        "duration": 0,
        "tags": [
          "唱歌"
        ],
        "createdAt": "2023-02-03",
        "sortOrder": 86
      },
      {
        "id": "monaka-087",
        "categoryId": "lines",
        "title": {
          "zh-CN": "贼将休走，可敢与我一战！",
          "en-US": "贼将休走，可敢与我一战！"
        },
        "audioPath": "贼将休走，可敢与我一战.mp3",
        "duration": 0,
        "tags": [
          "台词"
        ],
        "createdAt": "2023-02-03",
        "sortOrder": 87
      },
      {
        "id": "monaka-088",
        "categoryId": "singing",
        "title": {
          "zh-CN": "亲亲猪猪宝贝",
          "en-US": "亲亲猪猪宝贝"
        },
        "audioPath": "亲亲猪猪宝贝.mp3",
        "duration": 0,
        "tags": [
          "唱歌"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 88
      },
      {
        "id": "monaka-089",
        "categoryId": "tease",
        "title": {
          "zh-CN": "mmt也太小了吧",
          "en-US": "mmt也太小了吧"
        },
        "audioPath": "mmt也太小了吧.mp3",
        "duration": 0,
        "tags": [
          "跳脸"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 89
      },
      {
        "id": "monaka-090",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "mnk是坦克!",
          "en-US": "mnk是坦克!"
        },
        "audioPath": "mnk是坦克!.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 90
      },
      {
        "id": "monaka-091",
        "categoryId": "cute",
        "title": {
          "zh-CN": "mua",
          "en-US": "mua"
        },
        "audioPath": "mua.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 91
      },
      {
        "id": "monaka-092",
        "categoryId": "singing",
        "title": {
          "zh-CN": "溜溜笛-老六进行曲",
          "en-US": "溜溜笛-老六进行曲"
        },
        "audioPath": "溜溜笛-老六进行曲.mp3",
        "duration": 0,
        "tags": [
          "唱歌"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 92
      },
      {
        "id": "monaka-093",
        "categoryId": "cute",
        "title": {
          "zh-CN": "nya mu",
          "en-US": "nya mu"
        },
        "audioPath": "nyamu.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 93
      },
      {
        "id": "monaka-094",
        "categoryId": "wronged",
        "title": {
          "zh-CN": "假嗦面",
          "en-US": "假嗦面"
        },
        "audioPath": "假嗦面.mp3",
        "duration": 0,
        "tags": [
          "委屈"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 94
      },
      {
        "id": "monaka-095",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "旧梗yeeeee",
          "en-US": "旧梗yeeeee"
        },
        "audioPath": "旧梗yeeeee.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 95
      },
      {
        "id": "monaka-096",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "可以上哦",
          "en-US": "可以上哦"
        },
        "audioPath": "可以上哦.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 96
      },
      {
        "id": "monaka-097",
        "categoryId": "weird",
        "title": {
          "zh-CN": "猫猫被撅力",
          "en-US": "猫猫被撅力"
        },
        "audioPath": "猫猫被撅力.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 97
      },
      {
        "id": "monaka-098",
        "categoryId": "cute",
        "title": {
          "zh-CN": "么么",
          "en-US": "么么"
        },
        "audioPath": "么么.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 98
      },
      {
        "id": "monaka-099",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "没气了的mnk拒绝mmt人工呼吸",
          "en-US": "没气了的mnk拒绝mmt人工呼吸"
        },
        "audioPath": "没气了的mnk拒绝mmt人工呼吸.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 99
      },
      {
        "id": "monaka-100",
        "categoryId": "weird",
        "title": {
          "zh-CN": "捏喵喵滴mnk看得眼都直了",
          "en-US": "捏喵喵滴mnk看得眼都直了"
        },
        "audioPath": "捏喵喵滴mnk看得眼都直了.mp3",
        "duration": 0,
        "tags": [
          "怪话"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 100
      },
      {
        "id": "monaka-101",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "拍肚子",
          "en-US": "拍肚子"
        },
        "audioPath": "拍肚子.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 101
      },
      {
        "id": "monaka-102",
        "categoryId": "cute",
        "title": {
          "zh-CN": "亲亲",
          "en-US": "亲亲"
        },
        "audioPath": "亲亲.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 102
      },
      {
        "id": "monaka-103",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "areyouok",
          "en-US": "areyouok"
        },
        "audioPath": "areyouok.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 103
      },
      {
        "id": "monaka-104",
        "categoryId": "uncategorized",
        "title": {
          "zh-CN": "杀杀杀杀",
          "en-US": "杀杀杀杀"
        },
        "audioPath": "杀杀杀杀.mp3",
        "duration": 0,
        "tags": [
          "未分类"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 104
      },
      {
        "id": "monaka-105",
        "categoryId": "cute",
        "title": {
          "zh-CN": "修猫帮你倒数321",
          "en-US": "修猫帮你倒数321"
        },
        "audioPath": "修猫帮你倒数321.mp3",
        "duration": 0,
        "tags": [
          "可爱"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 105
      },
      {
        "id": "monaka-106",
        "categoryId": "wronged",
        "title": {
          "zh-CN": "真嗦面",
          "en-US": "真嗦面"
        },
        "audioPath": "真嗦面.mp3",
        "duration": 0,
        "tags": [
          "委屈"
        ],
        "createdAt": "2023-02-12",
        "sortOrder": 106
      }
    ],
    "links": [
      {
        "label": {
          "zh-CN": "旧版按钮站源码",
          "en-US": "Legacy button source"
        },
        "url": "https://github.com/yokinanya/monaka-button"
      }
    ]
  }
];

export const characters: Character[] = legacyCharacters.map((character) => ({
  ...character,
  voices: character.voices.map(({ audioPath, ...voice }) => ({
    ...voice,
    audioSrc: getAudioSrc(character.slug, audioPath),
  })),
}));

export function getCharacter(slug: string) {
  return characters.find((character) => character.slug === slug);
}

export function getVoiceCount(character: Character) {
  return character.voices.length;
}
