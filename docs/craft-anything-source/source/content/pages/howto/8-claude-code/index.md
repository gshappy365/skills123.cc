---
title: 用 Claude Code 当构建方
description: 首选构建方怎么接：登录、确认能找到、常见的三句报错各是什么意思，以及 Flatpak 的特殊之处。
group: 接代理
nav_title: 用 Claude Code 当构建方
---
## 你要做什么

让 Claude Code 替你写代码。它是官方首选、也是今天唯一在真机上跑通主线的构建方。

## 三步接上

```sh
claude auth login
claude auth status
craft-anything-cli doctor
```

==你应该看到：== `status` 显示已登录，`doctor` 里 Claude Code 一项通过。

## 它怎么用你的 Claude Code

- Craft Anything 在电脑上找 `claude` 程序（`PATH` 或 `~/.local/bin`），以无界面模式作为子进程运行，工作目录就是项目文件夹。续做时用会话恢复。
- Craft Anything 自己的工具通过 MCP 配置交给它，并要求只用这份配置。
- ==它运行的是你自己那份没改过的程序，用你自己的登录。== 它不查看也不接触你的账号，费用按你和 Anthropic 的协议算。

## 三句最常见的报错

| 报错 | 意思 | 怎么办 |
| --- | --- | --- |
| `Sign in to Claude Code: open a terminal and run claude auth login` | 没登录 | 照做，再重试 |
| `MCP tool mcp__craft-anything__core_action_approve … not found. Available MCP tools: none` | Craft Anything 的工具服务器没启动 | 确认命令行里 `craft-anything-cli` 能跑；常见原因是它不在 `PATH` |
| MCP 日志里埋怨一个叫 `stdio` 的可执行文件 | Claude Code 对「启动不了的命令」的固定说法 | ++跟你的配置里有没有叫 stdio 的东西无关++，还是去查上面那条 |

## 权限

- 深度模式：只读工具（读、搜文件）和 Craft Anything 的 MCP 工具预先放行。
- 净室模式：只放行待办清单工具；读操作也走审批工具，它拒绝原件文件夹和原件站点上的一切（项目文件夹除外）。净室下不启用子代理。
- 其他动作（写文件、跑命令、联网）都走审批工具。详见 <a href="/guide/connect/">第 3 步</a>。
- Claude Code 自己的提问工具在这些运行里被禁用，提问走 Craft Anything 的提问卡。

## Flatpak 用户注意

Flatpak 版能读你的主目录但不能写，Claude Code 存不了对话，第二轮会找不到会话。所以应用会自己给 Claude Code 指一个可写的配置目录：

- ==沙箱里的 Claude Code 和主机上的要分别登录。== 登录命令应用会给你，长这样：

```sh
flatpak run --command=sh ai.storyteller.craft-anything -c 'CLAUDE_CONFIG_DIR="$XDG_DATA_HOME/craft-anything/claude" "$HOME/.local/bin/claude" auth login'
```

- 你自己设了 `CLAUDE_CONFIG_DIR`（比如 `flatpak override --user --env=…`）的话，以你的为准。

++这一条官方说还没在真实 Flatpak 里验证过。++

## 额度

重建轮次是有上限的：应用里是首次构建加最多 6 轮收敛，命令行默认 2 轮（`--rounds` 可改）。这是为了保持「普通个人使用」。

## 不想用订阅

设置 → AI 里可以加 Anthropic（Claude API）或 OpenRouter，用 API 密钥。++今天这些后端能回答问题和分析目标，构建还没跑通。++

更多代理：<a href="/howto/acp-agents/">用 Copilot、Grok Build 等通过 ACP 接入</a>。
