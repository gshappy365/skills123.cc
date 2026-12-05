---
status: accepted
---

# Host topic guides as static snapshots

专题知识库（如 Shopify handbook）是一级内容对象，不是技能包。每个专题从已提交的内容与媒体快照生成真实静态路由 `/guides/<id>/`，由 GitHub Pages 直接托管，运行时不依赖上游站点。

公开 UI 标为「整理与归档」，不展示上游 URL；来源与快照元数据留在仓库供维护审计。专题文章不进全局技能搜索；专题本身可被发现，并自带站内文章搜索。

生产搜索必须显式覆盖 `[hidden] { display: none !important; }`（作者 CSS 可能覆盖浏览器默认），并由浏览器回归覆盖。其余可执行约束见各 `tests/*-guide.test.mjs`。
