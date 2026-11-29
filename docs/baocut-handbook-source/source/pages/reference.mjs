/* 站点资料：栏目首页 + 概念全景图 / 命令速查 / 十个坑 / 适不适合你 / 关于本站。 */
import { doc, REPO } from "./shell.mjs";

const crumb = (path, last) => (L) => [
  { label: "首页", href: L("index") },
  { label: "站点资料", href: path === "reference" ? null : L("reference") },
  ...(last ? [{ label: last }] : []),
];

const refIndex = {
  path: "reference",
  title: "站点资料",
  section: "站点资料",
  minutes: 20,
  desc: "概念全景图、命令速查、十个坑、适不适合你、关于本站。",
  crumb: [{ label: "首页", href: (L) => L("index") }, { label: "站点资料" }],
  prev: { path: "faq", label: "常见问题" },
  next: { path: "reference/flow", label: "概念全景图" },
  body: (L) => `<h2 id="s1">资料索引</h2>
<div class="tu-cards">
<a class="tu-card" href="${L("reference/flow")}"><strong>概念全景图</strong><span class="tu-card__desc">从「你问一句」到「拿到成片」的完整链路，以及每一层出错时是什么样子。</span></a>
<a class="tu-card" href="${L("reference/commands")}"><strong>命令速查</strong><span class="tu-card__desc">CLI 命令、常用环境变量、退出码，一页查完。</span></a>
<a class="tu-card" href="${L("reference/pitfalls")}"><strong>十个坑</strong><span class="tu-card__desc">新手最常踩的十个：从没装 ffmpeg，到把卡顿当死机。</span></a>
<a class="tu-card" href="${L("reference/fit")}"><strong>适不适合你</strong><span class="tu-card__desc">两分钟判断：什么时候它值，什么时候该用别的办法。</span></a>
<a class="tu-card" href="${L("reference/about")}"><strong>关于本站</strong><span class="tu-card__desc">这个站是什么、内容依据什么、怎么核对。</span></a>
</div>`,
};

const flow = {
  path: "reference/flow",
  title: "概念全景图",
  section: "站点资料",
  minutes: 6,
  desc: "从「你问一句」到「拿到成片」的完整链路，以及每一层出错时是什么样子。",
  crumb: crumb("reference/flow", "概念全景图"),
  prev: { path: "reference", label: "站点资料" },
  next: { path: "reference/commands", label: "命令速查" },
  body: (L) => `<h2 id="sec-1">完整链路</h2>
<table>
<thead><tr><th>层</th><th>发生什么</th><th>这层出错时</th></tr></thead>
<tbody>
<tr><td>1 · 你</td><td>说一句「剪掉口癖、加双语字幕」</td><td>要求含糊（「剪好一点」）→ 产出不合预期，改法是给带数字的规则</td></tr>
<tr><td>2 · Agent</td><td>读 skill，挑工具、排步骤</td><td>没装 skill → 它不知道有 BaoCut；装了才会用</td></tr>
<tr><td>3 · 入口</td><td>CLI / MCP / Home 对话，连本地 Runtime</td><td>Runtime 没起 → CLI 自动拉起；起不来查 <code>baocut runtime status</code></td></tr>
<tr><td>4 · 工具层</td><td>导入素材、转写、编辑时间线</td><td>缺 ffmpeg → 媒体分析和导出失败；按 status 的提示补</td></tr>
<tr><td>5 · 模型层</td><td>本地模型推理或在线 API</td><td>模型没下载 → 首次慢；API 未配置 → 对应能力不可用</td></tr>
<tr><td>6 · 交付层</td><td>审片链接 → 你验收 → 导出</td><td>跳过审片直接导 → 返工；导出失败先查 ffmpeg 与磁盘</td></tr>
</tbody>
</table>
<h2 id="sec-2">两条不变式</h2>
<ul>
<li><strong>原始媒体不动。</strong>任何层的处理都写成新文件或编辑时间线，原片永远完整——所以任何错误都可恢复。</li>
<li><strong>如实交付。</strong>Agent 说明它测量了什么、看了哪些画面、哪些还要人把关；检查失败报告失败。看到「未查清」的回执，不是它不行，是它没编。</li>
</ul>
<h2 id="sec-3">把链路用在排错上</h2>
<p>出了问题，先问<mark>在哪一层</mark>：命令报错看 3/4 层，效果不对看 1/2 层，导出失败看 4/6 层。逐层定位比「重来一遍」快得多。</p>`,
};

