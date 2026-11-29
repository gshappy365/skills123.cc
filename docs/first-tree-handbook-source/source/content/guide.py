# -*- coding: utf-8 -*-
"""完整教程：栏目首页 + 九步。"""

PAGES = [
    {
        "path": "guide",
        "kind": "section-index",
        "section": "guide",
        "title": "完整教程",
        "desc": "九步：架构 → 环境 → 安装 → Agent → 工作空间 → Context Tree → 消息 → 观测 → 维护",
        "tldr": "九步走完，First Tree 从「能用」变成「团队在用」。",
        "md": """
这一栏按动手顺序讲全：先弄懂架构，再装好、配好，然后是日常用的每一块——工作空间、Context Tree、消息、可观测性，最后是维护。每步都标注了「做到这里，你应该看到」。

<ol class="dir">
<li><span class="dir__no">1</span><span><a class="dir__t" href="/guide/1-architecture/">架构：五个部件</a><span class="dir__d">Context Tree、Web 工作空间、CLI + daemon、Agent 运行时、GitHub 集成，以及把它们串起来的循环。</span></span></li>
<li><span class="dir__no">2</span><span><a class="dir__t" href="/guide/2-prereqs/">环境准备</a><span class="dir__d">系统、账号、coding agent，一张清单核对完。</span></span></li>
<li><span class="dir__no">3</span><span><a class="dir__t" href="/guide/3-install/">安装与登录</a><span class="dir__d">安装器参数、发布通道、login 的细节和常见坑。</span></span></li>
<li><span class="dir__no">4</span><span><a class="dir__t" href="/guide/4-agent/">创建与管理 Agent</a><span class="dir__d">网页上创建，命令行管理：runtime、模型、提示词、MCP、环境变量。</span></span></li>
<li><span class="dir__no">5</span><span><a class="dir__t" href="/guide/5-workspace/">工作空间</a><span class="dir__d">三栏布局怎么用，日常派活和审核在哪几个位置发生。</span></span></li>
<li><span class="dir__no">6</span><span><a class="dir__t" href="/guide/6-context-tree/">Context Tree：读与写</a><span class="dir__d">树里放什么、怎么校验、怎么让团队真的用起来。</span></span></li>
<li><span class="dir__no">7</span><span><a class="dir__t" href="/guide/7-chat/">消息与多任务</a><span class="dir__d">chat create / send / ask 的分工，多 Agent 协作的写法。</span></span></li>
<li><span class="dir__no">8</span><span><a class="dir__t" href="/guide/8-observability/">可观测性</a><span class="dir__d">status、doctor、daemon probe，日志与 OpenTelemetry。</span></span></li>
<li><span class="dir__no">9</span><span><a class="dir__t" href="/guide/9-maintain/">日常维护</a><span class="dir__d">升级、换账号、清理，以及哪些命令是破坏性的。</span></span></li>
</ol>

每一步的命令速查都在 [命令速查表](/reference/commands/) ，不用翻回去。
""",
    },
    {
        "path": "guide/1-architecture",
        "section": "guide",
        "num": "1",
        "nav": "架构：五个部件",
        "title": "架构：五个部件",
        "eyebrow": "完整教程 · 第 1 步",
        "minutes": 5,
        "desc": "First Tree 围绕 Context Tree 连接五个部分，串成一条「上下文进、产出出」的循环。",
        "tldr": "五个部件：Context Tree、Web 工作空间、CLI + daemon、Agent 运行时、GitHub 集成；循环是「读上下文 → 干活 → 人审核 → 沉淀回去」。",
        "md": r"""
## 先看循环

Everything 都为这一个循环服务：

```text|工作循环
用户意图 -> 读取团队上下文 -> 带上下文的 Agent 工作
-> 人的审核/控制 -> 可沉淀产出 -> 更新团队上下文
```

用 First Tree 干活时，==每个任务从团队已有的知识出发== ，结束时把新学到的东西放回去。断掉的循环是什么样？上下文留在某个人的终端里、Agent 重复旧决策、工作结束在聊天里谁也找不到——你团队里多半能对上其中一条。

## 五个部件

| 部件 | 它是什么 | 你在哪里碰到它 |
| --- | --- | --- |
| [[Context Tree\|团队共同维护的记忆层：决策、归属、仓库、职责、约束和过往工作]] | 基于 Git 的团队记忆层 | Agent 干活前读、干完后写；`first-tree tree` 管理 |
| Web 工作空间 | 日常的界面：对话、Agent、成员、电脑、GitHub | <https://first-tree.ai> 或你的部署 |
| CLI + daemon | 把电脑登入团队，让本地 Agent 持续在线 | `first-tree` 命令 + 后台守护进程 |
| [[Agent 运行时\|跑 Agent 的底座，即电脑上已装的 coding agent，如 Claude Code、Codex]] | 在你的电脑上真正执行工作 | Claude Code、Codex、Cursor 等，装在你连接的电脑上 |
| GitHub 集成 | 把代码工作、PR 和审核连回工作空间 | 设置里连接 GitHub；可选 GitHub App |

## 谁跑在哪

```text|位置关系
你的浏览器 ── Web 工作空间（看板、对话、审核）
你的团队 ──── Context Tree（共享记忆）
你的电脑 ──── CLI + daemon + Agent 运行时（真正干活的地方）
```

记住一条：==Agent 的活发生在你连接的那台电脑上== ，不在云里。工作空间是看板和指挥室，不是执行地。

## 两种用法

*   **聚焦协作** ——在一个持续的工作流里和 Agent 深度协作：设计、写代码、写文档、拆解问题。
*   **并行审核** ——让多个 Agent 同时推进多个任务，你只在决策、阻塞、审批、审核时被拉进来。

两种用法不冲突：日常聊天是前者，赶进度开三个任务是后者。判断自己在哪种模式，决定你盯哪个东西——前者盯对话，后者盯 [右栏状态](/guide/5-workspace/) 和审核节点。

::: checkpoint 做到这里，你应该能答
- [ ] 五个部件各自管什么，谁在谁的机器上
- [ ] 循环里「人」出现在哪个环节
- [ ] 我团队想先要哪种用法
:::

## 下一步

去 [第 2 步：环境准备](/guide/2-prereqs/) ——一张清单核对完，再动手装。
""",
    },
    {
        "path": "guide/2-prereqs",
        "section": "guide",
        "num": "2",
        "nav": "环境准备",
        "title": "环境准备",
        "eyebrow": "完整教程 · 第 2 步",
        "minutes": 4,
        "desc": "动手之前把东西备齐：系统、账号、coding agent，一张清单核对完。",
        "tldr": "要 GitHub 账号、一台 macOS/Linux 电脑、一个已登录的 coding agent；安装脚本自带 Node.js。",
        "md": """
## 清单

| 要准备的 | 核对方法 | 不满足会怎样 |
| --- | --- | --- |
| GitHub 账号 | 能登录 <https://github.com> | 注册和登录走不通 |
| 一台 macOS / Linux 电脑 | `uname -s` 看到 Darwin 或 Linux | Agent 没地方跑 |
| 能上网 | `curl -I https://first-tree.ai` 返回 200 | 安装和连接都失败 |
| 一个 coding agent | 在那台电脑上能启动 Claude Code / Codex 等 | 引导流程卡在「确认 coding agent」 |
| 部署地址（可选） | 自托管的话拿到自己的 URL | 默认用 first-tree.ai |

::: note ok 不用装 Node.js
官方安装脚本 ==自带 Node.js== 。别先去装一堆环境，直接跑安装命令就行；npm 方式是给已有 Node 环境的老用户备选的。
:::

## 关于那台电脑

*   **放哪都行**——云主机、工作室的机器、你的笔记本，只要能常在线。常休眠的机器会让 Agent 排队等你。
*   **一台起步，以后可加**——设置 → Computers → + New Connection 随时加第二台。
*   **换电脑**——不用搬家：新机器跑一遍连接命令即可，Agent 绑定在团队上而不是某台机器上。

## 关于 coding agent

First Tree 自己不提供模型。Agent 的智能来自你选的运行时，所以：

*   先在那台电脑上 ++装好并登录++ 一个 coding agent（Claude Code 或 Codex 最省事）；
*   选用 OpenCode、Grok Build 这类运行时有版本要求，装完跑 `first-tree daemon probe` 让机器重新探测一次能力；
*   一台电脑可以挂多个运行时，创建 Agent 时挑一个用。

读代码、读历史不需要任何 forge 配置——文件系统和 `git` 就够；只有真正创建 PR、评论 issue、读 CI 状态这类 forge 动作，才会用到 Agent 电脑上的 `gh` / `glab` 命令行。

::: checkpoint 做到这里，你应该看到
- [ ] 清单五行全部打勾
- [ ] 明确了用哪台电脑、哪个 coding agent
- [ ] （如自托管）拿到了部署地址
:::

## 下一步

去 [第 3 步：安装与登录](/guide/3-install/) ——把命令背后的参数和坑讲清楚。
""",
    },
    {
        "path": "guide/3-install",
        "section": "guide",
        "num": "3",
        "nav": "安装与登录",
        "title": "安装与登录",
        "eyebrow": "完整教程 · 第 3 步",
        "minutes": 7,
        "desc": "安装器参数、发布通道、login 的细节和常见坑——比新手入门那一条命令更全。",
        "tldr": "两条命令：install.sh 装二进制，first-tree login <code> 登入团队；连接码一次性，别复用。",
        "md": """
## 发布通道

| 通道 | 二进制 | 别名 | 用途 |
| --- | --- | --- | --- |
| 生产 | `first-tree` | `ft` | 日常用，默认 |
| 预发布 | `first-tree-staging` | `fts` | 抢先试新功能 |
| 开发 | `first-tree-dev` | — | 本地开发调试 |

新手只碰第一行。staging 和自托管部署 ++以网页控制台显示的命令为准++ ，那条命令会选对安装器、二进制和服务器地址。

## 安装器

```bash|生产通道安装
curl -fsSL --proto '=https' --proto-redir '=https' https://download.first-tree.ai/releases/prod/install.sh | sh
```

安装器按阶段汇报进度：预检 → 元数据 → 下载（带进度条）→ 校验和 → 解压 → 运行时冒烟检查 → 激活 → PATH / 服务设置。不是卡住，是它在逐阶段走。

| 参数 | 作用 |
| --- | --- |
| `--version <版本>` | 装指定版本而不是最新 |
| `--prefix <路径>` | 安装根目录（默认 `~/.local/share/first-tree/<channel>`，须绝对路径） |
| `--bin-dir <路径>` | 命令垫片目录（默认 `~/.local/bin`） |
| `--no-path-edit` | 不改 shell 启动文件 |
| `--path-mode <mode>` | `auto`（默认）/ `prompt` / `off` |
| `--quiet` / `-q` | 只输出错误和最终摘要 |
| `--no-banner` | 跳过启动横幅 |

参数写在 `--` 之后再接给脚本：`… install.sh | sh -s -- --quiet` 。CI 里加 `NO_COLOR` 可以关掉颜色。

## 登录：login

```bash|登入团队
~/.local/bin/first-tree login <connect-code>
first-tree login <connect-code> --no-start   # 只写凭证，不装后台服务
```

login 用连接码换出 CLI 通道的默认服务器地址；要用别的部署，设 `FIRST_TREE_SERVER_URL` 。写凭证、生成 `client.id`、装好并启动后台守护进程，机器从此常在线。

::: note warn 连接码的两条规矩
一，==一次性== ：过期或用过的码不能重试，回设置里重新生成。二，==换账号要确认== ：这台电脑登过别的用户时，login 会停下来让你确认切换；无人值守的脚本里要 ++先获得批准++ ，再用新码加 `--force-switch` 执行——它只是非交互确认，不跳过安全检查。
:::

## 装完先跑这三条

```bash|装完自检
first-tree status    # 一屏总览：CLI / daemon / 服务器 / 登录 / Agent
first-tree doctor    # 逐项就绪检查，status 有红再跑这个
first-tree upgrade --check   # 看有没有新版本，只查不装
```

::: checkpoint 做到这里，你应该看到
- [ ] `which first-tree` 能找到二进制
- [ ] `first-tree status` 里 daemon 在线、auth 正常
- [ ] 网页控制台显示这台电脑已连接
:::

## 下一步

去 [第 4 步：创建与管理 Agent](/guide/4-agent/) ——网页点创建，命令行管配置。
""",
    },
    {
        "path": "guide/4-agent",
        "section": "guide",
        "num": "4",
        "nav": "创建与管理 Agent",
        "title": "创建与管理 Agent",
        "eyebrow": "完整教程 · 第 4 步",
        "minutes": 8,
        "desc": "网页上创建，命令行管理：runtime、模型、提示词、MCP 服务器、环境变量。",
        "tldr": "创建只选运行时、名字、可见范围；配置走 `first-tree agent config`，改前先 dry-run。",
        "md": """
## 网页创建（推荐起点）

引导流程里创建过第一个，以后在 **Team → New agent** 再建，表单一样：选运行时、起名、选 **团队共享** 或 **仅我自己** 。没有「类型」字段——每个 Agent 都是标准 Agent，差别只有可见性。

## 命令行管理

```bash|agent 常用命令
first-tree agent list                  # 本机管的 Agent
first-tree agent list --remote         # 你在服务端管理的全部 Agent
first-tree agent status <名字>         # 单个 Agent 的运行时视图
first-tree agent reset <名字>          # 把报错状态的 Agent 复位为空闲
first-tree agent remove <名字>         # 删除本地配置、工作区、会话状态
```

::: note warn remove 之前先看 local-context
如果 Agent 工作区里有还没迁移的 `local-context/` ，remove 会 ++永久删掉它++ ——Local Context 没有历史也没有远程备份。先确认没有要留的东西再删。
:::

## 运行时怎么选

| 运行时 | 说明 |
| --- | --- |
| Claude Code | 默认；检测到就选它 |
| Codex | OpenAI 的 coding agent |
| Cursor / Kimi Code / Pi | 各家客户端 |
| OpenCode | 需自装（版本 ≥1.18.7 <3.0.0），装完跑 `daemon probe` |
| Grok Build | 需自装（≥0.2.117 <2.0.0），走 ACP |

装完新的运行时记得 `first-tree daemon probe` ，强制机器重新探测并上报能力。

## 配置：agent config

```bash|agent config 子命令
first-tree agent config show <agent>
first-tree agent config set-model <agent> sonnet        # 别名或完整模型 id
first-tree agent config set-reasoning-effort <agent> high
first-tree agent config prompt show <agent> --raw
first-tree agent config prompt set <agent> -f prompt.md
first-tree agent config add-mcp <agent> --name <id> --transport <t> [--command <c> | --url <u>]
first-tree agent config set-env <agent> KEY=VALUE --sensitive
first-tree agent config add-repo <agent> <url> [--ref <分支>]
first-tree agent config dry-run <agent> -f patch.json   # 只校验和出 diff，不落库
```

三条实践：

*   **改配置先 `dry-run`** ——把改动写成 JSON 先过一遍，看 diff 再真改。
*   **敏感值走 stdin** ——`set-env` 加 `--sensitive` 时用 `--value-stdin` 送值，++密钥不进 shell 历史、不进进程列表++ 。
*   **推理档位看提供方** ——Claude 系接受 low / medium / high / max，Codex 还有 xhigh / ultra；不支持的组合会明确报错，不会悄悄降级。

团队级提示词（org 的共享片段）不在 agent config 里管，走 Cloud → Org Settings → Resources。

::: checkpoint 做到这里，你应该看到
- [ ] `agent list` 里能看到新 Agent
- [ ] `agent status <名字>` 显示在线
- [ ] 改模型后 `config show` 里生效
:::

## 下一步

去 [第 5 步：工作空间](/guide/5-workspace/) ——看板长什么样，活怎么派。
""",
    },
    {
        "path": "guide/5-workspace",
        "section": "guide",
        "num": "5",
        "nav": "工作空间",
        "title": "工作空间",
        "eyebrow": "完整教程 · 第 5 步",
        "minutes": 6,
        "desc": "三栏布局怎么用，日常派活和审核在哪几个位置发生。",
        "tldr": "左栏管会话，中栏管对话，右栏管状态；派活看中栏，判断卡没卡看右栏。",
        "md": """
## 三栏各管什么

| 栏 | 放什么 | 你在哪用它 |
| --- | --- | --- |
| 左栏 | 会话列表 | 开新对话、切任务；从输入框选目标，不弹独立对话框 |
| 中栏 | 选中的对话 | 打字回车发送；Markdown 实时渲染；Agent 生成的文档引用点开在右栏预览 |
| 右栏 | 这条对话的上下文 | 会话状态、Agent 输出、连接的电脑、运行时、SDK 版本、最近通知、管理入口 |

一条原则：==派活看中栏，判断状态看右栏== 。「它在干嘛、连着哪台电脑、用的哪个运行时、卡在哪」全在右栏。

## 派活的日常

1.  左栏开一条新对话，目标选你的 Agent。
2.  按 ++结果 → 背景 → 验收++ 三段式写第一句话（模板见 [How-to](/howto/) 各篇）。
3.  需要 Agent 读代码时，直接给本地路径或 GitHub / GitLab 仓库地址——读代码和历史不需要任何 forge 配置。
4.  涉及 PR、issue、CI 的动作，Agent 会用那台电脑上的 `gh` / `glab`；那台机器没装就只有这些步骤做不了，其余照常。

## 审核在哪发生

Agent 遇到决策、阻塞、需要批准或需要审核时，会停下来在对话里等你。两种模式对应两种盯法：

*   **聚焦协作** ——你本来就在对话里，停下来就答。
*   **并行审核** ——开几条对话各派一个 Agent，你只处理右栏里亮起来的节点； [chat ask](/guide/7-chat/) 发来的问题会阻塞到被答复为止，不会丢。

::: note tip 把仓库接进来
设置 → 连接 GitHub 之后，issue、PR、CI 状态会回到工作空间里；装上可选的 GitHub App（或管理员配置 GitLab Webhook）还能把评审和合并状态实时推进对话。不装也不影响别的功能。
:::

## 对话之外

*   **Settings → Computers** ——加电脑、看在线状态。
*   **Settings → 连接 GitHub** ——仓库、PR、CI 进工作空间。
*   **Team → New agent** ——再建 Agent。

::: checkpoint 做到这里，你应该看到
- [ ] 三栏各自能指认出用途
- [ ] 一段三段式的活派出去并开始跑
- [ ] 一个需要你批准的节点出现在对话里并被你处理
:::

## 下一步

去 [第 6 步：Context Tree](/guide/6-context-tree/) ——这个团队工具的核心，怎么读、怎么写、怎么校验。
""",
    },
    {
        "path": "guide/6-context-tree",
        "section": "guide",
        "num": "6",
        "nav": "Context Tree：读与写",
        "title": "Context Tree：读与写",
        "eyebrow": "完整教程 · 第 6 步",
        "minutes": 7,
        "desc": "树里放什么、怎么校验、怎么让团队真的用起来。",
        "tldr": "树里放决策、归属、约束和过往工作；写入要小而勤，校验交给 tree 和 doctor。",
        "md": """
## 树里放什么

| 内容 | 例子 | 谁维护 |
| --- | --- | --- |
| 决策 | 「登录继续用会话，不引入第三方 SSO」 | 人写，Agent 可补充 |
| 归属 | 「auth 模块归 @someone」 | 人 |
| 仓库 | 团队相关的 repo 清单和用途 | 人 |
| 职责 | 每个角色对什么负责 | 人 |
| 约束 | 「生产库不许直连」「文档用中文」 | 人 |
| 过往工作 | 已完成的任务和结论 | Agent 干完写回 |

一条规则：==树里放「团队需要跨任务记住的东西」== 。一次性的操作细节、密钥、临时状态，都不进树。

## 命令行上的树

`first-tree tree` 命名空间管 Context Tree 的接入、校验和自动化，完整子命令看：

```bash|查看 tree 命名空间
first-tree tree --help
```

校验是双保险：`tree` 自己能校验内容，`first-tree doctor` 里 Local Context 每行也会报告来源状态（active / frozen）、身份、包含关系、资源限制和 `tree verify` 健康度。doctor ==只报告不修复== ——红了要按它的指引处理，不是重跑一遍就自己好。

::: note warn local-context 是本地的
Agent 工作区里的 `local-context/` ++没有历史记录、没有远程备份++ 。任何会删工作区的命令（`agent remove`、`agent prune`、`logout --purge`、`computer reset`）都会先把这些列出来让你确认——看到了就先迁移，再动手。
:::

## 让团队真的用起来

树的价值取决于维护。三条让它活得久的做法：

*   **写小不写大。** 一条决策一条记录，改了就更新，别攒成一份年度大文档。
*   **写回成为习惯。** 派活的三段式里最后一段固定是「把新决定写回 Context Tree」——让 Agent 替你完成沉淀。
*   **归属先于内容。** 每条记录写清谁负责、谁有权改；没有归属的树三个月就没人敢动。

读是 Agent 的事，写是团队的事，==校验是机器的事== 。三件事分开，树就不会烂。

::: checkpoint 做到这里，你应该看到
- [ ] 树里有至少一条决策、一条归属、一条约束
- [ ] `first-tree doctor` 里树相关的行没有红
- [ ] 一条由 Agent 写回的新记录出现在树里
:::

## 下一步

去 [第 7 步：消息与多任务](/guide/7-chat/) ——多个任务、多个 Agent 时，消息怎么发、问题怎么问。
""",
    },
    {
        "path": "guide/7-chat",
        "section": "guide",
        "num": "7",
        "nav": "消息与多任务",
        "title": "消息与多任务",
        "eyebrow": "完整教程 · 第 7 步",
        "minutes": 8,
        "desc": "chat create / send / ask 的分工，多 Agent 协作的写法，消息体的正确姿势。",
        "tldr": "create 开任务、send 通知、ask 问人；问人的消息要自成一体，正文走 stdin 别走引号。",
        "md": """
## 三个动词的分工

| 命令 | 给谁 | 效果 |
| --- | --- | --- |
| `chat create` | 新任务对话 | 开一条独立任务对话并写第一句；`--to` 的对象被唤醒开始干活 |
| `chat send` | 对话参与者 | 通知；发给 Agent 会唤醒它，发给人的 ==只是通知，不承载问题== |
| `chat ask` | 某个人 | 追踪式提问：红点标记，++阻塞对方直到答复++ ，发出去就撤不回 |

`create` 的细节：`--to` 是被点名要干活的（可多个）；`--with` 是拉进来当背景的，只默默看到初始历史不被吵醒；`--topic` 是短标题，`--description` 是这条对话当前状态的摘要。

## 问人的规矩：自成一体

`chat create --request` 和 `chat ask` 的正文 ==就是问题本身== ，要写给一个完全不记得这段对话的人看：为什么有这个问题、最近发生了什么、唯一的问题是什么、你的建议是哪个。

```bash|追踪式提问（照抄改尖括号）
cat <<'EOF' | first-tree chat ask alice
## 为什么问这个
迁移 0021 会删掉旧列，不可逆，要不要上线得你拍板。
## 最近的情况
你上周要的 0021 清理已完成；PR 已通过评审，CI 全绿。
## 问题
现在上线吗？我的建议是上线——旧列已经 30 天没有读取。
EOF
```

给选择题就加 `--options` ：`'[{"label":"上线","description":"现在滚动执行"},{"label":"再等","description":"等 24 小时"}]'` ，加 `--multi-select` 允许多选。别把 `ask` 花在确认这种小事上——小事 Agent 自己定下并汇报假设就行。

## 消息体怎么送

*   **多行、带格式、带反引号的正文** ——走 stdin 或文件，别塞进引号：`cat <<'EOF' | first-tree chat send buddy` 或 `first-tree chat send buddy -F reply.md` 。
*   **`\n` 转义会被拒收** ——`chat send buddy "第一行\\n\\n**标题**"` 直接报 `ESCAPED_NEWLINES`（退出码 2），shell 不展开引号里的 `\n` ，存进去的是字面反斜杠。错误信息会给出 heredoc 重发格式，照着改就行。
*   **工作区里的图片和文档** ——`send` 正文里写 Markdown 图片引用，会自动作为内嵌图片发出（≤10 MiB、每条 ≤20 张）；`.md` 路径引用会转成附件（≤10 MiB、每条 ≤10 个）。捕获尽力而为，不会阻塞发送。

## 多任务怎么摆

```bash|开一条新任务并叫醒 code-agent
first-tree chat create "评审上线方案，有阻塞就问我。" --to code-agent --with reviewer-agent \
  --topic "rollout review" \
  --description "评审 rollout 方案；等 code-agent 给结论"
```

日常大盘在网页里看：进行中的工作、阻塞状态、等你处理的节点，一屏。命令行适合 ==脚本和精确投递== ，网页适合 ==总览和答复== 。

::: checkpoint 做到这里，你应该看到
- [ ] 一条 `chat create` 开的新任务在跑
- [ ] 一条 `chat ask` 在网页里出现红点并被答复
- [ ] 多行正文走 stdin 发送成功，没有触发 ESCAPED_NEWLINES
:::

## 下一步

去 [第 8 步：可观测性](/guide/8-observability/) ——出问题时先看哪里。
""",
    },
    {
        "path": "guide/8-observability",
        "section": "guide",
        "num": "8",
        "nav": "可观测性",
        "title": "可观测性",
        "eyebrow": "完整教程 · 第 8 步",
        "minutes": 5,
        "desc": "status、doctor、daemon probe 各管什么，日志与 OpenTelemetry 怎么接。",
        "tldr": "status 看大盘，doctor 找病灶，daemon probe 重探测；再往深是日志和 OpenTelemetry traces。",
        "md": """
## 三条命令的分工

| 命令 | 管什么 | 什么时候用 |
| --- | --- | --- |
| `first-tree status` | CLI 版本、daemon 状态、服务器连通、登录健康、本机管的 Agent | 日常扫一眼 |
| `first-tree doctor` | 跨子系统逐项检查：daemon、服务器、WebSocket、已配置的 Agent；Local Context 行还会报树的健康度 | status 有红，想定位到具体环节 |
| `first-tree daemon probe` | 强制重新探测本机能力并上报 | 刚装了新运行时、换了机器环境 |

记住分工：==status 回答「有事吗」，doctor 回答「哪有事」== 。doctor 只报告不修复，它会给出下一步该做什么。

## 出问题时的一般顺序

1.  `first-tree status` ——确认是不是真的有事，红在哪一层（CLI / daemon / 服务器 / auth）。
2.  `first-tree doctor` ——把红的环节展开，看它建议的动作。
3.  网页右栏 ——如果是某条对话卡住，看它的会话状态和最近通知。
4.  还不行，按 [daemon 排查](/howto/daemon-trouble/) 的清单走。

## 日志与 traces

日志和 OpenTelemetry traces 可以接进你自己的栈——具体接线（端点、采样、导出器）以官方文档 [Observability](https://github.com/first-tree-ai/first-tree/blob/main/docs/observability.md) 为准。团队自托管时，把 traces 接进现有的面板是最省事的观测方式。

::: note tip `--json` 和 `--verbose`
所有命令都吃这两个全局旗标：`--json` 让 stdout 只出机器可读的 JSON（人读的状态行走 stderr 静默），`--verbose` 把日志提到 debug 档。写巡检脚本用前者，人工排障用后者。
:::

::: checkpoint 做到这里，你应该看到
- [ ] `status` 五项各是什么含义能说出来
- [ ] `doctor` 跑过一次并处理了它指出的项
- [ ] （可选）traces 已接到团队的面板里
:::

## 下一步

去 [第 9 步：日常维护](/guide/9-maintain/) ——升级、换账号、清理，以及哪些命令不能随手敲。
""",
    },
    {
        "path": "guide/9-maintain",
        "section": "guide",
        "num": "9",
        "nav": "日常维护",
        "title": "日常维护",
        "eyebrow": "完整教程 · 第 9 步",
        "minutes": 6,
        "desc": "升级、换账号、清理——以及哪几条命令是破坏性的，敲之前要多看一眼。",
        "tldr": "升级用 upgrade；换人用 login；清场分三档：logout、logout --purge、computer reset，一档比一档重。",
        "md": """
## 升级

```bash|升级三式
first-tree upgrade --check      # 只查不装
first-tree upgrade              # 升到最新并重启 daemon
first-tree upgrade --no-restart # 升级但不动正在跑的服务，分批上线用
```

细节：配置了服务器地址时，upgrade 会按 ==服务端推荐的版本== 升（不是盲目最新）；npm 方式的安装会先检查目标包要求的 Node 版本，本机 Node 太旧就直接拒绝并给提示，++不会升一半++ ；在源码检出目录里跑 upgrade 是被拒绝的，防止开发版盖掉正式安装。

## 换人与清场

| 命令 | 做什么 | 用在什么时候 |
| --- | --- | --- |
| `first-tree login <新码>` | 停旧运行时、停用旧客户端、切换到新用户 | 电脑换人用， ++正常路径++ |
| `first-tree logout` | 停 daemon、清凭证；默认保留本机 Agent 状态，同一用户可重连 | 临时登出 |
| `first-tree logout --purge` | 再加：清掉本机客户端状态和停靠的客户端，服务端退役该 client | ==破坏性== ，不是换号的正常路径 |
| `first-tree computer reset` | 停 daemon 并移除本机全部客户端状态 | 本机身份状态损坏时的恢复手段 |

::: note warn purge 和 reset 的差别
`--purge` 会在服务端退役当前 client：绑在上面的未删除 Agent 会被暂停并解绑（身份、对话、历史仍在，可从 Agent Runtime 页移回别的电脑）。`computer reset` 只动本地，不退役服务端的 client 行，++也不会上传或迁移 local-context++ 。两者都会把未迁移的 `local-context/` 列出来让你确认——这是永久删除。
:::

## 定期的小扫除

```bash|小扫除
first-tree agent prune --dry-run   # 看看服务端已不认哪些本地别名
first-tree agent prune --yes       # 确认后清掉
first-tree agent workspace clean   # 清理超过 TTL 且没有活跃会话的工作区
first-tree agent session list <agent>            # 看挂着的会话
first-tree agent session suspend <agent> <chat>  # 挂起
```

## 日常节奏

*   **每周**：`upgrade --check` 看一眼；`status` 扫一遍。
*   **每月**：`agent prune --dry-run` 清别名；树的内容过一遍，过时的决策更新掉。
*   **换人 / 换机时**：只走 `login`，不动 purge 和 reset。

::: checkpoint 做到这里，你应该看到
- [ ] `upgrade --check` 跑过且知道当前版本
- [ ] 分得清 logout、--purge、computer reset 三档
- [ ] prune 的 dry-run 跑过一次
:::

## 下一步

完整教程到此走完。查命令去 [命令速查表](/reference/commands/) ；遇到具体问题翻 [How-to 实操](/howto/) 或 [常见问题](/faq/) 。
""",
    },
]
