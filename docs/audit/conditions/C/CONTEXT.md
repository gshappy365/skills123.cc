# Skills123 Domain Glossary

Judgmental vocabulary only. Package IDs, commits, counts, routes, layer order,
coverage, host-escape links, and snapshot hygiene are enforced by
`site/assets/data/*.json` and `tests/` — read those instead of restating them.

- **技能包 / 技能条目 / 专题知识库**：一级收录对象；条目是包内可搜索能力；专题是可连续阅读的文章集合，不提供安装入口、不计入技能包统计。
- **任务场景 vs 技能方向**：场景是全站一级分类（每包一个）；方向是包内分组并进入搜索索引。
- **安装命令 vs 调用命令**：分开建模；上游以固定 commit 快照收录，页面运行时不请求 GitHub API。
- **技能关系图**：只画目录内已有结构（包→方向→条目 + 调用/状态），不虚构技能间连线；`view=graph` 不受筛选影响。
- **归档**：`status: archived` 保留数据与工作台页，但离开首页与全局搜索。
- **工作台架构**：层图数据在 `workbench.json`；站内内容用 `siteRefs`；可进 `unmapped`（须写原因）；约束见架构测试。
- **专题发布**：重建步骤与许可判断见 `docs/*-guide.md` 与 `docs/guide-publishing.md`（按需打开，非 always-on）。
