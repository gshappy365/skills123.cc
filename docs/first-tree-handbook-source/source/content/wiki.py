# -*- coding: utf-8 -*-
"""术语：栏目首页 + 八条。每条：一句话、一个比方、一个误区。"""

def _term(path_num, slug, zh, one, minutes=3):
    return {
        "path": "wiki/" + slug,
        "section": "wiki",
        "num": path_num,
        "nav": zh,
        "title": zh,
        "eyebrow": "术语",
        "minutes": minutes,
        "desc": one,
        "tldr": one,
        "kind": "term",
    }


PAGES = [
    {
        "path": "wiki",
        "kind": "section-index",
        "section": "wiki",
        "title": "术语",
        "desc": "八个概念：一句话、一个比方、一个误区",
        "tldr": "八个词弄准了，官方文档就不难读了。",
        "md": """
每条术语按同一个格式写：**一句话** 说清是什么，**一个比方** 帮你记住，正文讲它在流程里的位置，**一个误区** 拆掉最常见的误解。

<ol class="dir">
<li><span class="dir__no">1</span><span><a class="dir__t" href="/wiki/context-tree/">Context Tree</a><span class="dir__d">团队共同维护的记忆层，整个工具围绕它转。</span></span></li>
<li><span class="dir__no">2</span><span><a class="dir__t" href="/wiki/agent/">Agent</a><span class="dir__d">团队里的一个数字成员，跑在你自己的电脑上。</span></span></li>
<li><span class="dir__no">3</span><span><a class="dir__t" href="/wiki/runtime/">运行时</a><span class="dir__d">Agent 底下的 coding agent，智能来自它。</span></span></li>
<li><span class="dir__no">4</span><span><a class="dir__t" href="/wiki/daemon/">daemon</a><span class="dir__d">电脑上的后台守护进程，让机器常在线。</span></span></li>
<li><span class="dir__no">5</span><span><a class="dir__t" href="/wiki/chat/">对话</a><span class="dir__d">持久的工作流，不是聊完就散的会话。</span></span></li>
<li><span class="dir__no">6</span><span><a class="dir__t" href="/wiki/connect-code/">连接码</a><span class="dir__d">一次性短码，把一台电脑登入团队。</span></span></li>
<li><span class="dir__no">7</span><span><a class="dir__t" href="/wiki/workspace/">工作空间</a><span class="dir__d">网页上的三栏看板：会话、对话、上下文。</span></span></li>
<li><span class="dir__no">8</span><span><a class="dir__t" href="/wiki/request/">追踪式请求</a><span class="dir__d">正文即问题、自成一体、可追踪的正式提问。</span></span></li>
</ol>
""",
    },
    dict(_term("1", "context-tree", "Context Tree",
               "团队共同维护的记忆层：决策、归属、仓库、职责、约束和过往工作，都在一棵树上。"),
         **{
        "md": """
## 一句话

Context Tree 是团队共同维护的记忆层——决策、归属、仓库、职责、约束、过往工作，都在一棵树上。Agent 干活前读它，干完后把有价值的结论写回去。

## 一个比方

==团队的共享黑板== 。谁都可以写，写之前看看别人写了什么，写完大家都能看见。它不是某个人的笔记，是团队的知识底座。

## 它在流程里的位置

```text
任务开始 -> Agent 读树（有哪些决策、约束、谁负责）
-> 干活 -> 人审核 -> 产出沉淀 -> 新决策写回树
```

命令行上由 `first-tree tree` 命名空间管理（读、写、评审、校验、浏览）；`first-tree doctor` 会报告树的健康度。细节见 [Context Tree：读与写](/guide/6-context-tree/) 。

::: note warn 最常见的误区
「树会自己长好」——不会。树的内容 ++由团队写进去++ ，Agent 只负责把工作结果带回来。没人维护的树三个月就是一堆过期信息；维护得好，它是团队最值钱的一份资产。另一条：密钥和敏感信息 ++永远不进树++ 。
:::

**另见** [Agent](/wiki/agent/) · [对话](/wiki/chat/) · 完整教程第 6 步
""",
    }),
    dict(_term("2", "agent", "Agent",
               "团队里的一个数字成员：跑在你连接的电脑上，顶着某个运行时干活，可以被对话、可以并行开工。"),
         **{
        "md": """
## 一句话

Agent 是团队里的一个数字成员：跑在你连接的那台电脑上，顶着某个运行时干活，能被对话、能并行开工、能在该问你的地方停下来。

## 一个比方

==新来的实习生== ：脑子（运行时）是现成的，但对团队一无所知——直到他读了团队的共享黑板（Context Tree）。你派活、他干活、关键处问你；几个实习生可以同时各干各的。

## 它在流程里的位置

创建在网页上（选运行时、名字、可见范围），配置在命令行（模型、提示词、MCP、环境变量，走 `agent config`）。创建只三样：**运行时、名字、谁能用**——没有「类型」字段，Agent 都是标准 Agent。细节见 [创建与管理 Agent](/guide/4-agent/) 。

::: note warn 最常见的误区
「Agent 是另一种 AI」——不是。Agent 的智能 ==全部来自它底下的运行时== ，First Tree 不提供模型。换 Agent 的「聪明程度」，改的是它的模型配置；换它的「团队默契」，靠的是 Context Tree。
:::

**另见** [运行时](/wiki/runtime/) · [Context Tree](/wiki/context-tree/)
""",
    }),
    dict(_term("3", "runtime", "运行时",
               "跑 Agent 的底座：电脑上已装的 coding agent（Claude Code、Codex、Cursor 等），智能来自它。"),
         **{
        "md": """
## 一句话

运行时是跑 Agent 的底座——你电脑上已经装好的 coding agent（Claude Code、Codex、Cursor、Kimi Code、OpenCode、Grok Build 等）。Agent 的智能全部来自它。

## 一个比方

==汽车的发动机== 。First Tree 是车架、方向盘和仪表盘，发动机决定动力。同一辆车可以换发动机（创建 Agent 时选运行时），也可以以后换（改 Agent 配置）。

## 它在流程里的位置

一台电脑可以装多个运行时；创建 Agent 时挑一个（默认 Claude Code）。装了新的运行时后跑 `first-tree daemon probe` 让机器重新探测。有的运行时有版本要求（如 OpenCode ≥1.18.7 <3.0.0），装完 probe 就知道行不行。

::: note warn 最常见的误区
「First Tree 让我的 Agent 变聪明了」——没有。它改变的是 ==上下文和流程== ：该知道的能知道、该问的会问、做完有沉淀。模型还是那个模型，变聪明要靠你换运行时或调模型配置。
:::

**另见** [Agent](/wiki/agent/) · [daemon](/wiki/daemon/)
""",
    }),
    dict(_term("4", "daemon", "daemon",
               "电脑上的后台守护进程：开机自启，让这台机器对你的团队常在线。"),
         **{
        "md": """
## 一句话

daemon 是装在你连接的电脑上的后台守护进程：开机自启，保持这台机器对团队在线，让消息随时能送到 Agent。

## 一个比方

==门口的传菜员== 。餐厅（团队）随时可能来单子，传菜员（daemon）常驻后厨门口，单子一到就送到对应灶台（运行时）。没有传菜员，每次都得你亲自跑到后厨喊一嗓子。

## 它在流程里的位置

`first-tree login` 时自动安装并启动，重启后自动拉起。`login --no-start` 只写凭证不装服务；`first-tree daemon` 命名空间管它的生命周期（start / stop / status / doctor / probe）；`first-tree status` 第一屏能看到它在不在线。排查见 [daemon 起不来](/howto/daemon-trouble/) 。

::: note warn 最常见的误区
「daemon 是个偷偷跑的东西」——不是。它就是你团队连接的一部分，==没有它，电脑就是不在线== ，Agent 收不到消息。状态随时用 `first-tree status` 查；它是本地进程，管的是这台机器的连接，不是别人的。
:::

**另见** [连接码](/wiki/connect-code/) · [运行时](/wiki/runtime/)
""",
    }),
    dict(_term("5", "chat", "对话",
               "持久的工作流：任务住在这里，参与者、上下文和产物都在，不是聊完就散的会话。"),
         **{
        "md": """
## 一句话

对话（chat）是持久的工作流：一个任务住在一条对话里，参与者、上下文、产物和决策都在，新消息随时进来，不是聊完就散的临时会话。

## 一个比方

==任务的单间办公室== 。不是走廊里喊一嗓子（临时会话），而是给任务一间屋子：参与的人进出留下记录，白板上写着当前状态（`--description`），下次来接着干。

## 它在流程里的位置

网页左栏管理对话，中栏是对话本身。命令行上：`chat create` 开新任务（`--to` 叫醒要干活的，`--with` 拉人当背景），`chat send` 通知参与者，`chat ask` 向人提追踪式问题，`chat history` 看记录，`chat archive` 归档。细节见 [消息与多任务](/guide/7-chat/) 。

::: note warn 最常见的误区
「发给人的消息就是要人干活」——不是。`chat send` 发给人的 ==只是通知== ，可读可忽略，不会带着要拍板的问题；要人决策必须走 `chat ask` 或 `chat create --request` ，那才会阻塞、才会追红点。另一条：正文里的 `\\n` 转义会被拒收（ESCAPED_NEWLINES），多行正文 ++走 stdin 或 `-F` 文件++ 。
:::

**另见** [追踪式请求](/wiki/request/) · [Agent](/wiki/agent/)
""",
    }),
    dict(_term("6", "connect-code", "连接码",
               "网页控制台发出的一次性短码：把一台电脑登入你的团队，过期即废，用过即废。"),
         **{
        "md": """
## 一句话

连接码（connect code）是网页控制台发出的一次性短码，`first-tree login <code>` 用它把一台电脑登入你的团队。过期即废，用过即废。

## 一个比方

==一次性门禁卡== 。发给你时有效，刷一次门（登录成功）就作废；过期作废；丢了一张再领一张， ++旧卡永远刷不开门++ 。

## 它在流程里的位置

引导流程「连接一台电脑」那一步发出；第二台电脑在 Settings → Computers → + New Connection 再发。自托管部署的码指向你自己的服务器；跨部署的码不通用。换账号时 login 会要求确认，无人值守场景要用新码加 `--force-switch`。

::: note warn 最常见的误区
「码不对就多试几次」——不行。连接码 ++单次有效++ ，过期或已使用的码重试没有意义，还会把排障带偏。正确动作：回设置重新生成一个码，再登录。
:::

**另见** [daemon](/wiki/daemon/) · 完整教程第 3 步
""",
    }),
    dict(_term("7", "workspace", "工作空间",
               "网页上的三栏看板：左栏会话、中栏对话、右栏上下文；指挥室在这里，活在你电脑上。"),
         **{
        "md": """
## 一句话

工作空间（workspace）是网页上的三栏看板：左栏会话列表、中栏选中的对话、右栏这条对话的上下文。它是团队的指挥室，而活发生在你连接的电脑上。

## 一个比方

==作战室== 。墙上有每条战线的状态板（进行中、阻塞、等你处理），你在这间屋里看全局、下指令、做批准；士兵（Agent 和运行时）在野外（你的电脑）干活。

## 它在流程里的位置

打开 <https://first-tree.ai> 或你的部署进入。三栏各自管什么、审核节点出现在哪里，见 [工作空间](/guide/5-workspace/) ；右栏还有电脑、运行时、SDK 版本、最近通知和管理入口。

::: note warn 最常见的误区
「工作空间是 Agent 运行的地方」——不是。==执行永远在你连接的那台电脑上== （CLI + daemon + 运行时），工作空间只是看板和指挥入口。电脑关机，看板上看得到「离线」，但活不会自己往前走。
:::

**另见** [Agent](/wiki/agent/) · [daemon](/wiki/daemon/)
""",
    }),
    dict(_term("8", "request", "追踪式请求",
               "正文即问题、写给不记得背景的人、有编号可追踪的正式提问；人没答，流程就在等。"),
         **{
        "md": """
## 一句话

追踪式请求（request）是正式的提问：正文就是问题本身，写给完全不记得这段对话的人看，发出后有编号、能追踪；对方不答复，流程就在等。

## 一个比方

==需要签字的审批单== 。不是走廊里喊「哎你看这个行不行」，而是一张单子：背景、现状、问题、建议写得清清楚楚，交上去就进了流程， ++不批完不往下走++ 。

## 它在流程里的位置

两个入口：`chat create --request` 开一条新任务对话、第一条消息就是请求；`chat ask` 在当前对话里向某个人发追踪式问题。两者共用同一条规矩：==决策自成一体== （为什么问 + 最近情况 + 问题 + 建议），可带 2–4 个 `--options` 选项。写法和模板见 [用 chat ask 提追踪式问题](/howto/chat-ask/) 。

::: note warn 最常见的误区
「什么都用 request 问」——不对。request 是 ++稀缺资源++ ：它阻塞对方、撤不回、占注意力。下一步真正取决于这个决定时才用；小决定 Agent 自己定下并在汇报里说明假设，普通通知用 `chat send` 。
:::

**另见** [对话](/wiki/chat/) · [Agent](/wiki/agent/)
""",
    }),
]
