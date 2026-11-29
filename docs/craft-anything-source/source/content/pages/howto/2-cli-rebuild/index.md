---
title: 用命令行重建
description: rebuild 的每个参数怎么用：目标、要求、轮次、技术栈、构建方、无人值守。
group: 上手
nav_title: 用命令行重建
---
## 你要做什么

一条命令跑完「研究 → 构建 → 检查」，并且能控制技术栈、轮次和构建方。

## 最短形式

```sh
craft-anything-cli rebuild https://example.com "复刻这个网站"
```

第一个参数是**目标**：网址、应用 / 游戏 / 文件的绝对路径，或者 `-` 表示没有目标。第二个是**要求**，用你自己的话说。

## 四个常用变体

官方 README 给的四个例子，直接抄：

```sh
# 照着一个网站做
craft-anything-cli rebuild https://example.com "复刻这个网站"

# 没有目标，凭描述做新东西
craft-anything-cli rebuild - "用 Rust 做一个贪吃蛇" --rounds 1

# 在已有项目里接着改
craft-anything-cli rebuild https://example.com "把页头改成蓝色" --continue-in "<项目文件夹>"

# 从自己的文件夹开始，就地修改
craft-anything-cli rebuild - "加一个联系表单" --project-folder "<你的文件夹>" --existing edit
```

## 参数速览

| 参数 | 作用 | 注意 |
| --- | --- | --- |
| `--rounds <n>` | 第一次构建之后再收敛几轮，默认 2 | 没有目标时没有检查阶段 |
| `--build-with <x>` | 引擎（unity、unreal、godot、rust）或某个技术栈的全名 | 只对新项目有效 |
| `--backend <名字>` | 用哪个编码 agent，`ai list` 里的名字或已安装的如 `Claude Code` | 默认用设置里的构建方 |
| `--unattended` | 问题按第一选项答，审批一律拒绝 | ++只适合试跑++ |
| `--projects-dir <目录>` | 新项目放哪 | 和 `--project-folder` 互斥 |
| `--project-folder <目录>` | 在这个文件夹里开始项目 | 有文件时要加 `--existing` |
| `--existing edit\|start-from` | 已有文件是应用本身还是起点素材 | ++选错会改坏素材++ |
| `--continue-in <目录>` | 在已有项目里继续，要求当成后续消息 | |
| `--resume` | 配合 `--continue-in`，接着上次停下的地方走 | 要求会被忽略 |
| `--generate-assets` | 让构建方为新游戏生成图片和 3D 模型 | 要 fal.ai 密钥，付费 |

全局参数写在 `rebuild` 前面：`--deep`、`--clean-room`、`--project`、`--allow-run`、`--format`。

## 你应该看到什么

终端持续打印事件，直到结束。命令的退出就是运行结束。==中途的问题在终端里问==，停下来等你回答。

## 不对怎么办

- 提示没登录构建方：`claude auth login`，再跑。
- 提示 `craft-anything-cli` 启动不了：它不在 `PATH` 里，构建方的子进程找不到它。回到 <a href="/howto/doctor-fails/">doctor 报错怎么办</a>。
