# baocut-handbook 源码

「BaoCut 新手教程」静态站的生成器：内容模块（`pages/*.mjs`）+ 构建脚本（`build.mjs`）+
站点样式与脚本（`assets/`）。零 npm 依赖，Node 22+ 即可运行。

```sh
node build.mjs     # 在本目录生成全部页面（目录式 URL）与 search-sections.json，并做全站死链检查
node server.mjs    # 本地预览，支持剥离 /guides/baocut-handbook/ 前缀，与生产路径一致
```

部署前缀 `/guides/baocut-handbook/` 定义在 `pages/shell.mjs` 的 `BASE`；
所有站内链接都是该前缀下的绝对路径，与 skills123.cc 既有栏目（rea-handbook 等）的
部署约定一致：canonical、og:url、内嵌搜索索引和 `search-sections.json`（带
sha256 前 16 位版本戳）全部落在前缀内，顶栏「← Skills123」是指向前缀外的唯一链接。

内容为非官方中文教程，依据 [JimLiu/baocut](https://github.com/JimLiu/baocut)
官方仓库的公开文档（2026-11 核对）；文字与实现均为原创，未使用 xxd UI Kit。
