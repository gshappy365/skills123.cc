# -*- coding: utf-8 -*-
"""How-to 实操：栏目首页 + 四篇。"""

PAGES = [
    {
        "path": "howto",
        "kind": "section-index",
        "section": "howto",
        "title": "How-to 实操",
        "desc": "一篇只讲一件事，每篇都带能照抄的一段话",
        "tldr": "带着具体任务来，抄一段就走。",
        "md": """
每篇解决一个具体问题，开头给能直接照抄的命令或话术，结尾给核对点。

<ol class="dir">
<li><span class="dir__no">1</span><span><a class="dir__t" href="/howto/gh-repo/">把 GitHub 仓库接进来</a><span class="dir__d">让 Agent 直接读你的仓库干活，PR 和 CI 回到工作空间。</span></span></li>
<li><span class="dir__no">2</span><span><a class="dir__t" href="/howto/mcp/">给 Agent 加一台 MCP 服务器</a><span class="dir__d">一条命令挂载，改前先 dry-run。</span></span></li>
<li><span class="dir__no">3</span><span><a class="dir__t" href="/howto/chat-ask/">用 chat ask 向人提一个追踪式问题</a><span class="dir__d">写给不记得对话背景的人看，带选项、带建议。</span></span></li>
<li><span class="dir__no">4</span><span><a class="dir__t" href="/howto/daemon-trouble/">daemon 起不来</a><span class="dir__d">从 status 到 doctor 到 probe 的完整排查链。</span></span></li>
</ol>

没找到你要的？先看 [常见问题](/faq/) ，再看官方仓库的 [docs/troubleshooting](https://github.com/first-tree-ai/first-tree/blob/main/docs/troubleshooting) 。
""",
    },
    {
        "path": "howto/gh-repo",
        "section": "howto",
        "num": "",
        "nav": "把 GitHub 仓库接进来",
        "title": "把 GitHub 仓库接进来",
        "eyebrow": "How-to",
        "minutes": 4,
        "desc": "让 Agent 直接读你的仓库干活，PR 和 CI 状态回到工作空间。",
        "tldr": "派活时给仓库地址就能读；要把 PR、CI 拉回工作空间，去设置里连接 GitHub。",
        "md": """
## 什么时候需要做这件事

想让 Agent 读一个仓库、改代码、开 PR，而不是每次都把文件贴进对话框。

## 做法一：派活时直接给地址（零配置）

Agent 读代码和历史 ==不需要任何 forge 配置== ——文件系统和 `git` 就够了。对话里直接写：

```prompt|派活话术
处理 <这个仓库> 的 <任务>：仓库在 <GitHub/GitLab 地址或本地路径>。
先读 Context Tree 里关于 <这个模块> 的决策和约束，再动手。
```

本地项目就给本地路径；远端仓库给 URL。读完干活，汇报在对话里。

## 做法二：把仓库固定到 Agent（长期）

```bash|把仓库加进 Agent 配置
first-tree agent config add-repo <agent> <url> --ref <分支>
first-tree agent config add-repo <agent> <url> --path <本地路径>   # 本地仓库
```

## 做法三：连接 GitHub（PR / CI 回到工作空间）

1.  网页 **Settings** → 连接 GitHub。
2.  可选：装 **First Tree GitHub App**（GitLab 则由管理员配 Webhook）——评审、合并、CI 状态会实时推进对话。
3.  真正的 forge 动作（建 PR、评论 issue、读 checks）用 Agent 电脑上的 `gh` / `glab` 命令行——没装的话 ++只有这些步骤做不了++ ，读代码不受影响。

## 核对

*   派一条「读 <仓库> 的 README 并总结」——能总结出来，读通了。
*   连接 GitHub 后，对话里提 issue 能关联到实体。
*   Agent 开 PR 后，工作空间里能看到这个 PR。
""",
    },
    {
        "path": "howto/mcp",
        "section": "howto",
        "num": "",
        "nav": "给 Agent 加 MCP 服务器",
        "title": "给 Agent 加 MCP 服务器",
        "eyebrow": "How-to",
        "minutes": 4,
        "desc": "一条命令给 Agent 挂一台 MCP 服务器，改前先 dry-run。",
        "tldr": "first-tree agent config add-mcp，stdio 用 --command，远程用 --url；改完 probe。",
        "md": """
## 命令

```bash|挂载 MCP 服务器
# stdio：本地进程
first-tree agent config add-mcp <agent> --name <id> --transport stdio \
  --command <可执行文件> --args <参数1> <参数2>

# 远程：HTTP 端点
first-tree agent config add-mcp <agent> --name <id> --transport http --url <端点>

# 看配置与试算
first-tree agent config show <agent>
```

## 为什么先 dry-run

`agent config` 的改动都支持先试算：把变更写成 JSON，`first-tree agent config dry-run <agent> -f patch.json` 出 diff，确认再真改。批量改配置时 ++一律先 dry-run++ 。

## 核对

*   `agent config show <agent>` 里 MCP 服务器已列出。
*   对话里让 Agent 调一次新工具，能返回结果。
*   不想要了：重跑对应 set/dry-run 流程移除，别直接改本地文件。

::: note tip 敏感的环境变量
MCP 服务器要密钥时，用 `agent config set-env <agent> KEY=VALUE --sensitive` 并配 `--value-stdin` 送值，密钥不进 shell 历史和进程列表。
:::
""",
    },
    {
        "path": "howto/chat-ask",
        "section": "howto",
        "num": "",
        "nav": "用 chat ask 提追踪式问题",
        "title": "用 chat ask 提追踪式问题",
        "eyebrow": "How-to",
        "minutes": 4,
        "desc": "向人提一个会阻塞、可追踪的问题：写给不记得对话背景的人看。",
        "tldr": "正文四段：为什么问 · 最近情况 · 唯一的问题 · 你的建议；选择题用 --options。",
        "md": """
## 能照抄的模板

```bash|chat ask 模板（改尖括号）
cat <<'EOF' | first-tree chat ask <人名>
## 为什么问这个
<背景：这个决定为什么必须由人来做>
## 最近的情况
<两三句：最近发生了什么，对方需要知道的>
## 问题
<唯一的一个问题>
## 我的建议
<你的建议和理由，一两句>
EOF
```

加选择题：

```bash
cat <<'EOF' | first-tree chat ask <人名> --options \
  '[{"label":"上线","description":"<后果一句话>"},{"label":"再等","description":"<后果一句话>"}]'
<同上四段正文>
EOF
```

允许多选用 `--multi-select`。

## 三条规矩

*   **一个 ask 一个问题。** ask 是全新的一层提问，没有线程也没有撤回，==别拿它追问、别拿它闲聊== 。
*   **正文自成一体。** 读的人不记得任何上下文——缩写展开、选项写出具体后果。
*   **小事别用 ask。** 普通的小决定 Agent 自己定下并在汇报里说明假设；只有 ++下一步取决于这个决定++ 时才 ask。发给人的普通通知用 `chat send` ，不阻塞、不追红点。

## 核对

*   网页里这条问题出现红点标记。
*   对方在网页上作答后，Agent 继续往下走。
*   想了想发现不该问——撤不回，下次记得先想清楚。
""",
    },
    {
        "path": "howto/daemon-trouble",
        "section": "howto",
        "num": "",
        "nav": "daemon 起不来",
        "title": "daemon 起不来",
        "eyebrow": "How-to",
        "minutes": 5,
        "desc": "从 status 到 doctor 到 probe 的完整排查链，外加几条常见根因。",
        "tldr": "status 定层 → doctor 定项 → 按建议修；重装凭证别先 purge。",
        "md": """
## 排查链

```bash|按顺序跑
first-tree status          # 哪一层红：CLI / daemon / 服务器 / auth
first-tree doctor          # 红的那层展开，看它建议什么
first-tree daemon probe    # 强制重新探测能力并上报
first-tree upgrade --check # 版本问题？服务端可能推荐了新版本
```

doctor 是 ==只读的== ：它报告 daemon、服务器连通、WebSocket、已配置 Agent 的逐项状态，并给出下一步，不会自己修。

## 常见根因

| 现象 | 先查什么 |
| --- | --- |
| status 里 daemon 不在线 | 电脑是否休眠；`daemon` 命名空间看生命周期 |
| 服务器不可达 | 网络与代理；自托管查 `FIRST_TREE_SERVER_URL` |
| auth 红 | 登录是否过期；重新 `first-tree login <新码>` |
| 新装的运行时没被识别 | `first-tree daemon probe` 强制重探测 |
| doctor 说有 stale aliases | `first-tree agent prune --dry-run` 先看再清 |

## 三条别踩

*   **别一上来就 purge。** `logout --purge` 和 `computer reset` 是破坏性命令，凭证问题优先 ++重新 login++ 解决。
*   **连接码不要重试。** 过期或用过的码直接换新的，重试只会浪费时间。
*   **别在源码目录里跑 upgrade。** 会被拒绝——这是保护，不是 bug；开发版升级走 dev-install 脚本。

## 核对

*   `status` 五项全绿。
*   网页上这台电脑显示在线。
*   还不行：官方 [docs/troubleshooting](https://github.com/first-tree-ai/first-tree/blob/main/docs/troubleshooting) 按环境查。
""",
    },
]
