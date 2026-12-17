/**
 * Declarative 35-band visual deck for `/guides/founders-playbook/`.
 * Pure structured data adhering to the closed 7-archetype VisualSpec union;
 * heights and S/M/L tiers are derived at build time by `scripts/margin-bands.mjs`.
 */

/** @type {import("./margin-bands.mjs").MarginDeck} */
export const foundersPlaybookDeck = {
  id: "founders-playbook",
  lightOnly: true,
  bands: [
    {
      id: "cover-overview",
      startId: "cover",
      kicker: "GUIDE MAP",
      title: "AI 原生创业四阶段总览",
      caption: "核心约束从“能不能写出来”转向“验证与编排” · 预计精读 85 分钟",
      visual: {
        kind: "metric-strip",
        items: [
          { value: "4 阶段", label: "构想 · MVP · 发布 · 规模化", tone: "brand" },
          { value: "85 min", label: "79 节完整实战手册" },
        ],
        formula: "构想 → MVP → 发布 → 规模化",
      },
    },
    {
      id: "lifecycle-shift",
      startId: "ch-lifecycle",
      kicker: "PARADIGM SHIFT",
      title: "2026 创业剧本范式转移",
      caption: "阶段跃迁不再必然绑定扩招或新一轮融资",
      visual: {
        kind: "compare-split",
        left: {
          heading: "传统线性剧本",
          emphasis: "muted",
          points: [
            "验证想法 → 融资 → 招人 → 研发",
            "按季度推进基础验证与原型",
            "跨阶段必须扩充团队与技能栈",
            "工具平台整合学习曲线陡峭",
          ],
        },
        right: {
          heading: "2026 AI 原生剧本",
          emphasis: "brand",
          points: [
            "YC 创业公司 95% 代码由 AI 完成",
            "单人即可交付生产级代码与调研",
            "验证、建造与日常运营同步推进",
            "AI 充当底层技术与组织基础设施",
          ],
        },
        verdict: "AI 抹平技术门槛，把个人起跑线拉平",
      },
    },
    {
      id: "founder-orchestrator",
      startId: "ch-founder",
      kicker: "FOUNDER ROLE",
      title: "创业者角色跃迁：执行者 → 编排者",
      caption: "技术与非技术创始人的能力墙已被彻底推倒",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "洞察",
            title: "垂直行业一线直觉",
            detail: "发现传统技术创始人未曾注意到的真实痛点",
          },
          {
            step: "编排",
            title: "调度专精智能体系统",
            detail: "AI 助手读文件、跑命令、执行代码与在线调研",
            tool: "Claude",
          },
          {
            step: "跨界",
            title: "抹平技术与商业边界",
            detail: "非技术造生产软件 · 技术者写 GTM 与财务模型",
          },
        ],
        outcome: "精力上移至高维构思与系统编排",
      },
    },
    {
      id: "lean-ai-pillars",
      startId: "赋能精干初创团队的-ai-工具能力",
      kicker: "CORE CAPABILITIES",
      title: "赋能精干团队的三大 AI 支柱与编排舵手",
      caption: "威力不在单点工具，而在创始人对使用时机与顺序的编排",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "深度研究",
            metric: "全天候专家",
            title: "对话式智能与战略推演",
            detail: "竞品测算、Cap Table、PRD 与商业合同起草，加反向质疑与事前验尸推演",
          },
          {
            tag: "智能体编程",
            metric: "按天交付",
            title: "从想法到生产代码库",
            detail: "用大白话描述需求，直接指挥 AI 完成生成、测试、调试与架构重构",
          },
          {
            tag: "工作流自动化",
            metric: "Cowork",
            title: "卸下组织运转隐形税",
            detail: "打通项目管理、CRM 更新、周报汇总与文档同步，免去专人维护链路",
          },
          {
            tag: "统筹编排",
            metric: "以小博大",
            title: "时机与编排决定杠杆上限",
            detail: "先想透做什么与为何做，再把三大能力串成超人数上限的小团队引擎",
            accent: true,
          },
        ],
        summary: "研究搭档 × 施工主力 × 自动化运营层",
      },
    },
    {
      id: "idea-charter",
      startId: "ch-idea",
      kicker: "PHASE 01 · IDEA",
      title: "构想阶段：克制动手冲动，先答四问",
      caption: "把笼统观察转化为“谁、多频、何苦、如何凑合”的可检验假设",
      visual: {
        kind: "checklist-gate",
        gateName: "调研导向的构想验证",
        metricHighlight: "4 连问",
        criteria: [
          { label: "痛点真实且高频", signal: "具体到角色与发生频次，而非泛泛吐槽" },
          { label: "客群足以构成市场", signal: "明确谁承受痛点且愿意付出代价解决" },
          { label: "摸清现有替代解法", signal: "了解竞品怎么做，以及效果哪里不够好" },
          { label: "验证方案可行边界", signal: "明确管用方案的标准与自己能否做到" },
        ],
        antiSignal: "按住写第一行生产代码的冲动，先把问题说透",
      },
    },
    {
      id: "idea-exit-gate",
      startId: "构想阶段的通关标准",
      kicker: "EXIT GATE · 01",
      title: "构想通关：问题—方案匹配三问",
      visual: {
        kind: "checklist-gate",
        gateName: "Problem-Solution Fit",
        metricHighlight: "3/3 全是",
        criteria: [
          { label: "问题真实具体", signal: "说清谁遇到、频率与应对" },
          { label: "解决真问题", signal: "访谈浮现痛点，非预设" },
          { label: "信号足够开干", signal: "理性下注而非盲赌" },
        ],
      },
    },
    {
      id: "idea-challenges",
      startId: "构想阶段的核心挑战",
      kicker: "IDEA TRAPS",
      title: "构想期三大认知陷阱与解药",
      caption: "开发成本趋零后，最大风险是行动跑在认知前面",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "陷阱 01",
            metric: "42% 死因",
            title: "把“动手做”当成“做验证”",
            detail: "做出能跑的原型只带来心理安慰；原型只能作为用户对话试金石，真实对话才是证据",
          },
          {
            tag: "陷阱 02",
            title: "过早规模化",
            detail: "智能体编程即使在错前提下也热情建出全套代码库；认知判断必须跑在写代码前",
          },
          {
            tag: "陷阱 03",
            title: "丧失客观判断（确认偏误）",
            detail: "AI 顺从指令拼凑 TAM 与正面证据；掉转方向令 Claude 反向拷问并适时 Pivot",
            accent: true,
          },
        ],
        summary: "行动越快，越要守住“先证伪、再开干”的铁律",
      },
    },
    {
      id: "idea-claude-surfaces",
      startId: "claude-如何助力构想阶段的创业者",
      kicker: "SURFACE ROUTING",
      title: "Claude 三大产品界面分工矩阵",
      caption: "底层同一个 Claude，按工作空间选对界面事半功倍",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "Chat",
            metric: "零配置",
            title: "快速对话与思路碰撞",
            detail: "提炼备忘录结论、会前核验论断、理清 Slack 长串与头脑风暴",
          },
          {
            tag: "Cowork",
            metric: "多源交付",
            title: "跨文件调研与成品输出",
            detail: "整批访谈逐字稿归纳、竞品官网测绘、每周一自动汇总 KPI 周报",
          },
          {
            tag: "Code",
            metric: "Plan Mode",
            title: "直接读写代码库与上线",
            detail: "先制定方案再动手改代码、Git 集成与沙箱环境持续迭代",
            accent: true,
          },
        ],
        summary: "速问用 Chat · 多源调研用 Cowork · 写测上线用 Code",
      },
    },
    {
      id: "idea-stress-test",
      startId: "明确并压力测试问题假设",
      kicker: "HYPOTHESIS LAB",
      title: "假设具象化与反面证伪闭环",
      caption: "先用最硬的反驳意见捶打假设，再走进用户访谈",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "泛化观察 → 可检假设",
            detail: "精确到角色、频率、耗时与根因（如红线批注散落邮件）",
            tool: "Claude",
          },
          {
            step: "02",
            title: "对立面反向举证",
            detail: "挖出负面市场信号、前车之鉴、行为惯性与结构障碍",
          },
          {
            step: "03",
            title: "开放心态客户探索",
            detail: "带着反驳问题实证，而非寻找认同感",
          },
        ],
        outcome: "全周期通用：把 Claude 当成结构化的反向质疑者",
      },
    },
    {
      id: "idea-market-mapping",
      startId: "市场调研与竞争格局测绘",
      kicker: "MARKET INTEL",
      title: "四梯队竞品审视与三维市场测绘",
      caption: "市场测绘并非一锤子买卖，假设演进时需重新跑一遍",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "竞品对抗",
            title: "打破竞品忽视效应，梳理四梯队威胁",
            detail: "让 Claude 替直接/间接竞品、潜在收购方与跨界玩家做最有说服力的辩护",
          },
          {
            tag: "口碑挖掘",
            title: "零成本汇总竞品真实差评",
            detail: "用 Code/Cowork 提炼 G2、Capterra、Reddit 与 App Store 中的头号未解痛点",
          },
          {
            tag: "体量买方",
            title: "TAM / SAM / SOM 与买方角色图谱",
            detail: "判断扩张/整合/成熟阶段，分清谁掌握预算、谁影响决策",
          },
          {
            tag: "风向研判",
            title: "两年期三大外部趋势顺逆风",
            detail: "排查政策监管、技术演进与人口变化，并复盘类比市场成败",
            accent: true,
          },
        ],
        summary: "进入 MVP 与发布阶段后，每当假设变化都要重跑测绘",
      },
    },
    {
      id: "idea-interview-prep",
      startId: "规划与设计客户探索访谈",
      kicker: "DISCOVERY PREP",
      title: "客户探索前哨：找对人 × 问过去",
      caption: "按痛点距离排联系优先级；按角色定制提纲，追问实际经历",
      visual: {
        kind: "compare-split",
        left: {
          heading: "常见失真问法",
          emphasis: "muted",
          points: [
            "“如果有这产品你会用吗？”",
            "诱导性问题换来礼貌客套话",
            "一套提纲通吃财务经理与 CFO",
            "只攒名单却没按痛点距离排序",
          ],
        },
        right: {
          heading: "高信噪比访谈法",
          emphasis: "brand",
          points: [
            "“讲讲上次处理这事的经历？”",
            "预设含糊回答时的追问话术",
            "按具体职位/团队/社区分层触达",
            "由 Claude 审查提纲剔除噪音",
          ],
        },
        verdict: "真知取决于（1）问对问题（2）找对人问",
      },
    },
    {
      id: "idea-interview-ops",
      startId: "访谈后复盘分析",
      kicker: "INTERVIEW OPS",
      title: "每 5 场双清单复盘 × MCP 自动排期",
      caption: "联络协调交给 Cowork，创始人专注倾听与校准偏误",
      visual: {
        kind: "loop-diagram",
        centerLabel: "探索运营闭环",
        stages: [
          {
            label: "精准外联建库",
            detail: "Cowork 按目标画像整理联系人并批量起草个性化邮件",
          },
          {
            label: "MCP 自动排期",
            detail: "直连 Gmail 与 Google Calendar 协调时段并第 7 天自动跟进",
          },
          {
            label: "每 5 场双清单复盘",
            detail: "同步输出支持与挑战清单，揪出“只挑爱听结论”的解读盲点",
          },
        ],
        exitRule: "若支持清单远长于挑战清单，立刻反查自身解读偏误",
      },
    },
    {
      id: "idea-prototype",
      startId: "打磨最终的解决方案构想",
      kicker: "PROTOTYPE PIVOT",
      title: "三大前提校准 → 单核心交互原型",
      caption: "只做最小可交互样品给 5 位目标用户试用，决定继续或重来",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "校准",
            title: "找出设计最依赖的 3 个前提",
            detail: "核对当前方案解决的是真问题还是最初预设问题",
            tool: "Claude",
          },
          {
            step: "建造",
            title: "打造单核心交互轻量级原型",
            detail: "并非完整产品，只做足以摆到用户面前试用的核心交互",
            tool: "Code",
          },
          {
            step: "实测",
            title: "邀 5 位目标用户上手观察反应",
            detail: "面对触手可及样品的真实反应胜过一打空谈访谈",
          },
        ],
        outcome: "从“这东西值不值得做”迈向“第一步究竟该做什么”",
      },
    },
    {
      id: "mvp-charter",
      startId: "ch-mvp",
      kicker: "PHASE 02 · MVP",
      title: "MVP 阶段：双目标推进与 PMF 硬标准",
      caption: "围绕核心构想交付最小可用产品，并从第一天沉淀 CLAUDE.md",
      visual: {
        kind: "checklist-gate",
        gateName: "MVP 阶段核心目标与通关标准",
        metricHighlight: "PMF 实证",
        criteria: [
          { label: "聚焦交付最小可用方案", signal: "把已验证痛点转化为真实用户愿意上手的产品" },
          { label: "严控雪球式技术债", signal: "高速交付同时避免代码库跨会话结构散架" },
          { label: "持续沉淀 CLAUDE.md 上下文", signal: "写明规范与架构决策，防止新会话反复跑偏" },
          { label: "通关唯一硬标准：PMF", signal: "留存、付费营收或主动口碑裂变三者之一成立" },
        ],
      },
    },
    {
      id: "mvp-challenges",
      startId: "mvp-阶段的核心挑战",
      kicker: "MVP RISK MATRIX",
      title: "MVP 四大失控风险与反制",
      caption: "速度不再稀缺，稀缺的是判断力、克制范围与守住安全底线",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "智能体技术债",
            metric: "复利滚雪球",
            title: "缺规范导致模块无法拼合",
            detail: "未写明约束时 AI 每次新会话重猜底层假设；必须把规范与架构落盘给 AI 读取",
          },
          {
            tag: "虚假繁荣",
            metric: "W6 / W12",
            title: "误把上线热度当成真 PMF",
            detail: "熟人圈或 HN 流量峰值预测不了第 6/12 周留存，看外力退潮后的自然回访",
          },
          {
            tag: "范围失控",
            metric: "零摩擦蔓延",
            title: "下午就能做完导致摊大饼",
            detail: "立下书面范围定义写明刻意不做项，用真实用户需求证据把关新增功能",
          },
          {
            tag: "安全隐患",
            metric: "底线红线",
            title: "能跑通 ≠ 天生安全",
            detail: "漏洞在被利用前完全隐身；首位真实用户触达前必过一轮安全审查",
            accent: true,
          },
        ],
      },
    },
    {
      id: "mvp-guardrails",
      startId: "claude-如何助力-mvp-阶段的创业者",
      kicker: "PRE-BUILD GUARDRAILS",
      title: "动工前双护栏：CLAUDE.md + 范围红线",
      caption: "先钉死“怎么建”和“不做什么”，再打开 Claude Code 写第一行",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "架构定调",
            title: "先对齐 6 个月务实规模与取舍",
            detail: "打开 Code 前先用 Claude 敲定遵循的设计模式、避开依赖项与有意接受的权衡",
          },
          {
            tag: "持久化记忆",
            metric: "CLAUDE.md",
            title: "Agent SDK 自动读取的项目说明书",
            detail: "把架构原则存为 CLAUDE.md，成为每轮会话共同地基，防跨会话失忆",
          },
          {
            tag: "范围红线",
            title: "白纸黑字写明“刻意不做什么”",
            detail: "先钉死 MVP 边界，新功能必须出示足够规模的真实用户需求证据才能破例",
          },
          {
            tag: "灵感压测",
            title: "用 Claude 拷问每一个临时新点子",
            detail: "每次冒出酷炫念头先过压力测试，区分用户真信号与创始人一时兴起",
            accent: true,
          },
        ],
      },
    },
    {
      id: "mvp-session-loop",
      startId: "用-claude-code-打造你的-mvp",
      kicker: "SESSION DISCIPLINE",
      title: "每次会话三件套：防漂移 5 分钟保险",
      caption: "把每轮编码变成对既有决策的执行，而非临时塞入新念头",
      visual: {
        kind: "metric-strip",
        items: [
          { value: "双输入", label: "重温范围红线 + CLAUDE.md" },
          { value: "5 min", label: "会话末追加决策与新假设", tone: "brand" },
        ],
        formula: "入场对齐 → 专注施工 → 记账防漂移",
      },
    },
    {
      id: "mvp-security-gate",
      startId: "用户上手前-先过安全审查关",
      kicker: "SECURITY REVIEW",
      title: "上线前四维安全审查（硬性要求）",
      caption: "AI 初筛可揪出大量常见漏洞，高风险场景仍需配合专业审计",
      visual: {
        kind: "checklist-gate",
        gateName: "部署首位真实用户前必查",
        metricHighlight: "4 项硬门槛",
        criteria: [
          { label: "身份认证与会话管理", signal: "防范越权访问与会话劫持" },
          { label: "API 返回值数据泄露", signal: "剥离冗余与敏感字段暴露" },
          { label: "输入校验与注入攻击", signal: "边界拦截不可信参数与命令注入" },
          { label: "存在漏洞的第三方依赖", signal: "配合 Claude Code Security 全量扫描修复" },
        ],
      },
    },
    {
      id: "mvp-metrics-first",
      startId: "上线之前-先搭好数据度量体系",
      kicker: "METRICS BEFORE LAUNCH",
      title: "先定 D7 / D30 标尺，再接首位用户",
      visual: {
        kind: "checklist-gate",
        gateName: "上线前度量体系",
        metricHighlight: "D7 / D30",
        criteria: [
          { label: "预设激活与留存基准", signal: "定好 D7 / D30 目标，防上线后挑指标自欺" },
          { label: "列明专属假阳性信号", signal: "只注册不激活 / 有付费无留存，请 Claude 拆台" },
        ],
      },
    },
    {
      id: "mvp-feedback-loop",
      startId: "理顺用户探索与反馈的日常运转",
      kicker: "HUMAN IN THE LOOP",
      title: "Cowork 管分流 · 创始人辨真意",
      caption: "每周反馈综述先由人通读，再交给 Claude 补全遗漏线索",
      visual: {
        kind: "compare-split",
        left: {
          heading: "Cowork 自动化",
          emphasis: "muted",
          points: [
            "维护名单并按节奏触达排期",
            "Bug 与功能建议结构化分级",
            "每周自动汇总生成反馈综述",
          ],
        },
        right: {
          heading: "创始人保留判断",
          emphasis: "brand",
          points: [
            "辨别核心刚需 vs 锦上添花",
            "区分个案诉求 vs 整类人群共性",
            "判断缺功能 vs 新手引导梗阻",
          ],
        },
      },
    },
    {
      id: "mvp-pmf-pivot",
      startId: "为证据而迭代-而非为-做完整-而迭代",
      kicker: "PMF & PIVOT",
      title: "PMF 双试纸校验 × 三轮无进展转舵诊断",
      caption: "数据不支持最初方向并非失败，正是机制在砸重金前翻出真相",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "试纸 1",
            title: "肖恩·埃利斯测试 >= 40%",
            detail: "超四成活跃用户认为“以后不能用会非常失望”",
          },
          {
            step: "试纸 2",
            title: "费力度反转：人工硬推 → 产品自拉",
            detail: "不再靠补贴与人工催促，产品开始自发拉回用户留存",
          },
          {
            step: "诊断",
            title: "连续 3 个 Sprint 无进展启动复盘",
            detail: "将留存、反馈与原假设一起喂给 Claude 查细分客群与落差",
            tool: "Claude",
          },
          {
            step: "决策",
            title: "微调 · 战略转型 · 退回构想",
            detail: "调整受众、改写引导话术与卖点，或彻底重构方向",
          },
        ],
        outcome: "PMF 必须是在多个迭代周期反复成立的稳定规律",
      },
    },
    {
      id: "launch-charter",
      startId: "ch-launch",
      kicker: "PHASE 03 · LAUNCH",
      title: "发布阶段：证明生意可复制的三条通关线",
      caption: "MVP 证明产品值得存在；发布期证明生意值得做大且不卡在创始人",
      visual: {
        kind: "checklist-gate",
        gateName: "走出发布阶段三条件",
        metricHighlight: "CAC · LTV",
        criteria: [
          { label: "渠道驱动的可复制增长", signal: "算清 CAC、LTV 与回本周期，持续可预测拉新" },
          { label: "生产负载下稳如磐石", signal: "基建加固、安全与合规措施线上全量就位" },
          { label: "日常运营脱离创始人瓶颈", signal: "客服、分流、排期与指标汇报自动化流转" },
        ],
      },
    },
    {
      id: "launch-challenges",
      startId: "发布阶段的核心挑战",
      kicker: "LAUNCH BOTTLENECKS",
      title: "发布期四大组织与技术断点",
      caption: "拿到 PMF 后若组织跟不上，势头照样会在发布阶段崩盘",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "还债期",
            title: "MVP 捷径利滚利爆发",
            detail: "真实流量下架构软肋逐一露馅；需系统体检、定向重构并补足测试覆盖率",
          },
          {
            tag: "人肉墙",
            title: "创始人自己成了全局瓶颈",
            detail: "1 小时决策拖成一周、工单堆高；盘点手头事项区分自动化、授权与留己",
          },
          {
            tag: "合规雷",
            title: "真实数据与受监管行业门槛",
            detail: "涉客户数据与支付后合规条文即时生效；放量前完成系统审查与硬性整改",
          },
          {
            tag: "急扩张",
            title: "还没站稳就跨入陌生新市场",
            detail: "新变量淹没后台数据并冷落老用户基本盘；先吃透核心阵地再外溢",
            accent: true,
          },
        ],
      },
    },
    {
      id: "launch-flywheel",
      startId: "claude-如何助力发布阶段的创业者",
      kicker: "TRI-SURFACE FLYWHEEL",
      title: "三界面雪球协同：清债排序 × 注意力三分流",
      caption: "一端产出直接化作另两端输入，支撑超精干团队高杠杆运转",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "Code 体检",
            metric: "查脆弱点",
            title: "扫描架构隐患与测试缺口",
            detail: "揪出权宜之计与易复发模块，输出按优先级排列的技术债原始清单",
          },
          {
            tag: "Claude 分级",
            metric: "落盘记忆",
            title: "排定清债节奏并补全 CLAUDE.md",
            detail: "区分发布前必改、下轮 Sprint 或可留存债务，把脑中取舍写入项目说明书",
          },
          {
            tag: "Cowork 分流",
            metric: "三分法",
            title: "盘点运营负荷并搭起自动化流水线",
            detail: "把周期事务与审批拆为彻底自动化、他人接手与仅限创始人拍板三类",
            accent: true,
          },
        ],
        summary: "Code 打磨产品 · Cowork 运转公司 · Claude 沉淀组织经验",
      },
    },
    {
      id: "launch-compliance-pm",
      startId: "把安全与合规做成常态化的产品工作流",
      kicker: "CONTINUOUS OPS",
      title: "常态化合规门禁 × 轻量级 PM 流水线",
      caption: "把合规文档与周报嵌进日常周期，无人盯盘也能准点运转",
      visual: {
        kind: "compare-split",
        left: {
          heading: "合规内嵌开发流",
          emphasis: "brand",
          points: [
            "Code 对照 SOC 2 / GDPR / HIPAA 扫描",
            "排定安全整改路线图并配审计日志",
            "生成权限管控与企业采购审查清单",
            "合规文档随研发周期持续动态维护",
          ],
        },
        right: {
          heading: "轻量 PM 自动骨架",
          emphasis: "muted",
          points: [
            "Claude 定义 Sprint 节奏与极简规格模板",
            "Cowork 自动排期迭代会与分流 Bug 单",
            "直连数据源准点推送每周指标简报",
            "保持一线用户声音持续反哺决策",
          ],
        },
        verdict: "告别发布前临时突击，让安全与 PM 变成自转流水线",
      },
    },
    {
      id: "scale-charter",
      startId: "ch-scale",
      kicker: "PHASE 04 · SCALE",
      title: "规模化阶段：构筑三力护城河与三条退出路径",
      caption: "核心考验：若巨头今天照抄你的产品，用户还会留下来吗？",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "规模跃迁",
            metric: "千 → 百万级",
            title: "从紧贴直觉转向体系化企业治理",
            detail: "单市场迈向多市场；外部审计、财务内控、采购与分析师投来严苛审视",
          },
          {
            tag: "护城河三力",
            title: "专业积淀 × 工具集成 × 独有工作流",
            detail: "沿同一底层方向持续深耕，把领域深度与系统集成壁垒长进产品肌理",
          },
          {
            tag: "成熟分水岭",
            metric: "自我延续",
            title: "创始人退居幕后，公司仍稳健运转",
            detail: "对应三种终局形态：相当规模独立盈利、冲刺 IPO，或达成战略并购",
            accent: true,
          },
        ],
        summary: "增长经得起审计 · 护城河扛得住推敲 · 组织能自我延续",
      },
    },
    {
      id: "scale-challenges",
      startId: "规模化阶段的核心挑战",
      kicker: "SCALE TRANSITIONS",
      title: "规模化四大结构转型难关",
      caption: "重心从“代码库里面”全面移到“代码库之外的组织与市场底座”",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "放手交棒",
            title: "信任无人紧盯的自动化运营层",
            detail: "放太猛丢上下文，攥太紧成瓶颈；把隐性经验沉淀为可审计、可交接系统",
          },
          {
            tag: "技术运维",
            title: "从“好用”迈向“靠得住的基础设施”",
            detail: "多年期大单要求 SLA、完备文档与可靠性承诺，工程重心扩展到代码库外",
          },
          {
            tag: "组织底座",
            title: "无论几人都缺一不可的企业职能",
            detail: "招聘、薪酬、财务核算、合规监控、法务合同与客户支持必须全面齐备",
          },
          {
            tag: "GTM 天花板",
            title: "自然增长触顶后的市场破局",
            detail: "漏斗无创始人推就停滞时，需要脱离个人人脉与品牌叙事的增长机器",
            accent: true,
          },
        ],
      },
    },
    {
      id: "scale-delegation",
      startId: "claude-如何助力规模化阶段的创业者",
      kicker: "FOUNDER LEVERAGE",
      title: "“非你不可”清单 × 一周失联压力测试",
      caption: "把白名单之外的流程交给 Cowork 并修复停摆异常路径",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "白名单",
            title: "划定“非创始人不可”清单",
            detail: "产品叙事、董事会关系、关键企业大单与高层对话",
            tool: "Claude",
          },
          {
            step: "瓶颈图",
            title: "标注全量经手审批与工作流",
            detail: "清单外事项全部列入授权或 Cowork 自动化候选",
          },
          {
            step: "失联演习",
            title: "推演“创始人失联一周”故障点",
            detail: "停摆暴露交接模糊或升级不清，立即修复并升级自动化",
            tool: "Cowork",
          },
        ],
        outcome: "检验现有工作流能否跟着业务体量同步放量",
      },
    },
    {
      id: "scale-enterprise-infra",
      startId: "将技术运维升级为企业级基础设施",
      kicker: "ENTERPRISE OPS",
      title: "拿下多年期大单的铁三角底座",
      caption: "对照 3 家最难啃大单做差距分析，用精干团队撑起企业级 SLA",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "Claude",
            title: "书面基建与采购差距分析",
            detail: "起草产品文档、支持手册与量化 SLA，对照 3 家标杆客户采购清单排优先级",
          },
          {
            tag: "Code",
            title: "可观测性与可靠性加固",
            detail: "补齐日志、系统监控与应急响应工具，让 SLA 承诺有硬核工程底气",
          },
          {
            tag: "Cowork",
            title: "企业级客户成功日常运营",
            detail: "工单分发升级、迭代自动刷新文档、续约追踪与定期汇报闭环",
            accent: true,
          },
        ],
      },
    },
    {
      id: "scale-gtm-engine",
      startId: "打造一套真正的-gtm-引擎",
      kicker: "GTM ENGINE",
      title: "三层协同 GTM 引擎：策略 × 触达 × 演示",
      caption: "你在董事会开会时，交互式沙箱环境照样在后台异步签单",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "战略叙事",
            title: "Claude 翻译细分受众话语体系",
            detail: "市场细分、信息架构、销售手册与面向投资者/采购/华尔街的财务叙事",
          },
          {
            tag: "战术流水线",
            title: "Cowork 持续推转商业引擎",
            detail: "内容生产、外呼序列、分析师简报、公关节奏、CRM 清理与管道报表",
          },
          {
            tag: "异步签单",
            title: "Code 打造技术营销硬基建",
            detail: "交互式 Demo、集成文档、Sandbox Tenants 沙箱、API 手册与一页纸",
            accent: true,
          },
        ],
      },
    },
    {
      id: "scale-domain-context",
      startId: "把行业积淀与组织经验转化为-ai-上下文",
      kicker: "DOMAIN MOAT",
      title: "隐性诀窍 → Agent Skills × 边缘用例测试集",
      caption: "通用竞品必踩的每条行业边缘用例，都成为你护城河的精确地图",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "沉淀",
            title: "行业黑话与暗坑结构化入库",
            detail: "通过项目空间与长期记忆，把一线经验转为可检索上下文",
            tool: "Claude",
          },
          {
            step: "固化",
            title: "用 Agent Skills 固化标准例程",
            detail: "如商业租约审核或患者初诊分诊，每次分毫不差照章执行",
          },
          {
            step: "加护",
            title: "把边缘用例写入校验与专用测试",
            detail: "如 340B 药品折扣理赔与小众 MCP 对接，越积越抄不走",
            tool: "Code",
          },
        ],
        outcome: "测试集不断扩充 = 护城河的精确地图",
      },
    },
    {
      id: "scale-moat-flywheel",
      startId: "让沉淀的用户数据滚成难以逾越的优势",
      kicker: "COMPOUND MOATS",
      title: "双壁垒复利：行为指纹飞轮 × 工作流锁定",
      caption: "数据网络效应让对手抄不走，深度工作流锁定让客户离不开",
      visual: {
        kind: "compare-split",
        left: {
          heading: "壁垒 1 · 对手抄不走",
          emphasis: "brand",
          points: [
            "采纳与否决交互信号喂养路线图",
            "千人日积月累的“行为指纹”被时间锁死",
            "提炼 3 条高含金量模式驱动模型进化",
            "用一页纸数据飞轮护城河叙事武装营销",
            "花再多钱也买不到两年的时间复利",
          ],
        },
        right: {
          heading: "壁垒 2 · 客户离不开",
          emphasis: "brand",
          points: [
            "按集成深度为前十大核心客户画像",
            "原生打通数据管道、项目管理与业务栈",
            "开放 API、Webhook 与 SDK 支持二次开发",
            "客户提示词、培训与流程长进产品肌理",
            "换掉你 = 一场伤筋动骨的运营改造",
          ],
        },
        verdict: "数据不可复制 × 极高迁移成本 = 难以逾越的双重护城河",
      },
    },
    {
      id: "rules-convergence",
      startId: "ch-rules",
      kicker: "NEW RULES",
      title: "使命不变 · 瓶颈从“造”转向“选”",
      caption: "季度周期压缩至数周，胜负手在于你选择去造什么",
      visual: {
        kind: "metric-strip",
        items: [
          { value: "数月 → 几下午", label: "需求验证周期压缩" },
          { value: "瓶颈转移", label: "从“能造什么”到“选造什么”", tone: "brand" },
        ],
        formula: "真问题 × 智能体交付 × 护城河判断",
      },
    },
    {
      id: "resources-build",
      startId: "延伸资源",
      kicker: "DEVELOPER STACK",
      title: "与 Claude 共建产品 7 项核心指南地图",
      caption: "覆盖智能体架构、CLAUDE.md 配置、多会话并行与 Cowork 部署",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "架构与上手",
            title: "智能体架构 & Claude Code 官方文档",
            detail: "《为初创公司构建 AI 智能体》· Code 工作原理概览 · 按场景检索的实战教程库",
          },
          {
            tag: "工程闭环",
            title: "最佳实践 & 《使用 CLAUDE.md 文件》",
            detail: "上下文管理、权限配置、任务规划与验证闭环（MVP 阶段必读）",
          },
          {
            tag: "高阶与组织",
            title: "Code 高阶秘籍 & Cowork 入门指南",
            detail: "多会话并行与自动验证套路 · 启用技能与组织插件覆盖全团队",
            accent: true,
          },
        ],
      },
    },
    {
      id: "resources-cases",
      startId: "创业者实战案例",
      kicker: "FIELD PROOF & PROGRAMS",
      title: "10 家 AI 原生公司行业图谱与生态扶持",
      caption: "跨开发、医疗、安全、法务、采购与公益的真实杠杆，附创业额度与社区入口",
      visual: {
        kind: "case-atlas",
        clusters: [
          {
            sector: "软件开发与运营",
            items: [
              { name: "YC 三家 (F24–S25)", proof: "HumanLayer / Ambral / Vulcan 用 Code 加速上线" },
              { name: "Anything", proof: "赋能 150 万名零代码用户把想法变成可售软件" },
              { name: "Airtree", proof: "Cowork 串联 10+ 工具，一人建技能全司复用" },
            ],
          },
          {
            sector: "医疗合规与企业安全",
            items: [
              { name: "Carta Healthcare", proof: "年处理 22,000 例手术，数据提取耗时缩短 66%" },
              { name: "Zingage", proof: "7×24 居家护理调度，跨 EMR 协同严守 PHI 隐私" },
              { name: "Cogent", proof: "漏洞排查、定级到修复落地的全自动化安全闭环" },
            ],
          },
          {
            sector: "法务 / 采购 / 公益",
            items: [
              { name: "GC AI & Wordsmith", proof: "法务实务团队打造的企业合同审阅与核查引擎" },
              { name: "Duvo", proof: "跨 ERP 采购供应链智能体，Zero Data Retention 运行" },
              { name: "Kindora", proof: "非营利高管自研资助方匹配平台 + MCP 连接器" },
            ],
          },
        ],
        programs: [
          "Anthropic 创业扶持计划：合作 VC 关联初创享免费 API 额度、最高速率上限与闭门工作坊",
          "Claude 开发者社区 & 实时学习峰会 / 线上研讨会",
        ],
      },
    },
  ],
};
