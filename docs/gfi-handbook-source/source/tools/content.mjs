// Good First Issue 新手教程 —— 全部站点内容。
// 站内链接按 "/start/1-what/" 书写（build 会自动补上 base 前缀）；
// 外链直接写完整 URL。教学标记：<mark>、<abbr class="tu-term" data-tip>、
// <div class="tu-note tu-note--tip|--ok|--warn|--amber">。

export const SITE = {
  base: "/guides/gfi-handbook",
  name: "Good First Issue 新手教程",
  key: "gfi-handbook",
  url: "https://skills123.cc",
  official: "https://www.goodfirstissue.org",
  foot: "非官方中文教程 · 内容依据 <a href=\"https://www.goodfirstissue.org\" target=\"_blank\" rel=\"noreferrer\">goodfirstissue.org</a> 的公开页面（2026-11-30 核对） · 共 37 篇 · 功能以官方站点为准",
};

/* ---------------- 左侧导航 ---------------- */

export const NAV = [
  {
    label: "开始",
    items: [
      { label: "首页", href: "/" },
      { label: "完整链路", href: "/reference/flow/" },
      { label: "适不适合你", href: "/reference/fit/" },
    ],
  },
  {
    label: "新手入门",
    items: [
      { label: "栏目首页", href: "/start/" },
      {
        label: "全部 3 篇", href: "/start/", foldId: "site-nav-g0",
        fold: [
          { label: "1 · 它能帮你什么", href: "/start/1-what/" },
          { label: "2 · 第一次浏览", href: "/start/2-browse/" },
          { label: "3 · 第一次认领", href: "/start/3-claim/" },
        ],
      },
    ],
  },
  {
    label: "完整教程",
    items: [
      { label: "栏目首页", href: "/guide/" },
      {
        label: "全部 8 篇", href: "/guide/", foldId: "site-nav-g1",
        fold: [
          { label: "0 · 这个网站是什么", href: "/guide/0-what/" },
          { label: "1 · 浏览页", href: "/guide/1-issues/" },
          { label: "2 · 高级筛选与登录", href: "/guide/2-filters/" },
          { label: "3 · 分类页", href: "/guide/3-categories/" },
          { label: "4 · Hacktoberfest", href: "/guide/4-hacktoberfest/" },
          { label: "5 · 判断值不值得做", href: "/guide/5-picking/" },
          { label: "6 · 从认领到 PR", href: "/guide/6-first-pr/" },
          { label: "7 · 提交之后", href: "/guide/7-after/" },
        ],
      },
    ],
  },
  {
    label: "How-to 实操",
    items: [
      { label: "栏目首页", href: "/howto/" },
      {
        label: "A · 挑一条合适的 · 3", href: "/howto/", foldId: "site-nav-g2-0",
        fold: [
          { label: "只找某种语言", href: "/howto/by-language/" },
          { label: "用友好度和难度挑活", href: "/howto/friendliness/" },
          { label: "把新 issue 订到邮箱", href: "/howto/newsletter/" },
        ],
      },
      {
        label: "B · 动手提交 · 2", href: "/howto/", foldId: "site-nav-g2-1",
        fold: [
          { label: "认领评论照抄", href: "/howto/claim-template/" },
          { label: "第一次 PR 的命令流", href: "/howto/pr-commands/" },
        ],
      },
      {
        label: "C · 节奏与止损 · 1", href: "/howto/", foldId: "site-nav-g2-2",
        fold: [
          { label: "什么时候该换一条", href: "/howto/give-up/" },
        ],
      },
    ],
  },
  {
    label: "术语表",
    items: [
      { label: "栏目首页", href: "/wiki/" },
      {
        label: "全部 8 篇", href: "/wiki/", foldId: "site-nav-g3",
        fold: [
          { label: "Issue", href: "/wiki/issue/" },
          { label: "Pull Request", href: "/wiki/pr/" },
          { label: "标签", href: "/wiki/label/" },
          { label: "难度", href: "/wiki/difficulty/" },
          { label: "新手友好度", href: "/wiki/friendliness/" },
          { label: "认领", href: "/wiki/claim/" },
          { label: "Fork 与 Branch", href: "/wiki/fork/" },
          { label: "Hacktoberfest", href: "/wiki/hacktoberfest/" },
        ],
      },
    ],
  },
  {
    label: "常见问题",
    items: [
      { label: "栏目首页", href: "/faq/" },
    ],
  },
  {
    label: "站点资料",
    items: [
      { label: "栏目首页", href: "/reference/" },
      {
        label: "全部 5 篇", href: "/reference/", foldId: "site-nav-g5",
        fold: [
          { label: "完整链路", href: "/reference/flow/" },
          { label: "页面与字段速查", href: "/reference/cheatsheet/" },
          { label: "新手十个坑", href: "/reference/pitfalls/" },
          { label: "适不适合你", href: "/reference/fit/" },
          { label: "关于与致谢", href: "/reference/about/" },
        ],
      },
    ],
  },
];

/* ---------------- 首页 ---------------- */

export const HOME = `
<div class="tu-home">
<section class="tu-hero">
<p class="tu-hero__eyebrow">非官方中文教程 · 数据核对到 2026-11-30 · 37 篇</p>
<h1>想给开源提第一个 PR，<br>不知道从哪条 issue 开始？</h1>
<p class="tu-hero__lead"><strong>Good First Issue</strong> 是一个帮你「找活」的网站：它持续索引 GitHub 上带 good first issue、help wanted 标签的公开 issue，把<strong>仍开放、无人认领、小到做得完</strong>的那些排成列表，每条标上难度、预计时长、新手友好度和维护者回复速度。你负责挑一条，然后把它做完。</p>
<div class="tu-hero__cta"><a class="tu-btn" href="/start/1-what/">新手三课，20 分钟 <i data-xxd-icon="ArrowRight" data-size="16"></i></a><a class="tu-btn tu-btn--ghost" href="/guide/0-what/">我会动手，看完整教程</a><a class="tu-btn tu-btn--plain" href="/reference/fit/">先判断适不适合我</a></div>
<p class="tu-hero__note">本站不是官方文档。页面与数字会变，一切以 <a href="https://www.goodfirstissue.org" target="_blank" rel="noreferrer">goodfirstissue.org</a> 为准。</p>
</section>
<div class="tu-note tu-note--warn tu-home__warn"><strong>先说清楚三件事</strong>
<p>它帮你<strong>找活，不替你干活</strong>：看中 issue 之后，评论认领、写代码、提 PR 都发生在 GitHub 上，本教程会带你走完这一段。</p>
<p>浏览列表对所有人一样；<strong>用 GitHub 登录</strong>之后，才能按语言、新鲜度、难度筛选整个索引。</p>
<p>索引有延迟——卡片说「无人认领」，说的是抓取那一刻。点进 GitHub 后先自己确认一遍。</p>
</div>
<section class="tu-section"><h2 id="tu-pain">你是不是也卡在这里</h2>
<ul class="tu-pains">
<li><strong>在 GitHub 搜 good first issue，翻出来一半是两年前的老帖</strong><span>标签不会过期，老 issue 也一直挂着标签。</span></li>
<li><strong>挑到的 issue 看不出深浅</strong><span>标题写着「小改动」，打开是三个模块的联动。</span></li>
<li><strong>评论说「我来做」，然后没有人回</strong><span>不知道维护者还活不活跃，也不知道该等多久。</span></li>
<li><strong>提了 PR，一周没有动静</strong><span>分不清是坏消息还是正常节奏。</span></li>
</ul>
<p class="tu-section__lead">问题通常不在不够努力，而在<mark>挑得不好</mark>：仓库冷不冷、issue 新不新、范围小不小。Good First Issue 把这几件事直接做成了可以看的字段。</p>
</section>
<section class="tu-section"><h2 id="tu-diff">和另外两条路比</h2>
<div class="tu-table-wrap"><table class="tu-table">
<thead><tr><th>什么时候</th><th>直接在 GitHub 搜标签</th><th>去热门仓库翻 issues</th><th>Good First Issue</th></tr></thead>
<tbody>
<tr><th>列表是不是「现在能做」的</th><td>不是，老 issue 也挂着</td><td>不是，热度和新手难度无关</td><td class="tu-table__hi">仍开放、无人认领才进列表</td></tr>
<tr><th>能不能一眼看出深浅</th><td>不能，靠标题猜</td><td>不能</td><td class="tu-table__hi">难度 1-5，加预计时长</td></tr>
<tr><th>能不能看出维护者理不理人</th><td>要翻提交记录和评论</td><td>看不出来</td><td class="tu-table__hi">卡片直接给回复速度</td></tr>
<tr><th>想按语言、框架找</th><td>可以，搜索语法要学</td><td>基本靠运气</td><td class="tu-table__hi">分类页现成，登录后还能细筛</td></tr>
<tr><th>每天有新活吗</th><td>自己盯</td><td>自己盯</td><td class="tu-table__hi">持续索引，24 小时约 1.2k 条新增</td></tr>
</tbody></table></div>
</section>
<section class="tu-section"><h2 id="tu-flow">一次贡献怎么走</h2>
<ol class="tu-flow">
<li><span class="tu-flow__n">1</span><strong>挑范围</strong><span>浏览页、分类页，或登录后按语言细筛</span></li>
<li><span class="tu-flow__n">2</span><strong>看卡片挑一条</strong><span>难度、时长、友好度、回复速度四样一起看</span></li>
<li><span class="tu-flow__n">3</span><strong>去 GitHub 确认</strong><span>还开着吗、有人做吗、仓库活着吗</span></li>
<li><span class="tu-flow__n">4</span><strong>评论认领</strong><span>说清范围，开工前求确认</span></li>
<li><span class="tu-flow__n">5</span><strong>做改动开 PR</strong><span>fork、分支、最小 diff、写清描述</span></li>
<li><span class="tu-flow__n">6</span><strong>等评审合并</strong><span>一周没回就跟进一次，或换下一条</span></li>
</ol>
<p class="tu-section__lead">第 4-6 步的完整命令和模板在 <a href="/guide/6-first-pr/">完整教程第 6 步</a>；官方也有一份 <a href="https://www.goodfirstissue.org/guide" target="_blank" rel="noreferrer">Contributor Guide</a>，流程和本教程一致。</p>
</section>
<section class="tu-section"><h2 id="tu-lessons">新手只要三课</h2>
<p class="tu-section__lead">不会 git 也能读完第 1 课。每课都写了「你应该看到什么」，不对也有地方查。</p>
<div class="tu-lessons">
<a class="tu-lesson" href="/start/1-what/"><span class="tu-lesson__n">1</span><span class="tu-lesson__body"><strong>它能帮你什么</strong><span>四分钟判断值不值得用：它把「找一条新手能做的 issue」从翻找变成看字段挑，以及它不能替你做的部分。</span></span><span class="tu-lesson__min">4 分钟 <i data-xxd-icon="ArrowRight" data-size="14"></i></span></a>
<a class="tu-lesson" href="/start/2-browse/"><span class="tu-lesson__n">2</span><span class="tu-lesson__body"><strong>第一次浏览</strong><span>看懂一张卡片的每个字段，点进 GitHub 之前先查三样：还开着吗、有人做吗、仓库活着吗。</span></span><span class="tu-lesson__min">6 分钟 <i data-xxd-icon="ArrowRight" data-size="14"></i></span></a>
<a class="tu-lesson" href="/start/3-claim/"><span class="tu-lesson__n">3</span><span class="tu-lesson__body"><strong>第一次认领</strong><span>发出认领评论之前过一遍三问，发出之后知道等什么、等多久、什么时候该换。</span></span><span class="tu-lesson__min">9 分钟 <i data-xxd-icon="ArrowRight" data-size="14"></i></span></a>
</div>
</section>
<section class="tu-section"><h2 id="tu-paths">两条路，自己选</h2>
<div class="tu-paths">
<a class="tu-path" href="/start/"><span class="tu-path__k">还没贡献过</span><strong>从这里开始</strong><span>三课 20 分钟：它能帮你什么 → 第一次浏览 → 第一次认领。只记一句话：<em>还开着吗 · 范围多大 · 谁会理我</em>。</span><span class="tu-path__go">进入新手入门 <i data-xxd-icon="ArrowRight" data-size="14"></i></span></a>
<a class="tu-path" href="/guide/"><span class="tu-path__k">会动手</span><strong>看完整教程</strong><span>八步：网站全景 → 浏览页 → 高级筛选 → 分类页 → Hacktoberfest → 判断挑活 → 从认领到 PR → 提交之后。</span><span class="tu-path__go">进入完整教程 <i data-xxd-icon="ArrowRight" data-size="14"></i></span></a>
</div>
</section>
<section class="tu-section"><h2 id="tu-fit">适不适合你</h2>
<div class="tu-fit">
<div class="tu-fit__card tu-fit__card--yes"><strong>适合</strong><ul>
<li>想开始开源贡献，但没有第一条线索</li>
<li>会 git 的基本操作，想找真实项目练手</li>
<li>只想在自己熟悉的语言栈里找活</li>
<li>十月想参与 Hacktoberfest 贡献季</li>
<li>想要一份每天有新货、不用自己盯的列表</li>
</ul></div>
<div class="tu-fit__card tu-fit__card--no"><strong>先别用（或搭配别的）</strong><ul>
<li>想要有人手把手教写代码——它只帮你找活</li>
<li>指望列表 100% 实时——索引有延迟，认领前去 GitHub 确认</li>
<li>找索引没覆盖的冷门领域——直接用 GitHub 搜标签</li>
<li>想找有偿的活——这是志愿贡献的网站</li>
</ul></div>
</div>
<p class="tu-section__lead">拿不准就看 <a href="/reference/fit/">适不适合你</a>，两分钟有结论。</p>
</section>
<section class="tu-section"><h2 id="tu-inside">站里有什么</h2>
<div class="tu-cats">
<a class="tu-cat" href="/start/"><span class="tu-cat__top"><i data-xxd-icon="Compass" data-size="20"></i><span>4 页</span></span><strong>新手入门</strong><span class="tu-cat__sum">三课 20 分钟，没贡献过也能走完</span><span class="tu-cat__go">进入 <i data-xxd-icon="ArrowRight" data-size="14"></i></span></a>
<a class="tu-cat" href="/guide/"><span class="tu-cat__top"><i data-xxd-icon="Route" data-size="20"></i><span>9 页</span></span><strong>完整教程</strong><span class="tu-cat__sum">八步：网站全景、浏览页、筛选、分类、贡献季、挑活、第一次 PR、提交之后</span><span class="tu-cat__go">进入 <i data-xxd-icon="ArrowRight" data-size="14"></i></span></a>
<a class="tu-cat" href="/howto/"><span class="tu-cat__top"><i data-xxd-icon="Wrench" data-size="20"></i><span>7 页</span></span><strong>How-to 实操</strong><span class="tu-cat__sum">一篇只讲一件事，每篇都带能照抄的一段话或命令</span><span class="tu-cat__go">进入 <i data-xxd-icon="ArrowRight" data-size="14"></i></span></a>
<a class="tu-cat" href="/wiki/"><span class="tu-cat__top"><i data-xxd-icon="BookOpen" data-size="20"></i><span>9 页</span></span><strong>术语表</strong><span class="tu-cat__sum">八个概念：一句话、一个比方、一个误区</span><span class="tu-cat__go">进入 <i data-xxd-icon="ArrowRight" data-size="14"></i></span></a>
<a class="tu-cat" href="/faq/"><span class="tu-cat__top"><i data-xxd-icon="Files" data-size="20"></i><span>1 页</span></span><strong>常见问题</strong><span class="tu-cat__sum">要钱吗、数据哪来的、难度分准吗、保证合并吗</span><span class="tu-cat__go">进入 <i data-xxd-icon="ArrowRight" data-size="14"></i></span></a>
<a class="tu-cat" href="/reference/"><span class="tu-cat__top"><i data-xxd-icon="Map" data-size="20"></i><span>6 页</span></span><strong>站点资料</strong><span class="tu-cat__sum">完整链路、页面与字段速查、十个坑、适不适合你、关于本站</span><span class="tu-cat__go">进入 <i data-xxd-icon="ArrowRight" data-size="14"></i></span></a>
</div>
</section>
<section class="tu-section"><h2>现在就试一段话</h2>
<p class="tu-section__lead">看中一条 issue 之后，把这段贴到它的评论区。出处是官方 Contributor Guide，可整段照抄。</p>
<div class="tu-codewrap"><pre><code>Hi! I'd like to work on this issue.

I plan to keep the change scoped to:
- ...

Does that approach sound right before I start?</code></pre></div>
<p class="tu-section__lead">中文版和三条注意事项在 <a href="/howto/claim-template/">认领评论照抄</a>。</p>
</section>
<footer class="tu-home__foot"><p>非官方中文教程。内容依据 goodfirstissue.org 的首页、Issues、Categories 与官方 Contributor Guide（2026-11-30 抓取核对）：已索引仓库 26 万+、新手友好 issue 17 万+。详见 <a href="/reference/about/">关于与致谢</a>。</p></footer>
</div>`;