const commands = {
  path: "reference/commands",
  title: "命令速查",
  section: "站点资料",
  minutes: 4,
  desc: "CLI 命令、常用环境变量、退出码，一页查完。",
  crumb: crumb("reference/commands", "命令速查"),
  prev: { path: "reference/flow", label: "概念全景图" },
  next: { path: "reference/pitfalls", label: "十个坑" },
  body: (L) => `<h2 id="sec-1">常用命令</h2>
<table>
<thead><tr><th>命令</th><th>作用</th></tr></thead>
<tbody>
<tr><td><code>baocut status</code></td><td>这台机器能做什么、缺什么，缺项带补救办法</td></tr>
<tr><td><code>baocut skill install</code></td><td>把使用说明装给 Agent（<code>--dir</code> 指定其他目录）</td></tr>
<tr><td><code>baocut mcp install</code></td><td>给走 MCP 的 Agent 配置接入</td></tr>
<tr><td><code>baocut web open --video &lt;id&gt;</code></td><td>生成浏览器审片链接</td></tr>
<tr><td><code>baocut help &lt;命令&gt;</code></td><td>查某个命令的参数</td></tr>
<tr><td><code>baocut spec</code></td><td>输出机器可读的工具目录</td></tr>
<tr><td><code>baocut runtime status|ensure|stop</code></td><td>管理本地 Runtime</td></tr>
<tr><td><code>baocut --help</code></td><td>命令一览</td></tr>
</tbody>
</table>
<h2 id="sec-2">常用环境变量</h2>
<table>
<thead><tr><th>变量</th><th>用途</th></tr></thead>
<tbody>
<tr><td><code>BAOCUT_HOME</code></td><td>Runtime 主目录（默认 <code>~/.baocut</code>）</td></tr>
<tr><td><code>BAOCUT_PROJECTS_DIR</code></td><td>新建项目的目录（默认 <code>~/BaoCut</code>）</td></tr>
<tr><td><code>BAOCUT_LOCALE</code></td><td>界面与 CLI 语言，如 <code>zh-Hans</code></td></tr>
<tr><td><code>BAOCUT_CODEX_PATH</code> 等</td><td>指定引擎可执行文件（同形式：CLAUDE、GEMINI、CURSOR、GROK、KIMI）</td></tr>
</tbody>
</table>
<h2 id="sec-3">退出码</h2>
<table>
<thead><tr><th>码</th><th>含义</th></tr></thead>
<tbody>
<tr><td>0</td><td>成功</td></tr>
<tr><td>1</td><td>失败</td></tr>
<tr><td>2</td><td>需要用户处理</td></tr>
<tr><td>3</td><td>Runtime 不可用</td></tr>
<tr><td>4</td><td>参数错误</td></tr>
</tbody>
</table>
<p>输出被管道接收时用 JSON——脚本和 CI 直接解析字段即可。</p>`,
};

const pitfalls = {
  path: "reference/pitfalls",
  title: "十个坑",
  section: "站点资料",
  minutes: 6,
  desc: "新手最常踩的十个：从没装 ffmpeg，到把下载模型当死机。",
  crumb: crumb("reference/pitfalls", "十个坑"),
  prev: { path: "reference/commands", label: "命令速查" },
  next: { path: "reference/fit", label: "适不适合你" },
  body: (L) => `<h2 id="sec-1">十个坑，按踩到的顺序</h2>
<ol>
<li><strong>以为装了 App 就有 <code>baocut</code> 命令</strong>。要先把 App 打开一次；Windows 记得新开终端。</li>
<li><strong>没装 skill 就让 Agent 干活</strong>。Agent 根本不知道 BaoCut 的存在。先跑 <code>baocut skill install</code>。</li>
<li><strong>没装 ffmpeg 就要导出</strong>。媒体分析、转写音频准备、导出都靠它；<code>baocut status</code> 会明确提示。</li>
<li><strong>把首次下载模型当成死机</strong>。转写前先下载模型，几百 MB 到几 GB；切 ModelScope 源能快很多。</li>
<li><strong>要求写得太虚</strong>（「剪好一点」「字幕好看点」）。给它带数字的规则：删超过 1 秒的停顿、每行不超过 18 字。</li>
<li><strong>跳过审片直接导出</strong>。审片阶段改一处只重渲染相关部分；导出后再改才是真返工。</li>
<li><strong>CUDA 版装在不支持的卡上</strong>。CUDA 13 从 RTX 30 起；老卡用 Vulkan 或 CPU 版。</li>
<li><strong>Windows 没装 VC++ 运行库</strong>。应用起不来先想到这个。</li>
<li><strong>把在线 API 用量当免费</strong>。在线转写、合成按量计费；看用量账本，或改用本地模型。</li>
<li><strong>想逐帧手工精修</strong>。它是「Agent 剪 + 你验收」，不是逐帧微调的 NLE；那种活回传统剪辑软件。</li>
</ol>
<h2 id="sec-2">通用自救</h2>
<p>任何怪事先跑 <code>baocut status</code>——它就是为「这台机器现在什么状态」设计的，缺什么、怎么补，输出里都写了。</p>`,
};

