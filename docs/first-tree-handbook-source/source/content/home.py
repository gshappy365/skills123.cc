# -*- coding: utf-8 -*-
"""首页。正文里的卡片、流程、清单是 raw HTML 部件。"""

PAGES = [
    {
        "path": "",
        "kind": "home",
        "title": "First-Tree 入门教程",
        "desc": "让 Agent 带着团队上下文工作，并让每一次工作沉淀回团队记忆",
        "md": r"""
<p class="home-lead">First Tree 是一个开源工作空间，让 AI Agent 带着团队共享上下文工作，而不是每次都从零解释背景。本教程讲怎么从注册走到第一次派活，以及怎么把「团队记忆」真正用起来。</p>
<div class="home-cta"><a class="btn" href="/start/">进入新手入门</a><a class="btn btn--ghost" href="/guide/">直达完整教程</a></div>

<aside class="note note--info"><p>本站不是官方文档。命令与行为以 <a href="https://github.com/first-tree-ai/first-tree" target="_blank" rel="noopener">官方仓库</a> 为准；内容按 2026-11 的 first-tree 文档整理，界面细节可能随版本变化。</p></aside>

## 先说清楚三件事

它给你的是 ==一套团队共享的上下文层== ，不是又一个更聪明的模型；Agent 真正干活的还是你机器上已装的 coding agent（如 Claude Code、Codex），==First Tree 负责路由、上下文和审核== ；上下文要 ++由团队自己维护++ ——它不会替你总结出一份完美的团队记忆，但会让维护这件事留在工作流里。

## 你是不是也卡在这里

<ul class="pain">
<li><b>Agent 每次都从零开始</b><span>——背景留在某个人的终端、提示词或笔记里，换个人、换台机器就丢了。</span></li>
<li><b>Agent 反复重复旧决策</b><span>——它看不到团队记忆，同一个坑换个说法再踩一遍。</span></li>
<li><b>工作结束在对话里</b><span>——结论落在聊天记录、PR 或文档中，但从不回到共享上下文，下一个任务用不上。</span></li>
<li><b>人被拉进来时没有背景</b><span>——轮到你决策或审批，却要自己翻半天的聊天记录才知道发生了什么。</span></li>
</ul>

问题通常不在模型聪明程度，而在 ==上下文有没有跟着工作走== 。First Tree 解决的正是这件事。

## 和另外两条路比

|  | 直接用 coding agent | 只维护一堆提示词文档 | First Tree |
| --- | --- | --- | --- |
| 每个任务开始时有什么 | 只有你当场打的字 | 一份要人手动维护的说明 | 团队共同维护的 [[Context Tree\|团队记忆层：决策、归属、仓库、职责、约束和过往工作]] |
| 工作完成后留下什么 | 在聊天记录里翻 | 靠有人记得更新文档 | 有价值的产出可以写回团队上下文 |
| 换个人、换台机器 | 一切重来 | 文档可能没跟上 | 下一个任务读同一棵 Context Tree |
| 人什么时候被拉进来 | 你一直盯着 | 看你自己的纪律 | 只在决策、阻塞、审批、审核时 |
| 多个任务并行 | 开多个终端窗口 | — | 多个 Agent 各自推进，你只处理需要你的节点 |

## 一次协作怎么走

<div class="flow">
<div class="flow__step"><span class="flow__no">1</span><div><span class="flow__t">你说一句意图</span><span class="flow__d">「处理这个 issue」「把迁移方案整理成一页文档」</span></div></div>
<div class="flow__step"><span class="flow__no">2</span><div><span class="flow__t">Agent 读取团队上下文</span><span class="flow__d">先看 Context Tree 里相关的决策、归属和约束，不凭空猜</span></div></div>
<div class="flow__step"><span class="flow__no">3</span><div><span class="flow__t">Agent 在你的电脑上干活</span><span class="flow__d">由已装好的 coding agent 执行，过程在工作空间里可见</span></div></div>
<div class="flow__step"><span class="flow__no">4</span><div><span class="flow__t">人在关键节点审核</span><span class="flow__d">决策、阻塞、批准、审核时才需要你，其余时间可以并行别的活</span></div></div>
<div class="flow__step"><span class="flow__no">5</span><div><span class="flow__t">形成可沉淀的产出</span><span class="flow__d">结论、产物和依据留在对话里，而不是散落在各人的终端</span></div></div>
<div class="flow__step"><span class="flow__no">6</span><div><span class="flow__t">团队上下文更新</span><span class="flow__d">新决策写回 Context Tree，下一次任务从这里继续</span></div></div>
</div>

完整链路（含每一步出问题时是什么样子）在 [Context Tree：读与写](/guide/6-context-tree/) 。

## 新手只要三课

不会配环境也能顺着走完。每课都写了「做到这里，你应该看到」，不对也有地方查。

<div class="cards">
<a class="card card--accent" href="/start/1-what/"><span class="card__k">第 1 课 · 4 分钟</span><span class="card__t">它能帮你什么</span><span class="card__d">判断值不值得学：它把「Agent 每次从零开始」变成「带着团队记忆工作」，以及你要付出什么。</span><span class="card__go">进入 →</span></a>
<a class="card" href="/start/2-setup/"><span class="card__k">第 2 课 · 6 分钟</span><span class="card__t">装上它</span><span class="card__d">网页上点三步，电脑上一条命令，装完怎么确认真的连上了。</span><span class="card__go">进入 →</span></a>
<a class="card" href="/start/3-first-task/"><span class="card__k">第 3 课 · 9 分钟</span><span class="card__t">第一次派活</span><span class="card__d">创建第一个 Agent，用一段三段式的话给它派活，并知道该盯哪几样东西。</span><span class="card__go">进入 →</span></a>
</div>

## 两条路，自己选

<div class="cards cards--2">
<a class="card card--accent" href="/start/"><span class="card__k">只想先用起来</span><span class="card__t">新手入门 <small>从这里开始</small></span><span class="card__d">三课 20 分钟。只记一句话：<b>要什么结果 · 有什么背景 · 什么算做完</b> 。</span><span class="card__go">进入新手入门 →</span></a>
<a class="card" href="/guide/"><span class="card__k">要给团队落地</span><span class="card__t">完整教程</span><span class="card__d">九步：架构 → 环境 → 安装 → Agent → 工作空间 → Context Tree → 消息 → 观测 → 维护。</span><span class="card__go">进入完整教程 →</span></a>
</div>

## 适不适合你

<div class="fit">
<div class="fit__col fit__col--yes"><p class="fit__h">适合</p><ul>
<li>团队已经在用 Claude Code、Codex 这类 coding agent</li>
<li>痛点是「上下文不共享、工作不沉淀」，不是模型不够聪明</li>
<li>愿意让一台 macOS 或 Linux 电脑跑 Agent</li>
<li>接受上下文需要人维护、产出需要人审核</li>
<li>想自托管、把数据留在自己手里</li>
</ul></div>
<div class="fit__col fit__col--no"><p class="fit__h">先别用</p><ul>
<li>只是个人临时问答，没有「团队」可言</li>
<li>期待换一个更聪明的模型——它不换模型，只管上下文和流程</li>
<li>Agent 要跑在 Windows 电脑上（Agent 电脑目前要 macOS / Linux）</li>
<li>团队没人愿意花时间维护 Context Tree</li>
</ul></div>
</div>

拿不准就看 [适配自查清单](/reference/fit/) ，两分钟有结论。

## 站里有什么

<div class="cards">
<a class="card" href="/start/"><span class="card__k">4 页</span><span class="card__t">新手入门</span><span class="card__d">三课 20 分钟，不会写代码也能走完。</span><span class="card__go">进入 →</span></a>
<a class="card" href="/guide/"><span class="card__k">10 页</span><span class="card__t">完整教程</span><span class="card__d">九步，从架构到日常维护。</span><span class="card__go">进入 →</span></a>
<a class="card" href="/howto/"><span class="card__k">5 页</span><span class="card__t">How-to 实操</span><span class="card__d">一篇只讲一件事，每篇都带能照抄的一段话。</span><span class="card__go">进入 →</span></a>
<a class="card" href="/wiki/"><span class="card__k">9 页</span><span class="card__t">术语</span><span class="card__d">八个概念：一句话、一个比方、一个误区。</span><span class="card__go">进入 →</span></a>
<a class="card" href="/faq/"><span class="card__k">1 页</span><span class="card__t">常见问题</span><span class="card__d">费用、系统、Windows、会不会替代你现有的 agent。</span><span class="card__go">进入 →</span></a>
<a class="card" href="/reference/"><span class="card__k">4 页</span><span class="card__t">站点资料</span><span class="card__d">命令速查、适配自查清单、关于本站。</span><span class="card__go">进入 →</span></a>
</div>

## 现在就试一句话

装好之后，把下面这段发给你的 Agent。尖括号换成你自己的内容。

```prompt|发给 Agent 的第一段话
处理 <这个 GitHub issue>。

背景：先读 Context Tree 里关于 <这个模块> 的决策、归属和约束，有冲突就停下来问我。
要的结果：改完代码、跑过测试，在对话里汇报「改了什么 · 依据是什么 · 还有什么没做」。
做完后：把这次的新决定写回 Context Tree，一条就够。
```

更多场景在 [How-to 实操](/howto/) ，每个都能直接照抄。
""",
    },
]
