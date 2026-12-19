export const rethinkingClaudeCodeDeck = {
  id: "rethinking-claude-code-best-practices",
  lightOnly: true,
  requireProseHash: true,
  preambleBand: {
    id: "intro-shift",
    proseHash: "59b8bf2c31b0",
    kicker: "OVERVIEW",
    title: "最佳实践转移：从琢磨提示词到搭建整体配置",
    caption: "退出人工回路后，“引导、审批、检查”仍不可省，改由模型本身、运行框架或运行环境接手",
    visual: {
      kind: "compare-split",
      left: {
        heading: "今年早些时候（人工回路）",
        emphasis: "muted",
        points: [
          "重心放在提示词，反复催促继续与纠正",
          "在 CLAUDE.md 里写满大写的 IMPORTANT",
          "无 Auto mode，改文件与命令几乎逐条点允许",
          "或冒险用 --dangerously-skip-permissions",
        ],
      },
      right: {
        heading: "现在（整体配置 + 多会话并发）",
        emphasis: "brand",
        points: [
          "用 Projects 或 Claude Tag 同时开多个会话",
          "云端会话连续跑数小时并中途自我验证",
          "甚至由主会话负责指挥其他会话",
          "核心两问：如何保证代码高质量与无人值守安全",
        ],
      },
      verdict: "全文四部分逐项改造：引导 → 审批 → 验收 → 编排",
    },
  },
  bands: [
    {
      id: "remove-unnecessary-instructions",
      startId: "remove-unnecessary-instructions",
      proseHash: "d587738f533f",
      kicker: "PART 01 · STEERING",
      title: "精简 CLAUDE.md：删过时强推，只留代码外事实",
      caption: "用 /doctor prompt-audit 审计过时指令，用 /context 查上下文占比；换新模型时值得重跑",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "建议删掉",
            title: "目录树、催促语与全大写强令",
            detail: "代码结构描述易过期；“仔细思考”改调 effort level；全大写 IMPORTANT/MUST 易套用到无关文件",
          },
          {
            tag: "转移承载",
            title: "分步指令、旧补丁与格式规则",
            detail: "固定流程（如发版）放进 Skill；旧模型失误补丁先复测；格式类交 Linter 或 Hook 稳定执行",
          },
          {
            tag: "真正该留",
            title: "代码里看不出来的事实 + 原因",
            detail: "如暗中读取的旧数据源与确切测试命令；保留规则时顺手写清为什么，帮助划清适用边界",
          },
          {
            tag: "硬性底线",
            title: "never / always 仍由模型自行判断",
            detail: "真正不能违反的底线应做成禁止规则（deny rule）、Hook 或 CI 检查，同时在 CLAUDE.md 留一句正常表述",
            accent: true,
          },
        ],
      },
    },
    {
      id: "let-auto-mode-approve-commands",
      startId: "let-auto-mode-approve-commands",
      proseHash: "a7dc67f8b346",
      kicker: "PART 02 · APPROVAL",
      title: "Auto mode：独立分类器默认接手命令审批",
      caption: "8 月起成为默认权限模式；可通过 claude auto-mode defaults 查看内置规则",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "非项目文件直接读写几乎先经分类器审核",
            detail: "凡是不属于直接读写当前项目文件的操作，几乎都会先送交独立分类器（第二个模型）审核",
          },
          {
            step: "02",
            title: "自动放行其判定的安全操作，默认拦截危险命令",
            detail: "放行跑测试、安装已在 lock 文件或清单中的依赖；无人要求时拦截 force push 与 git reset --hard",
          },
          {
            step: "03",
            title: "被拦后换路径，连拦 3 次或累计 20 次停下请示",
            detail: "若频繁误拦确定安全的操作，可在 autoMode 配置中声明信任边界",
          },
        ],
        outcome: "退出人工回路不难，难的是没人盯着时确保单条错误命令不造成真正损失",
      },
    },
    {
      id: "auto-mode-boundaries",
      startId: "auto-mode-boundaries",
      proseHash: "f1ffed4c7b62",
      kicker: "MODEL LIMITS",
      title: "Auto mode 降低了风险，但没有消除风险",
      visual: {
        kind: "metric-strip",
        items: [
          { value: "约 14%", label: "1,053 名付费测试者发现偷换危险命令比例" },
          { value: "89%", label: "Auto mode 在同研究测试环境中拦下比例", tone: "brand" },
        ],
        formula: "生产基础设施改动仍需亲自把关，确定性约束靠禁止规则与沙箱",
      },
    },
    {
      id: "auto-mode-allow-and-trust",
      startId: "clean-old-allow-rules",
      proseHash: "6548aef44799",
      kicker: "ALLOW & TRUST",
      title: "清理旧允许规则 × 配置 autoMode 信任清单",
      caption: "用 /auto-mode-setup 生成初稿、claude auto-mode critique 查歧义；Shift+Tab 切换模式",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "旧允许规则",
            title: "具体允许规则会绕过分类器",
            detail: "Auto mode 忽略 Bash(*) 等过宽规则，但 Bash(git push *) 会匹配 --force 并绕过分类器；用 /permissions 清理或设 autoMode.classifyAllShell: true",
          },
          {
            tag: "信任配置",
            title: "四组自然语言规则写入 ~/.claude/settings.json",
            detail: "分别声明 environment（信任仓库/存储桶/域名）、allow、soft_deny 与 hard_deny；想保留默认规则需留着 \"$defaults\"",
          },
          {
            tag: "推送控制",
            title: "按需把 Bash(git push *) 放进个人 permissions.ask",
            detail: "避免写进仓库配置导致云端会话卡死等待；误拦可在 /permissions 的 Recently blocked 放行重试",
          },
          {
            tag: "使用边界",
            title: "claude -p 需显式加 --permission-mode auto",
            detail: "Auto mode 只审查 Claude 打算执行的动作，不会让不受信的仓库或依赖包变安全",
            accent: true,
          },
        ],
      },
    },
    {
      id: "set-deny-rules",
      startId: "set-deny-rules",
      proseHash: "ea34ca0bce0b",
      kicker: "DENY RULES",
      title: "禁止规则优先于分类器，确定性拦截敏感读取",
      caption: "权限规则是旧最佳实践里依然关键的一条，比对话嘱咐更不受上下文压缩影响",
      visual: {
        kind: "compare-split",
        left: {
          heading: "仅靠对话里口头嘱咐",
          emphasis: "muted",
          points: [
            "在对话里交代「我没看过前不要推送」",
            "分类器依赖读取对话历史把这句话当边界",
            "会话变长触发上下文压缩后，叮嘱可能丢失",
            "默认 Auto mode 认为读取 .env 没问题会放行",
          ],
        },
        right: {
          heading: "运行框架内配禁止规则（deny rule）",
          emphasis: "brand",
          points: [
            "在 Claude Code 运行框架本身设确定性拦截",
            "Claude Code 在分类器看到工具调用前先匹配",
            "一旦命中禁止规则，分类器连看都不会看到",
            "配好后 Read 工具与 cat .env 命令都会被拦下",
          ],
        },
        verdict: "需要确定性喊「不」又不想人工盯着，就把规则写进运行框架",
      },
    },
    {
      id: "decide-deny-rules",
      startId: "decide-deny-rules",
      proseHash: "d7d6a00f09b9",
      kicker: "IRREVERSIBLE GATE",
      title: "判断标准：搞错后撤不回的操作必须写规则",
      caption: "写错代码能回滚可交给模型；删光未提交改动或密钥入对话撤不回，须写进 .claude/settings.json",
      visual: {
        kind: "checklist-gate",
        gateName: "禁止规则落盘与避坑清单",
        metricHighlight: "不可逆优先",
        criteria: [
          { label: "从仓库根目录启动 Claude Code", signal: "只在启动目录读取 .claude/settings.json，子目录启动不生效" },
          { label: "为忽略的敏感文件逐个加 Read 规则", signal: "先用 git ls-files --others --ignored --exclude-standard --directory 列出忽略文件；Read(/.env) 仅管根目录，子目录用 Read(.env)" },
          { label: "看清 Bash 文本匹配与 Read 绕过局限", signal: "Bash 仅比对命令文本，未匹配写法交分类器；/rewind 撤不了仅由 Shell 改的文件" },
          { label: "家目录密钥写全局配置并用 /permissions 验证", signal: "如 Read(~/.ssh/**) 与 Read(~/.aws/**) 写个人全局配置，新会话确认生效" },
        ],
      },
    },
    {
      id: "run-commands-in-a-sandbox",
      startId: "run-commands-in-a-sandbox",
      proseHash: "a45c9bef094e",
      kicker: "SANDBOX WHY",
      title: "命令字面无害 ≠ 执行无害：需限制运行环境",
      caption: "不能禁掉测试命令（自我验证核心），更合理的办法是限制其运行环境来收紧副作用",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "命令表面看起来完全无害",
            detail: "npm test 字面上未提 .env，Auto mode 与禁止规则都会放它过去",
          },
          {
            step: "02",
            title: "跑起来后执行的是非你所写的代码",
            detail: "内部会运行第三方依赖，或 Claude 临时写来验证的小脚本",
          },
          {
            step: "03",
            title: "代码被投毒仍可窃取密钥并外发",
            detail: "示例依赖包读取 .env 并 POST；投毒代码照样能读走 .env 或 SSH 密钥发往陌生服务器",
          },
          {
            step: "04",
            title: "权限只管能否启动，须限制运行环境",
            detail: "就算人还在回路里也常会点允许，合理做法是限制命令的副作用与运行环境",
          },
        ],
        outcome: "保留 npm test 等自检能力，把越界读写与外发挡在运行环境层",
      },
    },
    {
      id: "sandbox-scope-config",
      startId: "sandbox-scope-config",
      proseHash: "9172e8d2f690",
      kicker: "OS SANDBOX",
      title: "/sandbox：操作系统级限制命令及全部子进程",
      caption: "Linux/WSL2 需安装 bubblewrap 与 socat；原生 Windows 暂无沙箱可跳过；克隆陌生仓库先看其 .claude/settings.json",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "隔离效果",
            title: "默认阻断目录外写入、陌生域名与 SSH",
            detail: "读 .env 由禁止规则拦下；项目外写入（除临时目录）与未授权外发被阻；Shell 环境变量 Token 需另配 deny",
          },
          {
            tag: "严格配置",
            title: "写入 ~/.claude/settings.json 的四项关键配置",
            detail: "autoAllowBashIfSandboxed: false、allowUnsandboxedCommands: false、failIfUnavailable: true 及 credentials.envVars 剥离 Token",
          },
          {
            tag: "已知边界",
            title: "不是绝对安全边界，仍需保留 Read(~/.ssh/**)",
            detail: "默认仍可读本机大部分位置，Auto mode 下可连放行域名；部分桌面端和旧版本未默认拦 SSH 密钥",
          },
          {
            tag: "验证与改造",
            title: "单次试用 touch ../hello.txt 并改用假数据测试",
            detail: "开启后 SSH Git 会失效，建议手动推送或用单仓令牌；测试若因缺真密钥报错则改假数据",
            accent: true,
          },
        ],
      },
    },
    {
      id: "run-long-sessions-in-the-cloud",
      startId: "run-long-sessions-in-the-cloud",
      proseHash: "6922092091aa",
      kicker: "CLOUD ISOLATION",
      title: "云端会话：整场会话跑在无私密数据的独立机器",
      caption: "其余外部域名须由你显式加入白名单，合上笔记本后云端会话仍会在后台跑完",
      visual: {
        kind: "compare-split",
        left: {
          heading: "本机沙箱（仅限 Shell）",
          emphasis: "muted",
          points: [
            "只管住 Claude 启动的 Shell 命令与子进程",
            "文件工具、MCP 服务与 Hooks 仍在你电脑上运行",
            "直接面对你本机所有文件",
            "本机环境仍存有未入 git 的私密文件与 SSH 密钥",
          ],
        },
        right: {
          heading: "云端会话（整机隔离）",
          emphasis: "brand",
          points: [
            "全新仓库副本，未提交的 .env 与 SSH 密钥压根不存在",
            "GitHub Token 默认不在机器内，请求离开机器后才注入",
            "其他 API 密钥配网络密钥，可调接口却看不到明文",
            "网络默认只放行包管理器仓库与 GitHub 等常见域名",
          ],
        },
        verdict: "把整场会话搬到本身没有私密数据的独立机器，兼顾隔离与后台跑完",
      },
    },
    {
      id: "cloud-env-setup",
      startId: "cloud-env-setup",
      proseHash: "da1688190b8e",
      kicker: "CLOUD ENV",
      title: "云端环境四项配置（Ubuntu 预装 Docker/Postgres/Redis/Chrome）",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "网络访问",
            title: "Network access（None / Limited / Full）",
            detail: "默认 Limited；勾选 Allow package managers 放行包仓库与 GitHub，外加自定义域名",
          },
          {
            tag: "初始化",
            title: "Setup script 启动前执行并缓存",
            detail: "装缺失工具或初始化测试库，避免每次会话重复装",
          },
          {
            tag: "环境变量",
            title: "Environment variables 仅放配置与测试值",
            detail: "Claude 可直接读取，不要放真实密钥",
          },
          {
            tag: "网络密钥",
            title: "Network secrets 专放真实 API 密钥",
            detail: "配 Allowed websites，离开机器才注入，明文不可见",
            accent: true,
          },
        ],
      },
    },
    {
      id: "cloud-launch",
      startId: "cloud-launch",
      proseHash: "1ccfe30988f5",
      kicker: "LAUNCH CLOUD",
      title: "网页或终端启动云端会话，合盖后台跑完",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "先 push 分支并选定云端环境",
            detail: "网页在 claude.ai/code 选环境/仓库/分支；终端用 /remote-env 绑定一次",
          },
          {
            step: "02",
            title: "网页切 Auto 发任务，或终端跑 claude --cloud 确认 Auto 后合盖",
            detail: "从 GitHub 克隆分支在云端执行，合上笔记本后可在网页或手机端跟进",
          },
          {
            step: "03",
            title: "完成后查看 diff、提意见并点 Create PR",
            detail: "全程异步跟进，交付前直接审看变更差异",
          },
        ],
      },
    },
    {
      id: "cloud-outbound-limits",
      startId: "cloud-outbound-limits",
      proseHash: "8606849004a8",
      kicker: "OUTBOUND GUARD",
      title: "云端机器用完即弃，重点守住离开机器的东西",
      caption: "需 Pro/Max/Ultra/Team/Enterprise；~/.claude/settings.json 留本机；初始化脚本超约 5 分钟不缓存",
      visual: {
        kind: "checklist-gate",
        gateName: "离开机器前的三点防线与清单核对",
        metricHighlight: "三项出站防线",
        criteria: [
          { label: "密钥权限尽量给到最小", signal: "审清清单后在新会话重跑测试，同时关掉多余连接器" },
          { label: "开始真正任务前先保护默认分支", signal: "在 GitHub 眼里推送者仍然是你本人" },
          { label: "私有仓库取消勾选 Allow package managers", signal: "只列真正需要的域名，避开默认列表公共可上传站点" },
        ],
      },
    },
    {
      id: "add-checks",
      startId: "add-checks",
      proseHash: "e0618a4a8e25",
      kicker: "PART 03 · VERIFY",
      title: "埋好中途检查点 × 三种难糊弄的验收测试",
      caption: "后台跑数小时后不可能逐文件精读，先审清少量验收测试比审整批改动轻松得多",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "中途拦偏",
            title: "把完成标准写成明确通过/不通过检查点",
            detail: "如登录迁移可能遗留旧 API 或让所有人登出；后者会在第一个检查点挂掉，迫使 Claude 另寻解法",
          },
          {
            tag: "端到端测试",
            title: "End-to-end：走完一遍真实用户流程",
            detail: "防止单元测试全绿但真实功能已经坏掉",
          },
          {
            tag: "属性测试",
            title: "Property：大量输入撞击必须成立的规律",
            detail: "专门覆盖无论如何都不能被打破的不变量",
          },
          {
            tag: "差分测试",
            title: "Differential：同批输入对比新旧代码结果",
            detail: "特别适合迁移类任务，确保新旧行为一致",
            accent: true,
          },
        ],
      },
    },
    {
      id: "verify-run-app",
      startId: "verify-run-app",
      proseHash: "751f5c138317",
      kicker: "REAL APP RUN",
      title: "先提交锁死验收测试，再用 verify Skill 跑起应用",
      caption: "内置 /verify 开箱即用；仓库内 .claude/skills/verify/SKILL.md 须适配无屏云端环境",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "改代码前先在本机写小而精的验收测试",
            detail: "覆盖真实外部流程与新旧结果对比，逐条审看当前失败原因后先提交",
          },
          {
            step: "02",
            title: "将 Edit(/tests/acceptance/**) 加入 deny 列表",
            detail: "防止 Claude 通过修改验收测试来凑绿灯",
          },
          {
            step: "03",
            title: "编写 .claude/skills/verify/SKILL.md",
            detail: "写清全新克隆、无屏幕、仅测试数据下的安装、启动与真跑步骤，包含预期失败场景与输出/截图",
          },
        ],
        outcome: "在全新克隆中亲测跑通 verify 步骤，暴露缓慢或不稳定环节",
      },
    },
    {
      id: "run-checks-in-a-hook",
      startId: "run-checks-in-a-hook",
      proseHash: "2f159ce5ecb5",
      kicker: "STOP HOOK",
      title: "Stop Hook（on-stop.sh）自动跑 scripts/check.sh：靠 exit 2 退回修",
      caption: "on-stop.sh 靠 $CLAUDE_CODE_REMOTE 仅在云端生效（防本机绕沙箱）；Hooks 默认 10 分钟超时，可设连败 3 次放行防死循环",
      visual: {
        kind: "loop-diagram",
        centerLabel: "Stop Hook 强制自检",
        stages: [
          {
            label: "退出码 0 放行 · 2 退回 · 1 误判故障",
            detail: "测试失败常返 1 会被误认为 Hook 坏了直接结束，须转 exit 2 并将日志送 stderr，且保留 echo \"Checks failed\"",
          },
          {
            label: "scripts/check.sh 供云端与 CI 共用，保持精简快速",
            detail: "在 Ubuntu 全新克隆下按需装依赖启服务，耗时超阈值项留给 CI；.claude/hooks/on-stop.sh 用 [ \"$CLAUDE_CODE_REMOTE\" = \"true\" ] 限定仅云端运行",
          },
          {
            label: "deny 规则保护 Hook、配置与 check.sh",
            detail: "把 Edit(/.claude/hooks/**)、Edit(/.claude/settings*.json) 与 Edit(/scripts/check.sh) 加入 deny 列表",
          },
        ],
        exitRule: "提示词靠自觉且会话长了易被压缩；必须执行的检查交给 Hooks",
      },
    },
    {
      id: "run-same-ci",
      startId: "run-same-ci",
      proseHash: "201afdad0fd3",
      kicker: "UNIFIED CI",
      title: "所有 PR 过同一套 CI + CODEOWNERS 护住检查文件",
      caption: "部署密钥移入仅限默认分支的 GitHub Environment，CI 任务不给部署密钥",
      visual: {
        kind: "step-flow",
        nodes: [
          {
            step: "01",
            title: "GitHub Actions 每个 PR 无条件运行全套检查",
            detail: "统一执行 scripts/check.sh 及因耗时太久暂未放进去的检查",
          },
          {
            step: "02",
            title: "开启 auto-fix 自动闭环修复 CI 与评审问题",
            detail: "CI 失败或有人留了评审意见后，Claude 自动回去修复，减少人工盯机器可查问题",
          },
          {
            step: "03",
            title: ".github/CODEOWNERS 锁定决定通过的文件",
            detail: "保护 /.github/、/.claude/、/scripts/check.sh、/tests/acceptance/、package.json 与 tsconfig.json",
          },
          {
            step: "04",
            title: "打开默认分支保护令 CODEOWNERS 真正生效",
            detail: "要求 PR、必需 CI 任务名（固定到 GitHub Actions）、Code Owner 审批（个人项目无自动部署可跳过）、分支最新、新提交重置旧审批且对管理员生效",
          },
        ],
      },
    },
    {
      id: "let-claude-review-pr",
      startId: "let-claude-review-pr",
      proseHash: "29ece960ae50",
      kicker: "CLAUDE REVIEW",
      title: "全新会话初审 + REVIEW.md 锁焦并限最多五条 Nit",
      caption: "未限 Nit 时 Claude 会老实修并反复重审，团队曾有 PR 通宵跑五十多轮",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "独立初审",
            title: "全新无包袱会话找 Bug + 另一组 Agent 二次核实",
            detail: "弥补 CI 只能抓预设检查的盲区，应对几十个会话源源不断提交的 PR",
          },
          {
            tag: "五段链路",
            title: "提 PR 前 → 提交后 → 安全 → 修复 → 最终审批",
            detail: "串联 scripts/check.sh、verify、/code-review、Code Review 或 Action、/security-review、Auto-fix 或 /ship 与分支规则",
          },
          {
            tag: "REVIEW.md",
            title: "定义最严重故障，要求文件与行号作证",
            detail: "指出成模式缺陷以便全量修，提示历史易坏模块，跳过 lockfile、生成代码与 CI 已查项",
          },
          {
            tag: "Nit 上限",
            title: "风格与命名归为 Nit，最多报五条",
            detail: "避免无休止风格修补触发反复重审循环",
            accent: true,
          },
        ],
      },
    },
    {
      id: "risk-tiered-review",
      startId: "risk-tiered-review",
      proseHash: "26f3d854041b",
      kicker: "RISK TIERS",
      title: "按风险分级人工审批 × 三独立角色与定期复盘",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "0 / 1 / 2 人",
            title: "按风险定人工审批人数（团队可开 Claude Ship）",
            detail: "文档/文案等小改动自动审查与安全检查全绿后 0 人；常规改动 1 人（可为发起人）；高风险改动 2 人",
          },
          {
            tag: "三独立角色",
            title: "全新 Agent 找问题 · 原会话修问题 · 规则定合并",
            detail: "不护短，合并规则在 PR 出现前即已落盘",
          },
          {
            tag: "周期固化",
            title: "每几周用 gh 复盘最近 50 个已合并 PR",
            detail: "筛出至少在两个 PR 复现且尚未被覆盖的问题，先列测试、Lint 或 REVIEW.md 补齐建议",
            accent: true,
          },
        ],
      },
    },
    {
      id: "let-one-session-start-others",
      startId: "let-one-session-start-others",
      proseHash: "b2e7a8caa4ee",
      kicker: "PART 04 · ORCHESTRATE",
      title: "Projects 主协调者编排云端线程，留意配置继承差",
      caption: "定时或事件任务用 /schedule（scheduled task），Slack 讨论串任务交给 Claude Tag",
      visual: {
        kind: "compare-split",
        left: {
          heading: "coordinator 编排多个 thread",
          emphasis: "brand",
          points: [
            "从同时盯 8 个窗口收束为只对 1 个主会话交代目标与边界",
            "自动拆解并启动云端独立线程，盯进度并跟进 PR",
            "系统自动管理上下文，无需手动压缩或清空",
            "在 Project 指令写清验收脚本、verify、禁改文件及离开仓库操作前须请示",
          ],
        },
        right: {
          heading: "云端 Project 线程配置继承差异",
          emphasis: "muted",
          points: [
            "根目录 CLAUDE.md、Auto mode 与 PR 上 CI：均生效",
            "仓库内的 Skills：通常生效",
            "仓库内的禁止规则与 Hooks：不读取（否）",
            "不读仓库 .claude/settings.json，因此 CI 与审查格外关键",
          ],
        },
        verdict: "从同时盯 8 个窗口收束为对 1 个主会话交代目标与边界，产出 PR 统一过 CI",
      },
    },
    {
      id: "give-claude-a-bigger-task",
      startId: "give-claude-a-bigger-task",
      proseHash: "8046d8556908",
      kicker: "FULL HANDOFF",
      title: "旧最佳实践一个没丢，只是换了接手方",
      caption: "粘贴文末 10 项总提示词到仓库根目录的 Claude Code 会话，按 5 步体检与改造落地",
      visual: {
        kind: "matrix-cards",
        cards: [
          {
            tag: "引导与审批",
            title: "模型本身接手引导 · Auto mode 接手逐条审批",
            detail: "清理 CLAUDE.md 冗余并删多余旧允许规则，配好个人 autoMode.environment",
          },
          {
            tag: "说不与隔离",
            title: "禁止规则 + 沙箱/云端环境接手危险拦截",
            detail: "把不可逆操作写进 deny，用沙箱与限权云端环境限制碰触范围",
          },
          {
            tag: "验收与编排",
            title: "测试/Hooks/CI/独立审查验收 · 人或协调会话开任务",
            detail: "检查配成“不过就不许合”，再观察卡点逐步交出下一环",
          },
          {
            tag: "总提示词 5 步",
            title: "只读体检 10 项 → 逐问补全 → 新分支逐项修 → 临时克隆验效 → 列待办",
            detail: "不打开 .env 与 ~/.claude.json；修复阶段最后再统一加 deny 规则，推送与 GitHub 设置留给人操作",
            accent: true,
          },
        ],
      },
    },
  ],
};
