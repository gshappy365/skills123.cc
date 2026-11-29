---
title: 第 1 步：准备工作
description: 系统要求、Rust 版本、编码 agent 登录、目标怎么选，开始之前一次备齐。
nav_title: 准备工作
---
## 系统

macOS、Windows、Linux 都有安装包，FreeBSD 有 tarball。从源码构建桌面应用时，Debian / Ubuntu 还需要一批图形库：

```sh
sudo apt-get install build-essential libxkbcommon-dev libxkbcommon-x11-0 libwayland-dev libx11-dev libxrandr-dev libxi-dev libgl1-mesa-dev libgtk-3-dev
```

## 从源码构建才需要 Rust

需要 **Rust 1.97 或更新**（有依赖要求它）。

```sh
rustup update
```

直接用发布页的安装包则不需要 Rust。

## 编码 agent

构建要靠你电脑上一个**已登录**的编码 agent。首选 Claude Code：

```sh
claude auth login
claude auth status
```

==你应该看到：== `status` 显示已登录。

<div class="tu-note tu-note--amber"><strong>为什么强调「你自己的登录」</strong><p>Craft Anything 运行的是你自己那份没改过的 <code>claude</code> 程序，以无界面模式作为子进程跑；它不查看也不接触你的账号，你对它的使用适用你与 Anthropic 自己的协议。</p></div>

其他 agent 的支持情况见 <a href="/howto/acp-agents/">用 Copilot、Grok Build 等通过 ACP 接入</a>。++它们多数还没在真实安装上验证过。++

## 目标

准备一个你有权研究的目标：

- 一个公开的简单网站（example.com 是官方示例）。
- 你自己的项目或开源项目。
- 一个你有权检查的应用或游戏。

++不要拿需要登录、带 DRM 或有反作弊的软件练手。++ 它不会绕过这些，只会停下来告诉你。

## 磁盘位置

新项目默认放在 `Documents/Craft Anything`。想放别处，装好之后在设置 → 通用里改。

准备好了就去 <a href="/guide/install/">第 2 步：安装</a>。
