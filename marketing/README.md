# 营销素材

## App Store 截图

海报源文件位于 `src/`（静态 HTML/CSS 复刻应用界面），`AppStoreScreenshots/render.sh` 用无头 Chrome 将其截图为 App Store 宣传图。覆盖 macOS、iPhone（两种尺寸）和 iPad，支持简体中文、繁体中文、日文、英文、西班牙语、德语、法语、巴西葡萄牙语、韩语九种语言，每种 6 张：

1. `01-overview` 总览
2. `02-tempo` 速度
3. `03-signature` 拍号与细分
4. `04-accent` 重音模式
5. `05-practice` 练习辅助
6. `06-presets` 预设与离线

### 输出目录与尺寸

| 目录 | 平台 | 尺寸（竖屏） | App Store Connect 槽位 |
| --- | --- | --- | --- |
| `mac-<lang>/` | macOS | 2880 × 1800 | Mac |
| `ios-<lang>/` | iPhone 6.9" | 1320 × 2868 | 大显示屏（选填） |
| `ios-medium-<lang>/` | iPhone 6.3" | 1206 × 2622 | 中等显示屏（**必传**） |
| `ipad-<lang>/` | iPad 13" | 2064 × 2752 | iPad 13"（支持 iPadOS 时必传） |

`<lang>` 为 `hans`、`hant`、`ja`、`en`、`es`、`de`、`fr`、`pt`、`ko` 之一。

所有图片为 8-bit RGB、无 Alpha 通道。iPhone 的中等显示屏套图由 1320 × 2868 版本缩放生成，不单独排版。输出目录已加入 `.gitignore`，需要时本地渲染。

### 渲染

```sh
cd marketing/AppStoreScreenshots
./render.sh
```

依赖 Google Chrome 和 `python3` + Pillow（用于派生 iPhone 中等显示屏尺寸）。

### 源文件（`src/`）

- `src/hans/{mac,ios,ipad}/` — 简体中文页面
- `src/hant/{mac,ios,ipad}/` — 繁体中文页面
- `src/ja/{mac,ios,ipad}/` — 日文页面
- `src/en/{mac,ios,ipad}/` — 英文页面
- `src/es/{mac,ios,ipad}/` — 西班牙语页面
- `src/de/{mac,ios,ipad}/` — 德语页面
- `src/fr/{mac,ios,ipad}/` — 法语页面
- `src/pt/{mac,ios,ipad}/` — 巴西葡萄牙语页面
- `src/ko/{mac,ios,ipad}/` — 韩语页面
- `src/shared/poster.css` — 各语言共用的海报样式
- `src/shared/window.js` — 应用界面的 HTML 模拟器；界面文案按语言存放在 `PACKS`（`zh` / `hant` / `ja` / `en` / `es` / `de` / `fr` / `pt` / `ko`）

新增一张海报：在各语言的对应平台目录下添加同名 HTML，并把文件名加进 `render.sh` 的 `posters` 数组。

## App Store 元数据

`AppStoreMetadata/` 存放各语言的商店文案（名称、副标题、关键词、宣传文本、描述），九种语言各一份：[zh-Hans.md](AppStoreMetadata/zh-Hans.md)、[zh-Hant.md](AppStoreMetadata/zh-Hant.md)、[ja.md](AppStoreMetadata/ja.md)、[en.md](AppStoreMetadata/en.md)、[es.md](AppStoreMetadata/es.md)、[de.md](AppStoreMetadata/de.md)、[fr.md](AppStoreMetadata/fr.md)、[pt-BR.md](AppStoreMetadata/pt-BR.md)、[ko.md](AppStoreMetadata/ko.md)。
