---
title: 项目文件夹（Project folder）
description: 一个普通文件夹，装着请求、录到的内容、生成的项目、比对结果、证据和待回答的问题。
---
## 一句话

==一个项目的全部家当，都在一个普通文件夹里。== 默认在 `Documents/Craft Anything`。

## 打个比方

一个案件的卷宗夹：诉状、证据、笔录、判决，都在里面，拿走这个夹子就是拿走整个案子。

## 在这个项目里

```text
craft.json             请求、目标、状态和历史
capture/               从目标录到的内容
app/                   生成的项目
checks/               每次与原件比对的结果
investigation.cany/    证据
inbox/                 待回答的问题
```

- 命令行用 `--project <文件夹>` 指定；`*.cany` 这个后缀也认。
- 可以从一个已有文件夹开始（`--project-folder`），也可以在已有项目里继续（`--continue-in`）。
- 详见 <a href="/guide/project/">第 6 步：项目文件夹</a>。

## 常见误区

**「删掉列表里的项目就是删了。」** 从设置里的列表移除只是拿掉，++不删文件++。真删是 `project_delete`。
