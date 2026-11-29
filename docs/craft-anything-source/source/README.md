# craft-anything 新手教程（站点源码）

一份**非官方**的中文入门教程，讲 [`storytold/craft-anything`](https://github.com/storytold/craft-anything)（Craft Anything）：
先看懂一个网站、应用或游戏是怎么做出来的，再让编码 agent 在净室规则下做一个自己的版本。

> 本站只做讲解。命令、参数与行为请以官方仓库为准，本文核对到上游提交 `294d63e`（2026-11-29，`Cargo.toml` 版本 0.6.1）。
> 上游处于 early alpha，行为变化快；命令行参数以 `craft-anything-cli <命令> --help` 打印的为准。

## 站点结构

| 栏目 | 路径 | 内容 |
| --- | --- | --- |
| 新手入门 | `/start/` | 三课 20 分钟：它解决什么 → 装上它 → 第一次重建 |
| 完整教程 | `/guide/` | 九步：是什么、准备、安装、接 agent、两种模式、四阶段流水线、项目文件夹、MCP、安全与边界 |
| How-to 实操 | `/howto/` | 13 篇，分四组：上手、找证据、接代理、出问题 |
| 术语表 | `/wiki/` | 10 个概念：一句话、打个比方、在这个项目里、常见误区 |
| 常见问题 | `/faq/` | 它是什么、要不要 AI、费用、支持什么目标、法律与安全、局限 |
| 站点资料 | `/reference/` | 概念全景图、命令速查、适不适合你、10 个坑、关于 |

共 46 篇正文 + 6 个栏目首页，48 个 HTML 页（含首页与 404）。

## 本地运行

```bash
npm ci --ignore-scripts     # 只依赖 astro + micromark
npm run build               # tools/build-index.mjs → astro build → scripts/search-sections.mjs
npm run check               # 构建后自检：页面数、教学标记、资源、内链
npm run dev                 # http://localhost:4424
```

挂到 skills123.cc 的子路径（Git Bash 下要关掉 MSYS 路径转换，否则 `/guides/...` 会被改写成 Windows 路径）：

```bash
MSYS_NO_PATHCONV=1 SITE_BASE=/guides/craft-anything SITE_URL=https://skills123.cc \
SITE_TITLE_SUFFIX=" · Skills123" SITE_HOME=/ SITE_HOME_LABEL=Skills123 npm run build
```

构建产物复制到 `site/guides/craft-anything/`，同时在站点根的 `index.html` 专题行与 `assets/data/guides.json` 登记。

## 内容怎么改

内容与模板分开：

```text
content/pages/<栏目>/<序号>-<slug>/index.md   正文，frontmatter 的 title / description 必填
tools/build-index.mjs                        扫描正文生成 content/site-index.json（站点结构的唯一来源）
src/data/nav.js                              品牌、栏目元信息、侧栏分组
src/lib/content.js                           Markdown 渲染、教学标记、页内目录、站内链接加前缀
src/layouts/Site.astro                       三栏外壳、搜索、外观切换、代码复制按钮
public/site-craft.css                        品牌色（靛紫）、首页板块与教程部件
tools/fix-links.mjs                         校正文里的站内链接（按 site-index.json 的 href）
tools/fix-marks.mjs                         校正 ==重点== / ++易错++ 开闭不一致的标记
```

改文字只动 `content/pages/**/index.md`，然后 `npm run build`。

URL 规则：目录名的序号前缀不进 URL（`guide/8-safety/` → `/guide/safety/`）。正文里写站内链接用 `/guide/safety/`（带尾斜杠），不要带序号。

正文支持三种教学标记（实现在 `src/lib/content.js`）：

- `[[术语|一句话解释]]` → 虚线下划线 + 悬停解释（表格里要写成 `[[术语\|解释]]`）
- `==重点==` → 荧光笔
- `++易错++` → 粗下划线

另有 `.tu-note` / `.tu-note--warn` / `--tip` / `--amber` 几种提示框，直接在正文里写 HTML。

## 内容依据

- `README.md`（英文版为准；`README.zh.md` 只用来统一术语，内容落后于英文版）
- `AGENTS.md`、`SECURITY.md`、`CONTRIBUTING.md`
- `docs/tools.md`、`docs/tool-ids.md`、`docs/tool-status.md`：工具清单与状态
- `docs/claude-code.md`、`docs/codex.md`、`docs/copilot.md`、`docs/grok.md`、`docs/opencode.md`：各编码 agent 的接入细节
- `docs/STATUS.md`、`docs/ROADMAP.md`：哪些能力真机验证过
- `apps/craft-anything-cli/src/*.rs`：命令行参数的 clap 文档注释

已知出入：工具数量在 README（320）、`docs/tools.md`（310）、`README.zh.md`（314）之间不一致，正文写「300+」并以 `craft-anything-cli commands` 为准。`AGENTS.md` 提到的 `--automation-read-root` / `--automation-write-root` 在 CLI 源码里不存在，正文不收录。

信息架构沿用本站 REA、teamai-cli 专题的公开做法：数据驱动导航、新手/完整双轨、每页一句话、可照抄命令、「你应该看到什么 / 不对怎么办」、术语悬停、全站搜索、亮暗主题、三栏骨架。

本站文字、示例命令、类比与页面组织为原创撰写，没有复制上游仓库的文案或插画。

## 工程说明

- 构建产物 `dist/` 是纯静态站，任何静态托管都能放。
- 部署到自己的域名时，把环境变量 `SITE_URL` 设成实际地址（影响 canonical / og:url）。
- 依赖版本固定为 `astro@7.2.8`、`micromark@4.0.3`、`micromark-extension-gfm@3.0.0`。
- `source-sha256.txt`（上一级目录）记录本目录所有源文件的 SHA-256，单测逐字节核对。

## 许可

- 本站原创文字与站点代码：MIT
- `public/xxd/` 下的 UI Kit 构建产物：遵循其自带许可（PolyForm Noncommercial 1.0.0，非商用免费、商用需授权），不在本站 MIT 范围之内
- 上游 `storytold/craft-anything`：MIT OR Apache-2.0