/* ---------------- 404 ---------------- */

export const NOTFOUND = `
<div class="tu-404">
<p class="tu-404__code">404</p>
<h1>没有找到这个页面</h1>
<p>链接可能已经调整。可以从首页或栏目页进入，也可以按 ⌘K 搜索全部教程。</p>
<div class="tu-hero__cta"><a class="tu-btn" href="/">回到首页</a><a class="tu-btn tu-btn--ghost" href="/start/">从新手三课开始</a></div>
</div>`;

/* ---------------- 页面 ---------------- */

const T = (s) => s; // 内容标记，无操作

export const PAGES = [
  /* ---------- 新手入门 ---------- */
  {
    path: "/start/", kind: "cat",
    title: "新手入门：三课，二十分钟", badge: "新手入门", minutes: "共 4 篇",
    desc: "不会写代码也能走完：它值不值得用、怎么挑活、怎么开口认领。",
    crumb: [{ label: "新手入门" }],
    prev: { href: "/", label: "首页" }, next: { href: "/start/1-what/", label: "1 · 它能帮你什么" },
    prose: `
<h2 id="sec-1">三课，二十分钟</h2>
<p>不需要会写代码，也不需要先懂开源。每课都写了「你应该看到什么」，不对也有地方查。</p>
<table>
<thead><tr><th>课</th><th>你会拿到</th><th>时间</th></tr></thead>
<tbody>
<tr><td><a href="/start/1-what/">1 · 它能帮你什么</a></td><td>判断值不值得用，知道每个字段什么意思</td><td>4 分钟</td></tr>
<tr><td><a href="/start/2-browse/">2 · 第一次浏览</a></td><td>挑出一条合适的 issue，知道点进 GitHub 前查什么</td><td>6 分钟</td></tr>
<tr><td><a href="/start/3-claim/">3 · 第一次认领</a></td><td>发出认领评论，知道等什么、等多久</td><td>9 分钟</td></tr>
</tbody>
</table>
<h2 id="sec-2">只记一句话</h2>
<p>挑活时问三样：<mark>还开着吗 · 范围多大 · 谁会理我</mark>。第三样决定了你的评论会不会有人回。</p>
<h2 id="sec-3">走完以后</h2>
<p>想系统学 → <a href="/guide/">完整教程</a>。手上有具体的活 → <a href="/howto/">How-to 实操</a>。看到不认识的词 → <a href="/wiki/">术语表</a>。</p>
`,
    cards: {
      heading: "本栏目全部 3 篇",
      items: [
        { n: "01", href: "/start/1-what/", title: "它能帮你什么", desc: "四分钟判断值不值得用：它把「找一条新手能做的 issue」从翻找变成看字段挑，以及它不能替你做的部分。", meta: "约 4 分钟" },
        { n: "02", href: "/start/2-browse/", title: "第一次浏览", desc: "看懂一张卡片的每个字段，点进 GitHub 之前先查三样：还开着吗、有人做吗、仓库活着吗。", meta: "约 6 分钟" },
        { n: "03", href: "/start/3-claim/", title: "第一次认领", desc: "发出认领评论之前过一遍三问，发出之后知道等什么、等多久、什么时候该换。", meta: "约 9 分钟" },
      ],
    },
  },
  {
    path: "/start/1-what/", kind: "doc",
    title: "它能帮你什么", badge: "新手入门", minutes: "约 4 分钟",
    desc: "四分钟判断值不值得用：它把「找一条新手能做的 issue」从翻找变成看字段挑。",
    crumb: [{ label: "新手入门", href: "/start/" }, { label: "1 · 它能帮你什么" }],
    prev: { href: "/start/", label: "新手入门" }, next: { href: "/start/2-browse/", label: "2 · 第一次浏览" },
    prose: `
<h2 id="sec-1">一句话</h2>
<p>Good First Issue 是一个浏览 GitHub 新手友好 issue 的网站。它持续抓取公开仓库里带 good first issue、help wanted 这类标签的 issue，把<mark>仍开放、无人认领</mark>的那些排成列表，再给每条打上难度、预计时长、新手友好度和维护者回复速度。</p>
<h2 id="sec-2">没有它之前你怎么办</h2>
<p><strong>在 GitHub 搜标签。</strong> 搜出来一堆，按什么排序都躲不开两年前的老帖——标签不会过期。</p>
<p><strong>去热门仓库翻 issues。</strong> 项目热和维护者对新手友好是两回事。</p>
<p><strong>问群里「有没有推荐的项目」。</strong> 拿到的多半是别人在做的东西，不是给你的活。</p>
<p>这些办法都能用，只是<mark>每一条结果都要你自己再验一遍</mark>。这个网站做的事，就是把「还开着、没人认领」这层验一遍之后的活，加上几个帮你判断的字段，提前摆到你面前。</p>
<h2 id="sec-3">它给你什么信号</h2>
<table>
<thead><tr><th>字段</th><th>怎么读</th></tr></thead>
<tbody>
<tr><td>标签</td><td>仓库贴的类型：bug、documentation、good first issue……先看类型再点开</td></tr>
<tr><td>难度 x/5</td><td>第一次挑 1-2 级</td></tr>
<tr><td>预计时长</td><td>「1 小时内」「1-3 小时」这种档位，帮你匹配自己的空档</td></tr>
<tr><td>新手友好度 x/100</td><td>网站算的参考分，高分先点开</td></tr>
<tr><td>维护者通常 x 天内回复</td><td>回答「谁会理我」：1-2 天的仓库最值得投入</td></tr>
</tbody>
</table>
<h2 id="sec-4">它不能替你做的事</h2>
<p>它不替你写代码，不替你认领，不保证列表 100% 实时。真正的贡献——评论、改代码、提 PR——都发生在 GitHub 上。</p>
<h2 id="sec-5">你应该看到什么</h2>
<p>到这里你该能说出：打开浏览页第一眼该看哪四个字段，以及为什么「标签不会过期」所以老 issue 多。</p>
<h2 id="sec-6">下一步</h2>
<p><a href="/start/2-browse/">第 2 课：第一次浏览</a>。</p>
`,
  },
  {
    path: "/start/2-browse/", kind: "doc",
    title: "第一次浏览", badge: "新手入门", minutes: "约 6 分钟",
    desc: "挑出一条合适的 issue：看懂卡片每个字段，点进 GitHub 之前先查三样。",
    crumb: [{ label: "新手入门", href: "/start/" }, { label: "2 · 第一次浏览" }],
    prev: { href: "/start/1-what/", label: "1 · 它能帮你什么" }, next: { href: "/start/3-claim/", label: "3 · 第一次认领" },
    prose: `
<h2 id="sec-1">打开浏览页</h2>
<p>浏览页（Issues）对所有人显示同一份列表，顶部一行小字告诉你当前可浏览的总量。不用登录就能看；想按语言、新鲜度、难度细筛，要登录（见 <a href="/guide/2-filters/">完整教程第 2 步</a>）。</p>
<h2 id="sec-2">一张卡片上有什么</h2>
<table>
<thead><tr><th>区域</th><th>内容</th><th>你怎么用</th></tr></thead>
<tbody>
<tr><td>标签条</td><td>仓库贴的标签</td><td>先看类型：bug 还是 documentation</td></tr>
<tr><td>难度 + 时长</td><td>x/5 和「1-3 小时」这类档位</td><td>第一次挑 1-2 级、1-3 小时以内</td></tr>
<tr><td>新手友好度</td><td>x/100</td><td>当排序参考，高分的先点开</td></tr>
<tr><td>回复速度</td><td>维护者通常 x 天内回复</td><td>1-2 天的优先，一周以上的慎重</td></tr>
<tr><td>元信息</td><td>评论数、创建日期</td><td>评论多不等于简单，可能是已经有人在做</td></tr>
</tbody>
</table>
<h2 id="sec-3">点进 GitHub 之前查三样</h2>
<ol>
<li><strong>还开着吗</strong>——列表有延迟，issue 可能已经被关闭。</li>
<li><strong>有人认领吗</strong>——翻评论区，有人说了「I'd like to work on this」就换一条。</li>
<li><strong>仓库活着吗</strong>——看最近一次提交、维护者最近有没有说话。</li>
</ol>
<div class="tu-note tu-note--warn"><strong>卡片上的「无人认领」是抓取那一刻的状态</strong><p>真正的判断在 GitHub 的 issue 页面：正文够不够清楚、评论区有没有动静、维护者上次出现是什么时候。</p></div>
<h2 id="sec-4">你应该看到什么</h2>
<p>打开浏览页，按新手友好度从高到低点开三张卡片，每张都能说出：难度、时长、最后一条维护者回复距今多久。做不到就回到<a href="/howto/friendliness/">用友好度和难度挑活</a>，那里有组合判断法。</p>
<h2 id="sec-5">下一步</h2>
<p><a href="/start/3-claim/">第 3 课：第一次认领</a>。</p>
`,
  },
  {
    path: "/start/3-claim/", kind: "doc",
    title: "第一次认领", badge: "新手入门", minutes: "约 9 分钟",
    desc: "发出认领评论之前的三问，以及发出之后该等什么、等多久。",
    crumb: [{ label: "新手入门", href: "/start/" }, { label: "3 · 第一次认领" }],
    prev: { href: "/start/2-browse/", label: "2 · 第一次浏览" }, next: { href: "/guide/", label: "完整教程" },
    prose: `
<h2 id="sec-1">先过一遍三问</h2>
<p>这是官方 Contributor Guide 的决策树：</p>
<ol>
<li>能用一句话说清这条 issue 要什么吗？</li>
<li>能在本地复现或验证问题吗（至少项目能跑起来）？</li>
<li>改动能保持小而独立吗？</li>
</ol>
<p>三个都是 yes，再去认领。有一个 no，换一条——<a href="/howto/give-up/">什么时候该换一条</a>有完整清单。</p>
<h2 id="sec-2">认领评论写什么</h2>
<p>说清两件事：<mark>你要做</mark>，以及<mark>你打算的范围</mark>。官方模板，照抄就行：</p>
<pre><code>Hi! I'd like to work on this issue.

I plan to keep the change scoped to:
- ...

Does that approach sound right before I start?</code></pre>
<p>全中文的项目可以直接用中文写，意思不变：我要做 + 我打算改的范围 + 开工前来确认一下。模板和注意事项在 <a href="/howto/claim-template/">认领评论照抄</a>。</p>
<h2 id="sec-3">发出之后等什么</h2>
<p>最理想：维护者回复「go ahead」「looks good」。等 3-5 天没回复不是坏消息，有的维护者就是慢。官方的建议：一周没回，就发一次简短跟进——说明现状加一个直接的问题；还不回，换一条 issue，别无限等。</p>
<h2 id="sec-4">一条底线</h2>
<p><mark>维护者没确认之前别急着提 PR</mark>——范围猜错了，PR 会被整个打回。例外：issue 正文或 CONTRIBUTING 明确写了「无需认领，直接提 PR」。</p>
<h2 id="sec-5">你应该看到什么</h2>
<p>你已经在一条 issue 下发出了认领评论，知道接下来等的是范围确认，最多等一周，以及不回就换。</p>
<h2 id="sec-6">下一步</h2>
<p>想系统了解这个网站 → <a href="/guide/0-what/">完整教程第 0 步：这个网站是什么</a>。想直接把 PR 流程跑起来 → <a href="/howto/pr-commands/">第一次 PR 的命令流</a>。</p>
`,
  },

  /* ---------- 完整教程 ---------- */
  {
    path: "/guide/", kind: "cat",
    title: "完整教程：八步，从看懂网站到合并第一个 PR", badge: "完整教程", minutes: "共 9 篇",
    desc: "网站全景、浏览页、高级筛选、分类页、Hacktoberfest、判断挑活、第一次 PR、提交之后。",
    crumb: [{ label: "完整教程" }],
    prev: { href: "/start/3-claim/", label: "3 · 第一次认领" }, next: { href: "/guide/0-what/", label: "0 · 这个网站是什么" },
    prose: `
<h2 id="sec-1">八步</h2>
<p>给会动手的人。每一步都写了「你应该看到什么」，不对也有地方查。</p>
<table>
<thead><tr><th>步</th><th>内容</th><th>关键动作</th></tr></thead>
<tbody>
<tr><td><a href="/guide/0-what/">0</a></td><td>这个网站是什么</td><td>索引怎么来的、字段怎么读、数字会变</td></tr>
<tr><td><a href="/guide/1-issues/">1</a></td><td>浏览页</td><td>默认列表、关键词搜索、排序组合</td></tr>
<tr><td><a href="/guide/2-filters/">2</a></td><td>高级筛选与登录</td><td>语言、新鲜度、难度，整个索引</td></tr>
<tr><td><a href="/guide/3-categories/">3</a></td><td>分类页</td><td>语言、主题、标签、框架、组合页</td></tr>
<tr><td><a href="/guide/4-hacktoberfest/">4</a></td><td>Hacktoberfest</td><td>十月贡献季、2026 新规、怎么用</td></tr>
<tr><td><a href="/guide/5-picking/">5</a></td><td>判断值不值得做</td><td>好信号、红旗、三问决策树</td></tr>
<tr><td><a href="/guide/6-first-pr/">6</a></td><td>从认领到 PR</td><td>官方六步 + 命令 + 两个模板</td></tr>
<tr><td><a href="/guide/7-after/">7</a></td><td>提交之后</td><td>评审循环、跟进、被拒怎么办</td></tr>
</tbody>
</table>
<h2 id="sec-2">如果只有十五分钟</h2>
<p>看 <a href="/guide/5-picking/">第 5 步</a> 和 <a href="/guide/6-first-pr/">第 6 步</a>。前者教你挑，后者教你交。</p>
`,
    cards: {
      heading: "本栏目全部 8 篇",
      items: [
        { n: "00", href: "/guide/0-what/", title: "这个网站是什么", desc: "索引怎么运转、卡片字段从哪来、数字为什么会变。搞懂数据从哪来，后面每个功能都顺。", meta: "约 6 分钟" },
        { n: "01", href: "/guide/1-issues/", title: "浏览页", desc: "默认列表怎么排、关键词怎么搜、四个字段怎么打组合拳。", meta: "约 7 分钟" },
        { n: "02", href: "/guide/2-filters/", title: "高级筛选与登录", desc: "登录前后差在哪，语言、新鲜度、难度三个最常用的筛法。", meta: "约 5 分钟" },
        { n: "03", href: "/guide/3-categories/", title: "分类页", desc: "五类入口：语言、主题、标签、框架、组合页。新手最顺的路径是先语言后标签。", meta: "约 6 分钟" },
        { n: "04", href: "/guide/4-hacktoberfest/", title: "Hacktoberfest", desc: "十月贡献季是什么、2026 年改了什么规则、怎么把它用成新手窗口。", meta: "约 5 分钟" },
        { n: "05", href: "/guide/5-picking/", title: "判断值不值得做", desc: "官方的四条好信号、四条红旗、三问决策树，加上网站字段的参与方式。", meta: "约 8 分钟" },
        { n: "06", href: "/guide/6-first-pr/", title: "从认领到 PR", desc: "官方六步流程，加上可以照抄的认领评论、命令流和 PR 描述模板。", meta: "约 12 分钟" },
        { n: "07", href: "/guide/7-after/", title: "提交之后", desc: "评审是常态不是冷场：跟进一次、改到能合并、或者体面地换下一条。", meta: "约 8 分钟" },
      ],
    },
  },
  {
    path: "/guide/0-what/", kind: "doc",
    title: "这个网站是什么", badge: "完整教程", minutes: "约 6 分钟",
    desc: "把 Good First Issue 拆成三块：索引、字段、入口。搞懂数据从哪来，后面的每个功能都顺。",
    crumb: [{ label: "完整教程", href: "/guide/" }, { label: "0 · 这个网站是什么" }],
    prev: { href: "/guide/", label: "完整教程" }, next: { href: "/guide/1-issues/", label: "1 · 浏览页" },
    prose: `
<h2 id="sec-1">一句话</h2>
<p>它是一层架在 GitHub 之上的「找活」界面：下面持续抓取公开仓库的 issue（重点是带 good first issue、help wanted 标签的），上面把抓到的结果整理成可浏览、可筛选、可订阅的列表。</p>
<h2 id="sec-2">索引怎么运转</h2>
<table>
<thead><tr><th>环节</th><th>你在哪看到它</th></tr></thead>
<tbody>
<tr><td>抓取 GitHub 公开 issue</td><td>列表里不断出现新卡片，首页有「最新收录」</td></tr>
<tr><td>算难度、算新手友好度</td><td>卡片上那几行小字</td></tr>
<tr><td>过滤已关闭、已认领的</td><td>你看到的默认就是「能做的」</td></tr>
<tr><td>持续更新</td><td>首页有 24 小时内新增统计</td></tr>
</tbody>
</table>
<h2 id="sec-3">数字会变</h2>
<p>首页那几个大数字（已索引仓库、新手友好 issue、24 小时新增）每天都不一样。本教程核对到 <strong>2026-11-30</strong>：已索引仓库 26 万+、新手友好 issue 17 万+、24 小时新增约 1.2k 条。<mark>别把教程里的数字当成现状</mark>，打开网站看最新的。</p>
<h2 id="sec-4">它和 GitHub 的关系</h2>
<p>它不是 GitHub 官方产品。所有真正的操作——评论、认领、写代码、提 PR——都发生在 GitHub。它做的事只有一件：<mark>把你该去哪条 issue 下手，提前告诉你</mark>。</p>
<h2 id="sec-5">界面与语言</h2>
<p>网站提供中文界面（地址 goodfirstissue.org/zh），还有繁中、日、德、法、西、意、葡、越。顶栏从左到右：Issues（浏览）、高级筛选（Advanced Filters）、Hacktoberfest、Categories（分类）、Near By Guru、Guide（官方贡献者指南）、Blog（博客），右边是 Sign in with GitHub。</p>
<h2 id="sec-6">你应该看到什么</h2>
<p>到这里你该能解释：为什么卡片可能过时（抓取有延迟）、为什么两个页面的数字对不上（口径和抓取时间不同）、以及为什么真正的动作都在 GitHub。</p>
<h2 id="sec-7">下一步</h2>
<p><a href="/guide/1-issues/">第 1 步：浏览页</a>。</p>
`,
  },
  {
    path: "/guide/1-issues/", kind: "doc",
    title: "浏览页", badge: "完整教程", minutes: "约 7 分钟",
    desc: "浏览页逐项拆解：列表怎么排、关键词怎么搜、四个字段怎么打组合拳。",
    crumb: [{ label: "完整教程", href: "/guide/" }, { label: "1 · 浏览页" }],
    prev: { href: "/guide/0-what/", label: "0 · 这个网站是什么" }, next: { href: "/guide/2-filters/", label: "2 · 高级筛选与登录" },
    prose: `
<h2 id="sec-1">默认列表</h2>
<p>打开 Issues，你看到的是整站索引的默认流：<mark>仍开放、无人认领、新手友好</mark>的 issue，新收录的在前面。顶部数字是当前可浏览总量。列表对所有人一样——个性化的部分在高级筛选（下一步）。</p>
<h2 id="sec-2">关键词搜索</h2>
<p>浏览页支持按关键词搜。想找特定功能相关的活（比如「dark mode」「csv import」「parser」），直接搜比翻分类快。</p>
<h2 id="sec-3">别一次翻十屏</h2>
<p>列表很长，页面底部有 More issues。但<mark>前几屏挑不出合适的，就该换路子</mark>：要么搜关键词，要么去<a href="/guide/3-categories/">分类页</a>缩小范围，要么登录后细筛。</p>
<h2 id="sec-4">四个字段的组合拳</h2>
<table>
<thead><tr><th>看到的情况</th><th>判断</th></tr></thead>
<tbody>
<tr><td>难度 1 + 1 小时内 + 友好度 90+</td><td>标准的第一次活，直接进三问</td></tr>
<tr><td>难度 3 及以上</td><td>不是新手活，除非你恰好有相关经验</td></tr>
<tr><td>回复速度 7 天以上</td><td>先别投入，除非这条 issue 特别合适</td></tr>
<tr><td>评论 10 条以上</td><td>大概率有人在做，先翻评论区确认</td></tr>
</tbody>
</table>
<h2 id="sec-5">点进去之后</h2>
<p>卡片链接直达 GitHub 的 issue 页。跳过去以后的三查（还开着、没人做、仓库活着）见<a href="/start/2-browse/">第 2 课</a>。</p>
<h2 id="sec-6">你应该看到什么</h2>
<p>你该能在两分钟内从浏览页挑出三条候选，并说出每条的四个字段。</p>
<h2 id="sec-7">下一步</h2>
<p><a href="/guide/2-filters/">第 2 步：高级筛选与登录</a>。</p>
`,
  },
  {
    path: "/guide/2-filters/", kind: "doc",
    title: "高级筛选与登录", badge: "完整教程", minutes: "约 5 分钟",
    desc: "未登录看的是公共列表；用 GitHub 登录之后，整个索引都能按你的条件筛。",
    crumb: [{ label: "完整教程", href: "/guide/" }, { label: "2 · 高级筛选与登录" }],
    prev: { href: "/guide/1-issues/", label: "1 · 浏览页" }, next: { href: "/guide/3-categories/", label: "3 · 分类页" },
    prose: `
<h2 id="sec-1">登录前后的差别</h2>
<table>
<thead><tr><th>能力</th><th>未登录</th><th>登录后</th></tr></thead>
<tbody>
<tr><th>看浏览页、分类页</th><td>可以</td><td>可以</td></tr>
<tr><th>关键词搜索</th><td>可以</td><td>可以</td></tr>
<tr><th>高级筛选</th><td>不能</td><td>可以</td></tr>
<tr><th>按语言、新鲜度、难度筛整个索引</th><td>不能</td><td>可以</td></tr>
</tbody>
</table>
<p>来源是官方的说法：浏览页对所有人展示同一份列表，登录后可按语言、新鲜度、难度等条件筛选整个索引。</p>
<h2 id="sec-2">怎么登录</h2>
<p>顶栏右侧 <strong>Sign in with GitHub</strong>，用你的 GitHub 账号授权即可，不用装任何东西。</p>
<h2 id="sec-3">三个最常用的筛法</h2>
<ul>
<li><strong>按语言</strong>——只看你写的那门语言：Python、TypeScript、Go……分类页也有对应入口，见<a href="/guide/3-categories/">第 3 步</a>。</li>
<li><strong>按新鲜度</strong>——只看最近收录的，老 issue 直接出局。</li>
<li><strong>按难度</strong>——第一次贡献就锁 1-2 级。</li>
</ul>
<h2 id="sec-4">什么时候不用筛</h2>
<p>列表本身就是「仍开放、无人认领」的粗筛。第一次来，<mark>先别筛</mark>：翻前几屏感受一下都有什么货，再决定筛什么。</p>
<h2 id="sec-5">你应该看到什么</h2>
<p>登录后筛选面板出现，能同时叠语言和难度两个条件；未登录时那个入口会引导你先登录。</p>
<h2 id="sec-6">下一步</h2>
<p><a href="/guide/3-categories/">第 3 步：分类页</a>。</p>
`,
  },
  {
    path: "/guide/3-categories/", kind: "doc",
    title: "分类页", badge: "完整教程", minutes: "约 6 分钟",
    desc: "分类页是按语言、主题、标签、框架预设好的入口，比筛选更适合第一次来的人。",
    crumb: [{ label: "完整教程", href: "/guide/" }, { label: "3 · 分类页" }],
    prev: { href: "/guide/2-filters/", label: "2 · 高级筛选与登录" }, next: { href: "/guide/4-hacktoberfest/", label: "4 · Hacktoberfest" },
    prose: `
<h2 id="sec-1">五类入口</h2>
<table>
<thead><tr><th>类别</th><th>是什么</th><th>例子</th></tr></thead>
<tbody>
<tr><td>Languages</td><td>按编程语言的 issue 页</td><td>Python、TypeScript、Go、Rust、Java、C#……约 30 门</td></tr>
<tr><td>Topics</td><td>按领域主题</td><td>Machine Learning、Web Dev、DevOps、Security、Game Dev……</td></tr>
<tr><td>Labels</td><td>按标签聚合</td><td>Good First Issue、Help Wanted、Hacktoberfest、Documentation、Bug、Test、Frontend、Backend</td></tr>
<tr><td>Frameworks</td><td>按语言 + 框架</td><td>Django × Python、React × JavaScript、Spring × Java……</td></tr>
<tr><td>组合页</td><td>语言 × 框架 × 标签三重组合</td><td>比如 Django 的 good first issue 专页</td></tr>
</tbody>
</table>
<h2 id="sec-2">先语言后标签</h2>
<p>新手最顺的路径：先点自己的语言（比如 Python），再在结果里看 documentation、good first issue 这类标签。Topics 适合「我想做机器学习相关」这种方向感强的挑法。</p>
<h2 id="sec-3">两个标签页的差别</h2>
<p><strong>good first issue</strong> 是维护者明确「请新手来」的标记；<strong>help wanted</strong> 是「社区需要人手」，不一定是新手难度。<mark>第一次贡献优先 good first issue</mark>，help wanted 当补充。</p>
<h2 id="sec-4">订阅入口</h2>
<p>每个分类页底部都有邮件订阅入口（GoodFirstIssue Daily），用法见<a href="/howto/newsletter/">把新 issue 订到邮箱</a>。</p>
<h2 id="sec-5">你应该看到什么</h2>
<p>你已经进入自己语言的分类页，能说出语言页、标签页、组合页三者差在哪。</p>
<h2 id="sec-6">下一步</h2>
<p><a href="/guide/4-hacktoberfest/">第 4 步：Hacktoberfest</a>。</p>
`,
  },
  {
    path: "/guide/4-hacktoberfest/", kind: "doc",
    title: "Hacktoberfest", badge: "完整教程", minutes: "约 5 分钟",
    desc: "十月贡献季：标签是什么、2026 年的新规则、以及怎么把它用成新手窗口。",
    crumb: [{ label: "完整教程", href: "/guide/" }, { label: "4 · Hacktoberfest" }],
    prev: { href: "/guide/3-categories/", label: "3 · 分类页" }, next: { href: "/guide/5-picking/", label: "5 · 判断值不值得做" },
    prose: `
<h2 id="sec-1">它是什么</h2>
<p>Hacktoberfest 是每年十月的开源贡献活动。网站首页十月会换成贡献季视图，把维护者标记过的 issue 集中展示——<mark>issue 带 hacktoberfest 标签，或仓库加了 hacktoberfest 话题</mark>。核对时站上显示约 65 万条开放 issue（2026-11-30）。</p>
<h2 id="sec-2">2026 年的新规则</h2>
<p>官方说明（2026 起）：活动改为统计聚会（events），不再统计 pull request 数量。<mark>但标签的意义没变</mark>——它仍然是维护者发出的「欢迎来贡献」的邀请，对你挑活照样有用。活动官网是 hacktoberfest.com。</p>
<h2 id="sec-3">新手怎么用它</h2>
<p>把 Hacktoberfest 当成「新手窗口」，不是任务：</p>
<ul>
<li>十月里维护者对 PR 的响应普遍更快</li>
<li>带标签的 issue 默认面向新手</li>
<li>同类 issue 集中，方便按语言一次挑一批</li>
</ul>
<h2 id="sec-4">两个提醒</h2>
<ul>
<li>别为了数量交水货 PR——2026 起官方不算 PR 数，刷量没有意义</li>
<li>十月过后标签就失效，但它标记过的仓库平时也值得关注</li>
</ul>
<h2 id="sec-5">你应该看到什么</h2>
<p>十月打开首页能看到 Hacktoberfest 板块和活动说明；十一月后板块收起，相关 issue 回到普通列表。</p>
<h2 id="sec-6">下一步</h2>
<p><a href="/guide/5-picking/">第 5 步：判断一条 issue 值不值得做</a>。</p>
`,
  },
  {
    path: "/guide/5-picking/", kind: "doc",
    title: "判断一条 issue 值不值得做", badge: "完整教程", minutes: "约 8 分钟",
    desc: "网站的字段帮你粗排，真正的判断靠四条好信号、四条红旗和三个问题。",
    crumb: [{ label: "完整教程", href: "/guide/" }, { label: "5 · 判断值不值得做" }],
    prev: { href: "/guide/4-hacktoberfest/", label: "4 · Hacktoberfest" }, next: { href: "/guide/6-first-pr/", label: "6 · 从认领到 PR" },
    prose: `
<h2 id="sec-1">官方的好信号</h2>
<ul>
<li>issue 是新的，或维护者已经在评论区说话</li>
<li>仓库的搭建说明照着做能跑通</li>
<li>预期改动小到能塞进一个 PR</li>
<li>描述里写了测试方式或验证步骤</li>
</ul>
<h2 id="sec-2">官方的红旗</h2>
<ul>
<li>已经有很多人在评论区声称要做</li>
<li>issue 模糊、太老，或者卡在设计讨论上</li>
<li>改动牵扯安全、计费、数据库迁移或发布流程</li>
<li>仓库最近没有维护者活动</li>
</ul>
<h2 id="sec-3">三个问题（官方决策树）</h2>
<ol>
<li>能用一句话说清要做什么吗？</li>
<li>能本地复现或验证吗？</li>
<li>改动能小而独立吗？</li>
</ol>
<p>全 yes → 去认领；有 no → 换一条。出自官方 Contributor Guide，和<a href="/guide/6-first-pr/">第 6 步</a>的六步流程衔接。</p>
<h2 id="sec-4">网站字段怎么参与判断</h2>
<p>难度和时长帮你排掉「明显做不动」的；新手友好度是粗排信号（算法官方没有公开，<mark>当参考别当结论</mark>）；维护者回复速度回答「谁会理我」。组合用法在<a href="/howto/friendliness/">用友好度和难度挑活</a>。</p>
<h2 id="sec-5">把判断写成三行</h2>
<p>挑中一条后，在记事本上写三行：<strong>它要什么</strong>（一句话）、<strong>我打算改哪里</strong>、<strong>我怎么验证</strong>。写不出来就说明还没看懂，回去读 issue 正文和评论区。</p>
<h2 id="sec-6">你应该看到什么</h2>
<p>你能对任何一条 issue 说出一好一坏两个信号，以及三问的答案。</p>
<h2 id="sec-7">下一步</h2>
<p><a href="/guide/6-first-pr/">第 6 步：从认领到 PR</a>。</p>
`,
  },
  {
    path: "/guide/6-first-pr/", kind: "doc",
    title: "从认领到 PR", badge: "完整教程", minutes: "约 12 分钟",
    desc: "官方六步流程，加上可以照抄的认领评论、命令流和 PR 描述模板。",
    crumb: [{ label: "完整教程", href: "/guide/" }, { label: "6 · 从认领到 PR" }],
    prev: { href: "/guide/5-picking/", label: "5 · 判断值不值得做" }, next: { href: "/guide/7-after/", label: "7 · 提交之后" },
    prose: `
<h2 id="sec-1">六步</h2>
<ol>
<li><strong>认领议题</strong>——评论说你要做、范围是什么，开工前求确认</li>
<li><strong>阅读规则</strong>——CONTRIBUTING、README、开放的 PR、测试命令、代码风格</li>
<li><strong>Fork + 分支</strong>——复制仓库到自己账号，开一条和任务同名的分支，别在 main 上改</li>
<li><strong>设置 + 复现</strong>——装依赖、跑起来，记下看到问题的命令或页面</li>
<li><strong>交付小 diff</strong>——只改必要的代码，别顺手重构、别升级依赖、别无关格式化</li>
<li><strong>打开 PR</strong>——写清改了什么、怎么测的、有什么限制</li>
</ol>
<h2 id="sec-2">认领评论模板</h2>
<pre><code>Hi! I'd like to work on this issue.

I plan to keep the change scoped to:
- ...

Does that approach sound right before I start?</code></pre>
<p>中文项目用中文写也行，三要素不变：<mark>我要做 / 范围 / 求确认</mark>。更多版本见<a href="/howto/claim-template/">认领评论照抄</a>。</p>
<h2 id="sec-3">命令流</h2>
<pre><code>gh auth login
gh repo fork OWNER/REPO --clone --remote
cd REPO
git checkout -b docs/fix-install-note
pnpm install    # 以仓库 README 为准
pnpm test       # 先确认基线是绿的
git status
gh pr create --fill</code></pre>
<p>OWNER/REPO 换成卡片上写的仓库；分支名按任务起；依赖和测试命令以仓库 README 为准。每一行在干什么，见<a href="/howto/pr-commands/">第一次 PR 的命令流</a>。</p>
<h2 id="sec-4">PR 描述模板</h2>
<pre><code>## What changed
- ...

## How I tested
- ...

## Notes
- This is my first contribution to this repository, so feedback is welcome.</code></pre>
<p>「第一次贡献，欢迎反馈」这句真的有用——评审者会对新人多一分耐心。</p>
<h2 id="sec-5">小 diff 是什么意思</h2>
<p><mark>一个 PR 只解决一件事</mark>。rebase 干净、不夹带格式化、不捎带「顺便优化」。官方原话：让评审者的第一遍审查更轻松。</p>
<h2 id="sec-6">你应该看到什么</h2>
<p>你的 fork 里有一条分支，PR 页面显示 What changed / How I tested 两节，CI 开始跑。</p>
<h2 id="sec-7">下一步</h2>
<p><a href="/guide/7-after/">第 7 步：提交之后</a>。</p>
`,
  },
  {
    path: "/guide/7-after/", kind: "doc",
    title: "提交之后", badge: "完整教程", minutes: "约 8 分钟",
    desc: "评审是常态不是冷场：跟进一次、改到能合并、或者体面地换下一条。",
    crumb: [{ label: "完整教程", href: "/guide/" }, { label: "7 · 提交之后" }],
    prev: { href: "/guide/6-first-pr/", label: "6 · 从认领到 PR" }, next: { href: "/howto/", label: "How-to 实操" },
    prose: `
<h2 id="sec-1">正常节奏</h2>
<p>PR 提交后：CI 跑几分钟到几小时；维护者第一次 review 通常几天内——卡片上那个「维护者通常 x 天内回复」就是参考；「changes requested」不是拒绝，是流程。</p>
<h2 id="sec-2">一周没回复怎么办</h2>
<p>官方的答案：发<mark>一次</mark>简短跟进——现状 + 一个直接的问题。再没回复，换一条 issue。别连续 ping，也别同时开两条一样的 PR。</p>
<h2 id="sec-3">被 review 打回怎么办</h2>
<p>按评论逐条改，推到同一条分支（PR 会自动更新）。有不同意的，在评论里说理由，别默默改掉别人的意见。</p>
<h2 id="sec-4">设置失败怎么办</h2>
<p>官方建议的姿势：评论里说清<strong>你试了什么</strong>、贴<strong>原始报错</strong>、附<strong>操作系统和工具版本</strong>、问<strong>下一步怎么排</strong>。别只发一句「装不上」。</p>
<h2 id="sec-5">合并之后</h2>
<p>第一条合并后：你的 GitHub 头像进了仓库贡献者列表；看看 CONTRIBUTING 有没有「把自己加进贡献者名单」的惯例；然后<mark>马上挑下一条</mark>——趁环境还热着。</p>
<h2 id="sec-6">你应该看到什么</h2>
<p>你知道接下来一两周该做的事：跟进一次、按 review 改、合并后挑下一条。</p>
<h2 id="sec-7">下一步</h2>
<p><a href="/howto/">How-to 实操</a>——按场景抄作业。</p>
`,
  },

  /* ---------- How-to ---------- */
  {
    path: "/howto/", kind: "cat",
    title: "How-to：一篇只讲一件事", badge: "How-to 实操", minutes: "共 7 篇",
    desc: "挑活、提交、订阅、止损，每篇都带能照抄的一段话或命令。",
    crumb: [{ label: "How-to 实操" }],
    prev: { href: "/guide/7-after/", label: "7 · 提交之后" }, next: { href: "/howto/by-language/", label: "只找某种语言" },
    prose: `
<h2 id="sec-1">三组六篇</h2>
<table>
<thead><tr><th>组</th><th>篇</th><th>干什么</th></tr></thead>
<tbody>
<tr><td>A · 挑一条合适的</td><td><a href="/howto/by-language/">只找某种语言</a></td><td>三条路：分类页、高级筛选、关键词</td></tr>
<tr><td></td><td><a href="/howto/friendliness/">用友好度和难度挑活</a></td><td>四个字段的组合判断法</td></tr>
<tr><td></td><td><a href="/howto/newsletter/">把新 issue 订到邮箱</a></td><td>GoodFirstIssue Daily 的用法</td></tr>
<tr><td>B · 动手提交</td><td><a href="/howto/claim-template/">认领评论照抄</a></td><td>中英两个版本的模板</td></tr>
<tr><td></td><td><a href="/howto/pr-commands/">第一次 PR 的命令流</a></td><td>从 fork 到 PR 的完整命令</td></tr>
<tr><td>C · 节奏与止损</td><td><a href="/howto/give-up/">什么时候该换一条</a></td><td>红旗清单和体面的退出方式</td></tr>
</tbody>
</table>
<h2 id="sec-2">用法</h2>
<p>每篇开头都有能直接抄的东西：一段话、一个模板或一组命令。</p>
`,
    cards: {
      heading: "本栏目全部 6 篇",
      items: [
        { n: "A1", href: "/howto/by-language/", title: "只找某种语言", desc: "分类页（不用登录）、高级筛选（要登录）、关键词搜索，三条路按顺序试。", meta: "约 4 分钟" },
        { n: "A2", href: "/howto/friendliness/", title: "用友好度和难度挑活", desc: "四个字段各回答一个问题，以及几组常见的组合判断。", meta: "约 4 分钟" },
        { n: "A3", href: "/howto/newsletter/", title: "把新 issue 订到邮箱", desc: "GoodFirstIssue Daily：每天一封，新收录的简单 issue，随时可退订。", meta: "约 4 分钟" },
        { n: "B1", href: "/howto/claim-template/", title: "认领评论照抄", desc: "英文版和中文版的认领评论，加上三条注意事项。", meta: "约 4 分钟" },
        { n: "B2", href: "/howto/pr-commands/", title: "第一次 PR 的命令流", desc: "从 fork 到 gh pr create 的完整命令，每一行在干什么。", meta: "约 6 分钟" },
        { n: "C1", href: "/howto/give-up/", title: "什么时候该换一条", desc: "官方的暂停点清单，以及怎么体面地退出一条 issue。", meta: "约 5 分钟" },
      ],
    },
  },
  {
    path: "/howto/by-language/", kind: "doc",
    title: "只找某种语言的 issue", badge: "How-to 实操", minutes: "约 4 分钟",
    desc: "三条路：分类页（不用登录）、高级筛选（要登录）、关键词搜索。",
    crumb: [{ label: "How-to 实操", href: "/howto/" }, { label: "只找某种语言" }],
    prev: { href: "/howto/", label: "How-to 实操" }, next: { href: "/howto/friendliness/", label: "用友好度和难度挑活" },
    prose: `
<h2 id="sec-1">三条路按顺序试</h2>
<ol>
<li><strong>分类页</strong>——打开 goodfirstissue.org/categories，在 Languages 里点你的语言。零门槛，不用登录。</li>
<li><strong>高级筛选</strong>——登录后按语言 + 难度 1-2 叠条件，整个索引任你筛（见<a href="/guide/2-filters/">完整教程第 2 步</a>）。</li>
<li><strong>关键词搜索</strong>——浏览页里搜「python cli」「typescript parser」这种词。</li>
</ol>
<h2 id="sec-2">语言页里再缩小</h2>
<p>语言页可以再叠框架和标签的组合（比如 Python × Django × documentation），组合页的用法见<a href="/guide/3-categories/">完整教程第 3 步</a>。</p>
<h2 id="sec-3">冷门语言怎么办</h2>
<p>分类页没有的语言，用浏览页关键词搜，再用 GitHub 原生搜索补漏：<code>site:github.com label:"good first issue" 语言名</code> 类似的标签组合。索引覆盖有限，<mark>GitHub 搜索始终是兜底</mark>。</p>
<h2 id="sec-4">能抄的一段话</h2>
<p>动作就一个：打开 goodfirstissue.org/categories，点你的语言，从第一条开始看。</p>
`,
  },
  {
    path: "/howto/friendliness/", kind: "doc",
    title: "用友好度和难度挑活", badge: "How-to 实操", minutes: "约 4 分钟",
    desc: "四个字段各回答一个问题：做得动吗、有时间吗、适合新手吗、会有人理吗。",
    crumb: [{ label: "How-to 实操", href: "/howto/" }, { label: "用友好度和难度挑活" }],
    prev: { href: "/howto/by-language/", label: "只找某种语言" }, next: { href: "/howto/newsletter/", label: "把新 issue 订到邮箱" },
    prose: `
<h2 id="sec-1">四个字段四个问题</h2>
<table>
<thead><tr><th>字段</th><th>回答的问题</th><th>怎么用</th></tr></thead>
<tbody>
<tr><td>难度</td><td>我做得动吗</td><td>第一次锁 1-2</td></tr>
<tr><td>时长</td><td>我有这个时间吗</td><td>第一次选「1 小时内」到「1-3 小时」</td></tr>
<tr><td>新手友好度</td><td>适合新手吗</td><td>高分优先，当粗排</td></tr>
<tr><td>回复速度</td><td>会有人理我吗</td><td>1-2 天优先，7 天以上慎重</td></tr>
</tbody>
</table>
<h2 id="sec-2">组合拳</h2>
<table>
<thead><tr><th>看到的组合</th><th>判断</th></tr></thead>
<tbody>
<tr><td>友好度 90+ 但回复速度 7 天</td><td>好活但可能没人理，认领时做好等一周的准备</td></tr>
<tr><td>难度 1 但评论 10+</td><td>大概率有人做了，先翻评论区</td></tr>
<tr><td>难度 2 + documentation 标签 + 回复 1 天</td><td>第一次贡献的经典组合</td></tr>
</tbody>
</table>
<h2 id="sec-3">两个提醒</h2>
<p>友好度和难度是网站根据元数据算的，算法官方没有公开，<mark>别迷信单个分数</mark>。时长是估计值，你自己的环境装一晚上装不起来也正常——那是设置问题，不是 issue 的问题。</p>
`,
  },
  {
    path: "/howto/newsletter/", kind: "doc",
    title: "把新 issue 订到邮箱", badge: "How-to 实操", minutes: "约 4 分钟",
    desc: "GoodFirstIssue Daily：每天一封，新收录的简单 issue，随时可退订。",
    crumb: [{ label: "How-to 实操", href: "/howto/" }, { label: "把新 issue 订到邮箱" }],
    prev: { href: "/howto/friendliness/", label: "用友好度和难度挑活" }, next: { href: "/howto/claim-template/", label: "认领评论照抄" },
    prose: `
<h2 id="sec-1">它是什么</h2>
<p>官方的邮件摘要（首页和<a href="/guide/3-categories/">分类页</a>底部的订阅入口）：每天把新收录的新手友好 issue 发到你邮箱。</p>
<h2 id="sec-2">怎么订</h2>
<p>在首页底部或分类页底部的订阅框填邮箱，点订阅。官方注明：<mark>No spam. Unsubscribe from any email</mark>——随时可退订。</p>
<h2 id="sec-3">和自己翻的区别</h2>
<p>订阅是「等活上门」，适合每天顺手扫一眼；主动挑活还是用<a href="/guide/1-issues/">浏览页</a>和分类页。两个搭配用：邮件里看到合适的 → 收藏 → 周末动手。</p>
<h2 id="sec-4">隐私</h2>
<p>邮箱只用于发摘要；更细的条款看官网页脚的 Privacy Policy。</p>
`,
  },
  {
    path: "/howto/claim-template/", kind: "doc",
    title: "认领评论照抄", badge: "How-to 实操", minutes: "约 4 分钟",
    desc: "英文版和中文版的认领评论，加上三条注意事项。",
    crumb: [{ label: "How-to 实操", href: "/howto/" }, { label: "认领评论照抄" }],
    prev: { href: "/howto/newsletter/", label: "把新 issue 订到邮箱" }, next: { href: "/howto/pr-commands/", label: "第一次 PR 的命令流" },
    prose: `
<h2 id="sec-1">英文版（官方模板）</h2>
<pre><code>Hi! I'd like to work on this issue.

I plan to keep the change scoped to:
- ...

Does that approach sound right before I start?</code></pre>
<h2 id="sec-2">中文版（全中文仓库用）</h2>
<pre><code>你好，我想来做这个 issue。

我打算把改动限制在：
- ...

开工之前想先确认一下这个方向可以吗？</code></pre>
<h2 id="sec-3">三条注意事项</h2>
<ol>
<li><strong>范围写具体</strong>——「改 X 模块的 Y 函数」，而不是「修这个 bug」。</li>
<li><strong>别只回「+1」</strong>——维护者没法判断你是不是认真的。</li>
<li><strong>认领前先翻评论</strong>——已经有人在做就别抢；可以问一声有没有协作的可能。</li>
</ol>
<div class="tu-note tu-note--tip"><strong>为什么要求确认</strong><p>维护者没确认前就提 PR，范围猜错会被整个打回。例外：issue 正文或 CONTRIBUTING 明确写了无需认领。见<a href="/start/3-claim/">第 3 课</a>。</p></div>
`,
  },
  {
    path: "/howto/pr-commands/", kind: "doc",
    title: "第一次 PR 的命令流", badge: "How-to 实操", minutes: "约 6 分钟",
    desc: "从 fork 到 PR 的完整命令，每一行在干什么。",
    crumb: [{ label: "How-to 实操", href: "/howto/" }, { label: "第一次 PR 的命令流" }],
    prev: { href: "/howto/claim-template/", label: "认领评论照抄" }, next: { href: "/howto/give-up/", label: "什么时候该换一条" },
    prose: `
<h2 id="sec-1">前置</h2>
<p>装好 git 和 GitHub CLI（<code>gh</code>），跑一次 <code>gh auth login</code> 登录。</p>
<h2 id="sec-2">命令流</h2>
<pre><code>gh repo fork OWNER/REPO --clone --remote
cd REPO
git checkout -b docs/fix-install-note
pnpm install    # 以仓库 README 为准
pnpm test       # 先确认基线是绿的
git status
gh pr create --fill</code></pre>
<p>分支名按任务起（docs/…、fix/…、feat/…）。<mark>先把测试跑绿再改代码，改完再跑一遍</mark>——你才知道是不是自己改坏的。</p>
<h2 id="sec-3">每一行在干什么</h2>
<table>
<thead><tr><th>命令</th><th>干什么</th></tr></thead>
<tbody>
<tr><td>gh repo fork --clone --remote</td><td>在你账号下复制仓库，克隆到本地，挂好上游 remote</td></tr>
<tr><td>git checkout -b</td><td>开一条任务分支，别在 main 上改</td></tr>
<tr><td>install + test</td><td>装依赖、确认基线是绿的</td></tr>
<tr><td>gh pr create --fill</td><td>用提交信息自动填 PR 标题和描述</td></tr>
</tbody>
</table>
<h2 id="sec-4">提交信息怎么写</h2>
<p>一行说清改动：<code>docs: fix broken install note</code>。diff 保持最小；PR 描述用官方三节模板（What changed / How I tested / Notes），见<a href="/guide/6-first-pr/">完整教程第 6 步</a>。</p>
<h2 id="sec-5">出错了怎么办</h2>
<p>提交失败或测试失败：贴错误到认领的那条 issue 下，附操作系统和工具版本，问下一步——这是官方建议的做法（见<a href="/guide/7-after/">第 7 步</a>）。</p>
`,
  },
  {
    path: "/howto/give-up/", kind: "doc",
    title: "什么时候该换一条", badge: "How-to 实操", minutes: "约 5 分钟",
    desc: "换 issue 不是失败，是把时间还给值得的活：四条红旗、官方暂停点清单。",
    crumb: [{ label: "How-to 实操", href: "/howto/" }, { label: "什么时候该换一条" }],
    prev: { href: "/howto/pr-commands/", label: "第一次 PR 的命令流" }, next: { href: "/wiki/", label: "术语表" },
    prose: `
<h2 id="sec-1">认领前的红旗</h2>
<p>多人在做、issue 模糊或太老、牵扯安全/计费/迁移/发布、维护者不活跃——完整的四条在<a href="/guide/5-picking/">完整教程第 5 步</a>。</p>
<h2 id="sec-2">认领后的暂停点（官方清单）</h2>
<p>官方 Contributor Guide 的原话：尽早停止，比强行提交无法评审的 PR 更好。</p>
<ul>
<li>按文档设置后，项目在本地跑不起来</li>
<li>修复需要在没有维护者输入的情况下猜产品行为</li>
<li>issue 要求大功能、重设计、迁移或架构决策</li>
<li>维护者已说明首次贡献者不要动这块</li>
</ul>
<h2 id="sec-3">怎么体面地退出</h2>
<p>在 issue 下留一句话：</p>
<pre><code>I'm stepping back from this one — setting it up locally isn't working for me.</code></pre>
<p>说明原因，让下一个人少踩一遍。<mark>这不是丢人的事</mark>，官方的暂停点清单就是为此存在的。</p>
<h2 id="sec-4">换比等强</h2>
<p>官方对「维护者一周不回」的建议是换一条，不是无限等。索引每天新增上千条，<mark>你的时间比单条 issue 值钱</mark>。</p>
`,
  },

  /* ---------- 术语表 ---------- */
  {
    path: "/wiki/", kind: "cat",
    title: "术语表：一句话、一个比方、一个误区", badge: "术语表", minutes: "共 9 篇",
    desc: "Issue、PR、标签、难度、新手友好度、认领、Fork、Hacktoberfest。",
    crumb: [{ label: "术语表" }],
    prev: { href: "/howto/give-up/", label: "什么时候该换一条" }, next: { href: "/wiki/issue/", label: "Issue" },
    prose: `
<h2 id="sec-1">八个词</h2>
<table>
<thead><tr><th>词</th><th>一句话</th></tr></thead>
<tbody>
<tr><td><a href="/wiki/issue/">Issue</a></td><td>GitHub 上的待办帖</td></tr>
<tr><td><a href="/wiki/pr/">Pull Request</a></td><td>改动申请单</td></tr>
<tr><td><a href="/wiki/label/">标签</a></td><td>维护者贴的分类条</td></tr>
<tr><td><a href="/wiki/difficulty/">难度</a></td><td>网站估的 1-5 分</td></tr>
<tr><td><a href="/wiki/friendliness/">新手友好度</a></td><td>网站估的 0-100 分</td></tr>
<tr><td><a href="/wiki/claim/">认领</a></td><td>声明「我来做」</td></tr>
<tr><td><a href="/wiki/fork/">Fork 与 Branch</a></td><td>你的副本与工作线</td></tr>
<tr><td><a href="/wiki/hacktoberfest/">Hacktoberfest</a></td><td>十月贡献活动</td></tr>
</tbody>
</table>
<h2 id="sec-2">排列顺序</h2>
<p>按一条贡献的时间线排的：先看懂列表（Issue、标签），再判断（难度、友好度），再动手（认领、Fork），最后是季节性的 Hacktoberfest。</p>
`,
    cards: {
      heading: "本栏目全部 8 篇",
      items: [
        { n: "01", href: "/wiki/issue/", title: "Issue", desc: "GitHub 上的待办帖：报 bug、要功能、改文档。工地门口的任务墙。", meta: "约 2 分钟" },
        { n: "02", href: "/wiki/pr/", title: "Pull Request", desc: "请维护者合并你改动的申请单。交作业，老师圈画后收下。", meta: "约 2 分钟" },
        { n: "03", href: "/wiki/label/", title: "标签", desc: "维护者贴的分类条：good first issue、help wanted、bug、documentation。", meta: "约 2 分钟" },
        { n: "04", href: "/wiki/difficulty/", title: "难度", desc: "网站估的 1-5 分。绿道黑道，第一次走绿道。", meta: "约 2 分钟" },
        { n: "05", href: "/wiki/friendliness/", title: "新手友好度", desc: "网站估的 0-100 分。下馆子看评分，85+ 的先试。", meta: "约 2 分钟" },
        { n: "06", href: "/wiki/claim/", title: "认领", desc: "揭任务前先喊一嗓子「这张我揭了」，不然两个人白干。", meta: "约 2 分钟" },
        { n: "07", href: "/wiki/fork/", title: "Fork 与 Branch", desc: "复印整本书来涂写；其中一章的草稿纸。", meta: "约 2 分钟" },
        { n: "08", href: "/wiki/hacktoberfest/", title: "Hacktoberfest", desc: "开源界的运动打卡月。2026 起官方统计聚会，不再数 PR。", meta: "约 2 分钟" },
      ],
    },
  },
  {
    path: "/wiki/issue/", kind: "doc",
    title: "Issue（议题）", badge: "术语表", minutes: "约 2 分钟",
    desc: "GitHub 上的待办帖：bug 报告、功能请求、文档修补，都算。",
    crumb: [{ label: "术语表", href: "/wiki/" }, { label: "Issue" }],
    prev: { href: "/wiki/", label: "术语表" }, next: { href: "/wiki/pr/", label: "Pull Request" },
    prose: `
<h2 id="sec-1">一句话</h2>
<p>仓库里公开讨论一件待办事项的帖子：报 bug、要功能、改文档，都算。</p>
<h2 id="sec-2">打个比方</h2>
<p>工地门口的任务墙。谁都能看，谁能干就揭一张。</p>
<h2 id="sec-3">在网站上</h2>
<p>列表里的每一张卡片就是一条 issue 的摘要；点卡片跳到 GitHub 原帖。认领、讨论都发生在原帖。</p>
<h2 id="sec-4">常见误区</h2>
<p>以为 issue = bug。<mark>文档、翻译、示例、小功能都是正经 issue</mark>，documentation 标签的活往往最适合第一次。</p>
`,
  },
  {
    path: "/wiki/pr/", kind: "doc",
    title: "Pull Request（PR）", badge: "术语表", minutes: "约 2 分钟",
    desc: "请维护者把你的改动合并进项目的申请单。",
    crumb: [{ label: "术语表", href: "/wiki/" }, { label: "Pull Request" }],
    prev: { href: "/wiki/issue/", label: "Issue" }, next: { href: "/wiki/label/", label: "标签" },
    prose: `
<h2 id="sec-1">一句话</h2>
<p>你改完代码后向仓库发起的合并请求，维护者在这上面评审、提意见、最终合并。</p>
<h2 id="sec-2">打个比方</h2>
<p>交作业。改动手册（diff）加说明（描述），老师圈画后退还或收下。</p>
<h2 id="sec-3">在网站上</h2>
<p>PR 不在 Good First Issue 上——认领、提交、评审全在 GitHub；网站负责的是让你找到那条值得做的 issue。</p>
<h2 id="sec-4">常见误区</h2>
<p>以为提了 PR 就完事。PR 是评审流程的<mark>开始</mark>：回应意见、按建议改、推到同一分支，都是分内的事（见<a href="/guide/7-after/">完整教程第 7 步</a>）。</p>
`,
  },
  {
    path: "/wiki/label/", kind: "doc",
    title: "标签（Label）", badge: "术语表", minutes: "约 2 分钟",
    desc: "维护者贴在 issue 上的分类条：good first issue、help wanted、bug、documentation。",
    crumb: [{ label: "术语表", href: "/wiki/" }, { label: "标签" }],
    prev: { href: "/wiki/pr/", label: "Pull Request" }, next: { href: "/wiki/difficulty/", label: "难度" },
    prose: `
<h2 id="sec-1">一句话</h2>
<p>仓库给 issue 贴的分类标记。网站主要盯 good first issue 和 help wanted 两种，也收录 bug、documentation、test 等常见标签。</p>
<h2 id="sec-2">打个比方</h2>
<p>超市货架标签。「新手专区」就是 good first issue。</p>
<h2 id="sec-3">在网站上</h2>
<p>卡片顶部那排彩色小条；分类页里每种标签有专页（见<a href="/guide/3-categories/">完整教程第 3 步</a>）。</p>
<h2 id="sec-4">常见误区</h2>
<p>以为标签会过期。<mark>标签不会自动摘除</mark>——issue 老了标签还在。新鲜度要靠网站的筛选，或你自己看创建日期。</p>
`,
  },
  {
    path: "/wiki/difficulty/", kind: "doc",
    title: "难度（Difficulty）", badge: "术语表", minutes: "约 2 分钟",
    desc: "网站给每条 issue 估的 1-5 分，1-2 适合第一次。",
    crumb: [{ label: "术语表", href: "/wiki/" }, { label: "难度" }],
    prev: { href: "/wiki/label/", label: "标签" }, next: { href: "/wiki/friendliness/", label: "新手友好度" },
    prose: `
<h2 id="sec-1">一句话</h2>
<p>网站根据 issue 元数据估出的难度分，1 最简单，5 最难。</p>
<h2 id="sec-2">打个比方</h2>
<p>滑雪道分级。绿道（1-2）新手可滑，黑道（4-5）先绕开。</p>
<h2 id="sec-3">在网站上</h2>
<p>卡片上的 Difficulty x/5；登录后可以直接按难度筛（见<a href="/guide/2-filters/">完整教程第 2 步</a>）。</p>
<h2 id="sec-4">常见误区</h2>
<p>把它当权威。算法官方没有公开，它帮你粗排；最终判断看 issue 正文和你自己的经验（见<a href="/guide/5-picking/">完整教程第 5 步</a>）。</p>
`,
  },
  {
    path: "/wiki/friendliness/", kind: "doc",
    title: "新手友好度（Newbie friendliness）", badge: "术语表", minutes: "约 2 分钟",
    desc: "网站给每条 issue 估的 0-100 分，越高越适合新手。",
    crumb: [{ label: "术语表", href: "/wiki/" }, { label: "新手友好度" }],
    prev: { href: "/wiki/difficulty/", label: "难度" }, next: { href: "/wiki/claim/", label: "认领" },
    prose: `
<h2 id="sec-1">一句话</h2>
<p>网站算出的「这条 issue 对新手多友好」的分数，0-100。</p>
<h2 id="sec-2">打个比方</h2>
<p>下馆子看评分。85 分以上的先试，60 以下不冒险。</p>
<h2 id="sec-3">在网站上</h2>
<p>卡片上的 Newbie friendliness x/100。第一次来，<mark>从高分往下点</mark>。</p>
<h2 id="sec-4">常见误区</h2>
<p>只看分数不看内容。高分 issue 也可能已经有人在做了；分数和「会不会被合并」没有因果关系。</p>
`,
  },
  {
    path: "/wiki/claim/", kind: "doc",
    title: "认领（Claim）", badge: "术语表", minutes: "约 2 分钟",
    desc: "在评论区声明「这条我来做」，说清范围，求个确认。",
    crumb: [{ label: "术语表", href: "/wiki/" }, { label: "认领" }],
    prev: { href: "/wiki/friendliness/", label: "新手友好度" }, next: { href: "/wiki/fork/", label: "Fork 与 Branch" },
    prose: `
<h2 id="sec-1">一句话</h2>
<p>发一条评论：说明你要做这条 issue、你打算的范围，并问维护者这个方向对不对。</p>
<h2 id="sec-2">打个比方</h2>
<p>揭任务墙上的任务之前先喊一嗓子「这张我揭了」——不然两个人干同一张，白干。</p>
<h2 id="sec-3">在网站上</h2>
<p>这一步发生在 GitHub 的 issue 评论区，不在网站上；模板见<a href="/howto/claim-template/">认领评论照抄</a>。</p>
<h2 id="sec-4">常见误区</h2>
<p>不认领直接提 PR。范围猜错会被整个打回；例外是仓库明说了无需认领。</p>
`,
  },
  {
    path: "/wiki/fork/", kind: "doc",
    title: "Fork 与 Branch", badge: "术语表", minutes: "约 2 分钟",
    desc: "Fork 是你账号下的仓库副本，Branch 是你在副本上开的工作线。",
    crumb: [{ label: "术语表", href: "/wiki/" }, { label: "Fork 与 Branch" }],
    prev: { href: "/wiki/claim/", label: "认领" }, next: { href: "/wiki/hacktoberfest/", label: "Hacktoberfest" },
    prose: `
<h2 id="sec-1">一句话</h2>
<p>Fork 把项目复制到你自己的 GitHub 账号下；Branch 在你的副本里开一条独立的工作线，改完通过 PR 提回去。</p>
<h2 id="sec-2">打个比方</h2>
<p>Fork 是<abbr class="tu-term" data-tip="fork：复制整个仓库到你的账号下，与原仓库互不影响" tabindex="0">复印整本书</abbr>来涂写；branch 是其中一章的<abbr class="tu-term" data-tip="branch：从某个起点拉出来的一条独立工作线" tabindex="0">草稿纸</abbr>。</p>
<h2 id="sec-3">在网站上</h2>
<p>不在网站上操作。命令见<a href="/howto/pr-commands/">第一次 PR 的命令流</a>；官方 Contributor Guide 的术语表对 Fork、Branch、Diff、CONTRIBUTING 都有一句话定义。</p>
<h2 id="sec-4">常见误区</h2>
<p>直接在 main 上改，或者一条分支塞三件事。<mark>一个 issue 一条分支</mark>，diff 才够小（见<a href="/guide/6-first-pr/">完整教程第 6 步</a>）。</p>
`,
  },
  {
    path: "/wiki/hacktoberfest/", kind: "doc",
    title: "Hacktoberfest", badge: "术语表", minutes: "约 2 分钟",
    desc: "每年十月的开源贡献活动；2026 起官方统计聚会，不再数 PR。",
    crumb: [{ label: "术语表", href: "/wiki/" }, { label: "Hacktoberfest" }],
    prev: { href: "/wiki/fork/", label: "Fork 与 Branch" }, next: { href: "/faq/", label: "常见问题" },
    prose: `
<h2 id="sec-1">一句话</h2>
<p>十月的开源贡献季。网站上表现为集中展示带 hacktoberfest 标签或话题的 issue。</p>
<h2 id="sec-2">打个比方</h2>
<p>开源界的「运动打卡月」。气氛比平时好，响应比平时快。</p>
<h2 id="sec-3">在网站上</h2>
<p>首页十月出现贡献季板块（核对时约 65 万条开放 issue）；<a href="/guide/3-categories/">分类页</a>也有 Hacktoberfest 标签专页。</p>
<h2 id="sec-4">常见误区</h2>
<p>以为交 PR 就能领奖——<mark>2026 起官方只统计聚会，不算 PR 数</mark>。刷量没有意义，但标签仍是维护者的邀请，挑活照样有用（见<a href="/guide/4-hacktoberfest/">完整教程第 4 步</a>）。</p>
`,
  },

  /* ---------- 常见问题 ---------- */
  {
    path: "/faq/", kind: "doc",
    title: "常见问题", badge: "常见问题", minutes: "共 1 篇",
    desc: "要钱吗、数据哪来的、点进去发现被人做了、难度分准不准、保证合并吗。",
    crumb: [{ label: "常见问题" }],
    prev: { href: "/wiki/hacktoberfest/", label: "Hacktoberfest" }, next: { href: "/reference/", label: "站点资料" },
    prose: `
<h2 id="sec-1">要钱吗</h2>
<p>免费。浏览、分类、官方 Contributor Guide 都不用付费；高级筛选只需要一个 GitHub 账号。</p>
<h2 id="sec-2">数据从哪来</h2>
<p>持续抓取 GitHub 公开仓库的 issue，重点是带 good first issue、help wanted 等标签的。首页有 24 小时新增统计（核对时：24 小时索引约 1.5k 仓库、新增约 1.2k 条 issue）。</p>
<h2 id="sec-3">点进去发现 issue 关了、或被人做了怎么办</h2>
<p>索引有延迟，「无人认领」是抓取那一刻的状态。回到列表换一条就好；挑的时候先看一眼创建日期，太老的谨慎点。</p>
<h2 id="sec-4">难度和新手友好度是怎么算的</h2>
<p>网站根据 issue 和仓库的元数据估算，具体算法官方没有公开。当粗排信号用，别当结论——最终判断看<a href="/guide/5-picking/">好信号、红旗和三问</a>。</p>
<h2 id="sec-5">一定要登录吗</h2>
<p>不用。未登录能看浏览页、分类页、官方指南；高级筛选（按语言、新鲜度、难度筛整个索引）需要 GitHub 登录。</p>
<h2 id="sec-6">有中文界面吗</h2>
<p>有。地址 goodfirstissue.org/zh 就是中文版；另外还有繁中、日、德、法、西、意、葡、越。</p>
<h2 id="sec-7">第一个 PR 可以只改文档吗</h2>
<p>可以。官方指南原文：前提是仓库欢迎文档改动。文档、示例、错字、坏链都是正经贡献。</p>
<h2 id="sec-8">维护者不回怎么办</h2>
<p>官方建议：发一次简短跟进（现状 + 一个直接的问题）；还不回就换一条。见<a href="/guide/7-after/">完整教程第 7 步</a>。</p>
<h2 id="sec-9">会漏掉好 issue 吗</h2>
<p>会。索引覆盖有限，GitHub 原生搜索（按标签、按语言）仍是有效补充。</p>
<h2 id="sec-10">保证被合并吗</h2>
<p>不保证。网站负责把「仍开放、无人认领、新手友好」的 issue 送到你面前；合并取决于改动质量和维护者评审。</p>
<h2 id="sec-11">Hacktoberfest 2026 还数 PR 吗</h2>
<p>不数了。官方改为统计聚会；标签仍是维护者的邀请。见<a href="/guide/4-hacktoberfest/">完整教程第 4 步</a>。</p>
<h2 id="sec-12">我该从哪一页开始</h2>
<p>新手从<a href="/start/1-what/">第 1 课</a>；想直接动手从<a href="/guide/6-first-pr/">完整教程第 6 步</a>；只想找活的从<a href="/howto/by-language/">只找某种语言</a>。</p>
`,
  },

  /* ---------- 站点资料 ---------- */
  {
    path: "/reference/", kind: "cat",
    title: "站点资料：全景图、速查、坑", badge: "站点资料", minutes: "共 6 篇",
    desc: "一次贡献的完整链路、页面与字段速查、十个坑、适不适合你、关于本站。",
    crumb: [{ label: "站点资料" }],
    prev: { href: "/faq/", label: "常见问题" }, next: { href: "/reference/flow/", label: "完整链路" },
    prose: `
<h2 id="sec-1">五篇</h2>
<table>
<thead><tr><th>篇</th><th>干什么</th></tr></thead>
<tbody>
<tr><td><a href="/reference/flow/">完整链路</a></td><td>从打开网站到 PR 合并的两条线</td></tr>
<tr><td><a href="/reference/cheatsheet/">页面与字段速查</a></td><td>八个页面入口、卡片字段、两套模板，一页查完</td></tr>
<tr><td><a href="/reference/pitfalls/">新手十个坑</a></td><td>从把列表当实时数据，到把 PR 当终点</td></tr>
<tr><td><a href="/reference/fit/">适不适合你</a></td><td>两分钟判断：什么时候它值，什么时候用别的</td></tr>
<tr><td><a href="/reference/about/">关于与致谢</a></td><td>内容依据什么、哪些是原创、哪些是别人的</td></tr>
</tbody>
</table>
`,
    cards: {
      heading: "本栏目全部 5 篇",
      items: [
        { n: "01", href: "/reference/flow/", title: "完整链路", desc: "网站上做什么、GitHub 上做什么，每一步出错时去哪看。", meta: "约 6 分钟" },
        { n: "02", href: "/reference/cheatsheet/", title: "页面与字段速查", desc: "八个页面入口、卡片七个字段、认领评论与 PR 描述模板。", meta: "约 5 分钟" },
        { n: "03", href: "/reference/pitfalls/", title: "新手十个坑", desc: "从把列表当实时数据，到把 PR 当终点。", meta: "约 6 分钟" },
        { n: "04", href: "/reference/fit/", title: "适不适合你", desc: "适合的五种情况，先别用（或搭配别的）的四种。", meta: "约 3 分钟" },
        { n: "05", href: "/reference/about/", title: "关于与致谢", desc: "这个站是什么、内容依据什么、哪些是原创、哪些是别人的。", meta: "约 4 分钟" },
      ],
    },
  },
  {
    path: "/reference/flow/", kind: "doc",
    title: "一次贡献的完整链路", badge: "站点资料", minutes: "约 6 分钟",
    desc: "从打开网站到 PR 合并的两条线：网站上做什么，GitHub 上做什么。",
    crumb: [{ label: "站点资料", href: "/reference/" }, { label: "完整链路" }],
    prev: { href: "/reference/", label: "站点资料" }, next: { href: "/reference/cheatsheet/", label: "页面与字段速查" },
    prose: `
<h2 id="sec-1">全景</h2>
<pre><code>goodfirstissue.org                         github.com
───────────────────                        ───────────
浏览页 / 分类页 挑范围
卡片字段粗排
（难度·时长·友好度·回复速度）
高级筛选缩小范围 ──点卡片──▶               读 issue 正文 + 评论区
（登录后）                                  三问决策 → 认领评论
                                           CONTRIBUTING / fork / 分支
邮件订阅跟进新 issue                        本地跑通 + 复现
                                           最小 diff → 开 PR
                                           评审循环 → 合并</code></pre>
<h2 id="sec-2">每一步出错时</h2>
<table>
<thead><tr><th>步</th><th>常见的坑</th><th>去哪看</th></tr></thead>
<tbody>
<tr><td>挑范围</td><td>翻十屏挑不出合适的</td><td><a href="/guide/1-issues/">浏览页</a>、<a href="/guide/3-categories/">分类页</a></td></tr>
<tr><td>粗排</td><td>迷信单个分数</td><td><a href="/wiki/difficulty/">难度</a>、<a href="/wiki/friendliness/">新手友好度</a></td></tr>
<tr><td>认领</td><td>评论没人回</td><td><a href="/guide/7-after/">提交之后</a></td></tr>
<tr><td>动手</td><td>本地跑不起来</td><td><a href="/faq/">常见问题</a>、<a href="/howto/give-up/">什么时候该换一条</a></td></tr>
<tr><td>评审</td><td>被打回、没回音</td><td><a href="/guide/7-after/">提交之后</a></td></tr>
</tbody>
</table>
<h2 id="sec-3">两条线的切换点</h2>
<p>三个：<mark>点卡片</mark>的瞬间、<mark>发认领评论</mark>的瞬间、<mark>开 PR</mark> 的瞬间。网站上没有你能「做」的贡献，只有帮你找的贡献。</p>
`,
  },
  {
    path: "/reference/cheatsheet/", kind: "doc",
    title: "页面与字段速查", badge: "站点资料", minutes: "约 5 分钟",
    desc: "一页查完：八个页面入口、卡片字段、两套模板。",
    crumb: [{ label: "站点资料", href: "/reference/" }, { label: "页面与字段速查" }],
    prev: { href: "/reference/flow/", label: "完整链路" }, next: { href: "/reference/pitfalls/", label: "新手十个坑" },
    prose: `
<h2 id="sec-1">页面速查</h2>
<table>
<thead><tr><th>页面</th><th>干什么</th><th>入口</th></tr></thead>
<tbody>
<tr><td>首页</td><td>总览与十月贡献季</td><td>goodfirstissue.org</td></tr>
<tr><td>Issues</td><td>浏览全部新手友好 issue</td><td>/issues</td></tr>
<tr><td>高级筛选</td><td>按语言、新鲜度、难度筛（需登录）</td><td>Advanced Filters</td></tr>
<tr><td>Categories</td><td>语言、主题、标签、框架、组合页</td><td>/categories</td></tr>
<tr><td>Hacktoberfest</td><td>十月贡献季</td><td>首页板块 / 标签页</td></tr>
<tr><td>Near By Guru</td><td>找同城的开源老手</td><td>导航栏</td></tr>
<tr><td>Guide</td><td>官方贡献者指南（六步流程）</td><td>/guide</td></tr>
<tr><td>Blog</td><td>官方博客</td><td>导航栏</td></tr>
</tbody>
</table>
<p>路径基于 2026-11-30 的抓取，官方可能调整；从顶栏导航进入最稳。</p>
<h2 id="sec-2">卡片字段速查</h2>
<table>
<thead><tr><th>字段</th><th>含义</th><th>第一次的建议</th></tr></thead>
<tbody>
<tr><td>标签</td><td>类型线索</td><td>documentation 优先</td></tr>
<tr><td>难度</td><td>1-5</td><td>锁 1-2</td></tr>
<tr><td>时长</td><td>预计耗时</td><td>「1 小时内」到「1-3 小时」</td></tr>
<tr><td>新手友好度</td><td>0-100</td><td>高分优先</td></tr>
<tr><td>评论数</td><td>互动热度</td><td>10+ 先查是否有人在</td></tr>
<tr><td>创建日期</td><td>多老</td><td>太老的换</td></tr>
<tr><td>回复速度</td><td>维护者活跃度</td><td>1-2 天优先</td></tr>
</tbody>
</table>
<h2 id="sec-3">认领评论模板</h2>
<pre><code>Hi! I'd like to work on this issue.

I plan to keep the change scoped to:
- ...

Does that approach sound right before I start?</code></pre>
<h2 id="sec-4">PR 描述模板</h2>
<pre><code>## What changed
- ...

## How I tested
- ...

## Notes
- This is my first contribution to this repository, so feedback is welcome.</code></pre>
`,
  },
  {
    path: "/reference/pitfalls/", kind: "doc",
    title: "新手十个坑", badge: "站点资料", minutes: "约 6 分钟",
    desc: "从把列表当实时数据，到把 PR 当终点：十个最常踩的坑。",
    crumb: [{ label: "站点资料", href: "/reference/" }, { label: "新手十个坑" }],
    prev: { href: "/reference/cheatsheet/", label: "页面与字段速查" }, next: { href: "/reference/fit/", label: "适不适合你" },
    prose: `
<h2 id="sec-1">十个坑</h2>
<table>
<thead><tr><th>坑</th><th>正确的做法</th></tr></thead>
<tbody>
<tr><td>1 · 把列表当实时数据</td><td>点进 GitHub 后先确认还开着、没人做</td></tr>
<tr><td>2 · 只看难度不看正文</td><td>分数是粗排，正文和评论区才是事实</td></tr>
<tr><td>3 · 不认领直接提 PR</td><td>先评论求确认，除非仓库说不用</td></tr>
<tr><td>4 · 挑了几个月没动静的仓库</td><td>看回复速度字段和最近提交</td></tr>
<tr><td>5 · 不读 CONTRIBUTING</td><td>六步流程的第 2 步就是读规则</td></tr>
<tr><td>6 · diff 夹带无关改动</td><td>一个 PR 一件事</td></tr>
<tr><td>7 · PR 描述只写「fixed」</td><td>用 What changed / How I tested 模板</td></tr>
<tr><td>8 · 一条 issue 拖两周</td><td>官方建议：一周没回就跟进或换</td></tr>
<tr><td>9 · 被打回就删库走人</td><td>按评论改，或问清原因</td></tr>
<tr><td>10 · 只收藏不行动</td><td>环境搭好，今晚就认领一条</td></tr>
</tbody>
</table>
<h2 id="sec-2">最常见的前三个</h2>
<p><strong>坑 1</strong>：抓取有延迟，卡片说的是「抓取那一刻」。认领前不确认，白写一条评论还显得不专业。</p>
<p><strong>坑 3</strong>：范围猜错的 PR 会被整个打回，双方都浪费时间；认领评论只要一分钟。</p>
<p><strong>坑 6</strong>：夹带无关改动，评审者没法只看「这一件事」——官方原话：让评审者的第一遍审查更轻松。</p>
`,
  },
  {
    path: "/reference/fit/", kind: "doc",
    title: "适不适合你", badge: "站点资料", minutes: "约 3 分钟",
    desc: "两分钟判断：什么时候它值，什么时候你该用别的办法。",
    crumb: [{ label: "站点资料", href: "/reference/" }, { label: "适不适合你" }],
    prev: { href: "/reference/pitfalls/", label: "新手十个坑" }, next: { href: "/reference/about/", label: "关于与致谢" },
    prose: `
<h2 id="sec-1">适合</h2>
<ul>
<li>想开始开源贡献，但没有第一条线索</li>
<li>会 git 的基本操作，想要真实项目练手</li>
<li>只想在自己熟悉的语言栈里找活</li>
<li>十月想参与 Hacktoberfest</li>
<li>想要一份每天有新货、不用自己盯的列表</li>
</ul>
<h2 id="sec-2">先别用（或搭配别的）</h2>
<ul>
<li>想要有人手把手教你写代码——它只帮你找活，教学去官方 Guide 或社区</li>
<li>找索引没覆盖的冷门领域——直接用 GitHub 搜标签</li>
<li>指望列表 100% 实时——索引有延迟，认领前必须去 GitHub 确认</li>
<li>想找有偿的活——这是志愿贡献的网站</li>
</ul>
<h2 id="sec-3">一句话</h2>
<p>把它当<mark>「找活的起点」</mark>，不是「贡献的全程」。找活交给它，贡献交给 GitHub。</p>
`,
  },
  {
    path: "/reference/about/", kind: "doc",
    title: "关于与致谢", badge: "站点资料", minutes: "约 4 分钟",
    desc: "这个站是什么、内容依据什么、哪些是原创、哪些是别人的。",
    crumb: [{ label: "站点资料", href: "/reference/" }, { label: "关于与致谢" }],
    prev: { href: "/reference/fit/", label: "适不适合你" }, next: null,
    prose: `
<h2 id="sec-1">这是什么</h2>
<p>一个非官方的中文入门教程，讲怎么用 <a href="https://www.goodfirstissue.org" target="_blank" rel="noreferrer">Good First Issue</a>（goodfirstissue.org）迈出开源贡献的第一步。目标读者是「想给开源做点事，但不知道从哪下手」的人。</p>
<h2 id="sec-2">内容依据</h2>
<p>goodfirstissue.org 的公开页面：首页（英文与中文版）、Issues 浏览页、Categories 分类页、官方 Contributor Guide（英文与中文版）。数据核对到 <strong>2026-11-30</strong>：已索引仓库 26 万+、新手友好 issue 17 万+。页面与数字会变，以官方为准。Near By Guru 的介绍参考了作者博客的公开说明。</p>
<h2 id="sec-3">哪些是原创</h2>
<p>教程正文、栏目结构、首页文案为本站原创整理。信息架构（三栏、入门三课 + 完整教程 + How-to + 术语表 + FAQ）参考了本站同类专题教程的公开写法。本教程与 Good First Issue 官方无关联；站内提到的产品名与商标归各自所有者。</p>
<h2 id="sec-4">骨架与许可</h2>
<p>界面组件来自 xxd 骨架（PolyForm Noncommercial 1.0.0，非商用免费）；教程文字部分不受其约束。商用或再分发前需核对该许可。</p>
<h2 id="sec-5">反馈</h2>
<p>内容错了、过时了，欢迎指出。官方产品的问题与反馈走官网页脚的 Contact / Feedback 入口。</p>
`,
  },
];
