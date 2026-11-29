---
title: 用 Copilot、Grok Build 等通过 ACP 接入
description: GitHub Copilot CLI 和 Grok Build 走 ACP，Codex 和 OpenCode 走各自的适配器：怎么加、怎么检查、哪里还没验证。
group: 接代理
nav_title: 接其他编码 agent
---
## 你要做什么

电脑上没有 Claude Code，或者想换一个编码 agent 当构建方。

++先说清楚：++ 官方把「用 API 密钥和其他编码 agent 构建」列为**部分可用**：已实现，尚未在真实安装上跑通。下面的步骤按官方文档写，++遇到问题是正常的++。

## GitHub Copilot CLI（走 ACP）

[[ACP|Agent Client Protocol，agent 与工具之间的一套标准对话协议]]。

1. 按 GitHub 的说明装独立的 Copilot CLI。
2. 在你自己的终端运行 `copilot login`，完成 GitHub 登录。认证由 CLI 自己管，Craft Anything 不读它的凭据。
3. 设置 → AI 里检测并添加 **GitHub Copilot**，选它聊天，或点 **Build with this**。装在常见位置之外，用 **Choose...** 选可执行文件。

对应的 `config.toml` 条目以 `kind = "agent_cli"` 开头，完整字段看官方 `docs/copilot.md`。

## Grok Build（走 ACP）

1. 安装 Grok Build，程序名是 `grok`，通常在 `~/.grok/bin`（Windows 是 `%USERPROFILE%\.grok\bin`）。这个位置即使在 `PATH` 外也会被找到。
2. 运行 `grok login`。它把登录存在 `auth.json` 里；Craft Anything 只看这个文件在不在，不读它。
3. 设置 → AI 里检测并添加 **Grok Build**，点 **Build with this**。++用它只能构建，聊天和提问会被拒绝。++

++别和 xAI API 混了：++ 设了 `XAI_API_KEY` 时，设置 → AI 还会多一个 **xAI (Grok)**，那是用来回答问题的 OpenAI 兼容服务，和 Grok Build 构建是两回事。

## Codex

在设置 → AI 的「Found on this computer → Harnesses」下添加 Codex，然后用它那一行的 **Check**。检查会跑 `--version` 和 `login status`，不发任何提示词。命令行等价：

```sh
craft-anything-cli ai test <名字>
```

++检查通过只证明装了、登录了，不证明模型有权限或还有额度。++ 两次都得过 Codex 自己的工具审批这一关。

## OpenCode

- 要 **OpenCode 2.x**，它的 `run` 有 `--standalone`。npm 的 `opencode-ai` 包和安装脚本给的是 1.x，++先卸掉它++（`npm uninstall -g opencode-ai`），装 2.x：

```sh
npm install -g @opencode/cli
```

- 已经是 1.x 的话，装 2.x，或把后端指到 2.x 的程序：`craft-anything-cli ai program OpenCode <路径>`。
- OpenCode 自己管登录和模型连接，可以在本机也可以在 SSH 主机上跑；++主机上也要有 `craft-anything-cli`++。

## 通用命令

```sh
craft-anything-cli ai list                 # 已配置的后端
craft-anything-cli ai detect               # 找密钥、本地服务、agent CLI、SSH 主机
craft-anything-cli ai test <名字>          # 检查某个后端
craft-anything-cli rebuild <目标> "<要求>" --backend "<名字>"   # 指定构建方
```

## 不对怎么办

| 现象 | 多半是 |
| --- | --- |
| Check 只回了版本号 | 登录状态读不出来；去那个 CLI 里重新登录 |
| 净室聊天好像能读文件 | ++其他 agent 在聊天里不受净室约束++，只有 Claude Code 被管住了；净室聊天请用 Claude Code |
| 构建到一半停了 | 这些适配器没真机跑通过；换回 Claude Code 看是不是同一个问题 |
