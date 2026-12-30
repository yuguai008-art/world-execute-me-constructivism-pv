# `world.execute(me);` — 星辰新构成主义 × 动态文字 PV

> **纯代码驱动（`Frame = f(t)`）· 无框中英双语构成主义排版 · 三色纯平丝网版画 · GPU 零拷贝 1080p60 导出**

![全片 16 帧实拍解码预览](docs/previews/master_16frames.png)

这是一个献给 Mili 经典曲目《world.execute(me);》的**纯前端代码生成式 2D 构成主义文字 PV（Kinetic Typography PV）**。全片时长 **215 秒（`-3.00s → 211.96s` / 12,898 帧 @ 60fps）**，无需 After Effects 或任何非线性剪辑工程，每一帧都由纯确定性时间函数 `window.__SEEK__(t)` 在 HTML5 Canvas 上实时演算，并可通过 Chrome `WebCodecs` 硬件编码器以 **100+ fps** 的速度导出 1080p60 无损成片。

---

## 核心特色

- **建筑级「星辰新构成主义」大色块美学**：摒弃廉价发光炫光与鼓点抖屏，采用大面积冷月瓷白 `#F3F2F9` / 深靛曜黑 `#090818` 极性反转、对角斜切几何、精密天文星盘刻度与严格色彩状态机（`boot` 灰阶 → `live` 星辰紫金 → `isolation` 冷灰抽色 → `override` 黑白绯红 → `love` 古金玫粉 → `exit` 静默落幕）。
- **无框中英双语动态文字 PV（Box-Free Kinetic Typography）**：彻底拆除底部传统“黑框字幕”，由 [`src/engine/kinetic_typo.js`](src/engine/kinetic_typo.js) 统筹全片 4 乐章 13 章节，实现逐拍弹射、大小极差、实心/镂空双影、竖排中文与几何构图零碰撞共舞。
- **同源几何与函数曲线无缝形变**：相邻镜头大量采用「同源曲线连续演变（Match-Cut & Line Morphing）」，例如交流正弦波整流拉平为直流金线 → 上下弯曲化作杏仁眼睑 → 旋环展开时间表盘；超立方体点云收拢为滚动圆轮 → 铺平 $2\pi r$ 化作正弦波与无穷切线。
- **三色纯平丝网版画实时换墨**：内置 14 张去背三色纯平丝网角色版画（[`assets/prints/cutout/`](assets/prints/cutout/)），通过 [`src/engine/inks.js`](src/engine/inks.js) 懒编译缓存多套状态印版，使人物色彩随章节剧情同步切换，彻底融入画面而不抢戏。
- **极速 100+ fps 确定性导出与秒级审片**：基于 Playwright + Chrome `WebCodecs VideoEncoder (avc1.640032)` + 本地 WebSocket 零拷贝流式落盘，实测导出全片 215 秒 1080p60 MP4 仅需约 **2–3 分钟**；支持 `--sheet` 10 秒内生成任意时间戳多格审片拼图。
- **开箱即用（无音频也能直接玩）**：严守版权合规，仓库不含原曲音频，但交互预览与导出器均已支持**无音频优雅降级**（静音 60fps 时钟播放 / 纯视频导出）；自备合法音频放入 `assets/audio/` 后自动开启音画同步。

---

## 全片四幕十三章结构一览

