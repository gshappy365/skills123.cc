---
title: doctor 报错怎么办
description: doctor 的每一项在查什么，缺什么补什么，以及反复出现的三种报错的根因。
group: 出问题
nav_title: doctor 报错怎么办
---
## 你要做什么

`doctor` 没全绿，或者构建跑到一半停了，想先弄清缺什么。

## 先跑

```sh
craft-anything-cli doctor
```

它检查五块：**安装、注册、引擎、AI 后端、MCP 服务器**。每项要么通过，要么写明缺什么、怎么补。只查某几个客户端：

```sh
craft-anything-cli doctor --client claude_code
```

## 五块分别是什么

| 检查 | 在查什么 | 缺了会怎样 |
| --- | --- | --- |
| 安装 | 程序本身装全了没 | 命令行跑不起来 |
| 注册 | 各个 agent 应用有没有接上 Craft Anything | 构建方找不到 Craft Anything 的工具 |
| 引擎 | 可选的外部分析引擎（比如 Ghidra） | 只影响需要它们的功能，比如深度模式里的反编译 |
| AI 后端 | 编码 agent 装了没、登录了没 | 构建开始前就停 |
| MCP 服务器 | 工具服务器能不能起 | 构建方第一步审批就报工具找不到 |

## 按提示补

- 「Sign in to Claude Code」：`claude auth login`。
- 没注册：`craft-anything-cli setup --dry-run` 先看，再去掉 `--dry-run`。
- 没引擎：看 <a href="/guide/install/">安装</a>。从源码构建才需要 Rust 1.97。
- MCP 服务器起不来：++九成是 `craft-anything-cli` 不在 `PATH` 里。++

## 同一个病，三句不同的话

++下面三句其实是同一个根因：构建方的子进程找不到 `craft-anything-cli`。++ 桌面应用启动的程序不继承你终端的 `PATH`，所以终端里能跑、构建时不行。

1. `doctor` 里 MCP 服务器一项失败。
2. 构建刚一开始就停，说构建前检查 `craft-anything-cli` 启动失败。
3. 构建方报 `MCP tool mcp__craft-anything__core_action_approve … not found`，或者日志埋怨一个叫 `stdio` 的程序。

## 怎么修

- 把 `craft-anything-cli` 放到 `~/.local/bin`（macOS / Linux）或系统 `PATH` 里的目录，重开应用。
- macOS 用 Dock 启动的应用看不到终端 `PATH`，++要么放进 `~/.local/bin`，要么从终端启动应用++。
- Windows：重新打开一个终端确认 `where craft-anything-cli` 找得到，再重跑 `doctor`。

## 还是不行

```sh
craft-anything-cli capabilities
```

看这次安装到底能做什么。去官方仓库提 issue 时把 `doctor` 和 `capabilities` 的输出一起贴上（++注意先抹掉密钥和路径里的用户名++）。
