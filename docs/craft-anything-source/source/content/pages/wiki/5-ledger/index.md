---
title: 证据账本（Ledger）
description: 重建时逐条记录「原件里有什么、我做了没、像不像」的清单。
---
## 一句话

==重建用的对账单。== 把原件里一项项功能列出来，逐项标状态。

<div class="tu-note tu-note--amber"><strong>这一条是理解，不是原文</strong><p>官方 <code>docs/tools.md</code> 对 <code>app_ledger_build</code> 只有一句「Build a rebuild ledger」，README 提到「证据台账」。下面的解释是按这句话和检查流程推出来的，细节以工具的 <code>--help</code> 为准。</p></div>

## 打个比方

搬家时的物品清单：箱子上写着「厨房用品」，搬完对着单子一件件打勾，少了的才知道。

## 在这个项目里

- 建账本：`app_ledger_build`。
- 检查阶段就是对着账本核：哪些做了、哪些没做、哪些做了但不像。
- 应用和游戏版本对比也用它：`app_graphs_compare`、`app_function_versions_compare`。

## 常见误区

**「账本就是检查清单。」** 账本是「应该有什么」，检查清单是「实际差在哪」。前者在研究阶段建，后者每轮都生成。
