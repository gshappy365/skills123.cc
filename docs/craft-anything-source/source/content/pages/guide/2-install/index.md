---
title: 第 2 步：安装
description: 安装包、便携版、命令行工具三种装法，以及装完怎么用 doctor 和 capabilities 确认。
nav_title: 安装
---
## 桌面应用

去 <a href="https://github.com/storytold/craft-anything/releases/latest" target="_blank" rel="noreferrer">最新发布页</a>，文件名里的 `&lt;ver&gt;` 换成版本号，`SHA256SUMS.txt` 列出每个文件的校验和。

**Windows**

| 构建 | 安装包 | 便携版 |
| --- | --- | --- |
| x64 | `craft-anything-&lt;ver&gt;-windows-x64.msi` | `…-x64-portable.zip` |
| arm64 | `…-windows-arm64.msi` | `…-arm64-portable.zip` |
| x86 | `…-windows-x86.msi` | `…-x86-portable.zip` |

便携版把设置放在应用旁边，适合 U 盘。

**macOS**：`craft-anything-&lt;ver&gt;-macos-universal.dmg`，Apple silicon 与 Intel 通用，已签名并公证。想自己核对，README 里给了 `spctl` 和 `codesign` 的命令。

**Linux**：AppImage（可用 AppImageUpdate 自更新）、Flatpak、`.deb`、`.rpm`、`.tar.gz`，x86_64 和 aarch64 都有；RISC-V 只有 tarball。

## 命令行工具

```sh
git clone https://github.com/storytold/craft-anything && cd craft-anything
cargo install --path apps/craft-anything-cli      # 装成 craft-anything-cli
```

或用发布页里的 `craft-anything-cli-&lt;ver&gt;-macos-universal.zip`。

==你应该看到：== `craft-anything-cli --version` 打印一行版本号。

## 装完立刻跑两条

```sh
craft-anything-cli doctor          # 安装、注册、引擎、AI 后端、MCP 服务器
craft-anything-cli capabilities    # 这次安装能做什么：工具组、可用性、引擎
```

`doctor` 告诉你**缺什么**，`capabilities` 告诉你**有什么**。

## 卸载与清理

```sh
craft-anything-cli uninstall
```

它移除 Craft Anything 在各个 agent 应用里的注册和技能，不动你的项目文件夹。

下一步：<a href="/guide/connect/">第 3 步：连接编码 agent</a>。
