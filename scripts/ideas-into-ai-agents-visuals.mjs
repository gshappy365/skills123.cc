export const ideasIntoAiAgentsDeck = {
  id: "ideas-into-ai-agents",
  lightOnly: true,
  preambleBand: {
    id: "fde-build-loop",
    kicker: "FDE PLAYBOOK",
    title: "5 阶段 · 13 步企业级智能体落地闭环",
    caption: "真正拉长工期的往往不是写智能体，而是权限、SME 评审与风控签核",
    visual: {
      kind: "matrix-cards",
      cards: [
        {
          tag: "阶段 1 · 筛选",
          title: "评估优先级（Prioritize）",
          detail: "两道检查点筛掉伪需求，确认适合智能体形态且具备构建前置条件",
        },
        {
          tag: "阶段 2 · 设计",
          title: "调研与设计（Discover & Design）",
          detail: "深度拆解现状流程，沉淀 ARD、目标架构、共享平台与事前验收红线",
        },
        {
          tag: "阶段 3 · 验证",
          title: "构建、评估与生产验证",
          detail: "零日原型 → 黄金数据集 → 爬坡调优 → 生产环境 → 生产影子模式",
        },
        {
          tag: "阶段 4–5 · 投产",
          title: "正式上线与持续运营",
          detail: "按实测证据签字放行，渐进放量并建立长期 QA 回归与 SOP 同步机制",
          accent: true,
        },
      ],
      summary: "外围三座大山：系统读写权限 × SME 核验工时 × 风控合规签核",
    },
  },
  bands: [
    {
      id: "phase1-prioritize",
      startId: "阶段一-评估优先级-prioritize",
      kicker: "PHASE 01 · PRIORITIZE",
      title: "战略定调 → 两道检查点 → 四去向分流",
      caption: "先做减法，只有双关全过的场景才配专职团队进入阶段二",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "前提",
            title: "对齐战略抱负与推进节奏",
            detail: "明确改造边界（渐进 / 多线 / 镜像组织）后再排需求池",
          },
          {
            step: "关卡 1",
            title: "是否适合用智能体承接？",
            detail: "兼顾大模型推理优势与真实商业价值，排除更简方案",
          },
          {
            step: "关卡 2",
            title: "现在是否已具备构建条件？",
            detail: "核查系统权限、数据快照、DRI/SME 档期与安全路径",
          },
          {
            step: "分流",
            title: "四去向：立即构建 / 暂缓 / 转向 / 待办",
            detail: "条件未齐先入 Delay 清单，不空耗工程团队",
          },
        ],
        outcome: "双检全过 → 分配专职团队进入调研与设计",
      },
    },
    {
      id: "gate1-alternatives",
      startId: "检查点-该业务场景是否适合用智能体承接",
      kicker: "GATE 01 · FILTER",
      title: "先排除四类更简单、更趁手的替代方案",
      caption: "最常见的坑：造出复杂智能体后才发现流程其实完全确定",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "现成产品",
            title: "通用 Claude 产品直接覆盖",
            detail: "无需定制工程开发，优先从开箱即用的工具起步",
          },
          {
            tag: "传统 ML / OR",
            title: "数值预测与最优调度",
            detail: "数值回归用传统 ML，排班路径优化交给运筹求解器",
          },
          {
            tag: "常规代码",
            title: "固定规则流转的确定性步骤",
            detail: "把混合流程拆开，确定性校验与格式整理直接写代码",
          },
          {
            tag: "单次 API",
            title: "单步分类、抽取或摘要",
            detail: "不需要多步编排与工具调用时，一次 API 调用足够",
            accent: true,
          },
        ],
        summary: "拆解混合流程：确定性环节写代码，模糊判断才留给智能体",
      },
    },
    {
      id: "gate1-checklist",
      startId: "这项工作该不该用智能体来做-检查清单",
      kicker: "FIT MATRIX · 10 问",
      title: "技术匹配度 × 商业匹配度双清单",
      caption: "两半清单多数答“是”，才落在图 4 矩阵的优先构建象限",
      visual: {
        kind: "compare-split",
        left: {
          heading: "技术匹配度（能干好吗）",
          emphasis: "muted",
          points: [
            "跨多步多系统且需推理衔接",
            "需结合上下文解读模糊条文",
            "有成文 SOP 或几天内可补齐",
            "输出结构清晰、便于核验",
            "触发/输入/完成边界一句话说清",
          ],
        },
        right: {
          heading: "商业匹配度（值得做吗）",
          emphasis: "brand",
          points: [
            "挂钩降本、提速、增收或降险",
            "体量与频次跨过单笔 ROI 门槛",
            "流程具备容错空间或人工护栏",
            "有 Maker-Checker 等兜底机制",
            "一年后仍有价值不被新模型吞并",
          ],
        },
        verdict: "双维度定位象限，避免高技术炫技但无商业回报",
      },
    },
    {
      id: "gate2-readiness",
      startId: "检查点-该业务场景是否已具备构建条件",
      kicker: "GATE 02 · READINESS",
      title: "开工前五项就绪门禁（绝大部分延期藏于此）",
      caption: "从第一天就同步发起权限、环境与安全审批，与开发并行推进",
      visual: {
        kind: "checklist-gate",
        gateName: "五项前置条件核查",
        metricHighlight: "5/5 就位",
        criteria: [
          { label: "系统与测试环境", signal: "源系统 API、凭证、网络与镜像测试环境明确" },
          { label: "流程知识与边界特例", signal: "现行 SOP、决策逻辑及老员工直觉特例齐备" },
          { label: "生产数据只读快照", signal: "支持直接基于真实快照建评估集与影子试跑" },
          { label: "关键人员与组织意愿", signal: "拍板 DRI + 固定工时 SME + 连接器工程师 + 高管支持" },
          { label: "安全与合规路径", signal: "审批链路摸清并提前并行启动，绝不临阵抱佛脚" },
        ],
        antiSignal: "缺任一项则转入 Delay 队列并附待补清单，不盲目配满团队",
      },
    },
    {
      id: "phase2-discovery",
      startId: "阶段二-调研与设计-discover-and-design",
      kicker: "PHASE 02 · DISCOVERY",
      title: "深度拆解会 → 第一天起草 7 模块 ARD",
      caption: "用 ARD 草稿的空白项做下次拆解会议程，榨干 SME 的每一小时",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "第一天先建 ARD 空框架",
            detail: "哪怕大半留白，直接作为后续拆解会的结构化议程",
          },
          {
            step: "02",
            title: "端到端旁观真实流转并录像",
            detail: "SME 与工程师同席记录全步骤、系统工具，交由 Claude 辅助梳理",
            tool: "Claude",
          },
          {
            step: "03",
            title: "锁定现状基线指标",
            detail: "记录业务量、处理周期、差错率与现行质量标尺作对照基准",
          },
          {
            step: "04",
            title: "沉淀 7 模块智能体需求文档",
            detail: "痛点收益 · 现状流程 · 职责边界 · 护栏 · 评估 · 安全治理 · 风险排期",
          },
        ],
        outcome: "风险与外部依赖提前摊牌指定负责人，不再上线前一周爆雷",
      },
    },
    {
      id: "step03-agent-arch",
      startId: "03-设计智能体架构",
      kicker: "STEP 03 · ARCHITECTURE",
      title: "先重构目标工作流，再定智能体架构",
      caption: "目标态颗粒度与现状一致，便于 SME 并排核对不漏步骤",
      visual: {
        kind: "compare-split",
        left: {
          heading: "现状流程（As-Is）",
          emphasis: "muted",
          points: [
            "按纯人工习惯切分的旧步骤",
            "跨系统人工搬运与重复核对",
            "隐性兜底依赖个人经验",
          ],
        },
        right: {
          heading: "目标态流程（To-Be）",
          emphasis: "brand",
          points: [
            "删减旧环节、重排上下游衔接",
            "明确人机分工与人工复核节点",
            "定清触发、工具、子智能体与升级兜底",
          ],
        },
        verdict: "围绕重构后的目标流程选用可组合设计模式",
      },
    },
    {
      id: "step04-platform",
      startId: "04-设计智能体平台",
      kicker: "STEP 04 · PLATFORM",
      title: "共享底座三组件 × 三种运行时部署选型",
      caption: "首个场景随业务共建，第二个场景起必须复用同一平台底座",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "对接层",
            title: "MCP 服务器（按任务抽象工具）",
            detail: "按源系统归组读写操作，围绕智能体任务抽象而非照搬底层 API",
          },
          {
            tag: "执行层",
            title: "智能体运行时（沙箱隔离）",
            detail: "周全设计环境隔离、凭证管理与出站网络访问控制",
          },
          {
            tag: "运维层",
            title: "容器生命周期 · 会话状态 · 可观测性",
            detail: "趁早搭牢底座，避免后期生产部署返工",
          },
          {
            tag: "部署选型",
            title: "Anthropic 托管 / 三方云 / 自托管 Harness",
            detail: "由数据流向合规、现有技术栈与长期运维人力拍板",
            accent: true,
          },
        ],
        summary: "部门级共用一套平台（运行时 + MCP 网关），切忌一场景一烟囱",
      },
    },
    {
      id: "step05-acceptance",
      startId: "05-设计验收标准",
      kicker: "STEP 05 · ACCEPTANCE BAR",
      title: "事前书面锁定六维验收门槛，拒绝事后水涨船高",
      caption: "门槛是上线准入关卡而非能力天花板，上线后仍可继续迭代",
      visual: {
        kind: "checklist-gate",
        gateName: "上线签核六维标尺",
        metricHighlight: "事前锁定",
        criteria: [
          { label: "分层准确率与致命错误红线", signal: "与风控对齐 100% 必拦红线，按风险层级设准确率" },
          { label: "人工介入点与操作权限清单", signal: "高危操作加 HITL，明确可读、可写与仅人工边界" },
          { label: "交互触发与异常覆写链路", signal: "说清触发方式、输出落点及转人工/人工改写路径" },
          { label: "先行/滞后业务指标与基线", signal: "开发前书面敲定初始口径，进入生产测试前彻底锁定" },
        ],
        antiSignal: "事后看结果再定标准会让门槛不断上移，直接拖垮上线排期",
      },
    },
    {
      id: "phase3-prototype",
      startId: "阶段三-构建-评估与生产验证-build-evaluate-and-prove-it-in-production",
      kicker: "PHASE 03 · STEP 06",
      title: "零日原型四积木：用可交互样品加速 SME 反馈",
      caption: "看可交互原型提意见比看白纸黑字文档快一个量级",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "蓝本",
            title: "以 SOP 与 ARD 产出首版规范",
            detail: "确定后续 5 步构建验证的起点顺序（原型→评估→爬坡→生产→影子）",
          },
          {
            step: "拼装",
            title: "四核心积木：提示词 · Skills · 工具 · 业务知识",
            detail: "这四块也是后续爬坡调优阶段反复打磨的对象",
          },
          {
            step: "落地",
            title: "SME 演示反馈 → 迁移到选定运行时",
            detail: "高管尽早看到进展，随后在真实运行时搭出首个可用版本",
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
            detail: "按犯错代价加权（强监管下漏报远重于虚警），配套一键跑分与审阅 UI",
            accent: true,
          },
        ],
        summary: "先定脱敏与合规边界；每次 SME 纠偏顺势沉淀为新用例",
      },
    },
    {
      id: "step08-hillclimb",
      startId: "08-基于评估集爬坡调优",
      kicker: "STEP 08 · HILLCLIMBING",
      title: "Claude Code 驱动的四步爬坡调优循环",
      caption: "先聚类高频失败模式再修补底层要素，拒绝给单个案例打补丁",
      visual: {
        kind: "loop-diagram",
        centerLabel: "爬坡调优循环",
        stages: [
          { label: "全量跑测", detail: "多轮运行基准排除波动，日常可用小子集控预算" },
          { label: "研读 Trace", detail: "SME 检查工具调用、推理轨迹与中间结果定位弯路" },
          { label: "聚类归因", detail: "Claude Code 批量归纳高频失败模式，顺手修正过时标答" },
          { label: "修补重跑", detail: "改提示词/工具/Skills 并按版本重跑全量防回退" },
        ],
        exitRule: "动手前设好预算上限与止损规则，直到跨过验收门槛",
      },
    },
    {
      id: "step09-prod-env",
      startId: "09-搭建生产环境",
      kicker: "STEP 09 · PRODUCTION",
      title: "生产技术栈六项接入与冒烟体检",
      caption: "环境就绪后先跑一笔端到端冒烟测试，验证每个工具连通性",
      visual: {
        kind: "checklist-gate",
        gateName: "生产就绪清单",
        metricHighlight: "6 项 + 冒烟",
        criteria: [
          { label: "MCP · 容器 · 运行时上生产", signal: "配置生产级凭证并指向真实 System of Record" },
          { label: "上下游系统与触发机制接通", signal: "串联工单/案件/文档库，配齐定时/事件/用户触发" },
          { label: "交互界面与身份权限落地", signal: "上线复核 UI，严格落实身份标识与 Entitlements" },
        ],
      },
    },
    {
      id: "step10-shadow",
      startId: "10-进入生产影子模式运行",
      kicker: "STEP 10 · SHADOW MODE",
      title: "越早进入生产影子模式越好",
      caption: "并行试跑不生效：同标尺双打分、实测延迟成本并持续反哺快照库",
      visual: {
        kind: "metric-strip",
        items: [
          { value: "零生效", label: "并行处理线上真案但不采纳输出", tone: "brand" },
          { value: "同标尺", label: "SME 用同一细则给机与人双打分" },
        ],
        formula: "失误收录黄金集 → 顺着影子模式继续爬坡",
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
          heading: "理想放行状态",
          emphasis: "brand",
          points: [
            "标准早在阶段二已书面共识",
            "阶段三收齐全部验证证据",
            "归档证据并完成高管与治理签核",
          ],
        },
        right: {
          heading: "两类常见翻车",
          emphasis: "muted",
          points: [
            "多方分握审批权，缺唯一拍板人",
            "日常负责人、回滚线与培训未齐",
            "强监管治理合规文档尚未同步",
          ],
        },
      },
    },
    {
      id: "phase5-rollout",
      startId: "阶段五-持续运营-sustain",
      kicker: "PHASE 05 · ROLLOUT",
      title: "渐进放量四步法：试点 → 减复核 → 切换 → 变革管理",
      caption: "只讲怎么用改不了旧习惯，必须对每类用户讲透“为什么要用”",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "从影子期最稳案例切入放量",
            detail: "按案件类型试点或限时试跑，跑顺再扩大覆盖面",
          },
          {
            step: "02",
            title: "按实证数据递减人工复核",
            detail: "与风控提前约定抽检比例下调的量化门槛",
          },
          {
            step: "03",
            title: "备妥在途业务切换与硬回滚线",
            detail: "Cutover 衔接半程单据，值班撞线即可当机立断回滚",
          },
          {
            step: "04",
            title: "一线操作培训 + 变革管理",
            detail: "明确人工覆写属正常预期，讲透减负点与核心职责归属",
          },
        ],
      },
    },
    {
      id: "step13-sustain",
      startId: "13-持续维护智能体",
      kicker: "STEP 13 · SUSTAIN",
      title: "技术 + SME 双负责人制与持续运维双闭环",
      caption: "把提示词、工具和模型升级纳入常规生产发布与回归体系",
      visual: {
        kind: "loop-diagram",
        centerLabel: "常态化运维",
        stages: [
          { label: "QA 抽检与告警", detail: "监控线上效果漂移与单案成本，异常立即预警" },
          { label: "错案反哺金库", detail: "复核揪出的每例错案收入黄金集，封堵回归漏洞" },
          { label: "SOP 双向同步", detail: "业务变则指令变，开发细则反哺优化员工 SOP" },
        ],
        exitRule: "维护 Runbook、评估套件与回滚预案，换人也能照常运维",
      },
    },
    {
      id: "reusable-playbook",
      startId: "可复制的落地流程-与智能体本身同样宝贵",
      kicker: "COMPOUND ASSET",
      title: "一套流程沉淀出七项可复用组织资产",
      caption: "真正拉长工期的很少是开发本身，而是权限、专家档期与审批",
      visual: {
        kind: "checklist-gate",
        gateName: "缩短项目最长工期的三个杠杆",
        metricHighlight: "7 项复用资产",
        criteria: [
          { label: "启动前核验技术就绪度", signal: "复用检查点、MCP 服务器与共享运行时底座" },
          { label: "锁定真正腾得出工时的 SME", signal: "持续沉淀评估套件与运维操作手册" },
          { label: "一开始书面敲定验收标准", signal: "压缩审批拉锯，锻造走通闭环的实战团队" },
        ],
      },
    },
    {
      id: "further-reading",
      startId: "延伸阅读",
      kicker: "REFERENCES & CREDITS",
      title: "Anthropic 智能体工程 8 篇必读参考地图",
      caption: "由 Abby Sticha 及 Anthropic FDE 团队一线实战沉淀",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "架构模式",
            title: "构建高效智能体 × 编写高效工具",
            detail: "辨析工作流与智能体差异、可组合设计模式及工具抽象技巧",
          },
          {
            tag: "平台部署",
            title: "Managed Agents · Self-hosted · 安全部署",
            detail: "大脑与双手解耦架构、自托管 Harness、Agent SDK 与沙箱凭证隔离",
          },
          {
            tag: "评估体系",
            title: "定义成功标准 × 揭秘 AI 智能体评估",
            detail: "把验收红线转化为量化评估集、评分器权重与持续回归体系",
            accent: true,
          },
        ],
      },
    },
  ],
};
