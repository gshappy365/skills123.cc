# Skills123 Domain Glossary

## 技能包

网站中的一级收录对象。技能包聚合一组来源和用途相关的技能条目，并为这些技能提供共同的来源说明与浏览入口。

## 技能条目

技能包内可被搜索、筛选和查看的具体能力。上游对象可以是技能或插件，但进入 Skills123 后统一作为技能条目呈现，同时保留其上游类型。

## 专题知识库

网站中的一级内容对象。专题知识库围绕一个业务或技术主题组织可连续阅读、分类浏览和检索的文章，不提供技能安装或调用入口，也不计入技能包与技能条目的目录统计。

## 任务场景

用户发现技能包的一级分类。每个技能包选择一个主要任务场景；技能包内部的技能条目可以覆盖相邻用途，不因此拆分到多个任务场景。

## 共享技能详情

技能条目的统一详情界面。第一版承载简介、安装命令、适用平台、外部依赖、环境变量、输出产物和许可证等结构化信息；只有需要独立阅读体验的重点技能才另建长文详情页。

## 技能方向

技能包内部的任务型分组，只用于该技能包内的浏览和筛选，不属于全站任务场景。技能方向名称需要进入搜索索引，使用户能通过方向词命中具体技能及其所属技能包。

## 技能关系图

技能包工作台内与技能目录并列的结构视图。第一版只使用技能目录数据边界内的关系：技能包、技能方向、技能条目三层结构，加上技能条目的调用方式与状态标注；不虚构技能条目之间的连线。关系图以 `view=graph` 进入工作台 URL 状态，不受搜索和筛选影响。

## 安装命令

安装具体技能或插件的宿主命令，与安装后的技能触发方式分开建模。DAIR Academy 技能条目在详情中提供逐项复制安装命令的按钮，不展示仓库级 Marketplace 添加命令。

## 技能目录数据边界

技能包、技能条目及其详情字段通过统一读取与校验边界进入页面和搜索模块。新增来源不在页面组件中添加来源专属判断，现有视觉和路由保持稳定。

## 上游快照

技能包收录时固定的上游仓库提交，是页面内容和审计的版本依据。第一版由维护者手动更新并随静态网站构建发布，页面运行时不请求 GitHub API。

## DAIR Academy 技能包

收录 `dair-ai/dair-academy-plugins` 的研究场景技能包。稳定 ID 为 `dair-academy`，永久路由为 `/packages/dair-academy/`；第一版按固定上游快照收录 8 项技能条目。

## rayskills 技能包

收录 `imraywang/rayskills` 的完整工具箱，而不是只挑选成员 Skill。第一版按固定上游快照收录 `/ray` 主路由和 20 个成员，共 21 项技能条目；全站任务场景归属为“内容”，跨领域成员通过包内技能方向区分。

包内技能方向沿用上游 8 条线：路由、基建、知识库、内容、咨询、产品、协作、内务。

第一版使用共享技能详情承载 21 项成员的中文说明、调用命令、整包安装、平台、输入输出、依赖、验证/恢复/确认边界、来源、固定 commit 和许可证；不制作 21 个独立长文页。

安装与调用入口分开：技能包顶部复制整包安装命令 `npx -y skills add imraywang/rayskills -g --all`；成员详情复制 `/ray` 或 `/ray-*` 调用命令，不把成员调用命令标为独立安装命令。

`rayskills` 使用固定上游 commit `454bff330bb3ddae9d3c639bd0f791e6c61dd830` 快照，手动研究和同步，页面运行时不调用 GitHub API。

`rayskills` 技能包中文名称为“Rayskills 内容技能包”，英文标识为“RAYSKILLS BUILDER TOOLKIT”，稳定 ID 为 `rayskills`，永久路由为 `/packages/rayskills/`。

## 已归档技能包

`catalog.json` 中 `status` 为 `archived` 的技能包。数据、技能清单和 `/packages/<id>/` 工作台页面都保留，但不再出现在首页分组与全局搜索里，只能通过直接链接进入。用于「曾经收录、现在不想摆在首页」的来源，避免删除数据后无法复核；恢复展示只需把 `status` 改回 `active`。

第一批归档：`addyosmani-agent-skills`（Addy Osmani 工程技能包）、`founder-project-evaluator`（Founder Project Evaluator 创业项目评估技能包）、`waza`（Waza 工程习惯技能包）。

