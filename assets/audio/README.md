# 自备音频说明（Bring Your Own Audio）

为尊重音乐版权，本开源仓库**不包含** Mili 原曲《world.execute(me);》的任何音频文件。

仓库内置的 [audio_features.json](../../data/audio_features.json) 与 [lyrics.json](../../data/lyrics.json) 均为纯数值节拍特征与歌词时间轴元数据；**即使不放入音频文件**，你也可以直接运行交互预览（静音时钟模式）、生成高清审片拼图或导出 1080p60 纯视频 MP4。

---

## 如何开启音画同步预览与完整导出？

1. 通过正版渠道（Bandcamp、Steam、Apple Music / CD 抓轨等）获取《world.execute(me);》音频。
2. 若希望浏览器直接识别并自动同步，将其转为 44.1kHz 立体声 WAV 并命名为 `song_aligned.wav` 放入当前目录 `assets/audio/`：

```bash
ffmpeg -i your_track.flac -ar 44100 -ac 2 assets/audio/song_aligned.wav
```

3. 启动预览或导出：

```bash
npm run preview
npm run export:1080p60
```

## 如果你的音频前导静音长度略有差异

不同发行版本（专辑版 / 单曲版 / MV 提取版）开头静音可能有几十毫秒差异。导出时无需重新裁剪音频，直接通过 `--audio` 和 `--audioOffset`（单位：秒）微调即可：

```bash
# 例：使用自定义路径音频，并向后偏移 0.083 秒对齐首拍
node export/export.mjs --audio /path/to/world_execute_me.flac --audioOffset 0.083
```

> 提示：`.gitignore` 已屏蔽本目录下所有常见音频扩展名（`.wav` / `.mp3` / `.flac` / `.m4a` / `.ogg`），避免二次开发时误将受版权保护的音频提交到 Git 仓库。
