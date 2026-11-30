# Good First Issue 新手教程 —— 生成器源码

`site/guides/gfi-handbook/` 的零依赖生成器：`content.mjs` 持有全部页面内容与
导航，`build.mjs` 负责外壳（顶栏、侧栏、右侧目录、双搜索索引、canonical）、
输出静态 HTML 并做内链/锚点/资源自检（`--check`），`serve.mjs` 用于本地预览。

重建：把本目录复制到仓库检出（保持相对位置 `tools/` 对应仓库根的 `tools/`），
核对 `../source-sha256.txt` 后：

```bash
node tools/build.mjs --check
```

Node 22+，无 npm 依赖。