## AI 工作台架构

网站中的一级导航对象（与技能包、专题知识库这两类一级收录对象并列，本身不是被收录的内容），按七层组织 AI 工作台里的工具与本站内容，自上而下为：业务层、IM 沟通层、Personal Agent 层、Harness 编排层、Harness 层、Skill 组合层、模型层。永久路由为 `/workbench/`，数据来自 `site/assets/data/workbench.json`，页面运行时不请求外部服务。首页在搜索框下方以七层摘要条呈现，每层可用 `/workbench/#<层 id>` 直达。

## 架构节点

架构层内的一个工具或产品。节点通过 `siteRefs` 以 `type:id` 引用技能包或专题知识库（下称「站内内容」），不复制名称与链接，且只能引用 `status` 为 `active` 的内容。节点的站外链接写在 `links`（每项 `{ label?, href }`，`href` 必须是 `https://`）：只有一个链接时节点名称就是链接；有多个链接时每个链接必须带 `label`，名称不再可点，链接以带标签的形式列在节点下方（如 CAD 节点的「嘉立创FA」「乐玩 DIY」）。架构节点进入全局技能搜索，结果类型为「工作台架构」，直达 `/workbench/#node-<节点 id>`。

## 业务列表页

声明了 `listPage` 的架构节点拥有的站内页面，永久路由为 `/workbench/<节点 id>/`。该节点的名称链接到这个页面而不是官网，页面按首页技能包行的样式列出节点引用的全部站内内容；节点必须至少引用一项站内内容。页面标题与说明写在该页面的静态 HTML 里，列表内容来自 `workbench.json`。目前只有业务层的「资产调研」，列出 Wigolo、Last 30 Days、Serenity.skill 和 Web Access 四个技能包。

## Ego Lite 浏览器技能包

收录 `citrolabs/ego-lite` 的开发场景技能包。稳定 ID 为 `ego-lite`，永久路由为 `/packages/ego-lite/`；首版固定上游快照收录 1 项技能条目 `ego-browser`。工作台挂在 Harness 层节点 `ego-lite`（官网与上游仓库双外链 + 站内技能包）。依赖本机 ego lite 桌面应用，不把桌面安装包打进本站仓库。

## Web Access 联网技能包

收录 `eze-is/web-access` 的研究场景技能包。稳定 ID 为 `web-access`，永久路由为 `/packages/web-access/`；首版固定上游快照收录 1 项技能条目。工作台并入业务层「资产调研」列表，不新建层节点。许可证以上游 `SKILL.md` frontmatter 的 MIT 声明为准（根目录暂无独立 LICENSE）；详情须转述自动化封号风险与 `~/.web-access/` 用户数据迁移注意。

## 层间流向

相邻两层之间的箭头说明，只允许连接相邻层且上层在前。`source` 为 `image` 表示文字来自架构图，为 `inferred` 表示按层职责补写、图中没有标注文字，页面标注「推断」。

## 图中暂无对应层的站内内容

`workbench.json` 的 `unmapped` 列表，收录七层中没有合适位置的站内内容，同样只能是 `active`。每个 `active` 技能包和专题知识库必须被某个架构节点的 `siteRefs` 引用，或列入 `unmapped`；新增内容时先在架构中定位。该约束由 `tests/workbench-architecture.test.mjs` 检查。

## 专题知识库的归档源码

`docs/<专题>-source/` 保存生成该专题静态页面的源码（`source/`）与逐文件 SHA-256 清单（`source-sha256.txt`）。清单不含 `node_modules/`、`dist/`、`.astro/` 这三类只在本机出现的目录，单测按清单逐字节核对，所以源码里的生成文件（如 `content/site-index.json`）不能写入时间戳之类的易变字段。

## AI 原生 SDLC 实战手册

收录 Anthropic《The AI-native SDLC playbook》中文译本的专题知识库。稳定 ID 为 `ai-native-sdlc-playbook`，永久路由为 `/guides/ai-native-sdlc-playbook/`，标签为「整理与归档」。页面壳采用精简 xxd 形态：左栏展示本页详细目录，无右栏；开篇可用页内 `<video>` 播放对应讲解视频。工作台挂在 Skill 组合层节点 `ai-native-sdlc`。
