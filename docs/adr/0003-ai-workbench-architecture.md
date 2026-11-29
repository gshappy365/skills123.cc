---
status: accepted
---

# Show the AI workbench architecture as a data-driven layer map

Skills123 按「技能包 / 专题知识库」两类对象组织内容，但读者看不出这些对象在一套 AI 工作台里各自处在哪一层。用户提供的「AI 工作台架构图」给出了六层结构：人类 IM 交互层、业务层、Harness 编排层、Harness 层、Skill 组合层、模型层。网站把这六层作为一级导航对象「AI 工作台架构」补进来，现有内容原地保留，只在架构中定位。

## Decisions

- 路由：新增静态页面 `/workbench/`，不改动技能包与专题的现有路由，也不改首页 `01 / 02 / 03` 的既有编号。首页在搜索框下方增加不编号的六层摘要条，每层直达 `/workbench/#<层 id>`。
- 数据：`site/assets/data/workbench.json` 是层、节点、层间流向和站内引用的唯一来源。站内内容只以 `type:id` 引用 `catalog.json` 与 `guides.json`，不复制名称和链接；页面运行时不请求外部服务。
- 来源标注：节点 `origin` 区分「架构图上的」（`image`）和「本站已收录、图中未画出的」（`site`，页面标注「站内补充」）。层间流向的 `source` 区分图中原文（`image`）和按层职责补写的（`inferred`，页面标注「推断」）。不在页面上把推断内容伪装成架构图原文。
- 覆盖约束：每个 `active` 技能包和专题知识库必须被某个节点引用，或列入 `unmapped` 并写明原因。新增内容不定位时测试失败，避免架构图和站点内容悄悄脱节。
- 降级：首页摘要条与全局搜索的「工作台架构」结果只是附加信息。技能包目录、专题列表和原有搜索先渲染，摘要条在 `workbench.json` 到达后补上，该请求慢或挂起不拖住首屏。`workbench.json` 缺失或站内引用失效时，首页在控制台记录错误并在摘要条位置显示加载提示，不显示「工作台架构」搜索结果。
- 交互：架构页支持「突出站内已有内容」开关，淡化没有站内链接的节点；`#<层 id>` 与 `#node-<节点 id>` 可直达并高亮，无法解析的锚点不高亮任何内容。

## Verification

数据完整性、覆盖约束、引用校验、HTML 转义、搜索命中和缓存版本传播由 `tests/workbench-architecture.test.mjs` 覆盖；桌面与移动端的渲染、摘要条、搜索结果、高亮与开关由 `tests/e2e/package-workspace.test.cjs` 覆盖。