const fit = {
  path: "reference/fit",
  title: "适不适合你",
  section: "站点资料",
  minutes: 2,
  desc: "两分钟判断：什么时候它值，什么时候该用别的办法。",
  crumb: crumb("reference/fit", "适不适合你"),
  prev: { path: "reference/pitfalls", label: "十个坑" },
  next: { path: "reference/about", label: "关于本站" },
  body: (L) => `<h2 id="sec-1">适合</h2>
<ul>
<li>想让 Agent 替你干剪辑的活：字幕、配音、剪口播、切短视频、从 brief 出片</li>
<li>已有 Claude Code、Codex CLI 等 Agent，愿意让它们动你的视频文件</li>
<li>素材在本机，在意结果能改、能撤销、能验收</li>
<li>能接受首次装模型、在线能力按量计费</li>
<li>要批量出衍生内容（章节、文稿、多平台竖版）</li>
</ul>
<h2 id="sec-2">先别用</h2>
<ul>
<li>想一键出片、之后一遍都不看——任何工具都满足不了「零验收」，这个期望先放下</li>
<li>要在手机或网页里多人协作剪辑</li>
<li>机器跑不动本地模型、也不想用在线 API</li>
<li>逐帧手工精修、复杂多机位调色——回传统剪辑软件</li>
<li>处理你没有权利使用的素材</li>
</ul>
<h2 id="sec-3">中间地带</h2>
<ul>
<li><strong>只想加个字幕？</strong>值得——这是它最短、最稳的链路。</li>
<li><strong>素材在网络盘 / NAS？</strong>先拷到本机再开工。</li>
<li><strong>担心隐私？</strong>全程本地模型 + 关闭在线能力，素材不出机器。</li>
</ul>`,
};

const about = {
  path: "reference/about",
  title: "关于本站",
  section: "站点资料",
  minutes: 2,
  desc: "这个站是什么、内容依据什么、怎么核对。",
  crumb: crumb("reference/about", "关于本站"),
  prev: { path: "reference/fit", label: "适不适合你" },
  next: null,
  body: (L) => `<h2 id="sec-1">这是什么</h2>
<p>一个<strong>非官方</strong>的 BaoCut 中文入门教程站，写给第一次接触「Agent 剪视频」这个玩法的人。本站与 BaoCut 官方没有任何隶属关系；<mark>命令与行为以官方仓库为准</mark>，发现不一致时请信任官方文档并向本站反馈。</p>
<h2 id="sec-2">内容依据</h2>
<ul>
<li><a href="${REPO}" target="_blank" rel="noreferrer">JimLiu/baocut</a> 的 <code>README.zh-Hans.md</code> 与 <code>README.md</code></li>
<li>仓库内 <code>apps/desktop/README.md</code>（CLI 入口与打包说明）</li>
<li><a href="https://baocut.com/" target="_blank" rel="noreferrer">baocut.com</a> 的下载页</li>
</ul>
<p>核对时间：2026 年 11 月。软件更新快，本站会尽量跟着官方文档更新；你在页面上看到的命令，跑之前仍建议先 <code>baocut --help</code> 或 <code>baocut status</code> 确认。</p>
<h2 id="sec-3">方法与致谢</h2>
<p>站点的信息架构（新手三课 / 完整教程 / How-to / 术语表 / FAQ / 站点资料，以及「要什么 · 什么算做好 · 给我看什么」的三段式提问法）参考自公开的 skills123 教程站（xxd 教程方法）。样式为参考其公开页面结构重写的独立实现。</p>
<h2 id="sec-4">反馈</h2>
<p>发现讲错了、过期了、少了？BaoCut 本身的问题去<a href="https://github.com/JimLiu/baocut/issues" target="_blank" rel="noreferrer">官方仓库提 issue</a>；本站内容的问题，在生成它的会话里说一声就好。</p>`,
};

export const referencePages = [refIndex, flow, commands, pitfalls, fit, about].map((p) => ({
  ...p,
  section: "站点资料",
  render: (L) => doc(p, L),
}));
