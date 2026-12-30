# 《world.execute(me);》星辰新构成主义 PV — 设计哲学与工程架构

本文档系统记录本项目从视觉美学定调、无框动态文字排版规范到 100+ fps GPU 零拷贝导出管线的核心设计决策与实战踩坑总结，供社区开发者学习、二次创作或迁移至其他歌曲 PV。

---

## 一、三大核心设计原则

### 1. 颜色即状态，绝不做杂乱装饰
全片放弃“五彩霓虹发光 + 鼓点抖屏”的廉价特效，而是建立由 [`src/engine/palette.js`](../src/engine/palette.js) 统一驱动的**六阶段色彩状态机**：

| 状态 | 时间轴 | 核心墨色 | 叙事含义 |
|---|---|---|---|
| `boot` | `-3.00 → 15.80s` | 纯灰阶（`#06070C` / `#EAEAF0` / `#8A8FA6`） | 系统唤醒前的绝对克制与蓄力，直到核心触发才点亮第一抹彩色 |
| `live` | `15.80 → 110.90s` | 深靛曜黑 `#090818` · 冷月瓷白 `#F3F2F9` · 星穹钴紫 `#5B4CE6` · 玫粉 `#DF3D7E` / 鎏金 `#DFA94B` | 理性数学几何与浪漫星象交织，高频使用暗夜↔冷月白纸极性翻转制造呼吸感 |
| `isolation` | `110.90 → 125.70s` | 抽色冷灰蓝 `#353C56` | 失联与孤寂，主题色被抽干，只保留警示性暗红细节 |
| `override` | `125.70 → 177.25s` | 纯黑 `#070409` · 锐白 `#F4EEF2` · 深绯红 `#DC264C` | 系统越权锁定（`CONTEXT LOCKED · OVERRIDE`），高潮前全片严控正红，一旦出现瞬间拉满危机张力 |
| `love` | `177.25 → 194.20s` | 深靛夜空 + 暖鎏金 + 柔玫粉 | 破红化金，代数之爱与神谕星盘回暖 |
| `exit` | `194.20 → 211.96s` | 渐归静谧暗夜 + 唯一粉金四芒星 | 七幕过往实景倒放收束为首尾闭环光丝，静默退出 |

### 2. 无框动态文字 PV（Box-Free Kinetic Typography）
在 [`src/engine/kinetic_typo.js`](../src/engine/kinetic_typo.js) 中，文字不再是“贴在画面底部的翻译黑框”，而是参与构成主义构图的建筑实体：

- **中英同风格、双影共生**：英文字体主打 `Anton` / `Space Grotesk`，中文字体主打 `Noto Sans SC`（重锤/构筑）与 `Noto Serif SC`（诗意尾奏），共享卷帘裁切、斜角切分、实心+镂空偏移双影与局部撞色刀锋高光。
- **零碰撞安全走廊**：每段排版的锚点均按底层场景几何留白量身定制，严禁遮挡角色面部、核心数学公式与右上角 Context 胶囊。
- **毫秒级踩拍与切镜净空纪律**：
  - 绝不提前剧透未唱出的关键词（例如 `LO-O-OVE`、`VIBRATIONS`、`THE TRANCE` 严格在唱到该音节瞬间出现）；
  - 相邻大切镜前 `0.01s` 保证旧词完全淡出归零，杜绝跨镜叠字残影；
  - 关键转场（如 `AC → DC`）坚持等唱完且字幕自然淡出后再启动几何形变切镜。

### 3. 三色纯平丝网版画（3-Ink Screenprint）与同源形变
- **角色不抢背景，实时随状态换墨**：14 张去背角色版画经 [`src/engine/inks.js`](../src/engine/inks.js) 分离为暗墨 / 瓷白 / 主题色 / 异色点睛四层逻辑印版，并在 [`src/engine/print_bank.js`](../src/engine/print_bank.js) 中按 `(key, preset)` 懒编译缓存，支持常态星穹紫、失联冷灰蓝、越权深绯红及纯单色剪影的零耗时切换。
- **同源几何/函数曲线形变**：在四大场景脚本中尽量以几何延续替代生硬硬切——例如直线弯曲成眼睑、正弦波整流拉平后展开星盘、滚轮剥离 $2\pi r$ 直接泛波成正弦曲线，让全片拥有“一镜到底”的建筑流动感。

