---
status: accepted
---

# Show the AI workbench architecture as a data-driven layer map

Skills123 按「技能包 / 专题知识库」两类对象组织内容，但读者看不出这些对象在一套 AI 工作台里各自处在哪一层。用户提供的「AI 工作台架构图」给出了六层结构：人类 IM 交互层、业务层、Harness 编排层、Harness 层、Skill 组合层、模型层。网站把这六层作为一级导航对象「AI 工作台架构」补进来，现有内容原地保留，只在架构中定位。

## Decisions

- 路由：新增静态页面 `/workbench/`，不改动技能包与专题的现有路由，也不改首页 `01 / 02 / 03` 的既有编号。首页在搜索框下方增加不编号的六层摘要条，每层直达 `/workbench/#<层 id>`。
- 数据：`site/assets/data/workbench.json` 是层、节点、层间流向和站内引用的唯一来源。站内内容只以 `type:id` 引用 `catalog.json` 与 `guides.json`，不复制名称和链接；页面运行时不请求外部服务。
- 来源标注：层间流向的 `source` 区分图中原文（`image`）和按层职责补写的（`inferred`，页面标注「推断」）。不在页面上把推断内容伪装成架构图原文。
- 业务列表页：站内技能包不作为节点画进 Skill 组合层，而是挂在业务层的场景节点下。声明了 `listPage` 的节点（第一版是业务层的「资产调研」）把名称链接到 `/workbench/<节点 id>/`，页面按首页技能包行的样式列出它引用的站内内容。
- 覆盖约束：每个 `active` 技能包和专题知识库必须被某个节点引用，或列入 `unmapped` 并写明原因。新增内容不定位时测试失败，避免架构图和站点内容悄悄脱节。
- 降级：首页摘要条与全局搜索的「工作台架构」结果只是附加信息。技能包目录、专题列表和原有搜索先渲染，摘要条在 `workbench.json` 到达后补上，该请求慢或挂起不拖住首屏。`workbench.json` 缺失或站内引用失效时，首页在控制台记录错误并在摘要条位置显示加载提示，不显示「工作台架构」搜索结果。
- 交互：架构页支持「突出站内已有内容」开关，淡化没有站内链接的节点；`#<层 id>` 与 `#node-<节点 id>` 可直达并高亮，无法解析的锚点不高亮任何内容。

## Verification

数据完整性、覆盖约束、引用校验、HTML 转义、搜索命中、缓存版本传播和业务列表页的生成内容由 `tests/workbench-architecture.test.mjs` 覆盖；桌面与移动端的渲染、摘要条、搜索结果、高亮、开关，以及从节点进入列表页再进入技能包工作台的路径由 `tests/e2e/package-workspace.test.cjs` 覆盖。

## Amendments

### 2026-11-29：七层与多链接节点

- Layer order follows the owner's second diagram: 业务层 first, then IM 沟通层, then a new Personal Agent 层 (Muse, Grok Bot, ChatGPT GPTs — personal agents that a person addresses directly), followed by the unchanged Harness 编排层、Harness 层、Skill 组合层、模型层. Personal agents are no longer a node inside the IM layer. Flows only connect adjacent layers, so the new layer required rewriting the flows above and below it; the three flows from the diagram are kept as `image`, the rest stay `inferred`.
- Nodes moved off `href` onto `links: [{ label?, href }]`. A node with one link keeps rendering its name as the link; a node with several links must label every one of them and renders the labelled links under the name (CAD → 嘉立创FA / 乐玩 DIY). Labels are required rather than optional for multi-link nodes because an unlabelled bare URL is unreadable in the diagram.
- Research skill packages (Wigolo, Last 30 Days, Serenity.skill) sit under the business node 资产调研 and are listed on its list page, not drawn in the Skill 组合层. 资产调研 was extended to a generic pattern (any node with `listPage` and `siteRefs`), so no second list page was needed.
- 节点 site content is the only way a guide enters the diagram: the new craft-anything tutorial is referenced from the 反编译 node, which keeps the "every active guide must be placed" constraint satisfied without a new node type.
