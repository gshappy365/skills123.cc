# First-Tree 入门教程 · 站点来源与重建说明

本目录是「First-Tree 入门教程」生成项目的静态快照，随本仓库发布到
https://skills123.cc/guides/first-tree-handbook/ 。快照由该项目的 `site/`
原样复制而来，只额外加了本文件。

教程文字为本站原创整理，界面（HTML/CSS/JS）为本项目原创编写，
**未使用任何第三方 UI 骨架**（无 xxd 组件，许可约束只涉及教程文字本身）。
事实依据官方仓库 first-tree-ai/first-tree 的 README（含中文版）、
`docs/quickstart.md`、`docs/cli-reference.md`，按 2026-11 状态整理；
本教程不是 first-tree 官方文档。

## 重建方式

完整生成器输入保存在仓库的 `docs/first-tree-handbook-source/`，由
`source-sha256.txt` 逐文件校验。把该目录下的 `source/` 复制到任意空目录、
核对清单后，用同一份 Python（3.11+，零第三方依赖）执行：

```bash
SITE_BASE=guides/first-tree-handbook \
SITE_URL=https://skills123.cc \
python build.py
```

把生成的 `site/` 复制回 `site/guides/first-tree-handbook/` 即可。
不带环境变量时默认按站点根路径构建（本地预览用）。

## 内容结构

- 34 页，6 个栏目：新手入门 3 课 / 完整教程 9 步 / How-to 4 篇 / 术语 8 条 / 常见问题 / 站点资料 3 篇
- 纯静态 HTML（Python 生成器），三栏布局 + Ctrl K 搜索 + 亮暗主题，桌面与手机都能读
- 每页带 `data-sections` 盖章的 `search-sections.json` 小节索引，与站点其他专题一致

## 版权与致谢

- 教程正文、栏目结构、界面代码：本站原创整理。
- 站内提到的产品名与商标归各自所有者。本教程不是 first-tree 官方文档。
