# Astrona

![Astrona · MUSIC & UNIVERSE](Astrona-poster.png)

> **MUSIC & UNIVERSE** · 聆听宇宙的回响

面向 Windows 与 Android 的音乐与有声书播放器。Plex、Subsonic / Navidrome、Audiobookshelf、哔哩哔哩、LX 音源与本地文件，可以进同一个播放队列。

---

## 下载

| 平台 | 最新版本 | 安装包 | SHA-256（前 16 位） |
| --- | --- | --- | --- |
| **Windows (x64)** | **0.6.2** | [Astrona-0.6.2-Setup.exe](https://github.com/Solarisky07/Astrona-Releases/releases/download/v0.6.2/Astrona-0.6.2-Setup.exe) | `B903443F297E8263` |
| **Windows (x64) 免安装** | **0.6.2** | [Astrona-0.6.2-win-x64-portable.zip](https://github.com/Solarisky07/Astrona-Releases/releases/download/v0.6.2/Astrona-0.6.2-win-x64-portable.zip) | `F35AB7831F105BB6` |
| **Android** | **0.4.2** | [Astrona-0.4.2-android.apk](https://github.com/Solarisky07/Astrona-Releases/releases/download/android-v0.4.2/Astrona-0.4.2-android.apk) | `687DFFA07F0FCBDF` |

Windows 免安装版请完整解压 ZIP 后运行 `Astrona.exe`，无需安装。

所有历史版本见 [Releases](../../releases)。

- **Windows 系统要求**：Windows 10 1809 及以上，x64。安装包暂未配置代码签名，首次运行若弹出 SmartScreen 提示，点 **更多信息 → 仍要运行** 即可。
- **Android 系统要求**：Android 7.0（API 24）及以上，支持直接覆盖升级。

### 校验下载完整性

```powershell
# Windows 0.5.4
Get-FileHash .\Astrona-0.5.4-Setup.exe -Algorithm SHA256
# 期望值: d3d9717b4674c1155dfe0746542e90c685a4fe7d456fb32fdfc9e0a39694f195

# Windows 0.5.4 免安装 ZIP
Get-FileHash .\Astrona-0.5.4-win-x64-portable.zip -Algorithm SHA256
# 期望值: a30dcf102f3f52570895e2c345e970acf58e7f3ada1648205fb7df33f724ade0

# Android 0.3.4
Get-FileHash .\Astrona-0.3.4-android.apk -Algorithm SHA256
# 期望值: b7f56a6de9937fb81ffa4906363e5fc846879bbe583f7da015bc573a7e9305b9
```

---

## 能做什么

**一个队列，六类音源**

- **Plex**：接自己的媒体服务器，播放私有音乐库里的专辑与无损音频
- **Subsonic**：兼容标准 Subsonic / OpenSubsonic 媒体库服务器
- **Audiobookshelf**：同步多书库、章节与云端播放进度，当有声书听
- **哔哩哔哩**：收藏夹、视频、分集视频都可以当音频 / 有声书章节播放，支持扫码登录与 Cookie 导入
- **LX 音源**：兼容 LX Music v2 自定义源脚本（`.js` / `.json` 合集 / 在线链接 / 粘贴代码）
- **本地音乐**：扫描本机文件夹、读取标签、离线播放（仅保留在本机，不参与备份）

**播放与界面**

- 浅色 / 深色 / 自动主题，九套配色与自定义强调色
- 全屏「现在就听」、动态封面、桌面歌词（Windows）、睡眠定时、同步歌词与偏移调节
- 仿网易云风格的播放页与近全屏歌词、Android 封面悬浮球、Android 桌面小组件（音乐 / 听书 / 哔哩 / 静心）
- 播放队列与断点续播、收藏、播放历史、可拖动排序的自建歌单
- 「回响」听歌统计（周 / 月 / 年 / 总计），以及支持专注 / 冥想 / 呼吸 / 睡眠（含唤醒闹钟与全屏沉浸模式）的「静心」空间
- 设置、歌单、收藏、统计可经本地文件或 WebDAV 跨端同步，备份文件名统一 `Astrona.json`

> Astrona 本身不提供任何音频内容。Plex / Audiobookshelf / Subsonic 需自备服务器；哔哩哔哩与在线音乐平台的内容版权归各平台所有；LX 音源由使用者自行导入并对其来源负责。

---

## 链接

- 版本下载与更新日志：[Releases](../../releases)
- 问题反馈：[Issues](../../issues)
