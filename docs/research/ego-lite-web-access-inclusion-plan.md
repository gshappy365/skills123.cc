> Historical packaging research archive. Not always-on agent context; open only when evaluating that upstream.

# ego-lite 与 web-access 技能包接入方案

研究日期：2026-12-07  
站点目标：https://skills123.cc/  
本文件是计划交付物。不实现代码。执行需操作者明确说 go。

## 目标

把两个「给本机 Agent 装上网页能力」的上游项目，按 Skills123 技能包边界收录，并在 AI 工作台架构中定位。二者路线不同，**分成两个技能包**，不要合并。

| 上游 | 建议稳定 id | 形态 | 任务场景 | 工作台 |
|---|---|---|---|---|
| [citrolabs/ego-lite](https://github.com/citrolabs/ego-lite) | `ego-lite` | 技能包 | `development` | **Harness 层**新建节点 `ego-lite` |
| [eze-is/web-access](https://github.com/eze-is/web-access) | `web-access` | 技能包 | `research` | **业务层「资产调研」**追加 `siteRefs` |

不收录为专题知识库：主体不是连读教程（ego 虽有 https://lite.ego.app/document/，主物是浏览器产品 + Skill）。

## 决策（本评估锁定）

### 共同约束

- 页面运行时不请求 GitHub API；钉死上游 commit，随静态站发布。
- 走现有技能目录数据边界：`catalog.json` + `*-skills.json` + `/packages/<id>/`，不在页面组件加来源专属分支。
- 第一版用共享技能详情（安装命令、平台、依赖、环境变量、输出、许可证、来源 commit）；不为单技能另做长文页。
- 每个 active 包必须被 `workbench.json` 的某节点 `siteRefs` 引用（`unmapped` 当前测试要求为空数组）。
- 与 Wigolo / Last 30 Days 并存：互补，不互相替代。

### ego-lite

| 项 | 值 |
|---|---|
| 是否收录 | **收录** |
| 中文名 | Ego Lite 浏览器技能包 |
| 英文眉题（建议） | EGO LITE AGENT BROWSER |
| 永久路由 | `/packages/ego-lite/` |
| 评估用 commit | `1d6c2e61c99f445f97c5ab1e91b47ee86f207ff9`（实现时重钉当时 HEAD） |
| 许可 | **MIT**（仓库 `LICENSE`） |
| 官网 | https://lite.ego.app |
| 整包安装（建议详情主命令） | `npx skills add citrolabs/ego-lite` |
| 公开技能条目（首版） | **1**：`ego-browser`（路径 `skills/ego-browser/SKILL.md`，metadata version 见上游） |
| 不进首版目录 | 仓库内 `ego-lite-simplify` 等开发/内部 skill（`.github/dev-skills`、`.claude/skills` 副本），避免把维护向技能当成用户技能 |
| 技能方向（包内） | 单一方向即可，如「浏览器自动化」 |
| 平台文案 | Claude Code / Codex / Cursor 等（以 README「any agent CLI」为准，落地时对照 install 文档） |
| 外部依赖 | 需安装 **ego lite 桌面应用**（macOS / Windows；Linux 在官方 roadmap）；Skill 通过 `ego-browser` CLI 驱动 |
| workbench 节点 | Harness 层 `ego-lite`：多链接带 label——官网 `https://lite.ego.app`、上游仓库；`siteRefs: [{type:package,id:ego-lite}]` |
| scenario 选择理由 | 面向编码 Agent 的浏览器运行时与 skill，归 **development**；不进 research（那是情报/调研技能族） |

### web-access

| 项 | 值 |
|---|---|
| 是否收录 | **收录** |
| 中文名 | Web Access 联网技能包 |
| 英文眉题（建议） | WEB ACCESS AGENT SKILL |
| 永久路由 | `/packages/web-access/` |
| 评估用 commit | `d173a75978ceb2c63fa0b27f7408cd2bf7fe4310`（实现时重钉当时 HEAD） |
| 许可 | **MIT**（`SKILL.md` frontmatter `license: MIT`；仓库根无独立 `LICENSE` 文件——实现时在详情注明「以 SKILL.md 声明为准」，并再核对是否补发 LICENSE） |
| 官网 | https://web-access.eze.is |
| 整包/技能安装（建议） | `npx skills add eze-is/web-access`（落地前用官方 README「安装」节核对精确命令与 Claude Code 插件路径） |
| 公开技能条目（首版） | **1**：根目录 `SKILL.md`，name `web-access`，metadata version `2.6.0` |
| 技能方向（包内） | 「联网调度」或单方向「浏览器与检索」 |
| 平台文案 | Claude Code / Cursor / Codex / Gemini CLI 等（README：支持 SKILL.md 的 Agent） |
| 外部依赖 | **Node.js 22+**；用户日常 **Chromium 内核浏览器** + CDP；用户数据在 `~/.web-access/`（config 与站点经验） |
| 风险文案 | 详情须转述上游温馨提示：部分站点对自动化敏感，存在封号风险 |
| workbench | **不新建层节点**：并入业务层已有 `asset-research`（资产调研）的 `siteRefs`，与 `wigolo` / `last30days` / `investment-research` 并列；列表页 `/workbench/asset-research/` 自动多出一行 |
| scenario 选择理由 | 补强 Agent 联网与浏览器取证，与 Wigolo 同属 **research** |

### 明确不做

- 不把二者合成一个「浏览器技能包」。
- 不把 ego lite 桌面安装包二进制打进 Skills123 仓库。
- 首版不做专题手册（可后续另开「ego 入门」专题，不在本方案）。
- 首页不单独为二者加「外链专题行」（那是 Hello-Agents 过渡做法）；以技能包工作台 + 首页任务场景列表为准。

## 变更总览与依赖图

两条线可并行研究与数据起草，接线测试时建议串行合入以免 `catalog` / `workbench` 冲突。

```text
main
 ├─ PR-E1  ego-lite：research 定稿 + skills JSON + catalog + /packages/ego-lite/ + harness 节点
 └─ PR-W1  web-access：research 定稿 + skills JSON + catalog + /packages/web-access/ + asset-research siteRefs
        （若并行：后者 rebase 前者，或反过来）
```

| PR | 意图 | 依赖 | 操作者审阅 |
|---|---|---|---|
| E1 | 收录 ego-lite 技能包并挂 Harness 层 | 无（可与 W1 并行开发） | 是（依赖桌面应用的说明是否清楚） |
| W1 | 收录 web-access 并挂资产调研 | 无；合入时若 E1 未进，直接基于 main | 是（封号风险与 MIT/无根 LICENSE 说明） |

每条 PR 内再按「数据 → 工作台页 → 测试」可验证单元推进（sequence-verifiable-units）。

## PR-E1 — ego-lite

- [ ] 依赖：无
- [ ] 可改文件（预期）
  - `docs/research/ego-lite.md`（可从本方案 ego 节拆出的维护向研究笔记）
  - `site/assets/data/ego-lite-skills.json`（1 条 `ego-browser`）
  - `site/assets/data/catalog.json`（新增 package）
  - `site/packages/ego-lite/`（工作台 HTML，照 `wigolo` / `pstack` 模板）
  - `site/assets/data/workbench.json`（Harness 层节点）
  - `CONTEXT.md`（可选：Ego Lite 词条）
  - `tests/catalog.test.mjs` 等既有覆盖 + 必要时包级断言
- [ ] 本 PR 只做一件事：ego-lite 可从首页任务场景与 `/packages/ego-lite/` 进入，工作台 Harness 层可见节点。
- [ ] 技能条目字段最低集：id、名称、简介、调用/安装、平台、依赖（桌面 app）、来源 commit、许可证 MIT。
- [ ] 验证
  - [ ] unit：`npm test`；architecture 覆盖约束含新包
  - [ ] live：打开 `/packages/ego-lite/`，复制安装命令；`/workbench/#node-ego-lite` 高亮
  - [ ] perf：不适用

`catalog` 草案：

```json
{
  "id": "ego-lite",
  "name": "Ego Lite 浏览器技能包",
  "scenario": "development",
  "description": "为编码 Agent 提供专用浏览器运行时与 ego-browser 技能：隔离 Space、共享登录态、用 JS 工具驱动页面。",
  "skillCount": 1,
  "tags": ["浏览器", "Agent", "自动化", "ego-browser", "CDP"],
  "status": "active",
  "installCommand": "npx skills add citrolabs/ego-lite",
  "platform": "Claude Code / Codex / Cursor",
  "license": "MIT",
  "source": {
    "name": "citrolabs/ego-lite",
    "url": "https://github.com/citrolabs/ego-lite",
    "commit": "1d6c2e61c99f445f97c5ab1e91b47ee86f207ff9",
    "syncedAt": "2026-12-07"
  }
}
```

Harness 节点草案：

```json
{
  "id": "ego-lite",
  "name": "Ego Lite",
  "vendor": "Citrolabs",
  "detail": "人与 Agent 并行使用的浏览器：Agent 在独立 Space自动化，可继承本机登录态。",
  "links": [
    { "label": "官网", "href": "https://lite.ego.app" },
    { "label": "上游仓库", "href": "https://github.com/citrolabs/ego-lite" }
  ],
  "siteRefs": [{ "type": "package", "id": "ego-lite" }]
}
```

## PR-W1 — web-access

- [ ] 依赖：无（合入时协调 catalog/workbench 与 E1 的合并冲突）
- [ ] 可改文件（预期）
  - `docs/research/web-access.md`
  - `site/assets/data/web-access-skills.json`
  - `site/assets/data/catalog.json`
  - `site/packages/web-access/`
  - `site/assets/data/workbench.json`（仅改 `asset-research.siteRefs`）
  - `site/workbench/asset-research/index.html` 若为手写列表则同步；若纯数据驱动则只改 JSON
  - 测试与可选 `CONTEXT.md`
- [ ] 本 PR 只做一件事：web-access 进入 research 场景与资产调研列表。
- [ ] 详情必须出现：Node 22+、`~/.web-access/`、CDP/日常浏览器、封号风险提示、升级迁移注意（v2.6 用户数据外置）。
- [ ] 验证
  - [ ] unit：`npm test`；`asset-research` 列表含新包
  - [ ] live：`/packages/web-access/`、`/workbench/asset-research/`
  - [ ] perf：不适用

`catalog` 草案：

```json
{
  "id": "web-access",
  "name": "Web Access 联网技能包",
  "scenario": "research",
  "description": "给本机 Agent 补齐联网策略与 CDP 浏览器操作：自动选择搜索/抓取通道、并行分治，并积累站点经验。",
  "skillCount": 1,
  "tags": ["联网", "CDP", "浏览器", "搜索", "Agent Skill"],
  "status": "active",
  "installCommand": "npx skills add eze-is/web-access",
  "platform": "Claude Code / Cursor / Codex / Gemini CLI",
  "license": "MIT",
  "source": {
    "name": "eze-is/web-access",
    "url": "https://github.com/eze-is/web-access",
    "commit": "d173a75978ceb2c63fa0b27f7408cd2bf7fe4310",
    "syncedAt": "2026-12-07"
  }
}
```

`asset-research.siteRefs` 追加：

```json
{ "type": "package", "id": "web-access" }
```

## 实现前仍需核对（开 PR 当天再测一次）

1. `npx skills add …` 是否仍为官方推荐安装；Claude Code 插件目录（web-access 有 `.claude-plugin`）是否要在详情另给一条安装命令。
2. web-access 根目录是否补了 `LICENSE` 文件；若无，详情保留 SKILL.md MIT 声明并写清依据。
3. ego-lite 公开 skills 目录是否仍只有 `ego-browser`，或已增加用户向技能。
4. `asset-research` 列表页是数据驱动还是静态 HTML（决定 W1 是否改 `site/workbench/asset-research/`）。
5. 首页 development / research 分组渲染是否只读 `catalog.json`（通常是）：新包 active 后应自动出现，无需手写首页行。

## 操作者 go 话术

- 「执行 `docs/research/ego-lite-web-access-inclusion-plan.md` 的 PR-E1」
- 「执行 … 的 PR-W1」
- 「E1、W1 都做，先 E1 再 W1」

## 与 Hello-Agents 方案的关系

Hello-Agents 是专题/外链教程路径。本方案是**技能包 + 工作台节点/列表**路径，对照物是 Wigolo / pstack，不是 aihero-handbook。
