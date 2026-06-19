# Nyancy Button

Nyancy Button 是猫猫冲表情站的并行按钮站。第一版保留角色入口首页、声音按钮面板、随机播放、重叠播放、循环模式、中英双语和 PWA。

## 开发

```bash
pnpm install
pnpm dev
```

## 音频 CDN

真实音频默认从 `https://s3.yokina.moe` 读取。需要覆盖对象存储/CDN 根地址时，可以配置 `NEXT_PUBLIC_AUDIO_CDN_BASE_URL`。按钮站会按 `voices/{角色名}` 拼出音频路径：

```text
{audio-base-url}/voices/{character}/{encoded-file-name}
```

例如 Monaka 的 `monaka没有摸.mp3` 会请求：

```text
https://s3.yokina.moe/voices/monaka/monaka%E6%B2%A1%E6%9C%89%E6%91%B8.mp3
```

## 校验

```bash
pnpm typecheck
pnpm test
pnpm build
```

## 数据

按钮数据位于 `lib/button-data.ts`，由旧版按钮站数据生成：

- Miya: `https://github.com/yokinanya/miya-button`
- Monaka: `https://github.com/yokinanya/monaka-button`

重新导入数据：

```bash
pnpm import:data
```

导入脚本会迁移旧站的全部分类和语音，包括 `hide` 分类与 `hide` 条目。页面默认不展示隐藏内容；需要检查隐藏数据时，在角色页 URL 加上 `showHidden=1`，例如 `/monaka?showHidden=1`。

旧按钮站基于 GPLv3 模板与社区语音按钮实现。本站为爱好者作品，和官方没有关联。