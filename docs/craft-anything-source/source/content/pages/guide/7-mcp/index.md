---
title: 第 7 步：MCP 与 CLI
description: 把 300 多个工具接进自己的 AI 工具：commands、mcp、capabilities、chat，以及受限模式怎么用。
nav_title: MCP 与 CLI
---
每个工具同时是命令行子命令和 MCP 工具。所以你不用打开桌面应用，就能在自己的 AI 工具里研究目标，甚至跑完整个重建。

## 先看有什么

```sh
craft-anything-cli commands        # 每个工具，按工具组列出
craft-anything-cli capabilities    # 这次安装能做什么：工具组、可用性、引擎
craft-anything-cli <工具> --help   # 某个工具的选项
```

==工具名字都长成 `组_动作`：== `core_target_open`、`core_evidence_browse`、`project_preview`、`web_site_open`……

## 三种输出格式

默认输出 JSON，方便给 agent 读。想给人看：

```sh
craft-anything-cli --format text commands
```

++有个坑：++ 有的工具自己也有 `--format` 选项（比如 `core_target_open`、`report`）。这时 `--format` 写在工具名**前面**是输出格式，写在后面是工具自己的；要明确指定输出，用 `--output-format`。

## 启动 MCP 服务器

```sh
craft-anything-cli mcp
```

它在标准输入输出上运行，把「基础组 + 已启用的工具组」提供给任何 MCP 客户端。常用参数：

| 参数 | 作用 |
| --- | --- |
| `--all-tools` | 列出每个工具，而不只是基础组 |
| `--restricted` | 共享主机用的受限模式：关掉会操作机器的工具，默认关掉网络和抓取工具 |
| `--allow-web` | 受限模式下打开网络工具（`web_site_open`） |
| `--allow-capture` | 受限模式下打开抓取工具（`web_site_capture`、`web_page_states_capture`） |
| `--inbox <文件夹>` | 把给你的提问和审批放到这里，桌面应用来回答 |
| `--project <文件夹>` | 证据、记忆和日志保存的位置 |

==在共享服务器上一定要加 `--restricted`。== 具体 MCP 客户端怎么配，看 <a href="/howto/mcp-client/">在 MCP 客户端里用</a>。

## 直接问它

```sh
craft-anything-cli chat "这个程序的登录功能是怎么做的？" --beginner
```

向 AI agent 问一个关于目标的问题，答案流式打印到终端。`--beginner` 要大白话回答，`--target` 指定先打开哪个文件或应用，`--backend` 指定后端；默认用设置里的主后端。

## 不写 AI 也能研究

==纯研究不需要 AI。== 打开目标、看证据、翻函数、读文件，这些都是普通工具，`commands` 里都能找到。

下一步：<a href="/guide/safety/">第 8 步：安全与边界</a>。
