---
title: 10 个常见的坑
description: 装不上、构建停、页面空、工具名不对、权限太松，十个最容易卡住的地方和一句话解法。
nav_title: 10 个坑
---
## 1. 终端里能跑，构建时找不到 `craft-anything-cli`

==桌面应用启动的程序不继承你终端的 `PATH`。== 三句不同报错（`doctor` 里 MCP 服务器失败、构建前检查失败、`core_action_approve … not found`）是同一个病。解法：放进 `~/.local/bin`，或从终端启动应用。详见 <a href="/howto/doctor-fails/">doctor 报错怎么办</a>。

## 2. 把「叫你开深度模式」当成故障

净室模式下，往内部看的工具会被拒，并提示怎么开深度。++这是规矩，不是 bug。++ 先问自己有没有权看内部，再决定开不开。

## 3. 以为净室是沙箱

净室是应用在工具层守的规矩。==被允许运行任意命令的构建方用的是你的权限。== 不熟的目标，把「命令」改成询问。

## 4. `--format` 写在工具后面，输出了奇怪的东西

有的工具自己也有 `--format`（`core_target_open`、`report` 等）。++写在工具名前是输出格式，写在后面是工具自己的。++ 明确要指定输出用 `--output-format`。

## 5. 工具名下划线、短横线用反了

MCP 里是 `core_evidence_browse`，命令行里是 `craft-anything-cli core-evidence-browse`。++抄 README 里 MCP 名到命令行，会报「未知命令」。++

## 6. 从自己的文件夹开始，选错了「已有的文件是什么」

`--existing edit` 是就地改你的文件，`start-from` 是当素材另建 `app/`。++把素材选成 `edit` 会改坏素材。++ 拿不准先备份，或先选 `start-from`。

## 7. 第一轮不一致很多，以为失败了

++第一轮很少有全绿的。++ 检查清单就是给你决定改哪的。打开 `checks/` 里最新一份，按清单提后续要求。

## 8. 轮次一次开满

每轮都花编码 agent 的额度。命令行默认 2 轮，应用最多 6 轮。==先 1 轮看清单==，再决定加不加。

## 9. 网页研究是空白的

三个原因：受限模式关了网络和抓取工具（`--allow-web --allow-capture` 打开）；页面靠脚本渲染或要登录（`web_site_sign_in`、`web_page_watch`）；菜单、弹窗没展开（`web_page_states_capture`）。++净室下这些展开状态是你仅有的依据。++ 详见 <a href="/howto/no-browser/">页面打不开怎么办</a>。

## 10. 以为「就绪」等于能上线

就绪只表示流程走完。++构建里开发服务器一律被拒，所以它可能从没真正跑起来过。++ 自己打开 `app/` 跑一遍，过依赖，看素材。详见 <a href="/howto/check-output/">检查生成的项目</a>。

## 附：两个小坑

- OpenCode 用户装的是 1.x：`opencode-ai` 包还是 1.x，要 2.x 的 `@opencode/cli`。
- Flatpak 里的 Claude Code 要单独登录，应用会把登录命令给你。
