---
title: 第 6 步：项目文件夹
description: 项目文件夹里每个文件和子目录是干什么的，怎么从自己的文件夹开始，以及列表里怎么管理。
nav_title: 项目文件夹
---
每个项目就是一个普通文件夹，默认放在 `Documents/Craft Anything`。==它不是隐藏的数据库，你随时能进去看。==

## 里面有什么

```text
my-project/
├── craft.json             请求、目标、状态和历史
├── capture/               从目标录到的内容
├── app/                   生成的项目（成果在这里）
├── checks/               每次与原件比对的结果
├── investigation.cany/    证据
└── inbox/                 待回答的问题
```

| 位置 | 干什么 | 你会去动它吗 |
| --- | --- | --- |
| `craft.json` | 项目的「存档」 | 不要手改；++构建方的命令里只要出现它的名字，就算系统改动++ |
| `capture/` | 研究阶段录到的页面、画面 | 看看可以 |
| `app/` | 新项目本体 | 会，这就是成果 |
| `checks/` | 每轮比对的清单 | 看哪还不一致 |
| `investigation.cany/` | 证据、记忆和日志 | 证据导出、交接都从这来 |
| `inbox/` | 问题与审批 | 命令行运行时答案落在这 |

命令行里用 `--project <文件夹>` 指定项目，==证据、记忆和日志都保存在那里==，没有就新建。

## 从自己的文件夹开始

两种情况：

**1. 在指定位置新建**：`--projects-dir`（不填就用设置里的默认位置）。

**2. 用一个已有的文件夹**：桌面应用 Start 下的「选择文件夹…」，或命令行 `--project-folder`。如果里面已经有文件，你要说明它们是什么：

```sh
craft-anything-cli rebuild - "加一个联系表单" --project-folder "D:\my-app" --existing edit
```

- `edit`：这些文件**就是应用本身**，构建方就地修改。
- `start-from`：这些文件是**起点素材**，应用建在它们旁边的 `app/` 里。

++选错了很麻烦：++ 把素材选成 `edit`，构建方会直接改你的素材。设置 → 通用可以记住你的选择。

## 在已有项目里继续

```sh
craft-anything-cli rebuild https://example.com "把页头改成蓝色" --continue-in "D:\Documents\Craft Anything\my-project"
```

请求会被当成一条后续消息。再加 `--resume` 则是接着上次停下的地方继续（暂停过，或应用、电脑停过），请求被忽略。

## 管理项目列表

设置 → 通用列出其他文件夹里的项目。++从列表里移除只是拿掉，不删文件。++ 真要删用 `project_delete`。

下一步：<a href="/guide/mcp/">第 7 步：MCP 与 CLI</a>。
