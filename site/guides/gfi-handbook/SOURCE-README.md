# Good First Issue 新手教程 · 站点来源与重建说明

一个非官方的中文入门教程，讲怎么用 [Good First Issue](https://www.goodfirstissue.org/)
（goodfirstissue.org）迈出开源贡献的第一步。静态站点，无构建时依赖。

## 事实依据（2026-11-30 抓取核对）

- 官网首页（英文 / 中文版 `/zh`）：导航结构、统计数字（26 万+ 仓库 / 17 万+ 新手友好 issue / 24 小时约 1.2k 新增）、Hacktoberfest 板块与 2026 年新规则
- Issues 浏览页：卡片字段（标签、难度 x/5、时长、新手友好度 x/100、评论数、创建日期、维护者回复速度）
- Categories 分类页：五类入口（Languages / Topics / Labels / Frameworks / 组合页）与 GoodFirstIssue Daily 订阅
- 官方 Contributor Guide（`/guide` 与 `/zh/guide`）：三种起点、工具清单、好信号 / 红旗 / 三问决策树、六步流程、认领评论与 PR 描述模板、暂停点清单、术语表、FAQ 答案
- 作者博客（ixiqin.com）关于 Near By Guru 的公开说明

页面与数字会变，以官方站点为准。Advanced Filters 页面因站点防抓取未能核对细节，
教程只引用官方首页/浏览页的公开描述（登录后可按语言、新鲜度、难度筛选整个索引）。

## 重建

生成器源码归档在仓库 `docs/gfi-handbook-source/source/`，逐文件校验见
`docs/gfi-handbook-source/source-sha256.txt`。把 `source/` 复制到任意空目录、
核对清单后运行：

```bash
node tools/build.mjs          # 生成到同仓库相对路径 ../app 对应的 guides/gfi-handbook
node tools/build.mjs --check  # 自检：内链、锚点、资源、残留标记
```

生成器是零依赖的 Node 脚本（Node 22+），无 package-lock；输出由 `content.mjs`
（页面与导航）与 `build.mjs`（外壳、搜索索引、内链自检）共同决定。

## 目录

```text
index.html             首页
start/                 新手入门 3 课 + 栏目首页
guide/                 完整教程 8 步 + 栏目首页
howto/                 How-to 6 篇 + 栏目首页
wiki/                  术语表 8 条 + 栏目首页
faq/                   常见问题（单页）
reference/             站点资料 5 篇 + 栏目首页
404.html
site.css               三栏骨架样式（沿用 xxd 骨架）
site-gfi.css           本站品牌色（GitHub 绿）与教程部件
xxd/                   界面组件（随骨架自带，见许可说明）
search-sections.json   全站小节级搜索索引（构建时生成并盖章）
```

## 版权与致谢

- 教程正文、栏目结构、首页文案：本站原创整理；信息架构（三栏、入门三课 + 完整教程
  + How-to + 术语表 + FAQ）参考本站同类专题教程的公开写法。
- `xxd/` 界面组件适用其自身许可（PolyForm Noncommercial 1.0.0，非商用免费）；
  教程文字部分不受其约束。商用或再分发前需核对该许可。
- 站内提到的产品名与商标归各自所有者。本教程与 Good First Issue 官方无关联。
