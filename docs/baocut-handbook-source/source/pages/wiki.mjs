/* 术语表：一个概念一页——一句话、一个比方、一个误区。 */
import { doc } from "./shell.mjs";

const crumb = (path, last) => (L) => [
  { label: "首页", href: L("index") },
  { label: "术语表", href: path === "wiki" ? null : L("wiki") },
  ...(last ? [{ label: last }] : []),
];

const term = (p) => ({ ...p, section: "术语表", render: (L) => doc(p, L) });

const wikiIndex = {
  path: "wiki",
  title: "术语表",
  section: "术语表",
  minutes: 12,
  desc: "六个概念：一句话说清、一个比方记住、一个误区避开。",
  crumb: [{ label: "首页", href: (L) => L("index") }, { label: "术语表" }],
  prev: { path: "howto/footage", label: "修素材：超分、去抖" },
  next: { path: "wiki/timeline", label: "时间线" },
  body: (L) => `<h2 id="s1">六个概念</h2>
<p>这六个词贯穿全站，每个都按「一句话 · 一个比方 · 一个误区」写。读完这页，其他页面里的术语就不再是拦路虎。</p>
<div class="tu-cards">
<a class="tu-card" href="${L("wiki/timeline")}"><strong>时间线</strong><span class="tu-card__desc">视频本体，不是「轨道视图」那么简单。</span><span class="tu-card__meta">概念</span></a>
<a class="tu-card" href="${L("wiki/runtime")}"><strong>Runtime</strong><span class="tu-card__desc">四个入口共用的本地服务。</span><span class="tu-card__meta">概念</span></a>
<a class="tu-card" href="${L("wiki/skill")}"><strong>Skill</strong><span class="tu-card__desc">给 Agent 的使用说明书。</span><span class="tu-card__meta">概念</span></a>
<a class="tu-card" href="${L("wiki/review-link")}"><strong>审片链接</strong><span class="tu-card__desc">浏览器里的那间放映室。</span><span class="tu-card__meta">概念</span></a>
<a class="tu-card" href="${L("wiki/receipt")}"><strong>变更回执</strong><span class="tu-card__desc">改了什么，Agent 得交代。</span><span class="tu-card__meta">概念</span></a>
<a class="tu-card" href="${L("wiki/cache")}"><strong>渲染缓存</strong><span class="tu-card__desc">为什么改一处不用重导全片。</span><span class="tu-card__meta">概念</span></a>
</div>`,
};

