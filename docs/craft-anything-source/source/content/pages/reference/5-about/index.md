---
title: 关于与致谢
description: 本站是什么、不是什么；内容依据哪些文件、核对到哪个版本；许可。
nav_title: 关于与致谢
---
## 本站是什么

一份**非官方**的中文入门教程，讲开源项目 [Craft Anything](https://github.com/storytold/craft-anything)：看清任意网站、应用或游戏怎么做的，再让编码 agent 造一个自己的版本。三课入门、九步上手、How-to、术语表、常见问题、速查。

## 本站不是什么

不是官方文档。==命令、参数与行为以官方仓库为准。== 本站只做讲解，不替它做任何承诺。

## 内容依据

- `README.md` 与 `README.zh.md`：定位、四步流程、两种模式、净室与深度、安装、下载、状态、许可。
- `docs/tools.md`：工具分组与每个工具的一句描述。
- `docs/claude-code.md`：Claude Code 作为构建方的做法、权限、报错、Flatpak、额度。
- `docs/copilot.md`、`docs/grok.md`、`docs/codex.md`、`docs/opencode.md`：其他编码 agent 的接入。
- 源码 `apps/craft-anything-cli/src/`：`rebuild`、`mcp`、`setup`、`doctor`、`chat`、`ai` 的参数定义。

核对到上游提交 `294d63e`（2026-11-29，`Cargo.toml` 版本 `0.6.1`）。++它还在早期 alpha，接口每个版本都可能变。++

## 哪些是本站的理解

绝大多数内容直接来自上述文件。少数地方官方只给了一句描述（比如「重建账本」），本站按字面和流程做了解释，==都已在页内标出==。

## 信息架构

参考 [nevertoday/xxd-pstack](https://github.com/nevertoday/xxd-pstack) 的公开做法：数据驱动导航、新手 / 完整双轨、每页一句话、可照抄命令、「你应该看到什么 / 不对怎么办」、术语悬停、全站搜索、亮暗主题、三栏骨架。本站文字、示例命令、类比与页面组织为原创撰写，没有复制上述仓库的教程正文、文案或插画。

## 许可

- 本站原创文字与站点代码：MIT。
- UI 构建产物（`xxd/`）：遵循其自带许可（PolyForm Noncommercial 1.0.0，非商用免费、商用需授权），不在本站 MIT 范围之内。
- 上游 `storytold/craft-anything`：MIT 或 Apache-2.0，版权归 ArtCraft Team 与贡献者。其 ArtCraft 名称与标志是商标，不在本许可范围内。
