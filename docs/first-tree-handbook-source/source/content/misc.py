# -*- coding: utf-8 -*-
"""常见问题 + 站点资料。"""

PAGES = [
    {
        "path": "faq",
        "kind": "faq",
        "section": "faq",
        "title": "常见问题",
        "eyebrow": "常见问题",
        "desc": "费用、系统、Windows、会不会替代你现有的 agent。",
        "tldr": "开源免费、自托管可选；Agent 电脑要 macOS/Linux；它不替代你的 coding agent。",
        "md": """
## 要花钱吗

First Tree ==开源== （Apache 2.0），CLI 和自托管都免费。官方托管服务（first-tree.ai）的费用策略以官网为准。Agent 的花费来自你选的运行时（如 Claude Code 的用量计费），和本工具无关。

## 支持什么系统

网页任何现代浏览器都行。**Agent 的电脑目前要 macOS 或 Linux**——官方安装脚本只出这两家的包，且自带 Node.js。Windows 电脑暂时跑不了 Agent。

## 会不会替代我现有的 Claude Code / Codex

不会。==它把你的 coding agent 接进团队流程== ：Agent 还是顶着 Claude Code 干活，多的是团队上下文、持久对话、审核节点和沉淀。已有的配置和登录都不用动。

## Context Tree 存在哪，安全吗

树是 Git 原生的团队记忆层；用官方托管就存在托管服务里，==自托管就存在你自己的基础设施里== 。敏感信息（密钥、凭证、客户数据）不该进树——树是团队记忆，不是保险柜。

## 连接码一直报错

连接码一次性、会过期：过期或用过都不能重试，回网页设置里重新生成一个再登录。换账号场景这台电脑已登过别的用户时，登录会要求确认；无人值守脚本要先获得批准再用新码加 `--force-switch`。

## 能连几台电脑、建几个 Agent

都从控制台加：**Settings → Computers → + New Connection** 加电脑，**Team → New agent** 加 Agent。一台电脑可以挂多个运行时。

## 从旧版本升级

CLI 内置升级：`first-tree upgrade`（只查不装加 `--check`）。从 `first-tree@0.4.x` 迁移有专门的官方指南，见 [docs/migration](https://github.com/first-tree-ai/first-tree/blob/main/docs/migration) 。

## 出问题先看哪里

按顺序：`first-tree status` → `first-tree doctor` → 网页右栏的会话状态 → [daemon 起不来](/howto/daemon-trouble/) → 官方 [docs/troubleshooting](https://github.com/first-tree-ai/first-tree/blob/main/docs/troubleshooting) 。doctor 只报告不修复，它会告诉你下一步。

## 怎么参与或反馈

问题与讨论走官方仓库：[first-tree-ai/first-tree](https://github.com/first-tree-ai/first-tree) 的 Issues 和 Discussions；贡献流程见 CONTRIBUTING。本站是第三方教程，勘误直接对照官方文档。
""",
    },
    {
        "path": "reference",
        "kind": "section-index",
        "section": "reference",
        "title": "站点资料",
        "desc": "命令速查、适配自查清单、关于本站",
        "tldr": "查命令、对清单、看本站怎么写的。",
        "md": """
<ol class="dir">
<li><span class="dir__no">1</span><span><a class="dir__t" href="/reference/commands/">命令速查表</a><span class="dir__d">顶层命令、常用子命令、全局旗标，一页查完。</span></span></li>
<li><span class="dir__no">2</span><span><a class="dir__t" href="/reference/fit/">适配自查清单</a><span class="dir__d">两分钟打勾，判断 First Tree 适不适合你的团队。</span></span></li>
<li><span class="dir__no">3</span><span><a class="dir__t" href="/reference/about/">关于本站</a><span class="dir__d">内容来源、写作方法、免责声明。</span></span></li>
</ol>
""",
    },
    {
        "path": "reference/commands",
        "kind": "reference",
        "section": "reference",
        "num": "",
        "nav": "命令速查表",
        "title": "命令速查表",
        "eyebrow": "站点资料",
        "desc": "顶层命令、常用子命令、全局旗标，一页查完。",
        "tldr": "完整清单以 `first-tree <namespace> --help` 和官方 CLI Reference 为准。",
        "md": """
## 顶层命令

```text|first-tree 命令树（常用部分）
first-tree
├── login <code>      把当前机器登入服务端
├── logout            停止 daemon 并清除凭证
├── status            CLI / daemon / 服务端 / auth 一屏概览
├── doctor            跨子系统就绪检查
├── upgrade           升级到最新发布版本
├── agent ...         Agent 管理
├── chat ...          对话与消息
├── daemon ...        后台 daemon 生命周期
├── config ...        查看 / 修改本机 client.yaml
├── computer ...      本机状态恢复（reset）
├── org ...           组织级操作
└── tree ...          Context Tree 接入、校验、自动化
```

## 最常用的几条

| 命令 | 干什么 |
| --- | --- |
| `first-tree status` | 一屏总览，日常扫一眼 |
| `first-tree doctor` | status 有红时定位到具体环节 |
| `first-tree upgrade --check` | 只查新版本不安装 |
| `first-tree agent list --remote` | 你在服务端管理的全部 Agent |
| `first-tree agent config show <agent>` | 看某 Agent 的运行时配置 |
| `first-tree agent config dry-run <agent> -f patch.json` | 改配置前先试算 |
| `first-tree agent reset <agent>` | 把报错的 Agent 复位为空闲 |
| `first-tree chat create "<任务>" --to <agent>` | 开新任务并叫醒 Agent |
| `first-tree chat send <agent> "<消息>"` | 通知参与者 |
| `first-tree chat ask <人> "<问题>"` | 向人提追踪式问题（阻塞到答复） |
| `first-tree chat history <chatId>` | 看对话记录 |
| `first-tree daemon probe` | 强制重探测机器能力 |
| `first-tree agent prune --dry-run` | 看服务端已不认的本地别名 |

## 全局旗标

| 旗标 | 作用 |
| --- | --- |
| `--json` | stdout 只出机器可读 JSON |
| `--verbose` | 日志提到 debug 档 |
| `--version` | 打印 CLI 版本 |
| `--help` | 看命令或命名空间的完整帮助 |

## 安装器参数（接在 `| sh -s --` 之后）

| 参数 | 作用 |
| --- | --- |
| `--version <版本>` | 装指定版本 |
| `--prefix <路径>` | 安装根目录（须绝对路径） |
| `--bin-dir <路径>` | 命令垫片目录 |
| `--no-path-edit` | 不改 shell 启动文件 |
| `--quiet` / `-q` | 只输出错误和摘要 |
| `--no-banner` | 跳过启动横幅 |

## login / logout 的旗标

| 旗标 | 作用 |
| --- | --- |
| `login <code> --no-start` | 只写凭证，不装后台服务 |
| `login <code> --force-switch` | 非交互确认换账号（安全检查不跳过） |
| `logout --purge` | ==破坏性== ：额外清掉本机客户端状态并退役服务端 client |

完整清单见官方 [CLI Reference](https://github.com/first-tree-ai/first-tree/blob/main/docs/cli-reference.md) ；每个命名空间跑 `first-tree <namespace> --help` 看全。
""",
    },
    {
        "path": "reference/fit",
        "kind": "reference",
        "section": "reference",
        "num": "",
        "nav": "适配自查清单",
        "title": "适配自查清单",
        "eyebrow": "站点资料",
        "desc": "两分钟打勾，判断 First Tree 适不适合你的团队。",
        "tldr": "左边勾得多就值得试，右边勾得多就先别上。",
        "md": """
## 适合的信号

::: checkpoint 越多越该试
- [ ] 团队已经在用至少一个 coding agent（Claude Code / Codex 等）
- [ ] 痛点是「上下文不共享、工作不沉淀」，而不是模型不够聪明
- [ ] 有（或能开）一台 macOS / Linux 电脑常在线
- [ ] 团队里有至少一个人愿意维护 Context Tree
- [ ] 接受「该问人的地方会停下来等」的节奏
- [ ] 有多任务并行推进的需求
- [ ] 在意数据在自己手里（自托管是硬需求或加分项）
:::

## 先别上的信号

::: checkpoint 越多越先缓一缓
- [ ] 只是个人的临时问答，没有「团队」协作场景
- [ ] 期待它换一个更聪明的模型
- [ ] Agent 必须跑在 Windows 电脑上
- [ ] 没人愿意花时间维护团队上下文
- [ ] 团队对「Agent 干活要审核」这件事有硬性排斥
- [ ] 上下文本身就是保密敏感的，且完全不能接受任何托管形态
:::

## 结论怎么读

*   左边 ≥ 4 个勾：值得花 20 分钟走完 [新手入门](/start/) 。
*   两边都不少：先在 [新手入门第 1 课](/start/1-what/) 把它能给什么、给不了什么对齐，再决定。
*   右边 ≥ 4 个勾：先解决对应的前提，再回来。
""",
    },
    {
        "path": "reference/about",
        "kind": "reference",
        "section": "reference",
        "num": "",
        "nav": "关于本站",
        "title": "关于本站",
        "eyebrow": "站点资料",
        "desc": "内容来源、写作方法、免责声明。",
        "tldr": "第三方中文入门教程，事实以官方仓库为准。",
        "md": """
## 这是什么

一份第三方中文入门教程，讲 [First Tree](https://github.com/first-tree-ai/first-tree) ：一个让 AI Agent 带着团队共享上下文工作的开源工作空间。目标读者是「想让 Agent 用上团队记忆，但不想啃英文文档」的人。

## 内容怎么来的

*   **事实来源**：官方仓库的 README（含中文版）、`docs/quickstart.md`、`docs/cli-reference.md` 与相关文档页，按 2026-11 的状态整理。
*   **写法**：教程文字为本站原创整理，不搬运官方文档；每页给「做到这里，你应该看到」的核对点，命令都能直接照抄。
*   **边界**：不编造没查到的行为——本站没写的地方，多半是官方文档没有或没写清，以官方为准。

## 本站不是什么

*   不是官方文档，没有官方背书；命令与行为 ==以官方仓库为准== 。
*   不引导破解、绕过授权；涉及密钥与敏感信息的地方，本站的建议始终是 ++不写入、不提交++ 。

## 结构致敬

栏目结构（新手入门三课 + 完整教程分步 + How-to + 术语 + FAQ + 站点资料）参考了社区里成熟的中文工具手册写法；界面与代码为本站原创。

## 反馈

教程内容的问题直接对照官方文档核对；工具本身的问题去 [官方仓库](https://github.com/first-tree-ai/first-tree) 提 Issue 或 Discussions。
""",
    },
]
