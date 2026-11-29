# BaoCut 新手教程（非官方中文教程）

本栏目是「给 Agent 用的视频编辑器 BaoCut」的中文入门教程静态站，发布于
<https://skills123.cc/guides/baocut-handbook/>。

- 教程文字与本站实现均为原创：站点是本仓库的独立静态实现，**未使用 xxd UI Kit**，
  因此没有 `xxd/LICENSE` 之类的第三方许可文件。
- 内容依据 [JimLiu/baocut](https://github.com/JimLiu/baocut) 官方仓库的公开文档
  （`README.zh-Hans.md`、`apps/desktop/README.md`），2026-11 核对；命令与行为以
  官方仓库为准。
- 站内所有链接都落在 `/guides/baocut-handbook/` 前缀下；顶栏「← Skills123」按设计
  指向宿主站点根，是前缀外的唯一链接。

## 源码与重建

完整生成器源码归档在仓库 `docs/baocut-handbook-source/source/`，清单为
`docs/baocut-handbook-source/source-sha256.txt`（sha256sum 格式，逐字节一致）。
零 npm 依赖，Node 22+ 即可重建：

```sh
node build.mjs     # 生成全部页面（目录式 URL）与 search-sections.json，并做全站死链检查
node server.mjs    # 本地预览（剥离 /guides/baocut-handbook/ 前缀，与生产一致）
```

`search-sections.json` 的 `?v=` 版本戳是文件字节流 sha256 的前 16 位，
与 rea-handbook 等既有栏目的机制一致。
