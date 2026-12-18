export const aiNativeSdlcDeck = {
  id: "ai-native-sdlc-playbook",
  lightOnly: true,
  requireProseHash: true,
  bands: [
    {
      id: "coding-not-bottleneck",
      proseHash: "4a086f60e237",
      startId: "sd-c1",
      kicker: "BOTTLENECK SHIFT",
      title: "编码骤缩至数小时后浮现的三大现实",
      caption: "智能体编程压缩了构建耗时，上下游人工环节成为新瓶颈，整套 SDLC 需同步重塑",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "瓶颈转移",
            title: "上下游人工环节拖慢整体节奏",
            detail: "规划、评审/测试与部署仍停留在人工速度，耗时纹丝不动",
          },
          {
            tag: "管控脱节",
            title: "逐行人工审查跟不上智能体 diff",
            detail: "大部分代码变更由智能体生成时，传统人工审查模式难以为继",
          },
          {
            tag: "治理成本",
            title: "例外流程仍卡在周/月度评审会",
            detail: "审批与委员会节奏跟不上研发速度，导致治理成本水涨船高",
          },
          {
            tag: "安全两难",
            title: "安全与合规检查必须同步提速",
            detail: "按人类产出配置的安全团队面临队列积压或走过场风险，受监管企业两者皆不可接受",
            accent: true,
          },
        ],
        summary: "围绕智能体化的 AI 重构六阶段流程，同时牢牢守住“人类在环”底线",
      },
    },
    {
      id: "toc-and-companion",
      proseHash: "d8677ba59239",
      startId: "目录",
      kicker: "COMPANION GUIDES",
      title: "九章目录总览 × 双手册分工配合",
      caption: "本手册拆解六阶段流程落位，配套安全指南划清智能体就位后的权限红线",
      visual: {
        kind: "compare-split",
        left: {
          heading: "本实战手册",
          emphasis: "brand",
          points: [
            "覆盖规划、设计、构建、测试、部署与维护",
            "围绕智能体重新设计软件开发全流程",
            "明确智能体在研发周期中的落位",
          ],
        },
        right: {
          heading: "《企业级编程智能体安全指南》",
          emphasis: "muted",
          points: [
            "聚焦支撑体系的底层安全管控",
            "列出对 AI 供应商的要求与智能体特有风险",
            "说明如何通过多层防线约束权限红线",
          ],
        },
        verdict: "读本手册定流程落位，读安全指南划权限红线",
      },
    },
    {
      id: "ai-native-sdlc-shift",
      proseHash: "4105699dba7e",
      startId: "什么是-ai-原生软件开发生命周期",
      kicker: "PARADIGM SHIFT",
      title: "传统 SDLC 与 AI 原生 SDLC 两极对比",
      caption: "每阶段以提交产物收尾、供下一阶段直接读取，串联成完整审计轨迹",
      visual: {
        kind: "compare-split",
        left: {
          heading: "传统 SDLC（单向手工交接）",
          emphasis: "muted",
          points: [
            "规划：委员会多轮研讨会与手工撰写",
            "设计：分析师写规格、设计师再拆解",
            "构建：测试与代码手写，文档后期补写",
            "测试：在阶段边界设关卡式 QA",
            "部署：人工逐行审查，治理靠评审周期",
            "维护：靠人工紧盯线上环境排查故障",
          ],
        },
        right: {
          heading: "AI 原生 SDLC（闭环产物接力）",
          emphasis: "brand",
          points: [
            "规划：Claude 从一手来源沉淀 intent.md",
            "设计：单次协作会话完成，受技能指引并入 Git",
            "构建：AI 生成代码测试，维护 CLAUDE.md 与技能",
            "测试：持续评估贯穿整个实现过程",
            "部署：多层智能体审查，人工聚焦关键代码，钩子把关",
            "维护：智能体监控越界异常，诊断并生成新 intent.md",
          ],
        },
        verdict: "已提交产物（intent.md → spec.md → plan.md → 变更差异与 PR → 线上事件记录）留痕，审慎决策责任仍归人类",
      },
    },
    {
      id: "playbooks-overview",
      proseHash: "12f610056898",
      startId: "sd-c2",
      kicker: "MODULAR PLAYBOOKS",
      title: "六阶段模块化打法与产物触发闭环",
      caption: "可按需从无前置依赖的陶土色卡片打法起步，每项打法拆解五维度",
      visual: {
        kind: "loop-diagram",
        centerLabel: "获批产物触发下阶段",
        stages: [
          {
            label: "intent.md → 需求与设计",
            detail: "经批准的 intent.md 触发需求与设计环节",
          },
          {
            label: "spec.md → 规划模式",
            detail: "获批的 spec.md 触发规划模式（Plan Mode），合并 PR 触发自动化流水线",
          },
          {
            label: "控制带越界 → 新 intent.md",
            detail: "线上指标突破正常区间后自动写就下一份 intent.md，人类聚焦关键关卡疑点",
          },
        ],
        exitRule: "起步可手动触发，最终演化为获批产物自动推开下一道关卡",
      },
    },
    {
      id: "plan-intent-md",
      proseHash: "6a7bd8c9b42c",
      startId: "sd-s1",
      kicker: "STAGE 01 · PLAN",
      title: "将想法沉淀为受版本控制的 intent.md",
      caption: "无前置条件；产品负责人把关合并或关闭，Git 历史天然留存合规审计轨迹",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "发起人用自己的话与 Claude 头脑风暴",
            detail: "说清痛点、影响人群、理想状态与范围外事项，由 Claude 追问补齐边界与约束",
            tool: "Claude",
          },
          {
            step: "02",
            title: "按组织模板整理为原型规格 intent.md",
            detail: "涵盖背景问题、预期成果、受影响用户与系统、约束条件及待定问题，模板可封装为技能",
          },
          {
            step: "03",
            title: "发起人核对后提交至共享意图存放库",
            detail: "业务同事无需操作 Git，经连接器由 Claude 在 claude.ai 或 Cowork 代为提交",
          },
          {
            step: "04",
            title: "产品负责人接手评审拍板进入阶段二",
            detail: "事件触发或智能体自动起草的 intent.md 须在正式提交前由产品负责人审阅修订，最终经合并或关闭评审流转",
          },
        ],
        outcome: "先行看首次对话到提交耗时（周级缩至小时级）；滞后看意图存活率与 spec.md 后修订次数",
      },
    },
    {
      id: "design-spec-md",
      proseHash: "b4e0e53562c8",
      startId: "sd-s2",
      kicker: "STAGE 02 · DESIGN",
      title: "需求分析与方案设计压缩进单次协作会话",
      caption: "前置需 intent.md 与品牌/安全/合规/UX 技能；产品负责人无需工程编码背景即可推进",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "加载组织技能并附上获批 intent.md",
            detail: "初期手动提示，跑顺后沉淀为斜杠命令或由合并 intent.md 自动触发生成 spec.md 的 PR",
            tool: "Claude",
          },
          {
            step: "02",
            title: "同步起草规格说明并主动标出风险点",
            detail: "生效政策在起草当下落地；前端还可在 Claude Design（测试版）生成交互原型后导出",
          },
          {
            step: "03",
            title: "产品负责人逐项敲定政策冲突与疑点",
            detail: "对照原构想核验待定问题，在移交研发前与对应政策负责人敲定解法",
          },
          {
            step: "04",
            title: "spec.md 与 intent.md 一并入库放行",
            detail: "规格、提示词与技能版本留痕 Git；高风险变更先征询技术负责人，获批触发规划模式",
          },
        ],
        outcome: "先行看 intent.md 到 spec.md 耗时；滞后看首次提交 plan.md 后的 spec.md 返工次数",
      },
    },
    {
      id: "build-plan-mode",
      proseHash: "b90539162622",
      startId: "sd-s3",
      kicker: "STAGE 03 · PLAN MODE",
      title: "规划模式为默认起点：计划未批绝不动手",
      caption: "规划模式下 Claude 只读不改，将设计评审前移到写第一行代码之前",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "只读模式下基于 spec.md 拟定实施计划",
            detail: "写明涉及改动的文件、工作先后顺序及测试验证方案，有 CLAUDE.md 时效果更佳",
            tool: "Code",
          },
          {
            step: "02",
            title: "围绕破坏范围、最高风险与备选方案拷问",
            detail: "反复打磨直至未参与对话的工程师单看计划也能照单实现",
          },
          {
            step: "03",
            title: "常规由工程师批准、高风险经技术负责人或架构师审批后提交 plan.md",
            detail: "plan.md 纳入审计轨迹，供部署阶段 PR 审查拿最终变更差异逐项比对",
          },
          {
            step: "04",
            title: "放手执行并在偏离时同提交更新 plan.md",
            detail: "可配钩子强制保障代码与计划同步，避免实现与文档脱节",
          },
        ],
        outcome: "先行看首轮合并占比与计划到合并耗时；滞后看平均返工轮次及变更差异与 plan.md 一致率",
      },
    },
    {
      id: "build-auto-mode",
      proseHash: "d51ec5cadc7c",
      startId: "在自动模式下运行-claude-code",
      kicker: "AUTO MODE",
      title: "自动模式：四类护栏成熟后转入长周期自主作业",
      visual: {
        kind: "compare-split",
        left: {
          heading: "四类成熟护栏与适用区域",
          emphasis: "muted",
          points: [
            "调优过的 CLAUDE.md 与编码政策的技能",
            "自动拦截危险操作的钩子",
            "可供 Claude 自行运行的测试套件",
            "尤适 spec.md 边界清晰、影响范围有限且有测试区域",
          ],
        },
        right: {
          heading: "自动接受（Auto-accept）效果",
          emphasis: "brand",
          points: [
            "计划批准后连续应用改动，不再逐次弹窗请示",
            "常规开发任务顺理成章转为默认自动接受",
            "人不再逐条紧盯，转为集中审阅完整产物",
            "结合 Git worktree 实现多线并行开发",
          ],
        },
        verdict: "护栏成熟后放手长周期自主作业，为跑通阶段六：维护闭环奠定基石",
      },
    },
    {
      id: "build-legacy-sot",
      proseHash: "8e7557f88438",
      startId: "遗留系统与单一事实来源",
      kicker: "SOURCE OF TRUTH",
      title: "遗留系统与 Markdown 并存的三种配置",
      caption: "顺着 Jira、ServiceNow、Figma 等受审计认可的既有体系嵌入，而非推倒重来",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "方案 01",
            title: "以代码仓库作为单一事实来源",
            detail: "Markdown 产物为权威记录，遗留系统直接引用代码提交中的对应文件，时间戳权威统一",
          },
          {
            tag: "方案 02",
            title: "以遗留系统作为单一事实来源",
            detail: "Jira、ServiceNow 或需求工具存权威记录，Markdown 作工作副本，会话内经 MCP 写回原系统",
          },
          {
            tag: "方案 03",
            title: "以双向关联作为最低底线",
            detail: "产物标原系统记录 ID，遗留记录附 Markdown 的 commit SHA，适合转型起步阶段",
            accent: true,
          },
        ],
        summary: "不同类别产物可按需分选方案，只要建立关联或明确单一权威方即可和平共存",
      },
    },
    {
      id: "build-claude-md",
      proseHash: "e4964c80465c",
      startId: "claude-md",
      kicker: "REPO MEMORY",
      title: "CLAUDE.md：全员共维的一页入职手册",
      caption: "无前置条件；存放于仓库根目录受 Git 审查，随 PR 由代码负责人把关",
      visual: {
        kind: "checklist-gate",
        gateName: "CLAUDE.md 编写与维护要点",
        metricHighlight: "限一页内",
        criteria: [
          { label: "运行 /init 生成初版后做减法", signal: "只留新人第一天必用的构建、测试、lint 命令与关键约定" },
          { label: "同一错误犯两次即写入规则", signal: "把 Claude 反复踩的坑沉淀为团队持久约定" },
          { label: "严格控制篇幅在一页以内", signal: "每次开启会话都会通读全文，避免过时内容挤占上下文" },
          { label: "像代码一样纳入 Git 评审与审计", signal: "追踪重复犯错频率（先行）与新人合并首个 PR 耗时（滞后）" },
        ],
      },
    },
    {
      id: "build-skills",
      proseHash: "488990138ee2",
      startId: "将组织经验沉淀为技能",
      kicker: "ORG SKILLS",
      title: "把需一贯执行的组织规范编码为技能",
      caption: "经验法则：需一贯执行的组织级知识与规范写技能，原本属于 CLAUDE.md 或单次提示词的局部内容不必做成技能",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "选定有权威文档与责任人的规范",
            detail: "挑出安全标准、API 设计规范或品牌准则等落地参差不齐的团队制度",
          },
          {
            step: "02",
            title: "写成含 frontmatter 与步骤的 SKILL.md",
            detail: "工程师对照权威文档借 Claude 编写，声明何时触发与具体执行步骤",
            tool: "Claude",
          },
          {
            step: "03",
            title: "放在 .claude/skills/ 随代码分发，或经插件全组织推送",
            detail: "用不同措辞测试触发准确性，政策更新经责任人签批后下轮会话自动用上新版",
          },
          {
            step: "04",
            title: "硬性红线必须配钩子或 PR 复核托底",
            detail: "技能属建议性软约束让违规变罕见，钩子让违规几乎不可能发生",
          },
        ],
        outcome: "先行看政策获批到技能合入耗时；滞后看 PR 审查援引该政策的违规数趋近于零",
      },
    },
    {
      id: "build-hooks-guardrails",
      proseHash: "97234db2614e",
      startId: "用钩子筑起构建期护栏",
      kicker: "BUILD HOOKS",
      title: "构建期钩子：轻量即时的确定性防线",
      visual: {
        kind: "checklist-gate",
        gateName: "单文件快速执行的构建期护栏",
        metricHighlight: "3 类防线",
        criteria: [
          { label: "拦截受保护路径修改", signal: "保护自动生成类文件或已冻结旧代码包" },
          { label: "每次编辑后自动格式化与检查", signal: "防止代码风格偏差越积越多" },
          { label: "严防密钥与凭证混入变更差异", signal: "重型测试留提交/PR，人工审批钩子归部署阶段" },
        ],
      },
    },
    {
      id: "build-parallel-subagents",
      proseHash: "c6c5b591fb9d",
      startId: "并行会话与子智能体",
      kicker: "ORCHESTRATION",
      title: "并行会话扩并发 × 子智能体护上下文",
      caption: "起步同时开 2–3 个会话为宜，真正上限取决于工程师能扎实审查的工作流数量",
      visual: {
        kind: "compare-split",
        left: {
          heading: "并行会话（Git worktree）",
          emphasis: "brand",
          points: [
            "多开完整 Claude Code 实例，各自独立分支副本",
            "按计划拆解互不碰触同一批文件的独立任务",
            "终端用 claude --worktree 彻底隔离文件修改",
            "仓库钩子与权限配置对全部会话统一留痕生效",
          ],
        },
        right: {
          heading: "子智能体（.claude/agents/）",
          emphasis: "muted",
          points: [
            "运行在单会话内部，拥有独立上下文与受限工具",
            "承接高频重复活儿，避免撑爆主会话上下文",
            "如代码精简助手、验证助手（只查不改）与调研助手",
            "Markdown 定义提交 Git，全团队共享复用",
          ],
        },
        verdict: "先行看 OpenTelemetry 并发数与主动调度占比；滞后看每周合并变更数与 PR 返工率",
      },
    },
    {
      id: "test-feedback-loop",
      proseHash: "94695dacc316",
      startId: "sd-s4",
      kicker: "STAGE 04 · VERIFY LOOP",
      title: "给 Claude 配上自主验证反馈闭环",
      caption: "无前置条件；验证子智能体用于完工后独立复核，反馈闭环贯穿整个任务过程",
      visual: {
        kind: "loop-diagram",
        centerLabel: "自查自纠直到全绿",
        stages: [
          {
            label: "封装单入口命令与量化目标",
            detail: "如 make test / npm test（失败返非零码），写进 CLAUDE.md 并附通过样例",
          },
          {
            label: "缺陷先写失败测试 + UI 视觉比对",
            detail: "先提交复现失败测试再修复业务代码；UI 借 MCP 浏览器/截图对照设计稿循环微调",
          },
          {
            label: "工具链原样证据 + 钩子防改测试",
            detail: "完工必贴真实测试输出并经 OpenTelemetry 与 PR 检查留证，钩子禁止修缺陷时改测试",
          },
        ],
        exitRule: "先行看 CI 首次通过率；滞后看单个 PR 平均审查耗时与变更失败率",
      },
    },
    {
      id: "test-continuous-evals",
      proseHash: "d2d584d63a66",
      startId: "在-ci-中运行持续评估",
      kicker: "CONTINUOUS EVALS",
      title: "CI 持续评估：让智能体配置接受回归测试",
      caption: "前置需 CLAUDE.md 与反馈闭环；评估集是活套件，随模型演进和线上问题持续扩充",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "收集 20–50 个团队近期真实任务",
            detail: "由平台工程师整理输入提示词、预期结果与测试/规范/政策合格标准",
          },
          {
            step: "02",
            title: "接入 CI 定时运行并在改配置时自动触发",
            detail: "以非交互 claude -p 运行，每次改 CLAUDE.md、技能或钩子均跑回归评估",
            tool: "Code",
          },
          {
            step: "03",
            title: "以通过率阈值卡住配置变更合并关卡",
            detail: "拉低通过率的技能或配置改动须经责任团队复审批准，历次结果归档纵向对比",
          },
          {
            step: "04",
            title: "每起线上故障沉淀为永久评估用例",
            detail: "由故障责任团队补充进评估集，持续对照 CI 拦下回归数与漏入生产回归数",
          },
        ],
        outcome: "先行看评估通过率趋势与故障转用例时长；滞后看 CI 拦截数对比线上漏网回归数",
      },
    },
    {
      id: "deploy-pr-review",
      proseHash: "4527c432ca52",
      startId: "sd-s5",
      kicker: "STAGE 05 · PR REVIEW",
      title: "双向 AI PR 审查闭环与严格职责分离",
      caption: "前置需 CLAUDE.md（可选技能与子智能体）；编写代码的智能体无权批准自己改动",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "接入方式",
            title: "托管 Code Review 或自建 claude-code-action",
            detail: "托管服务起步最快；自建 CI 可精细控流并经 AWS Bedrock / Google Vertex / Microsoft Foundry 路由",
          },
          {
            tag: "REVIEW.md",
            title: "多轮检查分级并限 Nit 数量",
            detail: "按缺陷、安全与合规（对照 spec.md / plan.md）分轮，区隔 Important 与 Nit，排除生成代码与 CI 已查项",
          },
          {
            tag: "@claude 闭环",
            title: "响应评论修复并将重复失误沉淀回 CLAUDE.md",
            detail: "评论 @claude 自动改并推提交（托管用 @claude review 重审）；同类错第二次即补进 CLAUDE.md",
          },
          {
            tag: "治理底线",
            title: "人类借分支保护最终拍板，每月调优精准度",
            detail: "审查发现不自动合并；平台可按严重度计数卡门禁，追踪首次审查时长（分钟级）与拦截率",
            accent: true,
          },
        ],
      },
    },
    {
      id: "deploy-approval-hooks",
      proseHash: "9b6df6f71039",
      startId: "用钩子充当审批关卡",
      kicker: "APPROVAL GATES",
      title: "用钩子把人工审批关卡固化为强制代码",
      caption: "无前置条件；横跨构建、测试与部署，但生产发布关卡是最直观落点",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "联合变更管理与合规团队梳理必留审批",
            detail: "明确变更签核、发布授权与受保护路径审批清单，并界定有效批准凭证",
          },
          {
            step: "02",
            title: "平台工程师写成动作前触发的钩子脚本",
            detail: "执行前返回放行、询问或拦截（如退出码 2 拦截无 RELEASE_APPROVAL 的生产部署）",
          },
          {
            step: "03",
            title: "团队级进 .claude/settings.json，红线级进托管配置",
            detail: "托管配置由平台集中下发，单个工程师无法修改或关停红线关卡",
          },
          {
            step: "04",
            title: "拦截写明原因与审批路径并全量留痕",
            detail: "每次放行或拦截均带时间戳写入日志，并清晰界定已获批变更工单或发布经理签核",
          },
        ],
        outcome: "对每个人、每次操作一视同仁强制生效，所有放行与拦截均带时间戳留痕",
      },
    },
    {
      id: "deploy-managed-settings",
      proseHash: "9296749a74be",
      startId: "强监管企业的托管配置方案",
      kicker: "MANAGED SETTINGS",
      title: "强监管企业托管配置的四层锁死机制",
      caption: "经 MDM 或管理后台统一下发，工程师不可覆盖；按仓库数据密级裁剪平衡",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "权限收口",
            title: "permissions.deny/allow + 禁绕过",
            detail: "拒读 .env/secrets 与外连工具，放行安全内循环防审批疲劳；disableBypassPermissionsMode 与 allowManagedPermissionRulesOnly 锁死规则",
          },
          {
            tag: "沙箱与凭据",
            title: "sandbox 域名白名单 + credentials 剥离",
            detail: "failIfUnavailable 与 allowUnsandboxedCommands 令沙箱成硬关卡；封锁 ~/.ssh、~/.aws/credentials 与 GITHUB_TOKEN",
          },
          {
            tag: "插件与 MCP",
            title: "仅托管钩子、托管 MCP 与审定市场",
            detail: "allowManagedHooksOnly、allowManagedMcpServersOnly、disableSideloadFlags 与 strictKnownMarketplaces 杜绝私自加载",
          },
          {
            tag: "版本底线",
            title: "requiredMinimumVersion 强制最低核准版",
            detail: "客户端低于核准版本直接拒绝启动，确保管控措施运行在组织评估验证过的版本之上",
            accent: true,
          },
        ],
        summary: "每一条禁令都伴随能力取舍，按具体仓库密级裁剪起步模板",
      },
    },
    {
      id: "deploy-cicd",
      proseHash: "d064b9652262",
      startId: "ci-cd-集成与自动部署",
      kicker: "CI/CD AUTOMATION",
      title: "非交互 CI/CD 集成：沙箱限权 + 分环境授权",
      caption: "前置须先落地 PR 审查与审批钩子；智能体可在生产关卡前推进，关卡后一步不越",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "从只读研判起步，再引入受控写入",
            detail: "先用 claude -p 分析构建失败、偶发测试与变更日志；写入类改动强制走 PR 受分支保护约束",
            tool: "Code",
          },
          {
            step: "02",
            title: "容器沙箱隔离 + 短期限权令牌",
            detail: "受网络策略管控运行，默认不挂载常驻生产凭据，以智能体独立身份记入流水线日志",
          },
          {
            step: "03",
            title: "经 MCP 暴露白名单部署与单行回滚",
            detail: "按环境封装部署、查状态与回滚工具，并在预发布环境定期实战演练回滚路径",
          },
          {
            step: "04",
            title: "开发自由部署 · 预发布居中 · 生产必经授权钩子",
            detail: "生产环境仅备发布包，须具名发布经理正式授权并由钩子守门",
          },
        ],
        outcome: "先行看智能体自动初判分流失败占比；滞后看 CI 与部署工具产出的 DORA 指标",
      },
    },
    {
      id: "maintain-headless-loop",
      proseHash: "96997fb7af5f",
      startId: "sd-s6",
      kicker: "STAGE 06 · MAINTAIN",
      title: "阶段六合拢闭环：从被动救火到无人工值守",
      caption: "外部触发器直接唤起 Claude，排查结果化作新 intent.md 重回研发流水线",
      visual: {
        kind: "compare-split",
        left: {
          heading: "传统被动救火维护",
          emphasis: "muted",
          points: [
            "工单与线上故障干等人工认领才启动流程",
            "凌晨三点告警易被漏看，工单积压待办",
            "事后复盘改进项常因新救火任务难落地",
          ],
        },
        right: {
          heading: "AI 原生无人工值守闭环",
          emphasis: "brand",
          points: [
            "越界指标、新工单、群消息或定时任务直唤 Claude",
            "各阶段设确定性脚本或对抗式审查智能体置信度关卡",
            "自主诊断写就 intent.md，人类聚焦研判分流与把关",
          ],
        },
      },
    },
    {
      id: "maintain-control-bands",
      proseHash: "c630a0c5f4d1",
      startId: "闭环运转",
      kicker: "CONTROL BANDS",
      title: "确定性检测 × 三级控制带响应闭环",
      caption: "前置需 intent.md、PR 审查、钩子与经过验证的 CI/CD 回滚路径；异常检测不引入大模型",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "检测",
            title: "版本化确定性脚本套西电规则盯基线",
            detail: "查询 Prometheus 或 CI API 监控失败率、5xx 或 PR 周期，100% 确定性判异",
          },
          {
            step: "1σ / 2σ",
            title: "1σ 仅记日志 · 2σ 只读权限唤起诊断",
            detail: "通过定时工作流、Webhook 或 Cron 无状态运行 Claude（CI 或沙箱 Agent SDK 服务）",
          },
          {
            step: "3σ",
            title: "仅限提 PR 或触发事先获批运维手册",
            detail: "如隔离偶发测试、发起回滚 PR 或触发既定回滚流水线，严守托管配置生产边界",
          },
          {
            step: "回写",
            title: "写 intent.md 分诊并把修复沉淀为评估用例",
            detail: "驳回记录反哺调参降噪；先行看越界到入队耗时，滞后看修复转化率与复发率",
          },
        ],
        outcome: "同一套运行框架既可管生产监控指标，也可管研发流程趋势漂移",
      },
    },
    {
      id: "maintain-security-scan",
      proseHash: "2fef781a0a4e",
      startId: "定期代码库安全扫描",
      kicker: "CLAUDE SECURITY",
      title: "定期代码库安全扫描与可审计修复闭环",
      caption: "面向 Claude Enterprise 公测；安全覆盖时效随按计划定期扫描与当前最强可用模型持续刷新",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "托管扫描",
            title: "Anthropic 基础设施由 Claude Mythos 5 执行",
            detail: "接入 github.com 仓库设定期周期（活跃服务默认每周），每条发现先经验证并附置信度评级",
          },
          {
            tag: "分层处置",
            title: "局部补丁走 PR · 深层模式写 intent.md",
            detail: "在网页版 Claude Code 审查应用补丁并过 PR 审查关卡（智能体无权自批）；架构级隐患重立项",
          },
          {
            tag: "记忆与免疫",
            title: "驳回写明理由留痕，修复补进评估集",
            detail: "存档驳回防重复告警；上线后补充持续评估用例，并经 CSV、Markdown 或 Webhook 同步审计台账",
          },
          {
            tag: "互补与度量",
            title: "与 CI 静态/依赖扫描互补，追踪检出下行趋势",
            detail: "先行看接入仓库占比与报出到进 PR 时长；滞后看主动揪出对比线上漏洞及多轮检出曲线",
            accent: true,
          },
        ],
      },
    },
    {
      id: "maintain-claude-tag",
      proseHash: "7b92e99f16f7",
      startId: "用-claude-tag-让-claude-参与值班响应",
      kicker: "CLAUDE TAG",
      title: "Claude Tag：把值班排障与派活直接装进沟通频道",
      caption: "公测版已在 Slack 上线；求助、诊断、人工授权与修复全程留在同一频道成审计轨迹",
      visual: {
        kind: "loop-diagram",
        centerLabel: "频道即审计轨迹",
        stages: [
          {
            label: "频道或工单即时响应",
            detail: "以独立身份进驻 Slack 等频道随时待命，成员可实时引导方向、验证假设与协同排障",
          },
          {
            label: "MCP 核验指标并沉淀复盘",
            detail: "修复后核验监控回归基线、在讨论串确认，并将事后复盘写入受版本控制的经验文档",
          },
          {
            label: "分流派活驱动自我闭环",
            detail: "小而清晰改动化作 PR 进审查关卡，牵涉面广的需求整理成 intent.md 送回阶段一",
          },
        ],
      },
    },
    {
      id: "closing-summary",
      proseHash: "560b62d0faff",
      startId: "sd-c9",
      kicker: "CLOSING",
      title: "闭环持续运转，人类判断始终掌舵",
      visual: {
        kind: "metric-strip",
        items: [
          { value: "全周期重塑", label: "大模型与外围框架重塑整条生命周期", tone: "brand" },
          { value: "人类核心", label: "通盘考量大型企业治理与合规监管" },
        ],
        formula: "应用 AI 团队与客户并肩沉淀的实战行动指南",
      },
    },
    {
      id: "reference-resources",
      proseHash: "b0a30a047888",
      startId: "参考资源与致谢",
      kicker: "PLATFORM ROADMAP",
      title: "平台团队 16 篇参考文档落地顺序",
      caption: "大致按实际推进落地的先后顺序排列，覆盖部署、托管、隔离、扩展与合规",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "起步与配置",
            title: "管理员路线图、配置参考与服务端托管配置",
            detail: "从企业部署决策路线图入手，明确优先级说明与管理控制台统一下发配置",
          },
          {
            tag: "权限与防线",
            title: "权限管理、操作系统级沙箱与钩子指南/参考",
            detail: "覆盖权限管理、操作系统级文件系统与网络隔离，以及钩子使用指南与参考文档",
          },
          {
            tag: "能力分发",
            title: "技能、插件私有市场与托管 MCP",
            detail: "全组织分发技能与钩子，集中管控智能体可调用的工具范围",
          },
          {
            tag: "云与审计",
            title: "Bedrock/Vertex/Foundry、网络、监控与合规 API",
            detail: "覆盖企业网络、OpenTelemetry 监控、数据分析仪表盘、合规 API 与安全模型",
            accent: true,
          },
        ],
      },
    },
  ],
};
