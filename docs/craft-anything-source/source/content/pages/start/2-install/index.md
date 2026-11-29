---
title: 第二课：把它装上
description: 下载安装包、确认命令行工具可用、用 doctor 检查缺什么，十分钟内走完。
nav_title: 把它装上
---
这一课只做三件事：装上桌面应用、确认命令行工具能跑、让 `doctor` 告诉你还缺什么。

## 第 1 步：下载安装包

去官方仓库的 <a href="https://github.com/storytold/craft-anything/releases/latest" target="_blank" rel="noreferrer">最新发布页</a>，找你系统对应的文件。文件名里的 `&lt;ver&gt;` 是版本号，页面上有 `SHA256SUMS.txt` 可以核对。

| 系统 | 文件 | 说明 |
| --- | --- | --- |
| Windows x64 | `craft-anything-&lt;ver&gt;-windows-x64.msi` | 也有 arm64、x86 和便携版 zip |
| macOS | `craft-anything-&lt;ver&gt;-macos-universal.dmg` | Apple silicon 与 Intel 通用，已签名并公证 |
| Linux | `.AppImage`、`.flatpak`、`.deb`、`.rpm`、`.tar.gz` | 按你的发行版选 |

安装包和可执行文件都带代码签名。Windows 便携版把设置放在应用旁边。

## 第 2 步：装命令行工具

命令行工具叫 `craft-anything-cli`，每个工具都是它的一个子命令。两种装法：

**从源码装**（需要 Rust 1.97 或更新；`rustup update` 可以升级）：

```sh
git clone https://github.com/storytold/craft-anything && cd craft-anything
cargo install --path apps/craft-anything-cli
```

**直接用发布页里的命令行工具包**：macOS 是 `craft-anything-cli-&lt;ver&gt;-macos-universal.zip`，解压后放到 `~/.local/bin`。

装完在任何终端里确认：

```sh
craft-anything-cli --version
```

==你应该看到：== 一行版本号。

**不对怎么办：** 提示「找不到命令」，说明它不在 `PATH` 里。macOS 把 `~/.local/bin` 加进 `PATH`；Windows 重新打开一个终端再试。

## 第 3 步：跑 doctor

```sh
craft-anything-cli doctor
```

它会检查安装、注册、引擎、AI 后端和 MCP 服务器。==你应该看到：== 每一项都是通过，或者明确写出缺什么、怎么补。

**不对怎么办：** 最常见的一行是让你先登录编码 agent。按 <a href="/howto/claude-code/">用 Claude Code 当构建方</a> 处理，再跑一次 `doctor`。

## 第 4 步：把编码 agent 准备好

构建需要你电脑上有一个**已登录**的编码 agent。首选 Claude Code：在终端里运行 `claude auth login`，按提示登录。Craft Anything 运行的是你自己那份没改过的 `claude` 程序，用你自己的登录，它不查看也不接触你的账号。

## 下一课

`doctor` 全绿了，就可以跑第一次重建：<a href="/start/first-rebuild/">第三课：第一次重建</a>。