export const wikiPages = [
  wikiIndex,
  term({
    path: "wiki/timeline",
    title: "时间线",
    minutes: 2,
    desc: "BaoCut 里的视频本体：文稿、字幕层、配音、动态图形都属于同一条时间线。",
    crumb: crumb("wiki/timeline", "时间线"),
    prev: { path: "wiki", label: "术语表" },
    next: { path: "wiki/runtime", label: "Runtime" },
    body: (L) => `<h2 id="sec-1">一句话</h2>
<p>时间线就是视频本身：<mark>文稿、译文、字幕层、章节、配音和动态图形都属于同一条时间线</mark>；SRT、MP4、音频文件只是它的导出结果。</p>
<h2 id="sec-2">一个比方</h2>
<p>像一份<abbr class="tu-term" data-tip="和「打印稿」相对：能继续编辑的版本" tabindex="0">可编辑的工程文件</abbr>，而不是打印出来的成片。传统 AI 视频工具给你的是打印稿；BaoCut 给你工程文件，改完随时再打印一份。</p>
<h2 id="sec-3">一个误区</h2>
<p>把时间线当成「剪辑软件里的轨道视图」。它不只是画面的排列：字幕改一个字、配音换一句话、换一个镜头，都是对同一条时间线的编辑，走同一套撤销机制——所以「你和 Agent 共用编辑器」才成立。</p>
<p>相关：<a href="${L("guide/4-first-project")}">第一个项目</a> · <a href="${L("guide/8-export")}">导出与交付</a></p>`,
  }),
  term({
    path: "wiki/runtime",
    title: "Runtime",
    minutes: 2,
    desc: "本地常驻服务，四个入口通过同一套协议连它、编辑同一个视频。",
    crumb: crumb("wiki/runtime", "Runtime"),
    prev: { path: "wiki/timeline", label: "时间线" },
    next: { path: "wiki/skill", label: "Skill" },
    body: (L) => `<h2 id="sec-1">一句话</h2>
<p>Runtime 是装在本机的服务，<mark>桌面应用、CLI、MCP、Web 客户端四个入口都连它</mark>，编辑同一个视频。</p>
<h2 id="sec-2">一个比方</h2>
<p>像后厨。你在前台点单（App 里对话）、让外卖员下单（终端里的 Agent）、扫码点（Web 链接），菜都从同一个后厨出来——订单统一，出品一致。</p>
<h2 id="sec-3">一个误区</h2>
<p>以为每个入口是独立的工具、各存各的版本。正因为都走 Runtime，「你在编辑器里拖一段」和「Agent 改一条字幕」才会看到同一份状态；CLI 没找到 Runtime 时会自动后台拉起、空闲退出，一般不用手动管理（<code>baocut runtime status|ensure|stop</code> 留给排错）。</p>
<p>相关：<a href="${L("guide/0-what")}">它到底是什么</a></p>`,
  }),
  term({
    path: "wiki/skill",
    title: "Skill",
    minutes: 2,
    desc: "装给 Agent 的「怎么用 BaoCut」说明书，随 App 更新。",
    crumb: crumb("wiki/skill", "Skill"),
    prev: { path: "wiki/runtime", label: "Runtime" },
    next: { path: "wiki/review-link", label: "审片链接" },
    body: (L) => `<h2 id="sec-1">一句话</h2>
<p>skill 是一份说明书，<mark>装好后 Agent 自己知道什么时候用 BaoCut、怎么用</mark>，你不用背命令。</p>
<h2 id="sec-2">一个比方</h2>
<p>新同事入职发的操作手册。工具（Runtime 的命令）一直都在，但没人读手册就不会用——<code>baocut skill install</code> 就是把手册发给你的 Agent。</p>
<h2 id="sec-3">一个误区</h2>
<p>以为 skill 是插件或驱动。它不改变 BaoCut 的行为，只改变 Agent 的行为；它以软链接装进 <code>~/.agents/skills</code> 和 <code>~/.claude/skills</code>，随 App 更新——<mark>手册永远和应用版本一致</mark>，这是它最省心的地方。</p>
<p>相关：<a href="${L("guide/2-install")}">安装与接入</a></p>`,
  }),
  term({
    path: "wiki/review-link",
    title: "审片链接",
    minutes: 2,
    desc: "Agent 干到一半停下来，交给你看的那扇门。",
    crumb: crumb("wiki/review-link", "审片链接"),
    prev: { path: "wiki/skill", label: "Skill" },
    next: { path: "wiki/receipt", label: "变更回执" },
    body: (L) => `<h2 id="sec-1">一句话</h2>
<p><code>baocut web open --video &lt;id&gt;</code> 生成的一次性链接，<mark>在浏览器里打开这条视频的编辑器</mark>，你看、改、说意见都行。</p>
<h2 id="sec-2">一个比方</h2>
<p>放映室的门。Agent 剪完不是直接把成片丢给你，而是喊你进放映室看一遍——你看完说「改」，或者自己进去拖两下。</p>
<h2 id="sec-3">一个误区</h2>
<p>把审片当成可有可无的礼貌动作。它是<strong>工作流</strong>：审片阶段改一处只重渲染相关部分，成本最低；导出之后再发现要改，才是真正的返工。<mark>先审片、再导出</mark>是所有 How-to 的默认顺序。</p>
<p>相关：<a href="${L("guide/4-first-project")}">第一个项目</a> · <a href="${L("wiki/receipt")}">变更回执</a></p>`,
  }),
  term({
    path: "wiki/receipt",
    title: "变更回执",
    minutes: 2,
    desc: "Agent 改了什么，要交代清楚，而不是说「好了」。",
    crumb: crumb("wiki/receipt", "变更回执"),
    prev: { path: "wiki/review-link", label: "审片链接" },
    next: { path: "wiki/cache", label: "渲染缓存" },
    body: (L) => `<h2 id="sec-1">一句话</h2>
<p>Agent 按你指定的范围修改并<mark>返回一封「改了什么」的回执</mark>；改错了可以撤销。</p>
<h2 id="sec-2">一个比方</h2>
<p>维修单。修完车师傅得写「换了什么件、动了哪里」，而不是一句「修好了」——你拿着单子能核对，出了问题能追溯。</p>
<h2 id="sec-3">一个误区</h2>
<p>只看结论不看回执。「如实交付」是 BaoCut 的设计原则：Agent 说明测量了什么、实际看了哪些画面、哪些部分还需要人把关；检查失败会明确报告失败。回执里写「没查清」的部分，值得你看一眼。</p>
<p>相关：<a href="${L("guide/7-cut")}">口播剪辑与找点</a></p>`,
  }),
  term({
    path: "wiki/cache",
    title: "渲染缓存",
    minutes: 2,
    desc: "按实际依赖失效——所以改一处只动一处。",
    crumb: crumb("wiki/cache", "渲染缓存"),
    prev: { path: "wiki/receipt", label: "变更回执" },
    next: { path: "reference/flow", label: "概念全景图" },
    body: (L) => `<h2 id="sec-1">一句话</h2>
<p>渲染结果按<mark>实际依赖</mark>缓存和失效：改一条字幕只重渲染受影响的合成，不用全片重算。</p>
<h2 id="sec-2">一个比方</h2>
<p>预制菜厨房：配菜都备好了，改一个菜只重做那个菜，不用整桌重来。改得越多轮，越显得划算。</p>
<h2 id="sec-3">一个误区</h2>
<p>以为「局部编辑」永远零成本。涉及合成（比如动态图形）的编辑，有时仍需要重新渲染它所在的合成层——这是按依赖失效的正常行为，不是全片重算。也别把缓存目录当垃圾乱删：删了只是下次慢一点，但没必要。</p>
    <p>相关：<a href="${L("guide/8-export")}">导出与交付</a></p>`,
  }),
].map((p) => ({ ...p, section: "术语表", render: (L) => doc(p, L) }));
