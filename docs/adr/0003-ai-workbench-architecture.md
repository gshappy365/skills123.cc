---
status: accepted
---

# Show the AI workbench architecture as a data-driven layer map

Skills123 按技能包 / 专题知识库组织内容，但读者看不出它们在 AI 工作台中的层位。站点增加一级导航「AI 工作台架构」，现有内容原地保留，只在架构中定位。

## Decisions (why)

- `/workbench/` 为数据驱动层图；`workbench.json` 是层、节点、流向与站内引用的唯一来源；站内内容只以 `type:id` 引用，不复制名称链接；运行时不请求外部服务。
- 流向 `source` 区分图中原文（`image`）与补写（`inferred`），页面标注「推断」，不伪装成图原文。
- 站内技能包挂在业务场景节点（可 `listPage`）下列出，不画进 Skill 组合层。
- 每个 `active` 技能包/专题必须被引用或列入 `unmapped`；新增未定位则测试失败。
- 首页摘要条与架构搜索是附加信息，不阻塞技能包目录与原有搜索首屏。

## Amendments kept as history

- 2026-11-29：层序改为七层（业务 → IM → Personal Agent → …）；节点改为 `links[]`，多链接必须带 `label`。
- 2026-12-16：移除 IM 沟通层与 Personal Agent 层，层序改为五层（业务 → Harness 编排 → Harness → Skill 组合 → 模型）；业务层按电商 / AI 营销 / AIGC / 行研分析 / 反编译 / CAD / 新创业方法论 / 新软件工程划分，首页专题知识库按同一组业务方向分组。

层序、覆盖、引用、列表页与搜索行为由 `tests/workbench-architecture.test.mjs` 与 e2e 强制；本 ADR 不再复述可执行细节。