---

## 二、纯函数渲染与系统架构

```text
时间轴 t (秒)
   │
   ├──► AudioSync.sample(t)      ──► 60fps 频谱 / 能量 / 节拍相位 / 歌词行（无状态二分查表）
   ├──► v4StateAt(t) / Context   ──► 色彩状态机与右上角 Context 令牌计数
   └──► pickBank(t)              ──► 路由至 4 幕场景之一（Ch 01-03 / 04-06 / 07-09 / 10-13）
          │
          ├─► renderBack2D()     ──► 背景色块、建筑网格、天文刻度与曲线形变
          ├─► render3D()         ──► 可选 WebGL2 透明层合成
          ├─► renderFront2D()    ──► 三色丝网版画、前景几何与终幕隔离倒放视口
          ├─► drawV4ContextPill()──► 顶栏系统状态胶囊
          └─► renderKineticTypo()──► 无框中英双语动态排版引擎（未接管区间自动回退兜底字幕）
```

**为什么坚持 `Frame = f(t)` 无状态纯函数？**
1. **任意跳帧 100% 确定性**：拖动浏览器进度条或并行抽帧 `--sheet` 时，无论前序经过哪一帧，`t = 183.95s` 永远输出完全一致的像素。
2. **终幕实景倒放零成本**：在 Ch 13 终幕尾奏中，[`src/main.js`](../src/main.js) 通过 `renderPastFrame(ctx, tPast, rx, ry, rw, rh)` 直接在裁剪视口内调用前三幕渲染器，实时倒放过往七大名场面，无需预渲染视频贴图。
3. **与 AI 辅助迭代天生契合**：修改任意一处分镜后，10 秒内即可通过 `--sheet` 抽取 4–16 个精确时间戳的高清拼图进行像素级视觉验收。

---

## 三、100+ fps GPU 零拷贝导出管线与核心避坑

传统 headless 浏览器逐帧 `page.screenshot()` 或 `toDataURL()` 会因反复 PNG 编解码与主进程拷贝，将 1080p60 导出拖慢至 3–8 fps。本项目在 [`export/export.mjs`](../export/export.mjs) 中采用**浏览器内硬件编码 + 本地原始 WebSocket 落盘**方案：

1. **零拷贝进编码器**：每帧执行 `window.__SEEK__(t)` 后，直接以 `new VideoFrame(canvas, { timestamp, duration })` 喂给 Chrome `WebCodecs VideoEncoder`（`avc1.640032`，`Annex-B`，`prefer-hardware`），画面留在 GPU 管线内完成 H.264 编码。
2. **背压控制与极简 WebSocket 传输**：监控 `encoder.encodeQueueSize` 与 `ws.bufferedAmount`，将编码后的紧凑二进制 H.264 分片经回环 WebSocket 写入临时流文件，再由 `ffmpeg -c:v copy` 无损封装为 MP4（有本地音频时同步精确对齐裁剪与 AAC 256k 混流）。

### 实战踩坑备忘录
- **Canvas `ctx.shadowBlur` 是性能杀手**：在 1080p 下开启软件模糊会让单帧耗时暴涨 20–30 倍。本项目在 [`src/main.js`](../src/main.js) 中通过 `Object.defineProperty` 主动屏蔽 `shadowBlur`，统一使用构成主义硬偏移印版影与纯色层叠，既更符合平面设计美学，又将渲染稳守在 **100+ fps**。
- **跨平台 `ffmpeg` 写出兼容性**：部分 Windows 受限环境下 `ffmpeg` 直接写入磁盘目标路径可能触发权限异常。导出器统一让 `ffmpeg` 输出到 `pipe:1`（MP4 启用 `-movflags frag_keyframe+empty_moov+default_base_moof`），由 Node `fs.createWriteStream` 负责落盘，彻底规避环境差异。
- **杜绝渲染循环内的逐帧堆分配与重复图像处理**：所有丝网换墨结果都在 `print_bank` 懒编译缓存，避免每帧 `getImageData` 导致 GC 卡顿。
