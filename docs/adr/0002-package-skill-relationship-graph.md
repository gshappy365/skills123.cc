---
status: accepted
---

# Show the in-package skill relationship graph

第一版「技能关系」只可视化目录数据边界内已有结构：技能包 → 技能方向 → 技能条目，以及调用方式与状态；不虚构技能间连线（上游快照无此数据）。

入口是目录区「目录 / 关系图」切换，`view=graph` 进入工作台 URL 状态；数据复用 `catalog.json`，由 `skill-relationship-graph.js` 纯函数布局；搜索筛选不改变关系图。

验证：`tests/skill-relationship-graph.test.mjs`、`tests/package-workspace-state.test.mjs`、`tests/e2e/package-workspace.test.cjs`。
