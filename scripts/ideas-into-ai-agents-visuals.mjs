export const ideasIntoAiAgentsDeck = {
  id: "ideas-into-ai-agents",
  lightOnly: true,
  preambleBand: {
    id: "fde-build-loop",
    kicker: "FDE PLAYBOOK",
    title: "5 阶段 · 13 步企业级智能体落地闭环",
    caption: "大部分耗时在外围配套（读写权限、SME 核验、风控签核）；新场景都在同一平台从第 1 步出发",
    visual: {
      kind: "matrix-cards",
      cards: [
        {
          tag: "阶段 1 · 评估优先级",
          title: "筛形态、看价值、查就绪",
          detail: "判断场景是否适合智能体承接（agent-shaped）、是否值得投入构建及组织是否就绪",
        },
        {
          tag: "阶段 2 · 调研与设计",
          title: "摸清现状流程并定蓝图",
          detail: "深入调研当前业务的实际运转方式，据此设计智能体架构、智能体平台与验收标准",
        },
        {
          tag: "阶段 3 · 构建与验证",
          title: "原型 → Eval 评估集 → 爬坡 → 影子模式",
          detail: "搭原型、建评估集（Eval）并爬坡调优（Hillclimbing），随后建生产环境并进入影子试跑",
        },
        {
          tag: "阶段 4–5 · 上线与运营",
          title: "实证放行与长期持续跟踪",
          detail: "依据实测证据完成 Go/No-Go 签字放行，逐步放量递减人工复核并专人持续跟踪评估",
          accent: true,
        },
      ],
      summary: "提前把权限缺口、验收门槛与安全审查纳入节奏，避免上线前一周集中爆雷",
    },
  },
  bands: [
    {
      id: "phase1-prioritize",
      startId: "阶段一-评估优先级-prioritize",
      kicker: "PHASE 01 · PRIORITIZE",
      title: "战略共识 → 两道检查点 → 四去向分流",
      caption: "从几十上百个构想里做减法，仅双关全过的场景晋级阶段二：调研与设计",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "前提",
            title: "对齐战略抱负与推进节奏",
            detail: "管理层与数字化转型办公室先达成共识，再定落地路径（渐进 / 多线 / 镜像组织）",
          },
          {
            step: "关卡 1",
            title: "适合智能体形态检查点",
            detail: "从技术与商业双重视角发问：这个业务场景到底适不适合用智能体承接？",
          },
          {
            step: "关卡 2",
            title: "就绪度检查点",
            detail: "追问该业务场景现在是否已经具备构建条件",
          },
          {
            step: "分流",
            title: "四去向：立即构建 / 暂缓 / 转向 / 待办",
            detail: "依两道关卡结果分流至 Build、Delay、Redirect 或 Backlog",
          },
        ],
        outcome: "仅双检全过的立即构建类晋级阶段二：调研与设计",
      },
    },
    {
      id: "gate1-alternatives",
      startId: "检查点-该业务场景是否适合用智能体承接",
      kicker: "GATE 01 · FILTER",
      title: "先排除更简单的五类替代方案",
      caption: "优质场景须兼顾大模型推理能力与业务价值；理赔审核等混合流程应拆开审视",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "现成工具",
            title: "现成的 Claude 产品已能覆盖",
            detail: "如果现成产品已经够用，建议直接从现成工具用起",
          },
          {
            tag: "传统 ML / OR",
            title: "数值预测与运筹最优调度",
            detail: "数值预测用传统 ML 模型，排班路径等最优化问题用 OR solver",
          },
          {
            tag: "常规代码",
            title: "固定规则的确定性工作流",
            detail: "把混合流程拆开逐环节审视，凡靠确定性规则就能解决的地方直接写代码",
          },
          {
            tag: "单次 API",
            title: "单次即可完成的文本分类或摘要",
            detail: "不需要智能体形态时，调用一次 API 就能搞定",
            accent: true,
          },
        ],
        summary: "常见踩坑：造出智能体后才发现流程从头到尾完全确定",
      },
    },
    {
      id: "gate1-checklist",
      startId: "这项工作该不该用智能体来做-检查清单",
      kicker: "FIT MATRIX · 10 问",
      title: "技术匹配度 × 商业匹配度双清单",
      caption: "回答全部是“是”或绝大多数为“是”时建议启动构建，并在图 4 矩阵定位位置",
      visual: {
        kind: "compare-split",
        left: {
          heading: "技术匹配度（能干好吗）",
          emphasis: "muted",
          points: [
            "跨多步多系统且环节间需推理决策",
            "需结合上下文处理模糊地带或解读条文",
            "有成文 SOP/制度/模板，或几天内能写出",
            "产出结构清晰便于核查（报告/抽取等）",
            "一句话说清触发条件、输入与完成标准",
          ],
        },
        right: {
          heading: "商业匹配度（值得做吗）",
          emphasis: "brand",
          points: [
            "挂钩降本、提速、扩大产能、增收或降险",
            "体量与频次算进单笔成本后跨过 ROI",
            "能承受出错模式或配齐人工复核管控",
            "有 Maker-Checker、对账与合规鉴证兜底",
            "一年后仍有价值，不被新模型直接取代",
          ],
        },
        verdict: "兼顾技术能干好与商业值得做，精准定位图 4 矩阵位置",
      },
    },
    {
      id: "gate2-readiness",
      startId: "检查点-该业务场景是否已具备构建条件",
      kicker: "GATE 02 · READINESS",
      title: "开工前五项就绪门禁（绝大部分延期藏于此）",
      caption: "第一天同步启动权限申请、环境开通、安全与架构评审，与开发并行推进",
      visual: {
        kind: "checklist-gate",
        gateName: "五项前置条件核查",
        metricHighlight: "就位或定好排期",
        criteria: [
          { label: "系统与镜像测试环境", signal: "明确源系统、API、凭证与网络通路，备好镜像测试环境" },
          { label: "流程知识与边界特例", signal: "备齐现行 SOP、成文决策逻辑与老员工化解的边界特例" },
          { label: "生产数据读取权限（最好支持快照）", signal: "拿真实数据读权限，支持快照可更快建评估集与进影子模式" },
          { label: "关键人员与组织准备度", signal: "拍板 DRI、固定工时 SME、连接器工程师、发起高管与一线团队" },
          { label: "安全与合规审批路径", signal: "提前摸清并尽早并行启动，绝不拖到上线前临时抱佛脚" },
        ],
        antiSignal: "条件尚未成熟则归入暂缓推进（Delay）队列附待补清单，暂不配置专职团队",
      },
    },
    {
      id: "phase2-discovery",
      startId: "阶段二-调研与设计-discover-and-design",
      kicker: "PHASE 02 · DISCOVERY",
      title: "调研与设计并行：深度拆解会 → 7 模块 ARD",
      caption: "调研第一天就起草 ARD，用空白项作下场议程并及早校准范围宽窄",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "第一天先建 ARD 草稿",
            detail: "空白项即下场拆解会议程，高效利用专家时间并早辨范围过窄或过宽",
          },
          {
            step: "02",
            title: "召开深度拆解会加速调研",
            detail: "借清晰 SOP、特例、拍板 DRI 与固定 SME 提速；SME 与工程师同席旁观流转并录像供 Claude 梳理",
          },
          {
            step: "03",
            title: "顺手记录现状基线指标",
            detail: "记录业务量、处理周期、差错率与现行质量度量作为落地价值基准",
          },
          {
            step: "04",
            title: "沉淀 7 模块智能体需求文档（ARD）",
            detail: "痛点收益 · 现状流程 · 职责范围 · 护栏复核 · 评估标准 · 安全治理 · 角色分工/风险/排期",
          },
        ],
        outcome: "调研与设计彼此印证打磨，风险与外部依赖提前指派负责人",
      },
    },
    {
      id: "step03-agent-arch",
      startId: "03-设计智能体架构",
      kicker: "STEP 03 · ARCHITECTURE",
      title: "先重构目标态流程，再定智能体架构",
      caption: "目标态颗粒度须与现状一致，便于 SME 并排对照确认没有任何环节被悄悄漏掉",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "立足现状流程重构端到端目标态",
            detail: "审视引入智能体后哪些旧步骤可删减、新环节需补上，乃至改写整条路径并衔接上下游",
          },
          {
            step: "02",
            title: "写清人机分工、员工变化与兜底",
            detail: "明确智能体与人工边界、员工工作方式变化、产出复核节点及异常兜底路径",
          },
          {
            step: "03",
            title: "围绕目标流程设计智能体架构",
            detail: "敲定触发机制、所需工具、决策节点、升级流转及子智能体拆解，优先选用可组合模式",
          },
        ],
      },
    },
    {
      id: "step04-platform",
      startId: "04-设计智能体平台",
      kicker: "STEP 04 · PLATFORM",
      title: "共享底座三组件 × 三种运行时部署选型",
      caption: "首个场景随业务共建，第二个场景起应当沉淀复用同一平台",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "对接层",
            title: "MCP 服务器（按任务抽象工具）",
            detail: "按源系统归组读写操作，围绕智能体实际任务抽象工具而非机械照搬底层 API",
          },
          {
            tag: "执行层",
            title: "智能体运行时（沙箱环境）",
            detail: "周全考虑环境隔离、凭证管理与网络访问控制",
          },
          {
            tag: "配套设施",
            title: "容器生命周期 · 会话状态 · 可观测性",
            detail: "趁早把底座搭扎实，后续搭建生产环境时就能省下大把工夫",
          },
          {
            tag: "部署选型",
            title: "Anthropic 托管 / 三方云 / 企业自有设施",
            detail: "可按数据流向、现有技术栈与长期运维精力拍板（自有设施可沿用自托管 Harness）",
            accent: true,
          },
        ],
        summary: "一家企业或业务部门共用一套集中平台（运行时 + MCP 网关），切忌每场景另起炉灶",
      },
    },
    {
      id: "step05-acceptance",
      startId: "05-设计验收标准",
      kicker: "STEP 05 · ACCEPTANCE BAR",
      title: "六维验收标尺：开发前定初始口径，生产测试前锁定",
      caption: "门槛是上线准入关卡而非能力上限，防事后水涨船高导致上线一再延期",
      visual: {
        kind: "checklist-gate",
        gateName: "审批方评判六大维度",
        metricHighlight: "生产测试前锁定",
        criteria: [
          { label: "分层准确率与致命错误红线", signal: "含抽样覆盖与回归方法；与风控合规对齐 100% 必拦红线并分层定标" },
          { label: "Human-in-the-loop 与操作权限清单", signal: "为高风险或不可逆操作加人工护栏，划清可读、可写与仅人工边界" },
          { label: "交互方式与异常升级覆写", signal: "明确触发方式、输出查看位置及升级转人工或人工直接覆写路径" },
          { label: "先行/滞后业务指标与基线采集", signal: "确定先行指标与滞后指标，并敲定各项指标的基线采集方法" },
        ],
        antiSignal: "开发前与签字方书面定初始口径，实测校准后于生产测试前彻底锁定",
      },
    },
    {
      id: "phase3-prototype",
      startId: "阶段三-构建-评估与生产验证-build-evaluate-and-prove-it-in-production",
      kicker: "PHASE 03 · STEP 06",
      title: "五步依次启动、交叉并行：先用零日原型加速 SME 反馈",
      caption: "对照可交互原型提意见比看文档快得多，高管也能尽早看到实打实进展",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "节奏",
            title: "五步依次启动但实战交叉并行",
            detail: "原型 → 评估集 → 爬坡 → 生产 → 影子模式；影子期仍持续扩充评估集与调优",
          },
          {
            step: "拼装",
            title: "以 SOP 与 ARD 搭出零日原型四积木",
            detail: "形成首版规范：系统提示词、Skills 技能、对接系统工具与业务知识",
          },
          {
            step: "落地",
            title: "SME 演示反馈 → 在选定运行时建首个可用版",
            detail: "收集演示意见后，在目标智能体运行时上构建首个真正跑起来的版本",
          },
        ],
      },
    },
    {
      id: "step07-evals",
      startId: "07-搭建评估集",
      kicker: "STEP 07 · GOLDEN DATASET",
      title: "黄金数据集六铁律 × 规则与 Rubric 双评分器",
      caption: "基于生产快照 + Mock MCP 建库，让 SME 专注自然语言纠偏而非手写用例",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "数据来源",
            title: "生产快照 + Mock MCP 优先",
            detail: "还原真实杂乱度与接口行为，避免离线调优后进生产推倒重来；慎用合成数据",
          },
          {
            tag: "采集铁律",
            title: "原样冻结 · 真实分布 · 留判断依据",
            detail: "覆盖常规/边界/疑难变体；保留推理上下文，不只打通过/失败标签",
          },
          {
            tag: "防过拟合",
            title: "版本冻结 + 独立 Held-out 留出集",
            detail: "爬坡紧盯固定版本，发版前用绝不参与调优的留出考卷防“应试高手”",
          },
          {
            tag: "自动评分",
            title: "代码规则校验 + 模型按 SME Rubric 打分",
            detail: "SME 定期抽样复核并按犯错代价加权（受监管业务中漏报远重于虚警）",
            accent: true,
          },
        ],
        summary: "先定脱敏与合规边界；配套一键跑分与审阅 UI，每次纠偏沉淀为新用例",
      },
    },
    {
      id: "step08-hillclimb",
      startId: "08-基于评估集爬坡调优",
      kicker: "STEP 08 · HILLCLIMBING",
      title: "四步爬坡调优循环（结合 Claude Code 批量归因）",
      caption: "先聚类高频失败模式再修补底层要素，拒绝给单个案例打补丁",
      visual: {
        kind: "loop-diagram",
        centerLabel: "爬坡调优循环",
        stages: [
          { label: "全量跑测", detail: "每条用例多跑几次排除波动，日常可用小规模子集快速摸底" },
          { label: "研读输出与 Trace", detail: "SME 检查最终输出、工具调用、推理过程与中间结果定位弯路" },
          { label: "聚类归因", detail: "Claude Code 批量解析轨迹归纳高频失败模式，顺手修正过时标答" },
          { label: "修补重跑", detail: "改系统提示词、工具或技能，按版本号重跑全量评估防回退" },
        ],
        exitRule: "动手前设好预算上限与止损规则，循环直到跨过验收标准",
      },
    },
    {
      id: "step09-prod-env",
      startId: "09-搭建生产环境",
      kicker: "STEP 09 · PRODUCTION",
      title: "生产技术栈六项接入与冒烟体检",
      caption: "环境就绪后先跑生产冒烟测试，确认每个工具连通且完整走通一笔业务案例",
      visual: {
        kind: "checklist-gate",
        gateName: "生产就绪六项接入",
        metricHighlight: "6 项 + 冒烟",
        criteria: [
          { label: "MCP · 容器 · 运行时部署上线", signal: "配置生产级凭证并指向真实权威记录系统（System of Record）" },
          { label: "上下游系统与触发机制接通", signal: "接入案件/工单/文档库，搭好定时、事件或用户主动触发" },
          { label: "交互界面与权限治理落地", signal: "上线业务用户与复核人员 UI，落实身份标识、访问控制与操作权限清单" },
        ],
      },
    },
    {
      id: "step10-shadow",
      startId: "10-进入生产影子模式运行",
      kicker: "STEP 10 · SHADOW MODE",
      title: "越早进入生产影子模式越好",
      caption: "实测真实成本与延迟，并提前暴露测试环境里永远露不出马脚的系统集成问题",
      visual: {
        kind: "metric-strip",
        items: [
          { value: "零生效", label: "并行处理线上真案但不采纳执行输出", tone: "brand" },
          { value: "同标尺", label: "SME 用同一细则给智能体与人工双打分" },
        ],
        formula: "失误收录黄金集 → 顺着影子模式继续爬坡并持续拍快照",
      },
    },
    {
      id: "phase4-golive",
      startId: "阶段四-正式上线-go-live",
      kicker: "PHASE 04 · GO LIVE",
      title: "水到渠成的签字放行 vs 两类临门翻车",
      caption: "前期拉齐验收标准的回报：审批人只核对亲手划下的门槛与证据",
      visual: {
        kind: "compare-split",
        left: {
          heading: "按章拍板放行",
          emphasis: "brand",
          points: [
            "标准早在阶段二已达成共识",
            "阶段三已收齐全部验证证据",
            "归档证据并完成发起高管与治理签核",
          ],
        },
        right: {
          heading: "两类常见翻车",
          emphasis: "muted",
          points: [
            "多方分握审批权，缺少唯一拍板人",
            "日常负责人、回滚触发条件与培训未齐",
            "强监管行业治理合规文件尚未同步更新",
          ],
        },
      },
    },
    {
      id: "phase5-rollout",
      startId: "阶段五-持续运营-sustain",
      kicker: "PHASE 05 · ROLLOUT",
      title: "上线放量与业务切换四要点（持续至退役）",
      caption: "只讲怎么用改不了多年习惯，须面向每类用户讲透“为什么要用”",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "选定上线策略（全量 / 试点 / 限时）",
            detail: "可一步到位全量切换、挑影子期最稳案件试点，或限时试运行后逐步扩面",
          },
          {
            step: "02",
            title: "上线前规划 Cutover 与具体回滚触发条件",
            detail: "妥善衔接流转到一半的在途业务，撞线时值班人员可当机立断回滚",
          },
          {
            step: "03",
            title: "一线操作培训与变革管理并行",
            detail: "明确能力边界、异常升级与人工覆写（属正常预期），讲清减负与职责归属",
          },
          {
            step: "04",
            title: "上线后按实证数据递减人工复核",
            detail: "与业务和风控团队提前约定实证数据门槛，达标后逐步下调抽检比例",
          },
        ],
      },
    },
    {
      id: "step13-sustain",
      startId: "13-持续维护智能体",
      kicker: "STEP 13 · SUSTAIN",
      title: "长期负责人与上线后两大核心运维职责",
      caption: "提示词、工具或模型升级均走代码评审、评估验证与分阶段发布，换人也能照常运维",
      visual: {
        kind: "loop-diagram",
        centerLabel: "持续维护闭环",
        stages: [
          { label: "常态 QA 与监控告警", detail: "抽检质量、每次变更（含模型升级）跑回归，监控漂移与单案成本" },
          { label: "错案收录黄金数据集", detail: "复核人员每揪出一例出错案件即收入黄金数据集，封堵后续回归" },
          { label: "智能体与 SOP 同步", detail: "业务调整同步改指令，开发细则反哺优化员工 SOP 文档" },
        ],
        exitRule: "通常由技术 + SME 双负责人上线前明确，持续维护 Runbook、提示词、评估套件与回滚预案",
      },
    },
    {
      id: "reusable-playbook",
      startId: "可复制的落地流程-与智能体本身同样宝贵",
      kicker: "COMPOUND ASSET",
      title: "可复制流程同时收获 7 项产出 · 3 个动作压缩最长工期",
      caption: "最长工期瓶颈多在环境搭建、系统权限、专家档期、范围界定与审批签核",
      visual: {
        kind: "compare-split",
        left: {
          heading: "同时收获的 7 项产出",
          emphasis: "muted",
          points: [
            "优先级检查点 · MCP 服务器 · 智能体运行时",
            "评估套件 · 验收标准框架 · 运维操作手册",
            "走通闭环、深谙构建方法论的实战团队",
          ],
        },
        right: {
          heading: "压缩最长工期的 3 个动作",
          emphasis: "brand",
          points: [
            "启动前先核验技术就绪度",
            "指派真正腾得出工时的 SME",
            "一开始与审批方白纸黑字敲定验收标准",
          ],
        },
      },
    },
    {
      id: "further-reading",
      startId: "延伸阅读",
      kicker: "REFERENCES & CREDITS",
      title: "Anthropic 延伸阅读 8 篇参考地图",
      caption: "Abby Sticha 执笔，Giorgio Demarchi 等 Anthropic FDE 团队成员共同贡献",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "架构与工具",
            title: "《构建高效智能体》×《为智能体编写高效工具》",
            detail: "剖析工作流与智能体差异及常见设计模式，详解让智能体用得顺手的工具接口设计",
          },
          {
            tag: "托管与安全",
            title: "托管/自托管 Managed Agents · Agent SDK · 安全部署",
            detail: "“大脑”与“双手”解耦、自有基础设施部署，以及沙箱隔离、凭证管理与网络权限管控",
          },
          {
            tag: "评估方法",
            title: "《定义成功标准与搭建评估体系》×《揭秘 AI 智能体的评估方法》",
            detail: "详解如何把验收标准落地为可量化的评估集，配合智能体评估方法指南阅读",
            accent: true,
          },
        ],
      },
    },
  ],
};
