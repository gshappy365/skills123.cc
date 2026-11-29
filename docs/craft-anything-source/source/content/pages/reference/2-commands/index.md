---
title: 命令速查
description: 内置命令、全局参数、rebuild、mcp、setup、ai、chat，一页查完。
---
## 内置命令

| 命令 | 作用 |
| --- | --- |
| `craft-anything-cli commands` | 每个工具，按工具组列出 |
| `craft-anything-cli capabilities` | 这次安装能做什么：工具组、可用性、引擎 |
| `craft-anything-cli rebuild <目标> "<要求>"` | 研究一个网站、应用或游戏，让编码 agent 在新项目文件夹里重建 |
| `craft-anything-cli mcp` | 在标准输入输出上运行 MCP 服务器 |
| `craft-anything-cli setup` | 把 Craft Anything 接到编码 agent 应用上 |
| `craft-anything-cli doctor` | 检查安装、注册、引擎、AI 后端、MCP 服务器 |
| `craft-anything-cli uninstall` | 移除各 agent 应用里的注册和技能 |
| `craft-anything-cli chat "<问题>"` | 向 AI agent 问一个关于目标的问题，流式输出 |
| `craft-anything-cli triage <路径>` | 打开一个文件，先看一眼它是什么 |
| `craft-anything-cli report [路径]` | 从发现和证据写一份可读报告 |
| `craft-anything-cli ai <子命令>` | 管理 AI 后端 |
| `craft-anything-cli <工具> [参数]` | 任何工具，名字用短横线 |

++其余每个工具都是子命令。++ `--help` 看选项。

## 全局参数（写在命令前面）

| 参数 | 作用 |
| --- | --- |
| `--format <fmt>`（别名 `--output-format`） | 输出格式：`json`（默认）、`jsonl`、`text`、`md`、`csv`、`tsv` |
| `--json` | `--format json` 的简写 |
| `--project <文件夹>` | 项目文件夹，证据、记忆和日志存在这；没有就新建 |
| `--allow-run` | 允许不问就运行代码或改动设备的工具 |
| `--deep` | 仅本次运行用深度模式 |
| `--clean-room` | 仅本次运行用净室，无论设置如何；与 `--deep` 互斥 |

++坑：++ 有的工具自己也有 `--format`。写在工具名前是输出格式，写在后面是工具的；明确要指定输出用 `--output-format`。

## rebuild

| 参数 | 作用 |
| --- | --- |
| `<目标>` | 网址、应用 / 游戏 / 文件的绝对路径，或 `-` 表示没有 |
| `"<要求>"` | 你要做什么，用你的话说 |
| `--rounds <n>` | 首轮构建后再收敛几轮，默认 2 |
| `--backend <名字>` | 用哪个编码 agent |
| `--build-with <x>` | 引擎（unity、unreal、godot、rust）或技术栈全名；只对新项目 |
| `--unattended` | 问题按第一选项答，审批一律拒绝 |
| `--projects-dir <目录>` | 新项目放哪 |
| `--project-folder <目录>` | 在这个文件夹里开始项目 |
| `--existing edit\|start-from` | 已有文件是应用本身，还是起点素材 |
| `--continue-in <目录>` | 在已有项目里继续，要求当后续消息 |
| `--resume` | 配合 `--continue-in`，接着上次停下的地方 |
| `--generate-assets` | 为新游戏生成图片和 3D 模型（要 fal.ai 密钥，付费） |

## mcp

| 参数 | 作用 |
| --- | --- |
| `--all-tools` | 列出每个工具 |
| `--restricted` | 共享主机用的受限模式 |
| `--allow-web` | 受限模式下开网络工具 |
| `--allow-capture` | 受限模式下开抓取工具 |
| `--inbox <文件夹>` | 提问和审批放到这里，桌面应用来回答 |
| `--project <文件夹>` | 全局参数 |
| `--target <JSON>` | 来自桌面的目标元数据 |

## setup

| 参数 | 作用 |
| --- | --- |
| `--dry-run` | 只打印将要发生的改动 |
| `--client <名字>` | 只配指定客户端，可重复 |
| `--all-detected` | 配所有检测到的客户端 |
| `-y` | 不问直接应用 |
| `--no-skill` | 不装技能 |

## ai

`list`（已配置的后端）、`detect`（找密钥、本地服务、agent CLI、SSH 主机）、`add`、`remove`、`key`、`on`、`off`、`program`（指定程序路径）、`folder`、`model`、`effort`、`models`、`request-rate`、`tools`、`test`（检查某个后端）、`builder`、`extractor`。

## chat

| 参数 | 作用 |
| --- | --- |
| `"<问题>"` | 要问的 |
| `--target <路径>` | 先打开哪个文件、应用或文件夹 |
| `--backend <名字>` | 用哪个后端 |
| `--beginner` | 大白话回答 |

## 常用工具（命令行写法）

| 命令行 | MCP 名 | 做什么 |
| --- | --- | --- |
| `core-target-open` | `core_target_open` | 打开目标 |
| `core-evidence-show` | `core_evidence_show` | 看证据 |
| `core-evidence-browse` | `core_evidence_browse` | 翻证据 |
| `core-unknowns-show` | `core_unknowns_show` | 看未知项 |
| `settings-set` | `settings_set` | 改设置，如 `settings_set deep_mode true` |
| `project-approvals-set` | `project_approvals_set` | 按类型选允许 / 询问 / 拒绝 |
| `engines-list` | `engines_list` | 列出引擎 |

++以 `craft-anything-cli commands` 和 `<工具> --help` 为准。++
