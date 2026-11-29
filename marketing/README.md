# 营销素材

## App Store 截图

`AppStoreScreenshots/` 用静态 HTML/CSS 复刻应用界面，再由无头 Chrome 截图为 App Store 宣传图。覆盖 macOS、iPhone（两种尺寸）和 iPad，支持简体中文、繁体中文、英文三种语言，每种 6 张：

1. `01-overview` 总览
2. `02-tempo` 速度
3. `03-signature` 拍号与细分
4. `04-accent` 重音模式
5. `05-practice` 练习辅助
6. `06-presets` 预设与离线

### 输出目录与尺寸

| 目录 | 平台 | 尺寸（竖屏） | App Store Connect 槽位 |
| --- | --- | --- | --- |
| `mac-hans/` `mac-en/` `mac-hant/` | macOS | 2880 × 1800 | Mac |
| `ios-hans/` `ios-en/` `ios-hant/` | iPhone 6.9" | 1320 × 2868 | 大显示屏（选填） |
| `ios-medium-hans/` `ios-medium-en/` `ios-medium-hant/` | iPhone 6.3" | 1206 × 2622 | 中等显示屏（**必传**） |
| `ipad-hans/` `ipad-en/` `ipad-hant/` | iPad 13" | 2064 × 2752 | iPad 13"（支持 iPadOS 时必传） |

所有图片为 8-bit RGB、无 Alpha 通道。iPhone 的中等显示屏套图由 1320 × 2868 版本缩放生成，不单独排版。

### 渲染

```sh
cd marketing/AppStoreScreenshots
./render.sh
```

依赖 Google Chrome 和 `python3` + Pillow（用于派生 iPhone 中等显示屏尺寸）。

### 源文件

- `src/mac|ios|ipad/` — 简体中文页面
- `src/en/{mac,ios,ipad}/` — 英文页面
- `src/hant/{mac,ios,ipad}/` — 繁体中文页面
- `src/shared/poster.css` — 三家共用的海报样式
- `src/shared/window.js` — 应用界面的 HTML 模拟器；界面文案按语言存放在 `PACKS`（`zh` / `hant` / `en`）

新增一张海报：在三个语言的对应平台目录下添加同名 HTML，并把文件名加进 `render.sh` 的 `posters` 数组。