| 乐章 | 源码模块 | 时间区间 | 色彩状态 | 代表视觉与动态排版亮点 |
|---|---|---|---|---|
| **第一幕 · 创世与几何** | [`src/scenes/ch_01_03.js`](src/scenes/ch_01_03.js) | `-3.00 → 44.45s` | `boot` → `live` | 灰阶启动纸幕、防护罗盘、瑞士棋盘、满月斜刃、浑天仪与黄金螺旋、超立方体 3,200 点云变形、`2πr` 滚轮正弦切线与 `2^53` 精度巨柱 |
| **第二幕 · 感官与存在** | [`src/scenes/ch_04_06.js`](src/scenes/ch_04_06.js) | `44.45 → 88.59s` | `live` | `AC → DC` 桥式整流与完唱后无缝化瞳、`A.D. → B.C.` 星象倒流表盘、《创世纪》指尖触碰光标、隔屏贴掌、失重坠落、45 格递归镜厅、包豪斯茄子/番茄/虎斑猫与 12 瓣哥特大玫瑰窗 `Q.E.D.` |
| **第三幕 · 极性逆转与崩裂** | [`src/scenes/ch_07_09.js`](src/scenes/ch_07_09.js) | `88.59 → 135.22s` | `live` → `isolation` → `override` | `To F / to M` 50/50 极性翻转、`AM / PM` 昼夜天穹色彩互换、`To S / to M` 锁链与王冠反噬、`THE TRANCE` 莫尔水波溶字、`YOU HAVE LEFT × 6` 心电拉直与空间随机回音、情感碎片格式化与血红哥特审判 |
| **第四幕 · 终极执行与代数之爱** | [`src/scenes/ch_10_13.js`](src/scenes/ch_10_13.js) | `135.22 → 211.96s` | `override` → `love` → `exit` | 12 连拍双关 `EXECUTION`、六国母语骰子反色倒数、8 镜高密 CS/数学报错、**天穹神谕星盘（8 翼 6 环哥特占星圣环）**、9 格心形方程与逐字弹跳 `LO-O-OVE`、捧心星笼与七幕实景倒放尾奏 |

---

## 目录结构

```text
world-execute-me-constructivism-pv/
├── index.html                  # 交互式预览与离线导出统一入口
├── package.json                # 依赖与 npm 脚本
├── src/
│   ├── main.js                 # 主渲染调度器（Frame = f(t) / 音频自适应 / 终幕倒放视口）
│   ├── engine/
│   │   ├── features.js         # 60fps 音频特征与歌词二分查询器
│   │   ├── palette.js          # 颜色即状态机（boot / live / isolation / override / love / exit）
│   │   ├── inks.js             # 三色纯平丝网版画实时换墨引擎
│   │   ├── print_bank.js       # 印版懒编译缓存、裁切角标、粗纸纹与 Context 胶囊
│   │   ├── kinetic_typo.js     # 全片 4 乐章无框动态文字 PV 编排引擎
│   │   └── cursor.js           # 系统光标与越权红标绘制器
│   └── scenes/
│       ├── ch_01_03.js         # 第一幕：Ch 00–03
│       ├── ch_04_06.js         # 第二幕：Ch 04–06
│       ├── ch_07_09.js         # 第三幕：Ch 07–09
│       └── ch_10_13.js         # 第四幕：Ch 10–13
├── export/
│   ├── server.mjs              # 本地静态预览与 Range / WebSocket 服务
│   └── export.mjs              # WebCodecs GPU 1080p60 导出器 & --sheet 抽帧审片器
├── tools/
│   └── prep_assets.mjs         # 白底三色原画批量去背与 3,200 点云采样脚本
├── data/
│   ├── audio_features.json     # 60fps 节拍与 32 频段频谱元数据（纯数值）
│   └── lyrics.json             # 129 行精准时间轴双语歌词元数据
├── assets/
│   ├── audio/README.md         # 自备合法音频（BYO Audio）放置与对齐指南
│   └── prints/
│       ├── sil_points.json     # 3,200 颗角色归一化点云坐标
│       └── cutout/             # 14 张去背三色纯平丝网版画 PNG + meta.json
└── docs/
    ├── DESIGN_AND_ARCHITECTURE.md  # 设计哲学、工程架构与性能优化备忘
    ├── PROMPT_PLAYBOOK.md          # 一轮直出同类构成主义动态文字 PV 的终极提示词手册
    └── previews/master_16frames.png
```

---

## 快速开始

