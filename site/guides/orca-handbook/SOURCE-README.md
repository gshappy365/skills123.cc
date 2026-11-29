# Orca 新手教程 · 站点来源与维护说明

本专题是 Orca（Stably AI 的 agent development environment，https://orca.dev ）的非官方
中文入门教程，2026-11-29 基于 https://orca.dev/docs 的 14 个核心页面整理撰写
（What is Orca?、Install、Your first 3-agent session、Worktrees、Tabs panes & splits、
Agents & sessions、Supported agents、Terminal、Diff viewer、Annotate AI Diff、
Commit & push、Per-worktree browser、Ways to run Orca、Bots quickstart、
Orca CLI overview、Mobile companion、Troubleshooting & FAQ）。

教程文字为本站原创改写，非官方翻译；命令、界面路径与行为以官方文档与
https://github.com/stablyai/orca 为准。界面组件来自 `xxd/`（随本站各专题通用的
三栏骨架自带），其 `xxd/LICENSE` 为 PolyForm Noncommercial 1.0.0，含两条必需声明
（版权归属与商用需单独授权）。本次发布为非商业用途；商用或再分发前需重新核对该许可，
它不受教程文字部分的约束。

## 维护方式

全部 45 个页面以静态 HTML 形式提交进本目录，与其他专题共用 site.css 与 xxd/ 主题壳；
品牌色与教程部件在本专题的 `site-orca.css`。修改直接编辑对应页面的 `index.html`；
站内链接、canonical、搜索索引盖章与许可声明由 `tests/orca-guide.test.mjs` 把关。
`search-sections.json?v=` 的十六进制是该索引字节的 SHA-256 前 16 位，索引变化时会自动变。
