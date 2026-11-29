---
title: 第三课：第一次重建
description: 拿 example.com 练手，从一条命令走到「就绪」，并知道每一步该看到什么。
nav_title: 第一次重建
---
这一课用官方示例 example.com 走一遍完整流程。它足够简单，几分钟能跑完，适合确认整套东西在你电脑上是通的。

## 第 1 步：发出请求

```sh
craft-anything-cli rebuild https://example.com "复刻这个网站"
```

这条命令做了三件事：新建一个项目文件夹、开始运行、把发生的事一行行打印到终端，直到结束。

新项目默认放在 `Documents/Craft Anything`（设置 → 通用里可以改）。

==你应该看到：== 终端开始滚动输出，先是研究阶段的页面检查，然后是构建方在干活。

## 第 2 步：回答问题

重建过程中要你拍板的事，会直接在终端里问。++问题停在 `inbox/` 里等你++，不回答它就不往下走。

**不对怎么办：** 想跳过互动、只看它自己能走多远，加 `--unattended`：

```sh
craft-anything-cli rebuild https://example.com "复刻这个网站" --unattended
```

它会把问题按第一选项回答、拒绝所有审批，所以只适合试跑，不适合真的做东西。

## 第 3 步：找到项目文件夹

运行结束后，打开项目文件夹看看：

```text
craft.json             请求、目标、状态和历史
capture/               从目标录到的内容
app/                   生成的项目
checks/               每次与原件比对的结果
investigation.cany/    证据
inbox/                 待回答的问题
```

++`app/` 里才是成果。++ 它是一个真正的新项目，你可以用自己熟悉的工具打开、修改。

## 第 4 步：确认成功

成功的标志是项目状态走到**就绪**。在桌面应用里打开同一个项目，会看到四个步骤都打勾，还有「打开结果」或「打开文件夹」的按钮。

**不对怎么办：**

- 停在「研究」：多半是网络问题，或者目标需要登录。看 <a href="/howto/no-browser/">页面打不开怎么办</a>。
- 停在「构建」：构建方没登录，或者 `craft-anything-cli` 不在 `PATH`。回到 <a href="/howto/doctor-fails/">doctor 报错怎么办</a>。
- 显示「检查」有一堆不一致：这是正常的，第一轮很少完全像。继续提要求：<a href="/howto/continue/">在同一个项目里继续改</a>。

## 三课回顾

1. 它做的是「研究 → 构建 → 检查 → 就绪」，不绕过保护、不直接搬源码。
2. 装：安装包 + `craft-anything-cli` + `doctor`。
3. 跑：`rebuild <目标> "<要求>"`，成果在 `app/`，走到「就绪」就算成功。

接下来想深入了解，去 <a href="/guide/what/">完整教程</a>；想接自己的 agent，看 <a href="/howto/claude-code/">How-to 实操</a>。