### 环境要求

- **Node.js** `>= 18.0.0`
- **Google Chrome**（推荐，用于 WebCodecs H.264 硬件编码；或 Playwright 自带 Chromium）
- **FFmpeg / FFprobe**（需加入系统 `PATH`，用于拼图输出与 MP4 封装混流）

### 1. 安装依赖

```bash
npm install
```

### 2. 浏览器实时交互预览（无需音频即可运行）

```bash
npm run preview
```

打开终端提示的地址（默认 `http://127.0.0.1:5173/`）：
- 支持底部时间轴任意拖拽跳帧（`Space` 播放/暂停，`←` / `→` 快进后退 2 秒）；
- 若尚未放入音频，右上状态标将显示 `SILENT MODE (BYO AUDIO)` 并以 60fps 时钟流畅播放；
- 放入自备合法音频 `assets/audio/song_aligned.wav` 后刷新即可自动开启音画同步（详见 [`assets/audio/README.md`](assets/audio/README.md)）。

### 3. 10 秒生成多格高清审片拼图

```bash
npm run sheet
```

自定义抽帧时刻与尺寸：

```bash
node export/export.mjs --sheet qa/custom_check.png --width 640 --height 360 --cols 4 --times 1.25,47.48,91.48,183.95
```

### 4. 导出 1080p60 完整成片 MP4

```bash
# 若 assets/audio/song_aligned.wav 存在，则自动混流完整音画同步 1080p60 MP4；
# 若不存在，则自动优雅降级导出纯视频 1080p60 MP4
npm run export:1080p60
```

常用导出参数示例：

```bash
# 指定自定义合法音频文件及时间偏移（秒）
node export/export.mjs --audio /path/to/world_execute_me.flac --audioOffset 0.083 --out out/my_master.mp4

# 仅导出指定片段（例如第四幕神谕星盘与代数之爱，带首尾柔和过渡）
node export/export.mjs --start 180.0 --end 192.0 --previewFade 1 --out out/act4_clip.mp4

# 强制导出纯视频（不混流音频）
npm run export:silent
```

---

## 二次创作与延伸阅读

- **想理解底层架构、色彩状态机与 110 fps 性能优化技巧**：请阅读 [`docs/DESIGN_AND_ARCHITECTURE.md`](docs/DESIGN_AND_ARCHITECTURE.md)。
- **想给另一首歌用 AI 一轮直出同等质感的构成主义动态文字 PV**：请直接复用 [`docs/PROMPT_PLAYBOOK.md`](docs/PROMPT_PLAYBOOK.md) 中的工程级 Master Prompt。
- **想替换角色版画**：将 14 张纯白底三色纯平版画放至 `assets/prints/raw/` 后执行 `npm run prep:assets`，脚本会自动完成发丝级去背、白底反预乘去晕与点云重采样。

---

## 致敬与灵感来源

本项目为非商业粉丝二创与生成式动态排版技术实验，创作过程中深受以下作品启发：

- **原曲**：Mili — *world.execute(me);*
- **社区二创标杆思路借鉴**：
  - **Nyanko 版**：「颜色即状态」严格配色纪律与三色纯平丝网套印美学；
  - **Misaka / dsh 版**：纯时间函数 `Frame = f(t)` 确定性渲染架构与计算机/LLM 视觉隐喻；
  - **Astra 6.3 / DDG667 版**：高反差明暗极性切镜、系统状态胶囊与多篇章视觉宏构。

---

## 版权与开源声明

- 本仓库中的**全部源码、架构文档与自制 AI 三色版画去背素材**采用 **[MIT License](LICENSE)** 开源。
- 原曲《world.execute(me);》的词曲、录音与商标版权归原作者 **Mili** 及其版权方所有。本仓库**不分发任何原曲音频文件**，请通过正版渠道支持原作者。
- 本项目仅供技术交流、生成艺术学习与非商业粉丝创作使用。
