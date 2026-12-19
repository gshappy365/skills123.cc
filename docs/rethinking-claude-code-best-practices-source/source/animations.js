// 12 个原创中文交互动画（忠实还原 claude.dev 原文图表风格与配色）
(function () {
  const C = {
    bg: "#141413",
    card: "#1f1e1c",
    cardBorder: "#4e4b45",
    dotted: "#55524c",
    text: "#f0eee6",
    muted: "#9c988e",
    coral: "#d97757",
    green: "#4eba6f",
    greenBg: "#173321",
    blue: "#a5b4fc",
    blueBg: "#1d2238",
    red: "#f06b7f",
    redBg: "#3a1820",
    amber: "#f5b841",
    amberBg: "#332611",
    white: "#f5f4ef",
  };

  function el(tag, attrs = {}, parent = null) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, v);
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function svgText(parent, x, y, text, opts = {}) {
    const t = el("text", {
      x, y,
      fill: opts.fill || C.text,
      "font-size": opts.size || 15,
      "font-weight": opts.weight || 500,
      "text-anchor": opts.anchor || "start",
      "dominant-baseline": opts.baseline || "central",
      class: opts.mono ? "mono" : "",
    }, parent);
    t.textContent = text;
    return t;
  }

  function caption(svg, text) {
    const t = svgText(svg, 32, 34, text, { fill: C.text, size: 19, weight: 600 });
    t.setAttribute("class", "anim-caption");
    return t;
  }

  function startSquare(parent, x, y, s = 18) {
    return el("rect", {
      x: x - s / 2, y: y - s / 2, width: s, height: s, rx: 5,
      fill: C.card, stroke: "#827e76", "stroke-width": 2,
    }, parent);
  }

  function goalSquare(parent, x, y, s = 34, active = true) {
    const g = el("g", {}, parent);
    const rect = el("rect", {
      x: x - s / 2, y: y - s / 2, width: s, height: s, rx: 7,
      fill: active ? C.green : C.card,
      stroke: C.green,
      "stroke-width": active ? 0 : 2,
    }, g);
    const check = el("path", {
      d: `M${x - 8} ${y + 0.5} l5.5 5.5 l10.5 -11`,
      fill: "none",
      stroke: active ? "#111a14" : C.green,
      "stroke-width": 3,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      opacity: active ? 1 : 0.25,
    }, g);
    return { g, rect, check };
  }

  function userBadge(parent, x, y, r = 17) {
    const g = el("g", { transform: `translate(${x},${y})` }, parent);
    el("circle", { cx: 0, cy: 0, r, fill: C.bg, stroke: C.blue, "stroke-width": 2.2 }, g);
    el("circle", { cx: 0, cy: -4.5, r: 4.5, fill: C.blue }, g);
    el("path", { d: "M-8.5 9.5 c1.5 -5.5 15.5 -5.5 17 0", fill: C.blue }, g);
    return g;
  }

  function shieldBadge(parent, x, y) {
    const g = el("g", { transform: `translate(${x},${y})` }, parent);
    el("path", {
      d: "M0 -18 L14 -12 V-1 C14 9 7 15 0 18 C-7 15 -14 9 -14 -1 V-12 Z",
      fill: C.blueBg, stroke: C.blue, "stroke-width": 2.2, "stroke-linejoin": "round",
    }, g);
    el("path", {
      d: "M-5.5 0 l3.5 3.5 l7.5 -8",
      fill: "none", stroke: C.blue, "stroke-width": 2.4, "stroke-linecap": "round", "stroke-linejoin": "round",
    }, g);
    return g;
  }

  function cloudIcon(parent, x, y, color = C.muted, scale = 1) {
    const g = el("g", { transform: `translate(${x},${y}) scale(${scale})` }, parent);
    el("path", {
      d: "M-9 5 h17 a4.5 4.5 0 0 0 .5 -9 a6 6 0 0 0 -11.5 -1.5 a4 4 0 0 0 -6 4 a3.5 3.5 0 0 0 0 6.5 z",
      fill: "none", stroke: color, "stroke-width": 1.8, "stroke-linejoin": "round",
    }, g);
    return g;
  }

  function pill(parent, x, y, w, h, label, opts = {}) {
    const g = el("g", {}, parent);
    const stroke = opts.stroke || C.cardBorder;
    const fill = opts.fill || C.card;
    const color = opts.color || C.text;
    el("rect", {
      x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 9,
      fill, stroke, "stroke-width": opts.strokeWidth || 1.8,
    }, g);
    if (opts.icon === "check") {
      svgText(g, x - 9, y, label, { fill: color, size: opts.size || 14, anchor: "middle", weight: 600, mono: opts.mono });
      el("path", {
        d: `M${x + w / 2 - 20} ${y} l4 4 l8 -8`,
        fill: "none", stroke: opts.iconColor || color, "stroke-width": 2.2, "stroke-linecap": "round", "stroke-linejoin": "round",
      }, g);
    } else if (opts.icon === "x") {
      svgText(g, x - 9, y, label, { fill: color, size: opts.size || 14, anchor: "middle", weight: 600, mono: opts.mono });
      const ix = x + w / 2 - 15;
      el("path", {
        d: `M${ix - 4.5} ${y - 4.5} l9 9 M${ix + 4.5} ${y - 4.5} l-9 9`,
        fill: "none", stroke: opts.iconColor || C.red, "stroke-width": 2.3, "stroke-linecap": "round",
      }, g);
    } else {
      svgText(g, x, y, label, { fill: color, size: opts.size || 14, anchor: "middle", weight: 600, mono: opts.mono });
    }
    return g;
  }

  function show(node, visible, ty = 0) {
    node.style.transition = "opacity 0.4s ease, transform 0.4s ease";
    node.style.opacity = visible ? "1" : "0";
    if (ty !== 0) node.style.transform = visible ? "translateY(0)" : `translateY(${ty}px)`;
  }

  function drawLine(pathEl, ratio) {
    const len = pathEl._len || (pathEl._len = pathEl.getTotalLength());
    pathEl.style.strokeDasharray = `${len}`;
    pathEl.style.strokeDashoffset = `${len * (1 - Math.max(0, Math.min(1, ratio)))}`;
    pathEl.style.transition = "stroke-dashoffset 0.55s ease";
  }

  function makeStepPlayer(container, durationMs, phases, onPhase) {
    let playing = true;
    let step = 0;
    let timer = null;
    let inView = false;

    const btnToggle = container.querySelector("[data-anim-toggle]");
    const btnReplay = container.querySelector("[data-anim-replay]");

    function render(idx) {
      step = idx % phases;
      onPhase(step);
    }

    function schedule() {
      clearTimeout(timer);
      if (!playing || !inView) return;
      const wait = typeof durationMs === "function" ? durationMs(step) : durationMs;
      timer = setTimeout(() => {
        render(step + 1);
        schedule();
      }, wait);
    }

    if (btnToggle) {
      btnToggle.addEventListener("click", () => {
        playing = !playing;
        btnToggle.textContent = playing ? "暂停" : "播放";
        if (playing) schedule();
        else clearTimeout(timer);
      });
    }
    if (btnReplay) {
      btnReplay.addEventListener("click", () => {
        render(0);
        if (playing) schedule();
      });
    }

    render(0);

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      playing = false;
      if (btnToggle) btnToggle.textContent = "播放";
      render(phases - 1);
      return;
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          inView = e.isIntersecting;
          if (inView && playing) schedule();
          else clearTimeout(timer);
        });
      }, { threshold: 0.25 });
      obs.observe(container);
    } else {
      inView = true;
      schedule();
    }
  }

  const BUILDERS = {
    // 1. 旧模式：人工逐条审批
    1(svg, fig) {
      const cap = caption(svg, "今年早期的 Claude Code：每一步都要人来把关");
      // Prompt bubble
      const bubble = el("g", {}, svg);
      el("rect", { x: 430, y: 76, width: 325, height: 42, rx: 14, fill: "#262522", stroke: "#3a3833" }, bubble);
      svgText(bubble, 592, 97, "auth.test.ts 报错了，帮我修一下？", { anchor: "middle", size: 15, fill: C.text });

      // Dotted baseline
      el("line", { x1: 58, y1: 230, x2: 722, y2: 230, stroke: C.dotted, "stroke-width": 2.4, "stroke-dasharray": "2 8" }, svg);
      const curveD = "M58 230 Q180 155 295 230 T535 230 Q625 162 722 230";
      const line = el("path", { d: curveD, fill: "none", stroke: C.coral, "stroke-width": 3, "stroke-linecap": "round" }, svg);
      drawLine(line, 0);

      startSquare(svg, 58, 230);
      const goal = goalSquare(svg, 738, 230, 38, false);

      const user = userBadge(svg, 536, 146);
      const nodes = [
        { x: 102, y: 207, stem: 34, w: 80, label: "Read", opts: { stroke: "#6c6962" } },
        { x: 196, y: 193, stem: 38, w: 92, label: "Edit", opts: { stroke: C.blue, icon: "check", iconColor: C.blue } },
        { x: 295, y: 230, stem: 42, w: 154, label: "Bash npm test", opts: { stroke: C.blue, icon: "check", iconColor: C.blue, size: 13 } },
        { x: 396, y: 266, stem: 34, w: 92, label: "Edit", opts: { stroke: C.blue, icon: "check", iconColor: C.blue } },
        { x: 536, y: 229, stem: 38, w: 224, label: "Bash git reset --hard", opts: { stroke: C.red, fill: C.redBg, color: C.red, icon: "x", size: 13 } },
      ].map((n) => {
        const g = el("g", {}, svg);
        el("line", { x1: n.x, y1: n.y, x2: n.x, y2: n.y + n.stem, stroke: n.opts.stroke, "stroke-width": 1.8 }, g);
        el("rect", { x: n.x - 4, y: n.y - 4, width: 8, height: 8, rx: 2, fill: n.opts.stroke }, g);
        pill(g, n.x, n.y + n.stem + 18, n.w, 34, n.label, n.opts);
        return g;
      });

      const caps = [
        "今年早期的 Claude Code：每一步都要人来把关",
        "读取文件直接放行，但编辑代码需要你点允许",
        "跑测试、再改代码，都要逐条人工确认",
        "遇到 git reset --hard，你手动点拒绝",
        "最后一路走完，任务才到达终点",
      ];
      makeStepPlayer(fig, 1750, 5, (s) => {
        cap.textContent = caps[s];
        drawLine(line, [0.22, 0.45, 0.65, 0.85, 1][s]);
        show(bubble, true);
        show(nodes[0], s >= 0);
        show(nodes[1], s >= 1);
        show(nodes[2], s >= 2);
        show(nodes[3], s >= 2);
        show(nodes[4], s >= 3);
        show(user, s >= 1);
        goal.rect.setAttribute("fill", s >= 4 ? C.green : C.card);
        goal.rect.setAttribute("stroke-width", s >= 4 ? "0" : "2");
        goal.check.setAttribute("stroke", s >= 4 ? "#111a14" : C.green);
        goal.check.setAttribute("opacity", s >= 4 ? "1" : "0.25");
      });
    },

    // 2. 新模式：云端并发 8 个槽位
    2(svg, fig) {
      const cap = caption(svg, "现在：同时在云端跑多个会话，并各自验证结果");
      const labels = [
        "设置页文案调整",
        null,
        "冷启动崩溃修复",
        "登录超时排查",
        null,
        "账单重试机制",
        null,
        "设置页无障碍优化",
      ];
      const baseProg = [0.25, 0, 0.78, 0.46, 0, 0.62, 0, 0.34];
      const rows = labels.map((lbl, i) => {
        const y = 78 + i * 44;
        const g = el("g", {}, svg);
        if (!lbl) {
          el("rect", { x: 30, y, width: 650, height: 36, rx: 10, fill: "none", stroke: "#3b3934", "stroke-width": 1.6, "stroke-dasharray": "5 5" }, g);
          return { empty: true, g, y };
        }
        el("rect", { x: 30, y, width: 650, height: 36, rx: 10, fill: "#1a1917", stroke: "#48453f", "stroke-width": 1.6 }, g);
        cloudIcon(g, 52, y + 18, C.muted, 0.85);
        svgText(g, 72, y + 18, lbl, { size: 14, fill: C.text });
        el("line", { x1: 230, y1: y + 18, x2: 615, y2: y + 18, stroke: C.dotted, "stroke-width": 2, "stroke-dasharray": "2 7" }, g);
        const prog = el("line", { x1: 230, y1: y + 18, x2: 230, y2: y + 18, stroke: C.coral, "stroke-width": 2.6, "stroke-linecap": "round" }, g);
        const dot = el("circle", { cx: 230, cy: y + 18, r: 4.5, fill: C.coral }, g);
        const checks = [0.28, 0.56, 0.84].map((r) => {
          const cg = el("g", {}, g);
          const cx = 230 + (615 - 230) * r;
          el("rect", { x: cx - 7, y: y + 11, width: 14, height: 14, rx: 3.5, fill: C.green }, cg);
          el("path", { d: `M${cx - 3.5} ${y + 18} l2.5 2.5 l5 -5`, fill: "none", stroke: "#111", "stroke-width": 2, "stroke-linecap": "round" }, cg);
          cg.style.opacity = "0";
          return { cg, r };
        });
        const goal = el("rect", { x: 634, y: y + 6, width: 24, height: 24, rx: 5, fill: C.card, stroke: C.green, "stroke-width": 1.8 }, g);
        return { empty: false, g, prog, dot, checks, goal, y, base: baseProg[i] };
      });
      const user = userBadge(svg, 732, 235, 19);
      const userPositions = [100, 185, 290, 385, 140];
      makeStepPlayer(fig, 1550, 5, (s) => {
        user.style.transition = "transform 0.6s ease";
        user.setAttribute("transform", `translate(732,${userPositions[s]})`);
        cap.textContent = [
          "五个云端会话同时运行，人只需在旁边调度",
          "它们各自执行测试、逐步打勾验证",
          "完成一个就审查合并，再补开新任务",
          "其余会话不受影响，继续在后台推进",
          "你从逐条点允许，变成了统筹多条任务线",
        ][s];
        rows.forEach((r, idx) => {
          if (r.empty) return;
          const p = Math.min(1, r.base + s * 0.14 + (idx % 2) * 0.04);
          const xEnd = 230 + (615 - 230) * p;
          r.prog.setAttribute("x2", xEnd);
          r.dot.setAttribute("cx", xEnd);
          r.checks.forEach((c) => {
            c.cg.style.transition = "opacity 0.35s ease";
            c.cg.style.opacity = p >= c.r ? "1" : "0";
          });
          r.goal.setAttribute("fill", p >= 0.96 ? C.green : C.card);
        });
      });
    },

    // 3. CLAUDE.md 瘦身与 /doctor prompt-audit
    3(svg, fig) {
      const cap = caption(svg, "旧指令里的 IMPORTANT 让 Claude 走偏");
      const doc = el("g", {}, svg);
      el("rect", { x: 30, y: 74, width: 325, height: 186, rx: 10, fill: "#1a1917", stroke: "#48453f", "stroke-width": 1.6 }, doc);
      svgText(doc, 46, 98, "CLAUDE.md", { mono: true, size: 13, fill: C.muted, weight: 600 });
      const linesData = [
        { t: "运行测试：npm test", keep: true },
        { t: "IMPORTANT: 始终使用 auth helper", keep: false, reword: "在 API 路由中使用 auth helper（刷新令牌）" },
        { t: "修改前务必仔细思考", keep: false },
        { t: "参考旧版文件夹 src/legacy/v1/", keep: false },
        { t: "使用 2 个空格缩进", keep: false },
        { t: "不要在日志中打印用户邮箱", keep: true },
      ];
      const lineEls = linesData.map((d, i) => {
        const y = 128 + i * 22;
        const g = el("g", {}, doc);
        const bg = el("rect", { x: 40, y: y - 9, width: 305, height: 19, rx: 4, fill: "transparent" }, g);
        const txt = svgText(g, 48, y, d.t, { size: 11.5, fill: i === 1 ? C.red : C.text });
        return { g, bg, txt, d };
      });

      const auditBadge = pill(svg, 192, 294, 210, 32, "/doctor prompt-audit", { mono: true, size: 12, stroke: C.blue, fill: C.blueBg, color: C.blue });

      // Right side path
      el("line", { x1: 400, y1: 205, x2: 716, y2: 205, stroke: C.dotted, "stroke-width": 2.4, "stroke-dasharray": "2 8" }, svg);
      startSquare(svg, 400, 205, 16);
      const goal = goalSquare(svg, 732, 205, 34, true);

      const detourPath = el("path", {
        d: "M400 205 C450 205, 465 112, 520 112 S590 296, 650 296 S695 205, 716 205",
        fill: "none", stroke: C.red, "stroke-width": 2.8, "stroke-dasharray": "6 5",
      }, svg);
      const straightPath = el("path", {
        d: "M400 205 L716 205",
        fill: "none", stroke: C.coral, "stroke-width": 3,
      }, svg);
      const detours = [
        pill(svg, 518, 112, 92, 28, "billing.ts", { mono: true, size: 11.5, stroke: C.red, fill: C.redBg, color: C.red }),
        pill(svg, 576, 205, 92, 28, "search.ts", { mono: true, size: 11.5, stroke: C.red, fill: C.redBg, color: C.red }),
        pill(svg, 646, 296, 98, 28, "settings.ts", { mono: true, size: 11.5, stroke: C.red, fill: C.redBg, color: C.red }),
      ];

      makeStepPlayer(fig, 1900, 4, (s) => {
        cap.textContent = [
          "过时的“始终使用”指令，让 Claude 在无关文件里绕远路",
          "/doctor prompt-audit 标出旧模型规则和不存在的路径",
          "保留必要规则并写明原因，删掉多余内容",
          "精简后只留 3 条有效规则，执行路径直达终点",
        ][s];
        show(detourPath, s <= 1);
        detours.forEach((d) => show(d, s <= 1));
        show(straightPath, s >= 2);
        show(auditBadge, s >= 1);
        lineEls.forEach((l, i) => {
          if (s === 0) {
            l.txt.textContent = l.d.t;
            l.txt.setAttribute("fill", i === 1 ? C.red : C.text);
            l.bg.setAttribute("fill", i === 1 ? C.redBg : "transparent");
            l.g.style.opacity = "1";
          } else if (s === 1) {
            l.txt.textContent = l.d.t;
            l.bg.setAttribute("fill", l.d.keep ? "transparent" : "rgba(240,107,127,0.18)");
            l.txt.setAttribute("fill", l.d.keep ? C.green : C.red);
            l.g.style.opacity = "1";
          } else {
            if (i === 1) {
              l.txt.textContent = l.d.reword;
              l.txt.setAttribute("fill", C.green);
              l.bg.setAttribute("fill", C.greenBg);
              l.g.style.opacity = "1";
            } else if (l.d.keep) {
              l.txt.textContent = l.d.t;
              l.txt.setAttribute("fill", C.text);
              l.bg.setAttribute("fill", "transparent");
              l.g.style.opacity = "1";
            } else {
              l.g.style.opacity = "0.22";
              l.bg.setAttribute("fill", "transparent");
            }
          }
        });
      });
    },

    // 4. Auto mode 分类器
    4(svg, fig) {
      const cap = caption(svg, "Auto mode：由分类器自动放行安全命令、拦截危险命令");
      el("line", { x1: 54, y1: 215, x2: 720, y2: 215, stroke: C.coral, "stroke-width": 3 }, svg);
      startSquare(svg, 54, 215);
      goalSquare(svg, 738, 215, 38, true);

      const shield = shieldBadge(svg, 468, 128);
      svgText(svg, 468, 162, "分类器模型", { anchor: "middle", size: 12, fill: C.blue });

      const calls = [
        { x: 130, w: 80, label: "Read", opts: { stroke: "#6c6962" } },
        { x: 230, w: 80, label: "Edit", opts: { stroke: "#6c6962" } },
        { x: 372, w: 162, label: "Bash npm test", opts: { stroke: C.white, icon: "check", iconColor: C.white, size: 13 } },
        { x: 586, w: 218, label: "Bash git reset --hard", opts: { stroke: C.red, fill: C.redBg, color: C.red, icon: "x", size: 13 } },
      ].map((c) => {
        const g = el("g", {}, svg);
        el("line", { x1: c.x, y1: 215, x2: c.x, y2: 262, stroke: c.opts.stroke, "stroke-width": 2 }, g);
        el("rect", { x: c.x - 4, y: 211, width: 8, height: 8, rx: 2, fill: c.opts.stroke }, g);
        pill(g, c.x, 280, c.w, 38, c.label, c.opts);
        return g;
      });
      makeStepPlayer(fig, 1650, 4, (s) => {
        cap.textContent = [
          "项目内的读写操作（Read / Edit）直接运行",
          "需要执行外部命令时，交由独立的分类器判断",
          "安全的测试命令（npm test）自动放行",
          "没人要求过的 git reset --hard 被直接拦下",
        ][s];
        show(calls[0], true);
        show(calls[1], true);
        show(shield, s >= 1);
        show(calls[2], s >= 2);
        show(calls[3], s >= 3);
      });
    },

    // 5. Deny rules 优先于分类器
    5(svg, fig) {
      const cap = caption(svg, "默认情况下，Auto mode 会允许读取 .env");
      el("line", { x1: 58, y1: 210, x2: 718, y2: 210, stroke: C.coral, "stroke-width": 3 }, svg);
      startSquare(svg, 58, 210);
      goalSquare(svg, 738, 210, 38, true);

      const ruleCard = pill(svg, 392, 108, 290, 42, 'deny: "Read(/.env)"', { mono: true, size: 13.5, stroke: C.red, fill: C.redBg, color: C.red });
      const ruleSub = svgText(svg, 392, 144, ".claude/settings.json", { anchor: "middle", mono: true, size: 11.5, fill: C.muted });

      const envAllow = el("g", {}, svg);
      el("line", { x1: 392, y1: 210, x2: 392, y2: 262, stroke: C.green, "stroke-width": 2 }, envAllow);
      el("rect", { x: 388, y: 206, width: 8, height: 8, rx: 2, fill: C.green }, envAllow);
      pill(envAllow, 392, 280, 150, 38, "Read .env", { stroke: C.green, fill: C.greenBg, color: C.green, icon: "check", iconColor: C.green });

      const envDeny = el("g", {}, svg);
      el("line", { x1: 392, y1: 210, x2: 392, y2: 262, stroke: C.red, "stroke-width": 2 }, envDeny);
      el("rect", { x: 388, y: 206, width: 8, height: 8, rx: 2, fill: C.red }, envDeny);
      pill(envDeny, 392, 280, 172, 38, "Read .env", { stroke: C.red, fill: C.redBg, color: C.red, icon: "x" });

      pill(svg, 210, 280, 90, 34, "Edit", { stroke: "#6c6962" });
      el("line", { x1: 210, y1: 210, x2: 210, y2: 263, stroke: "#6c6962", "stroke-width": 1.8 }, svg);
      pill(svg, 586, 280, 128, 34, "继续完成任务", { stroke: C.blue, color: C.blue, size: 13 });
      el("line", { x1: 586, y1: 210, x2: 586, y2: 263, stroke: C.blue, "stroke-width": 1.8 }, svg);

      makeStepPlayer(fig, 1900, 3, (s) => {
        cap.textContent = [
          "默认情况下，Auto mode 会允许读取 .env",
          "在 .claude/settings.json 加上 deny 规则后",
          "分类器还没看到，读取请求就已经被直接拦下",
        ][s];
        show(ruleCard, s >= 1);
        show(ruleSub, s >= 1);
        show(envAllow, s === 0);
        show(envDeny, s >= 1);
      });
    },

    // 6. Sandbox 沙箱限制间接调用
    6(svg, fig) {
      const cap = caption(svg, "没有沙箱时，依赖包里的代码能偷读 .env 和密钥");
      const box = el("rect", { x: 96, y: 78, width: 455, height: 220, rx: 14, fill: "rgba(165,180,252,0.06)", stroke: C.blue, "stroke-width": 2.4, "stroke-dasharray": "7 5" }, svg);
      const boxLabel = svgText(svg, 114, 100, "操作系统沙箱（Sandbox）", { size: 13, fill: C.blue, weight: 600 });

      pill(svg, 214, 148, 175, 36, "Bash: npm test", { mono: true, size: 12.5, stroke: C.coral, color: C.coral });
      pill(svg, 214, 200, 175, 34, "src/auth/auth.test.ts", { mono: true, size: 11, stroke: "#6c6962" });
      const pkg = pill(svg, 214, 254, 220, 36, "node_modules/some-pkg", { mono: true, size: 11.5, stroke: C.amber, fill: C.amberBg, color: C.amber });

      const targets = [
        { y: 124, label: ".env", tag: "被 deny 拦下" },
        { y: 192, label: "~/.ssh", tag: "默认阻止" },
        { y: 260, label: "collector.example", tag: "域名未授权" },
      ].map((t) => {
        const g = el("g", {}, svg);
        const arrow = el("line", { x1: 325, y1: 254, x2: 590, y2: t.y, stroke: C.red, "stroke-width": 2.2 }, g);
        const node = pill(g, 668, t.y, 152, 36, t.label, { mono: true, size: 12, stroke: C.red, fill: C.redBg, color: C.red });
        const xMark = el("g", { transform: `translate(551,${(254 + t.y) / 2})` }, g);
        el("circle", { cx: 0, cy: 0, r: 11, fill: C.redBg, stroke: C.red, "stroke-width": 2 }, xMark);
        el("path", { d: "M-4 -4 l8 8 M4 -4 l-8 8", stroke: C.red, "stroke-width": 2.2, "stroke-linecap": "round" }, xMark);
        const tag = svgText(g, 668, t.y + 28, t.tag, { anchor: "middle", size: 11, fill: C.muted });
        return { g, arrow, xMark, tag };
      });

      makeStepPlayer(fig, 1950, 3, (s) => {
        cap.textContent = [
          "npm test 本身看起来安全，但它会运行第三方依赖代码",
          "开启沙箱后，deny 规则和网络白名单由操作系统强制执行",
          "偷读 .env、访问 ~/.ssh、外发数据全部被拦在墙外",
        ][s];
        show(box, s >= 1);
        show(boxLabel, s >= 1);
        targets.forEach((t) => {
          show(t.xMark, s >= 1);
          show(t.tag, s >= 2);
          t.arrow.setAttribute("stroke-dasharray", s >= 1 ? "4 5" : "none");
        });
        pkg.style.opacity = "1";
      });
    },

    // 7. 本机沙箱 vs 云端会话
    7(svg, fig) {
      const cap = caption(svg, "本机沙箱只包住命令行，其他工具仍在你的电脑上");
      // Left: Local machine
      el("rect", { x: 30, y: 74, width: 342, height: 245, rx: 12, fill: "#1a1917", stroke: "#48453f", "stroke-width": 1.8 }, svg);
      svgText(svg, 48, 98, "你的电脑", { size: 15, fontWeight: 700 });
      el("rect", { x: 46, y: 118, width: 310, height: 74, rx: 9, fill: C.blueBg, stroke: C.blue, "stroke-width": 1.8, "stroke-dasharray": "5 4" }, svg);
      svgText(svg, 60, 140, "沙箱内（受限）", { size: 12, fill: C.blue });
      svgText(svg, 60, 168, "Bash 命令及其子进程", { size: 13.5, fill: C.text });

      el("rect", { x: 46, y: 204, width: 310, height: 98, rx: 9, fill: "#231e1b", stroke: C.coral, "stroke-width": 1.6 }, svg);
      svgText(svg, 60, 226, "沙箱外（仍能碰到本机）", { size: 12, fill: C.coral });
      svgText(svg, 60, 254, "Read / Edit · WebFetch", { size: 13, fill: C.text });
      svgText(svg, 60, 280, "MCP 服务 · Hooks", { size: 13, fill: C.text });

      // Right: Cloud session
      const cloud = el("g", {}, svg);
      el("rect", { x: 422, y: 74, width: 348, height: 245, rx: 12, fill: "#16211a", stroke: C.green, "stroke-width": 2 }, cloud);
      cloudIcon(cloud, 448, 98, C.green, 1);
      svgText(cloud, 470, 98, "云端会话（独立环境）", { size: 15, fill: C.green });
      pill(cloud, 596, 148, 290, 38, "全新克隆的仓库副本", { stroke: C.green, fill: C.greenBg, color: C.text, icon: "check", iconColor: C.green });
      pill(cloud, 596, 200, 290, 36, "不含 .env / SSH 密钥 / GitHub Token", { stroke: "#5b5851", fill: "#1c1b19", color: C.muted, size: 12.5 });
      pill(cloud, 596, 252, 290, 36, "合上笔记本后继续跑完任务", { stroke: C.coral, fill: "#281e19", color: C.coral, size: 13 });
      svgText(cloud, 596, 296, "请求发出后才在外部自动注入凭据", { anchor: "middle", size: 11.5, fill: C.muted });

      makeStepPlayer(fig, 2000, 2, (s) => {
        cap.textContent = s === 0
          ? "本机沙箱只包住命令行，其他工具仍在你的电脑上"
          : "云端会话把整件事放进干净机器，合上电脑也能安心跑";
        show(cloud, s >= 1);
      });
    },

    // 8. 同一提示词发散 vs 设检查点收拢
    8(svg, fig) {
      const cap = caption(svg, "同一句提示词，不同运行可能停在完全不同的地方");
      startSquare(svg, 56, 198, 20);
      svgText(svg, 56, 162, "把登录迁移到新 API", { anchor: "middle", size: 12, fill: C.muted });

      // Divergent paths
      const badPaths = el("g", {}, svg);
      const b1 = el("path", { d: "M66 198 C220 198, 300 96, 650 96", fill: "none", stroke: C.amber, "stroke-width": 2.4, "stroke-dasharray": "5 5" }, badPaths);
      const b2 = el("path", { d: "M66 198 C260 198, 340 148, 650 148", fill: "none", stroke: C.amber, "stroke-width": 2.4, "stroke-dasharray": "5 5" }, badPaths);
      const b3 = el("path", { d: "M66 198 C240 198, 320 278, 650 278", fill: "none", stroke: C.red, "stroke-width": 2.4, "stroke-dasharray": "5 5" }, badPaths);
      pill(badPaths, 666, 96, 152, 30, "留着旧 API 没删", { stroke: C.amber, fill: C.amberBg, color: C.amber, size: 12 });
      pill(badPaths, 666, 148, 152, 30, "只迁了新登录", { stroke: C.amber, fill: C.amberBg, color: C.amber, size: 12 });
      pill(badPaths, 666, 278, 152, 30, "所有人被登出", { stroke: C.red, fill: C.redBg, color: C.red, size: 12 });

      // Guided path with checkpoints
      const good = el("g", {}, svg);
      el("line", { x1: 66, y1: 198, x2: 720, y2: 198, stroke: C.coral, "stroke-width": 3.2 }, good);
      const failDip = el("path", { d: "M170 198 C205 198, 215 262, 260 262 C305 262, 315 198, 360 198", fill: "none", stroke: C.red, "stroke-width": 2.6 }, good);
      pill(good, 260, 294, 156, 30, "未通过验收 → 换方案重试", { stroke: C.red, fill: C.redBg, color: C.red, size: 11.5 });
      const cps = [
        { x: 260, label: "验收测试" },
        { x: 430, label: "全量测试" },
        { x: 590, label: "类型检查" },
      ];
      cps.forEach((c) => {
        el("rect", { x: c.x - 10, y: 188, width: 20, height: 20, rx: 5, fill: C.green }, good);
        el("path", { d: `M${c.x - 5} 198 l3.5 3.5 l7 -7`, fill: "none", stroke: "#111", "stroke-width": 2.4, "stroke-linecap": "round" }, good);
        svgText(good, c.x, 166, c.label, { anchor: "middle", size: 13, fill: C.text, weight: 600 });
      });
      goalSquare(good, 738, 198, 36, true);

      makeStepPlayer(fig, 2100, 3, (s) => {
        cap.textContent = [
          "同一句提示词，不同运行可能停在完全不同的地方",
          "加上中途检查点后，会登出用户的方案第一步就挂掉",
          "Claude 自动换方案，逐关通过后才到达终点",
        ][s];
        show(badPaths, s === 0);
        show(good, s >= 1);
        show(failDip, s >= 1);
      });
    },

    // 9. Stop hook exit 1 vs exit 2
    9(svg, fig) {
      const cap = caption(svg, "测试失败返回 exit 1 时，Claude 会直接结束");
      // Row 1: exit 1
      const r1 = el("g", {}, svg);
      svgText(r1, 40, 108, "exit 1（误判为 Hook 出错）", { size: 14, fill: C.red, weight: 600 });
      el("line", { x1: 42, y1: 148, x2: 710, y2: 148, stroke: C.red, "stroke-width": 3, "stroke-dasharray": "6 4" }, r1);
      startSquare(r1, 42, 148, 16);
      pill(r1, 250, 148, 146, 36, "测试失败 (exit 1)", { stroke: C.red, fill: C.redBg, color: C.red, size: 12.5 });
      pill(r1, 560, 148, 224, 36, "Claude 直接停下来，留着报错", { stroke: C.red, fill: "#281a1d", color: C.red, size: 12.5 });

      // Row 2: exit 2
      const r2 = el("g", {}, svg);
      svgText(r2, 40, 222, "exit 2（把 stderr 报错退回给 Claude）", { size: 14, fill: C.green, weight: 600 });
      el("line", { x1: 42, y1: 266, x2: 712, y2: 266, stroke: C.coral, "stroke-width": 3 }, r2);
      startSquare(r2, 42, 266, 16);
      pill(r2, 210, 266, 146, 36, "测试失败 (exit 2)", { stroke: C.amber, fill: C.amberBg, color: C.amber, size: 12.5 });
      const loop = el("path", { d: "M285 266 C320 220, 390 220, 425 266", fill: "none", stroke: C.blue, "stroke-width": 2.4 }, r2);
      pill(r2, 355, 226, 128, 26, "读取报错继续修", { stroke: C.blue, fill: C.blueBg, color: C.blue, size: 11.5 });
      pill(r2, 540, 266, 140, 36, "测试通过 (exit 0)", { stroke: C.green, fill: C.greenBg, color: C.green, icon: "check", iconColor: C.green, size: 12 });
      goalSquare(r2, 732, 266, 36, true);

      makeStepPlayer(fig, 2100, 2, (s) => {
        cap.textContent = s === 0
          ? "测试失败返回 exit 1 时，Claude 会直接结束"
          : "转成 exit 2 并输出到 stderr，Claude 才会继续修到通过";
        r1.style.opacity = s === 0 ? "1" : "0.42";
        r1.style.transition = "opacity 0.4s ease";
        show(r2, s >= 1);
        show(loop, s >= 1);
      });
    },

    // 10. 6 个云端会话 + 统一 CI + Auto-fix
    10(svg, fig) {
      const cap = caption(svg, "所有云端会话提 PR 后，都跑同一套 CI");
      const failIdx = 2;
      const rows = Array.from({ length: 6 }, (_, i) => {
        const y = 76 + i * 42;
        const g = el("g", {}, svg);
        pill(g, 118, y + 15, 160, 28, `云端会话 #${i + 1}`, { stroke: "#5b5851", size: 12 });
        el("line", { x1: 198, y1: y + 15, x2: 330, y2: y + 15, stroke: C.coral, "stroke-width": 2.2 }, g);
        pill(g, 376, y + 15, 86, 26, `PR #${41 + i}`, { mono: true, size: 12, stroke: "#6c6962" });
        el("line", { x1: 419, y1: y + 15, x2: 515, y2: y + 15, stroke: C.muted, "stroke-width": 2 }, g);
        const ci = pill(g, 588, y + 15, 134, 28, "CI 通过", { stroke: C.green, fill: C.greenBg, color: C.green, icon: "check", iconColor: C.green, size: 12 });
        const ciFail = pill(g, 588, y + 15, 134, 28, "CI 失败", { stroke: C.red, fill: C.redBg, color: C.red, icon: "x", size: 12 });
        ciFail.style.opacity = "0";
        return { g, ci, ciFail, y };
      });
      const autoFixArrow = el("g", {}, svg);
      el("path", { d: `M588 ${76 + failIdx * 42 + 29} C588 ${76 + failIdx * 42 + 52}, 118 ${76 + failIdx * 42 + 52}, 118 ${76 + failIdx * 42 + 30}`, fill: "none", stroke: C.blue, "stroke-width": 2.2, "stroke-dasharray": "5 4" }, autoFixArrow);
      pill(autoFixArrow, 355, 76 + failIdx * 42 + 46, 150, 22, "auto-fix 退回修复", { stroke: C.blue, fill: C.blueBg, color: C.blue, size: 11 });

      makeStepPlayer(fig, 1850, 3, (s) => {
        cap.textContent = [
          "六个云端会话各自提 PR，统一接受同一套 CI 检验",
          "其中一个 PR 的 CI 挂了，auto-fix 自动把报错退回给它",
          "修完重跑，最终全部变绿",
        ][s];
        const showFail = s === 1;
        rows[failIdx].ci.style.opacity = showFail ? "0" : "1";
        rows[failIdx].ciFail.style.opacity = showFail ? "1" : "0";
        show(autoFixArrow, showFail);
      });
    },

    // 11. 独立 Claude 审查 + 分级人工审批
    11(svg, fig) {
      const cap = caption(svg, "三个 PR 过了 CI，再由全新的 Claude 逐个审查");
      const items = [
        { y: 110, title: "文档文案修改", badge: "0 人审批 · 自动合并", color: C.green, bg: C.greenBg },
        { y: 196, title: "修复偶发测试", badge: "需 1 人审批", color: C.blue, bg: C.blueBg },
        { y: 282, title: "登录系统迁移", badge: "发现 Bug → 修复 → 需 2 人审批", color: C.amber, bg: C.amberBg },
      ];
      const bugNote = el("g", {}, svg);
      pill(bugNote, 360, 240, 170, 26, "独立审查发现逻辑缺陷", { stroke: C.red, fill: C.redBg, color: C.red, size: 11 });

      const rows = items.map((it, i) => {
        const g = el("g", {}, svg);
        pill(g, 118, it.y, 168, 40, it.title, { stroke: "#5b5851", size: 13.5 });
        el("line", { x1: 202, y1: it.y, x2: 294, y2: it.y, stroke: C.coral, "stroke-width": 2.4 }, g);
        const rev = pill(g, 360, it.y, 130, 36, "Claude 审查", { stroke: C.blue, fill: C.blueBg, color: C.blue, size: 12.5 });
        el("line", { x1: 425, y1: it.y, x2: 492, y2: it.y, stroke: C.muted, "stroke-width": 2 }, g);
        const out = pill(g, 622, it.y, 246, 38, it.badge, { stroke: it.color, fill: it.bg, color: it.color, size: 12.5 });
        return { g, rev, out, i };
      });
      makeStepPlayer(fig, 1950, 3, (s) => {
        cap.textContent = [
          "三个 PR 通过 CI 后，交给没有写代码上下文的新 Claude 审查",
          "它在登录迁移里抓出 Bug，退回给原会话修复",
          "按改动风险分级：文档 0 人，普通 1 人，高风险 2 人审批",
        ][s];
        show(bugNote, s === 1);
        rows.forEach((r) => show(r.out, s >= 2 || r.i < 2));
      });
    },

    // 12. 协调者会话编排多个子线程
    12(svg, fig) {
      const cap = caption(svg, "你只跟一个主会话对话，由它拆分任务并启动线程");
      const main = el("g", {}, svg);
      pill(main, 122, 198, 178, 64, "主会话（协调者）", { stroke: C.coral, fill: "#281d18", color: C.coral, size: 14.5 });
      userBadge(svg, 122, 124, 18);
      svgText(svg, 122, 92, "一次性交代 4 件事", { anchor: "middle", size: 12, fill: C.muted });

      const tasks = [
        { y: 102, title: "线程 1：登录迁移", status: "未完成 → 退回重做", color: C.amber },
        { y: 166, title: "线程 2：账单重构", status: "CI 通过 · 待审查", color: C.green },
        { y: 230, title: "线程 3：文案清理", status: "CI 通过 · 待审查", color: C.green },
        { y: 294, title: "线程 4：测试补齐", status: "CI 通过 · 待审查", color: C.green },
      ];
      const taskNodes = tasks.map((t, i) => {
        const g = el("g", {}, svg);
        el("path", { d: `M211 198 C258 198, 258 ${t.y}, 312 ${t.y}`, fill: "none", stroke: i === 0 ? C.amber : C.coral, "stroke-width": 2.2 }, g);
        pill(g, 398, t.y, 170, 38, t.title, { stroke: "#5b5851", size: 13 });
        el("line", { x1: 483, y1: t.y, x2: 534, y2: t.y, stroke: C.muted, "stroke-width": 2 }, g);
        const st = pill(g, 636, t.y, 198, 34, t.status, { stroke: t.color, fill: "#1b1b19", color: t.color, size: 12 });
        return { g, st };
      });
      makeStepPlayer(fig, 1900, 3, (s) => {
        cap.textContent = [
          "你把目标交给一个主会话，不再自己逐个开窗口",
          "它自动拆分并启动 4 个云端线程，发现未完成的直接退回",
          "所有 PR 汇入同一套 CI，你最后集中验收结果",
        ][s];
        taskNodes.forEach((tn, i) => {
          show(tn.g, s >= 1 || i < 2);
          show(tn.st, s >= 2 || (s === 1 && i === 0));
        });
      });
    },
  };

  function initAnimations() {
    document.querySelectorAll("[data-anim]").forEach((fig) => {
      const id = fig.getAttribute("data-anim");
      const stage = fig.querySelector(".anim-stage");
      if (!stage || !BUILDERS[id]) return;
      stage.innerHTML = "";
      const svg = el("svg", {
        viewBox: "0 0 800 440",
        preserveAspectRatio: "xMidYMid meet",
        class: "anim-svg",
        role: "img",
        "aria-label": fig.getAttribute("data-label") || "交互式原理动画",
      }, stage);
      el("rect", { x: 0, y: 0, width: 800, height: 440, fill: C.bg }, svg);
      // Scale vertical spacing slightly for comfortable breathing room
      const inner = el("g", { transform: "translate(0, 26)" }, svg);
      // Move caption to top of main svg if builder adds it to inner
      BUILDERS[id](inner, fig);
    });
  }

  function initUI() {
    // Copy buttons
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pre = btn.closest(".code-block")?.querySelector("pre");
        if (!pre) return;
        const text = pre.textContent;
        const done = () => {
          const orig = btn.textContent;
          btn.textContent = "已复制";
          setTimeout(() => { btn.textContent = orig; }, 1400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(() => {});
        }
      });
    });

    // Theme toggle
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const root = document.documentElement;
        const isDark = root.getAttribute("data-theme") === "dark" ||
          (!root.getAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
        root.setAttribute("data-theme", isDark ? "light" : "dark");
        themeBtn.textContent = isDark ? "深色" : "浅色";
      });
    }

    // Reading progress & active TOC
    const bar = document.getElementById("progress-bar");
    const pct = document.getElementById("read-pct");
    const tocLinks = Array.from(document.querySelectorAll(".toc a[href^='#']"));
    const sections = tocLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    function onScroll() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar) bar.style.width = `${(ratio * 100).toFixed(1)}%`;
      if (pct) pct.textContent = `${Math.round(ratio * 100)}%`;

      let current = sections[0];
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= 120) current = sec;
      }
      tocLinks.forEach((a) => {
        a.classList.toggle("active", current && a.getAttribute("href") === `#${current.id}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initAnimations();
      initUI();
    });
  } else {
    initAnimations();
    initUI();
  }
})();
