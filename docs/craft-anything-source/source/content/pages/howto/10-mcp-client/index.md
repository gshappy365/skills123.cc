---
title: 在 MCP 客户端里用
description: 把 craft-anything-cli mcp 接进自己的 AI 工具：标准写法、要加哪些参数、共享主机怎么收紧。
group: 接代理
nav_title: 在 MCP 客户端里用
---
## 你要做什么

不换掉自己顺手的 AI 工具，只把 Craft Anything 的 300 多个工具加进去。

## 最简配置

任何支持 MCP 的客户端，加一条 stdio 类型的服务器，命令就是：

```json
{
  "mcpServers": {
    "craft-anything": {
      "command": "craft-anything-cli",
      "args": ["mcp"]
    }
  }
}
```

==先别急着粘。== 大多数客户端还要知道命令的完整路径（见下面第二个坑）。

## 要不要先让 setup 代劳

```sh
craft-anything-cli setup --dry-run
```

它会打印：在**哪个客户端的哪个文件**里写入什么、注册什么命令、技能装到哪个目录。==看这一份输出，比自己猜配置文件位置靠谱。== 确认后再去掉 `--dry-run`，或者只照着它的输出手动改。

## 按需加参数

| 参数 | 什么时候加 |
| --- | --- |
| `--project <文件夹>` | 想让证据、记忆和日志固定存在一个项目里 |
| `--all-tools` | 想列出每个工具，而不只是基础组加已启用的组 |
| `--inbox <文件夹>` | 让提问和审批落到一个文件夹，桌面应用来回答 |
| `--restricted` | ++服务器跑在共享主机上时必加++ |
| `--allow-web` | 受限模式下要开网络工具 |
| `--allow-capture` | 受限模式下要抓页面 |

受限模式的完整配置：

```json
{
  "mcpServers": {
    "craft-anything": {
      "command": "craft-anything-cli",
      "args": ["mcp", "--restricted", "--allow-web"]
    }
  }
}
```

## 工具名在哪看

- MCP 里工具名用**下划线**：`core_evidence_browse`、`web_site_capture`。
- 命令行里同一个工具用**短横线**：`craft-anything-cli core-evidence-browse`。
- `craft-anything-cli commands` 列全部，`craft-anything-cli <工具> --help` 看选项。

## 接进来能干什么

- 研究目标：打开文件、翻函数、看证据、记未知项。
- 跑整个重建：`rebuild` 相关工具。
- 问它问题：走你客户端自己的模型。

++纯研究不需要 AI。++ 接进来之后，你的工具调用这些工具时不需要另配模型后端。

## 不对怎么办

- 客户端说服务器启动失败：把 `command` 换成 `craft-anything-cli` 的绝对路径（`where craft-anything-cli` / `which craft-anything-cli` 查）。桌面应用启动的客户端不继承你终端的 `PATH`。
- 工具列表里只有几十个：默认只列基础组，加 `--all-tools`。
- 写文件的操作被拒：构建类工具要走审批，在 MCP 客户端里没有应用来回答，所以被拒是正常的。真要重建，用桌面应用或命令行。
