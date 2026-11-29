---
title: 证据太多怎么翻
description: 大结果先给摘要，再用 core_evidence_browse 分页读；怎么导出、怎么比较两份证据。
group: 找证据
nav_title: 证据太多怎么翻
---
## 你要做什么

研究一个稍大的目标，证据动辄几万行，一次读不完，也读不懂。

## 结果长什么样

每个工具返回的是==带置信度、覆盖范围和局限性的证据记录==，不是一句「答案」。

## 先看摘要

大结果默认只给**摘要**。==别一上来就要全量。== 先看摘要知道有什么，再决定翻哪一段。

```sh
craft-anything-cli core-evidence-show
```

## 分页读

```sh
craft-anything-cli core-evidence-browse --help
```

`core_evidence_browse` 负责翻页读取，具体参数以 `--help` 为准。++命令行里工具名的下划线要换成短横线++：MCP 里叫 `core_evidence_browse`，命令行里叫 `core-evidence-browse`。

## 导出与导入

```sh
craft-anything-cli core-evidence-export
craft-anything-cli core-evidence-import
craft-anything-cli core-evidence-exports-compare
```

导出后可以存档、交给别人、或者和另一份证据比较（比如原件升级后，看变了什么）。

## 写成报告

```sh
craft-anything-cli report --html --out report.html
```

从发现和证据写一份可读的报告。`--html` 出自包含的网页，不加就是 Markdown；`--no-evidence` 可以去掉证据附录。++`report` 没有自己的格式选项++，所以 `--format` 写在它后面也没事。

## 输出给人看

```sh
craft-anything-cli --format md core-evidence-show
```

默认是 JSON（给 agent 读的），`text`、`md` 更适合人看。

## 不对怎么办

- 说 JSON 解析失败：你在 `--format` 后面跟了工具自己的格式参数，换 `--output-format`。
- 报告是空的：还没 `core-target-open` 打开目标，或没跑任何研究工具。
