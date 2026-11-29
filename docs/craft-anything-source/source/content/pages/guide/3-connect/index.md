---
title: 第 3 步：连接编码 agent
description: setup 往编码 agent 应用里写了什么、怎么先预览再应用、构建时的权限是怎么走的。
nav_title: 连接编码 agent
---
Craft Anything 自己不写代码，写代码的是编码 agent。所以要把两头接起来：让 Craft Anything 找得到 agent，也让 agent 用得上 Craft Anything 的工具。

## 用 setup 接入

```sh
craft-anything-cli setup --dry-run
```

==先预览，别直接上。== `--dry-run` 只打印将要发生的改动，不写任何东西：会注册什么命令、在每个客户端创建或更新哪个文件、把技能装到哪个目录。

确认没问题再真跑：

```sh
craft-anything-cli setup
```

它会问你确认；加 `-y` 跳过提问，加 `--client claude_code`（可重复）只配指定客户端，`--all-detected` 配所有检测到的客户端，`--no-skill` 不装技能。

++客户端名字以 `--dry-run` 列出来的为准。++

## 接入之后发生了什么

以 Claude Code 为例，构建时：

- Craft Anything 找到电脑上的 `claude` 程序（`PATH` 或 `~/.local/bin`），以无界面模式作为子进程运行，工作目录就是项目文件夹。
- Craft Anything 自己的工具通过 MCP 配置交给它，并要求**只**用这份配置。
- 构建开始前先确认 `craft-anything-cli` 能启动；启动不了就直说，不往下走。

## 权限是怎么走的

++这一段决定「它会不会乱动我的电脑」。++

- 构建开始前检查 Claude Code 的登录状态；没登录就停，提示 `claude auth login`。
- **写文件、跑命令、访问网络**这些动作，都要经过一个审批工具。它允许在项目的 `app/` 里编辑，允许一小组固定的构建命令（`npm install`、`npm run build`、`cargo build` 等），**拒绝开发服务器**（它们永不退出），其余按类型处理：网络、命令、项目外的文件、推送与发布、项目外的删除、系统改动、其他工具。
- 每个项目可以按类型选「允许 / 询问 / 拒绝」。询问会在应用里弹一张卡：允许一次 / 本项目始终允许 / 不允许。
- agent 自己只能把规则改得更严，不能改得更松。
- 提问走 Craft Anything 自己的工具，弹一张带按钮的卡。

<div class="tu-note tu-note--warn"><strong>它抬高门槛，不是一堵墙</strong><p>被允许运行任意命令的构建方，用的是你自己的权限，仍然可能换个方式改动文件。所以「命令：允许」（自动模式的默认值）意味着你信任这个构建方。</p></div>

## 还可以用哪些 agent

通过 ACP 接入的有 GitHub Copilot CLI、Grok Build；另外 Codex、OpenCode 有各自的适配器。做法和各自的坑在 <a href="/howto/acp-agents/">用 Copilot、Grok Build 等通过 ACP 接入</a>。

下一步：<a href="/guide/modes/">第 4 步：简单与进阶模式</a>。
