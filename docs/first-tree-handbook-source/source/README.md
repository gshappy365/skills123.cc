# First-Tree 入门教程（静态站）

一份第三方中文入门教程，讲 [First Tree](https://github.com/first-tree-ai/first-tree)：
让 AI Agent 带着团队共享上下文工作的开源工作空间。界面结构模仿三栏手册式教程站，
全部 HTML/CSS/JS 与教程文字为本仓库原创，不包含任何第三方框架代码。

## 本地预览

```bash
python build.py                                     # 生成 site/
python -m http.server 8766 --directory site         # http://127.0.0.1:8766/
```

## 结构

```text
build.py              生成器：页面注册、外壳模板、导航/目录/上下篇、搜索索引、构建自检
mdrender.py           Markdown → HTML（教学标记、代码块复制按钮、术语提示、检查点）
assets/style.css      全部样式（设计令牌、三栏布局、亮暗主题、响应式）
assets/app.js         交互（主题切换、Ctrl K 搜索、目录滚动高亮、复制、检查点存档、移动端抽屉）
content/home.py       首页
content/start.py      新手入门：栏目首页 + 3 课
content/guide.py      完整教程：栏目首页 + 9 步
content/howto.py      How-to 实操：栏目首页 + 4 篇
content/wiki.py       术语：栏目首页 + 8 条
content/misc.py       常见问题 + 站点资料（命令速查 / 适配清单 / 关于本站）
site/                 构建产物（34 页，勿手改）
```

## 内容里的教学标记

| 写法 | 效果 |
| --- | --- |
| `[[词\|一句话解释]]` | 虚线下划线 + 悬停提示（表格里必须写成 `\|`） |
| `==重点==` | 荧光笔 |
| `++关键动作++` | 粗下划线 |
| `::: note warn 标题 … :::` | 提示框（info / ok / tip / warn） |
| `::: checkpoint 标题 … :::` | 可打勾检查点（存 localStorage） |
| ```` ```bash\|标签 ```` | 带标签和复制按钮的代码块 |

## 事实依据

内容按 2026-11 的官方仓库整理：README（含中文版）、`docs/quickstart.md`、
`docs/cli-reference.md`。本站不是官方文档；部署子路径改 `build.py` 里的
`SITE["base"]` 即可（如 `/guides/first-tree-handbook/`）。
