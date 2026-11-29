/* 完整教程：栏目首页 + 十步（0-9）。 */
import { doc } from "./shell.mjs";

const crumb = (path, last) => (L) => [
  { label: "首页", href: L("index") },
  { label: "完整教程", href: path === "guide" ? null : L("guide") },
  ...(last ? [{ label: last }] : []),
];

const guideIndex = {
  path: "guide",
  title: "完整教程",
  section: "完整教程",
  minutes: 55,
  desc: "十步，从「它是什么」到能自己维护：架构 → 环境 → 安装 → 引擎 → 第一个项目 → 字幕 → 配音 → 剪口播 → 导出 → 维护。",
  crumb: [{ label: "首页", href: (L) => L("index") }, { label: "完整教程" }],
  prev: { path: "start/3-first-task", label: "3 · 第一次剪辑" },
  next: { path: "guide/0-what", label: "0 · 它到底是什么" },
  body: (L) => `<h2 id="s1">十步怎么读</h2>
<p>新手三课解决「用起来」，这十步解决「用明白」：它由哪几块组成、每一步的命令到底干了什么、出了错往哪一层查。每步开头都标了预计时间，可以跳读——<mark>第 0 步和第 3 步是理解其余一切的地基</mark>。</p>
<table>
<thead><tr><th>步</th><th>讲什么</th><th>时间</th></tr></thead>
<tbody>
<tr><td>0 · 它到底是什么</td><td>桌面 App、CLI、MCP+skill、Web 客户端、Runtime 五块怎么拼在一起</td><td>5 分钟</td></tr>
<tr><td>1 · 环境准备</td><td>平台支持、ffmpeg、GPU 版怎么选</td><td>4 分钟</td></tr>
<tr><td>2 · 安装与接入</td><td>装 App、装 skill、接 MCP，以及每步的验收</td><td>6 分钟</td></tr>
<tr><td>3 · 选一个引擎</td><td>Claude Code / Codex / 其他 ACP 引擎，或者不用外部引擎</td><td>5 分钟</td></tr>
<tr><td>4 · 第一个项目</td><td>项目、时间线、Space、审片链接四个概念走一遍</td><td>6 分钟</td></tr>
<tr><td>5 · 字幕与翻译</td><td>转写、原文字幕、双语字幕、导出 SRT</td><td>7 分钟</td></tr>
<tr><td>6 · 跨语言配音</td><td>翻译 → 分离人声 → 逐句合成 → 排上时间线</td><td>6 分钟</td></tr>
<tr><td>7 · 口播剪辑与找点</td><td>剪口癖停顿、镜头检测、踩节拍、衍生内容</td><td>7 分钟</td></tr>
<tr><td>8 · 导出与交付</td><td>MP4 / SRT / 文稿 / .baocut 便携包</td><td>5 分钟</td></tr>
<tr><td>9 · 更新与维护</td><td>更新来源、runtime 管理、退出码、沙盒</td><td>4 分钟</td></tr>
</tbody>
</table>
<h2 id="s2">读法建议</h2>
<ul>
<li><strong>只想干活</strong>：0 → 2 → 4 → 8，配合 How-to 实操就够。</li>
<li><strong>想知道为什么它和别的 AI 视频工具不一样</strong>：0 → 3 → 7 → 8。</li>
<li><strong>要给它接进自己的流水线</strong>：2 → 3 → 8 → 9，重点看命令速查。</li>
</ul>
<p>从第 0 步开始：<a href="${L("guide/0-what")}">它到底是什么</a>。</p>`,
};

const g0 = {
  path: "guide/0-what",
  title: "0 · 它到底是什么",
  section: "完整教程",
  minutes: 5,
  desc: "把 BaoCut 拆成五块：桌面应用、CLI、MCP+skill、Web 客户端、本地 Runtime。看懂这张图，后面每一步都顺。",
  crumb: crumb("guide/0-what", "0 · 它到底是什么"),
  prev: { path: "guide", label: "完整教程" },
  next: { path: "guide/1-prereqs", label: "1 · 环境准备" },
  body: (L) => `<h2 id="sec-1">五块拼图</h2>
<p>BaoCut 不是「一个剪辑软件」五个字能说清的。拆开是五块，每块负责一件事：</p>
<table>
<thead><tr><th>块</th><th>是什么</th><th>谁在用</th></tr></thead>
<tbody>
<tr><td>桌面应用</td><td>Electron 应用：Home 里和 Agent 对话，Space 里浏览项目产物，时间线编辑器里预览、修改、撤销</td><td>你</td></tr>
<tr><td>CLI <code>baocut</code></td><td>面向脚本和终端的轻量客户端，输出被管道接收时用 JSON</td><td>你和 Agent</td></tr>
<tr><td>MCP 服务 + skill</td><td>把同一份工具目录暴露给你自己的 Agent；skill 是「怎么用 BaoCut」的说明书</td><td>Agent</td></tr>
<tr><td>Web 客户端</td><td><code>baocut web open --video &lt;id&gt;</code> 生成一次性链接，在浏览器里审片</td><td>你和远端 Agent</td></tr>
<tr><td>Runtime</td><td>本地常驻服务，所有入口通过同一套协议连它，编辑同一个视频</td><td>以上全部</td></tr>
</tbody>
</table>
<p><mark>关键设计：四个入口共用一个 Runtime 和一份工具目录。</mark>你在编辑器里拖一段，和 Agent 敲一条命令，走的是同一套命令网关、事务和撤销机制。所以「你随时可以接手」不是比喻，是同一条时间线。</p>
<h2 id="sec-2">能力与提供方解耦</h2>
<p>转写、语音合成、图片生成、文本生成、音频分离这五类能力，和「谁来提供」是分开的：</p>
<ul>
<li><strong>本地</strong>：Apple Silicon 用 MLX / Core ML；Windows 用 whisper.cpp、candle（CUDA / Vulkan 可选）。本地语音和音乐用内置的 audio.cpp 引擎。</li>
<li><strong>在线</strong>：OpenAI、Anthropic、Google、ElevenLabs、DeepSeek、Moonshot、Qwen、Zhipu、MiniMax、Volcengine、xAI、Mistral、Groq、OpenRouter、SiliconFlow 或任何 OpenAI 兼容端点。</li>
</ul>
<p>用量账本按任务记录消耗。一台机器还可以把本地模型共享给局域网里的其他机器。</p>
<h2 id="sec-3">命令从哪来</h2>
<p>CLI 的工具命令<mark>从 Runtime 的工具目录派生，与 MCP 共用同一份</mark>——这就是为什么 skill 里教的动作，CLI 和 MCP 都能做。<code>baocut spec</code> 输出机器可读目录；<code>baocut help &lt;命令&gt;</code> 查参数。没有 Runtime 时 CLI 会自动在后台拉起，空闲后退出。</p>
<h2 id="sec-4">一图记住</h2>
<pre><code>你说话 ──► Agent（Claude Code / Codex / Home 对话）
             │  同一份工具目录（skill 教它怎么用）
             ▼
   CLI / MCP / Web 客户端
             │  同一套协议
             ▼
        本地 Runtime ──► 时间线（视频本体）
             │                 │
       本地模型 / 在线 API    导出 MP4 / SRT / .baocut 包</code></pre>
<h2 id="sec-5">下一步</h2>
<p>下一步：<a href="${L("guide/1-prereqs")}">环境准备</a> ——先确认这台机器差什么。</p>`,
};

const g1 = {
  path: "guide/1-prereqs",
  title: "1 · 环境准备",
  section: "完整教程",
  minutes: 4,
  desc: "平台支持、ffmpeg 与 ffprobe、GPU 版怎么选，以及哪些坑是环境造成的而不是 BaoCut 坏了。",
  crumb: crumb("guide/1-prereqs", "1 · 环境准备"),
  prev: { path: "guide/0-what", label: "0 · 它到底是什么" },
  next: { path: "guide/2-install", label: "2 · 安装与接入" },
  body: (L) => `<h2 id="sec-1">平台支持</h2>
<table>
<thead><tr><th>平台</th><th>支持</th><th>说明</th></tr></thead>
<tbody>
<tr><td>macOS 14+ · Apple Silicon</td><td>✅ 安装包</td><td>Developer ID 签名并公证；本地推理走 MLX / Core ML</td></tr>
<tr><td>Windows x64 · CPU</td><td>✅ 安装包</td><td>CPU 推理，无需独显</td></tr>
<tr><td>Windows x64 · CUDA</td><td>✅ 安装包</td><td>CUDA 13 支持的 NVIDIA 卡，从 RTX 30 / Ampere 起</td></tr>
<tr><td>Windows x64 · Vulkan</td><td>✅ 安装包</td><td>AMD / Intel 显卡或较老 NVIDIA；Whisper 与语音用 GPU，candle 用 CPU</td></tr>
<tr><td>Linux</td><td>⚠️ 仅源码开发</td><td>无安装包，走 candle / whisper.cpp</td></tr>
</tbody>
</table>
<h2 id="sec-2">ffmpeg 是硬依赖</h2>
<p>媒体分析、转写音频准备、成片导出都依赖 <code>ffmpeg</code> 和 <code>ffprobe</code>，<mark>安装包不附带，装完记得新开终端验证</mark>：</p>
<pre><code>ffmpeg -version
ffprobe -version</code></pre>
<p>Windows 用 winget 安装时选完整版（带 ffprobe）；Homebrew 一条 <code>brew install ffmpeg</code> 全齐。</p>
<h2 id="sec-3">Windows 的两个前置</h2>
<ul>
<li><strong>VC++ v14 x64 运行库</strong>：不装应用起不来，装一次就行。</li>
<li><strong>显卡驱动</strong>：GPU 版需要与 CUDA 13 / Vulkan 兼容的驱动；Whisper 和 audio.cpp 用 GPU，candle 固定用 CPU。</li>
</ul>
<h2 id="sec-4">磁盘与网络</h2>
<ul>
<li><strong>本地模型</strong>：转写模型从几百 MB 到数 GB，默认从 Hugging Face 下载；连不上或慢，把下载源切到 ModelScope（设置 › 通用 › 模型下载来源），少数 ModelScope 没有的文件仍走 Hugging Face，每个文件按内置校验值核对。</li>
<li><strong>渲染缓存</strong>：导出和预览会产生缓存，给项目盘留足空间。</li>
</ul>
<div class="tu-note tu-note--amber"><strong>Agent 功能的额外前提</strong><p>Agent 对话需要一个<strong>已安装并登录</strong>的引擎（如 Codex CLI 或 Claude Code）。媒体能力不需要登录；只打开 App 不登录也能用编辑器看历史项目。</p></div>
<h2 id="sec-5">验收</h2>
<p>装完 App 后跑一次 <code>baocut status</code>：它列出这台机器现在能做什么、缺什么，每项缺什么都带补救办法。<mark>status 是这台机器的就绪清单，不用自己猜</mark>。</p>
<h2 id="sec-6">下一步</h2>
<p>下一步：<a href="${L("guide/2-install")}">安装与接入</a>。</p>`,
};

const g2 = {
  path: "guide/2-install",
  title: "2 · 安装与接入",
  section: "完整教程",
  minutes: 6,
  desc: "装 App、把 skill 装给 Agent、接 MCP；每一步的完整行为和验收方法。",
  crumb: crumb("guide/2-install", "2 · 安装与接入"),
  prev: { path: "guide/1-prereqs", label: "1 · 环境准备" },
  next: { path: "guide/3-engine", label: "3 · 选一个引擎" },
  body: (L) => `<h2 id="sec-1">装 App</h2>
<p>下载地址见<a href="${L("guide/1-prereqs")}">环境准备</a>的平台表（链接始终指向最新版；版本号与发布说明在 <a href="https://baocut.com/" target="_blank" rel="noreferrer">baocut.com</a> 和 GitHub Releases）。macOS 拖进「应用程序」；Windows 先装 VC++ 运行库再跑安装器。</p>
<p>装完<mark>打开一次 App</mark>——第一次启动会把 <code>baocut</code> 命令装进终端。找不到命令时：Windows 新开终端；macOS 用完整路径补装：</p>
<pre><code>/Applications/BaoCut.app/Contents/MacOS/baocut-cli cli install</code></pre>
<h2 id="sec-2">装 skill</h2>
<pre><code>baocut skill install</code></pre>
<p>完整行为：把「怎么用 BaoCut」的说明书<strong>以软链接装进 <code>~/.agents/skills</code> 与 <code>~/.claude/skills</code></strong>（或 <code>--dir</code> 指定的任意文件夹），并且<mark>随 App 更新而更新</mark>——Agent 的用法说明永远和装的应用版本一致。验收：装完在你的 Agent 里问一句「你有哪些 skill」，应该能看到 baocut。</p>
<h2 id="sec-3">接 MCP（可选）</h2>
<pre><code>baocut mcp install</code></pre>
<p>给走 MCP 协议的 Agent 用。CLI 和 MCP 暴露<strong>同一份工具目录、同样的工具名</strong>——学会一个等于两个都会。</p>
<h2 id="sec-4">数据放在哪</h2>
<table>
<thead><tr><th>内容</th><th>默认位置</th></tr></thead>
<tbody>
<tr><td>Runtime 主目录</td><td><code>~/.baocut</code>（发现文件、实例锁、会话与日志）</td></tr>
<tr><td>新建项目</td><td><code>~/BaoCut</code></td></tr>
<tr><td>本地模型</td><td>主目录下的 models</td></tr>
<tr><td>界面语言</td><td>跟随系统；可用 <code>BAOCUT_LOCALE</code> 固定（如 <code>zh-Hans</code>）</td></tr>
</tbody>
</table>
<h2 id="sec-5">验收</h2>
<div class="tu-note tu-note--ok"><strong>三样都就绪的标志</strong><p><code>baocut status</code>：不报缺 ffmpeg、skill 已装；打开 App 的 Home 能开始对话（引擎已登录时）。三者齐了，环境就绪。</p></div>
<h2 id="sec-6">下一步</h2>
<p>下一步：<a href="${L("guide/3-engine")}">选一个引擎</a>。</p>`,
};

const g3 = {
  path: "guide/3-engine",
  title: "3 · 选一个引擎",
  section: "完整教程",
  minutes: 5,
  desc: "Claude Code 与 Codex CLI 已端到端验证；其他引擎看验证状态；不装外部引擎也有办法。",
  crumb: crumb("guide/3-engine", "3 · 选一个引擎"),
  prev: { path: "guide/2-install", label: "2 · 安装与接入" },
  next: { path: "guide/4-first-project", label: "4 · 第一个项目" },
  body: (L) => `<h2 id="sec-1">引擎是什么角色</h2>
<p>BaoCut 负责剪辑能力，引擎（Agent）负责动脑：理解你的要求、挑工具、组织步骤。<mark>BaoCut 不自带「大脑」，Agent 功能需要一个已登录的引擎</mark>。</p>
<h2 id="sec-2">怎么选</h2>
<table>
<thead><tr><th>引擎</th><th>状态</th><th>适合谁</th></tr></thead>
<tbody>
<tr><td>Claude Code / Codex CLI</td><td>端到端验证</td><td>想要最稳的体验</td></tr>
<tr><td>GitHub Copilot CLI / Pi / OpenCode</td><td>内置接入</td><td>已经在用它们的人</td></tr>
<tr><td>ACP 引擎（Qwen Code、Gemini CLI、Cursor Agent、Grok、Kimi Code…）</td><td>统一驱动接入</td><td>有其他偏好的</td></tr>
<tr><td>不用外部引擎</td><td>——</td><td>见下一节</td></tr>
</tbody>
</table>
<h2 id="sec-3">不用外部引擎可以吗</h2>
<p>可以，但不是没有引擎：<mark>桌面应用的 Home 里直接对话，由本机已登录的 Codex CLI 或 Claude Code 驱动</mark>。也就是说 App 内对话仍然要有其中一个登录着——只是你不用开终端。完全没有任何引擎时，Agent 功能不可用，但打开应用浏览、编辑历史项目不受影响。</p>
<h2 id="sec-4">指定引擎路径</h2>
<p>机器上装了多个版本时，用环境变量指定可执行文件：</p>
<pre><code>BAOCUT_CODEX_PATH=/path/to/codex   # 同样形式：BAOCUT_CLAUDE_PATH、BAOCUT_GEMINI_PATH…</code></pre>
<p>不设置时，BaoCut 从登录 shell 的 PATH 和已知安装位置里挑最新版本。</p>
<h2 id="sec-5">验收</h2>
<div class="tu-note tu-note--tip"><strong>引擎就绪的标志</strong><p>在 Home 里发一句「列出你能用的 BaoCut 工具」——能列出来，说明引擎和 skill 都通了。</p></div>
<h2 id="sec-6">下一步</h2>
<p>下一步：<a href="${L("guide/4-first-project")}">第一个项目</a>。</p>`,
};

const g4 = {
  path: "guide/4-first-project",
  title: "4 · 第一个项目",
  section: "完整教程",
  minutes: 6,
  desc: "项目、时间线、Space、审片链接：四个概念各走一遍，你的素材就变成了能编辑的视频。",
  crumb: crumb("guide/4-first-project", "4 · 第一个项目"),
  prev: { path: "guide/3-engine", label: "3 · 选一个引擎" },
  next: { path: "guide/5-subtitle", label: "5 · 字幕与翻译" },
  body: (L) => `<h2 id="sec-1">四个概念</h2>
<table>
<thead><tr><th>概念</th><th>一句话</th></tr></thead>
<tbody>
<tr><td>项目（Project）</td><td>一个视频在这台机器上的全部存在：素材、时间线、文稿、导出物</td></tr>
<tr><td><abbr class="tu-term" data-tip="BaoCut 里的视频本体：文稿、译文、字幕层、章节、配音和动态图形都属于同一条时间线；SRT、MP4 是它的导出结果" tabindex="0">时间线</abbr></td><td>视频本体。所有编辑动作都在它上面发生，可撤销</td></tr>
<tr><td>Space</td><td>桌面应用里浏览、重开项目产物的地方</td></tr>
<tr><td>审片链接</td><td><code>baocut web open --video &lt;id&gt;</code> 生成的一次性链接，浏览器里打开编辑器</td></tr>
</tbody>
</table>
<h2 id="sec-2">走一遍</h2>
<ol>
<li><strong>说一句</strong>（Home 或终端里）：<code>用 ~/Movies/talk.mp4 建个项目，先转写。</code></li>
<li><strong>Agent 导入并转写</strong>：第一次会下载本地模型；转写片段随任务进行流进时间线。</li>
<li><strong>打开编辑器看</strong>：App 里进 Space 找到项目；或让 Agent 给审片链接在浏览器里看。</li>
<li><strong>随便改一下</strong>：删一小段、改一条字幕文本，感受「改一处只动一处」和撤销。</li>
</ol>
<div class="tu-note tu-note--tip"><strong>你应该看到什么</strong><p>编辑器里时间线有画面轨、字幕层和文稿；每条字幕都能定位到音频；右上角有撤销。原始视频文件没有被改动——所有处理都在项目内。</p></div>
<h2 id="sec-3">项目目录</h2>
<p>新建项目默认落在 <code>~/BaoCut</code>，可用 <code>BAOCUT_PROJECTS_DIR</code> 改。想给某次尝试一个独立主目录（比如交给 Agent 折腾），源码用户可以用沙盒命令，见<a href="${L("guide/9-maintain")}">第 9 步</a>。</p>
<h2 id="sec-4">你和 Agent 怎么分工</h2>
<ul>
<li><strong>大批量、规则明确的活</strong>交给 Agent：转写、逐句翻译、删全部口癖、按模板出片。</li>
<li><strong>判断和手感</strong>留给你：剪没剪破句子、字幕样式、节奏。审片时直接说，或自己拖。</li>
</ul>
<h2 id="sec-5">下一步</h2>
<p>下一步：<a href="${L("guide/5-subtitle")}">字幕与翻译</a> ——最常用的一条链路。</p>`,
};

const g5 = {
  path: "guide/5-subtitle",
  title: "5 · 字幕与翻译",
  section: "完整教程",
  minutes: 7,
  desc: "转写、原文字幕、译文字幕、双语字幕；Agent 逐句翻译；导出 SRT / WebVTT。",
  crumb: crumb("guide/5-subtitle", "5 · 字幕与翻译"),
  prev: { path: "guide/4-first-project", label: "4 · 第一个项目" },
  next: { path: "guide/6-dub", label: "6 · 跨语言配音" },
  body: (L) => `<h2 id="sec-1">转写是地基</h2>
<p>字幕、章节、剪口癖、找空档，全都建立在带时间信息的文稿上。转写支持：</p>
<ul>
<li><strong>本地模型</strong>：Whisper large-v3 / v3-turbo、Qwen3-ASR、MOSS（支持说话人区分），逐词时间信息，精度取决于模型与对齐能力。</li>
<li><strong>在线 API</strong>：按提供方计费，用量进账本。</li>
<li>转写片段<mark>随任务进行逐步流进时间线</mark>，不用干等整条跑完。</li>
</ul>
<h2 id="sec-2">三种字幕</h2>
<table>
<thead><tr><th>类型</th><th>什么时候用</th></tr></thead>
<tbody>
<tr><td>原文字幕</td><td>观众听得懂原声，只需要字幕辅助</td></tr>
<tr><td>译文字幕</td><td>观众不懂原声，Agent 按句翻译</td></tr>
<tr><td>双语字幕</td><td>学习类内容，原文+译文同行或分段</td></tr>
</tbody>
</table>
<p>Agent 翻译是<mark>按句翻的</mark>，不是整段丢给模型；字幕样式按项目记忆——第二次加字幕不用重新描述样式。</p>
<h2 id="sec-3">一句话干活</h2>
<div class="tu-codewrap"><pre><code>用 BaoCut 给 &lt;视频路径&gt; 加中英双语字幕：
中文在上英文在下，字号大一点，标点用全角。
做完给我审片链接，我抽查几句再导出。</code></pre></div>
<h2 id="sec-4">验收三件事</h2>
<ul>
<li><strong>时间轴</strong>：字幕进出和语音对齐，尤其句尾不要拖。</li>
<li><strong>译文</strong>：抽查三句；术语前后一致（同一个词别一会儿一个译法）。</li>
<li><strong>排版</strong>：不挡脸、不出画、行数不过多。</li>
</ul>
<p>发现哪句不对，直接指出：「0:42 那句『growth』译成『增长』，不是『成长』」，Agent 只改那一句。</p>
<h2 id="sec-5">导出</h2>
<p>字幕可以烧录进 MP4，也可以另出 <code>.srt</code> / WebVTT 文件（播放器加载用）。要哪种说清楚；两者都要也行。</p>
<h2 id="sec-6">下一步</h2>
<p>下一步：<a href="${L("guide/6-dub")}">跨语言配音</a>。</p>`,
};

const g6 = {
  path: "guide/6-dub",
  title: "6 · 跨语言配音",
  section: "完整教程",
  minutes: 6,
  desc: "翻译 → HTDemucs 分离人声与背景 → 逐句合成 → 新音轨上时间线；克隆音色怎么用、注意什么。",
  crumb: crumb("guide/6-dub", "6 · 跨语言配音"),
  prev: { path: "guide/5-subtitle", label: "5 · 字幕与翻译" },
  next: { path: "guide/7-cut", label: "7 · 口播剪辑与找点" },
  body: (L) => `<h2 id="sec-1">链路</h2>
<p>跨语言配音比字幕多两步：<mark>把人声和背景声分开、逐句合成新语音</mark>。整条链路是：</p>
<ol>
<li><strong>翻译</strong>：文稿按句翻译（同字幕那条链路）。</li>
<li><strong>分离</strong>：HTDemucs 把人声从背景声里拆出来，背景保留。</li>
<li><strong>合成</strong>：逐句用目标语言合成语音——预设音色，或<strong>参考录音 + 原文</strong>克隆的音色。</li>
<li><strong>回时间线</strong>：新音轨铺回时间线，和画面、背景声对齐。</li>
</ol>
<h2 id="sec-2">一句话干活</h2>
<div class="tu-codewrap"><pre><code>把这个链接的视频下载下来，翻译成中文并配音：
&lt;视频页面链接&gt;
用克隆音色（参考录音在 &lt;音频路径&gt;），背景声保留。
先给我审片链接，我听两段再导出。</code></pre></div>
<h2 id="sec-3">验收三件事</h2>
<ul>
<li><strong>节奏</strong>：每句配音和原句长度接近，没有明显抢拍或拖沓；个别句子可以让它调整语速或断句。</li>
<li><strong>音色一致</strong>：克隆音色听开头、中间、结尾各一段，音色不应漂移。</li>
<li><strong>背景声</strong>：转场处的背景声（音乐、环境音）没有被吃掉。</li>
</ul>
<div class="tu-note tu-note--warn"><strong>克隆音色的许可</strong><p>只克隆<strong>你有权使用的声音</strong>：自己的、获得明确授权的。部分本地语音模型权重（如 Fish Audio S2 Pro）为研究及非商业许可，选择时应用会提示；商用注意条款。</p></div>
<h2 id="sec-4">改一句、只动一句</h2>
<p>某句译文念着别扭？说「第 3 句改成……重新合成」——Agent 只重做那一句的合成，其余不动。<mark>这是时间线在，才有的改法</mark>。</p>
<h2 id="sec-5">下一步</h2>
<p>下一步：<a href="${L("guide/7-cut")}">口播剪辑与找点</a>。</p>`,
};

const g7 = {
  path: "guide/7-cut",
  title: "7 · 口播剪辑与找点",
  section: "完整教程",
  minutes: 7,
  desc: "删口癖停顿、找镜头切换、踩节拍、出衍生内容——原始媒体从头到尾不动。",
  crumb: crumb("guide/7-cut", "7 · 口播剪辑与找点"),
  prev: { path: "guide/6-dub", label: "6 · 跨语言配音" },
  next: { path: "guide/8-export", label: "8 · 导出与交付" },
  body: (L) => `<h2 id="sec-1">剪口播</h2>
<p>在时间线上去掉<mark>口头语、长停顿、重录和说到一半重新开始</mark>的部分。原始媒体文件保持完整——剪掉的内容只是不在时间线上，随时能找回。</p>
<div class="tu-codewrap"><pre><code>用 BaoCut 剪一下 &lt;视频路径&gt;：
删掉口头语和超过 1 秒的停顿，重录的段落保留最后一遍。
标准：句子不剪破，删完整段后语义连贯。
做完给我审片链接。</code></pre></div>
<p>验收要点见<a href="${L("start/3-first-task")}">新手第 3 课</a>的四样：转写、剪口癖、节奏、首尾。</p>
<h2 id="sec-2">找剪辑点</h2>
<table>
<thead><tr><th>想做什么</th><th>它怎么帮你</th></tr></thead>
<tbody>
<tr><td>多机位 / 手持素材找切点</td><td>检测镜头切换，含手持画面与淡入淡出</td></tr>
<tr><td>没文稿也要掐掉冷场</td><td>不靠转写，直接找无人声的空档</td></tr>
<tr><td>音乐视频卡点</td><td>读出歌曲的节拍、小节与重音，让剪切落在拍子上</td></tr>
</tbody>
</table>
<h2 id="sec-3">本机修素材</h2>
<p>这些处理都<mark>写成新文件，不动原文件</mark>：</p>
<ul>
<li>去抖：vid.stab（走你的 ffmpeg）或 deshake</li>
<li>超分：Real-ESRGAN</li>
<li>慢动作：RIFE 插帧</li>
<li>统一色调：把几段镜头对齐到一张参考</li>
<li>抠主体：rembg 权重，无需绿幕</li>
<li>音轨分 stems：HTDemucs 拆轨</li>
</ul>
<h2 id="sec-4">衍生内容</h2>
<p>基于带时间的文稿，还能出：章节、摘要、标题、博客文章、短视频。每条结论<mark>都能回溯到时间戳</mark>——「这句话出自 12:31」，不止是方便，是可核对。</p>
<h2 id="sec-5">下一步</h2>
<p>下一步：<a href="${L("guide/8-export")}">导出与交付</a>。</p>`,
};

const g8 = {
  path: "guide/8-export",
  title: "8 · 导出与交付",
  section: "完整教程",
  minutes: 5,
  desc: "MP4（烧录或 sidecar 字幕）、SRT / WebVTT、文稿、音频、.baocut 便携包——以及改一处只动一处的原理。",
  crumb: crumb("guide/8-export", "8 · 导出与交付"),
  prev: { path: "guide/7-cut", label: "7 · 口播剪辑与找点" },
  next: { path: "guide/9-maintain", label: "9 · 更新与维护" },
  body: (L) => `<h2 id="sec-1">能导出什么</h2>
<table>
<thead><tr><th>产物</th><th>说明</th></tr></thead>
<tbody>
<tr><td>MP4 成片</td><td>字幕烧录进画面，或另出 sidecar 字幕文件</td></tr>
<tr><td>SRT / WebVTT</td><td>给播放器、平台上传用</td></tr>
<tr><td>文稿</td><td>带时间信息的转写文本</td></tr>
<tr><td>音频</td><td>成片音频或分离后的 stems</td></tr>
<tr><td>.baocut 便携包</td><td>在另一台机器上打开继续编辑</td></tr>
</tbody>
</table>
<p>导出前让 Agent 给审片链接、确认后再导，是省时间也省算力的顺序。</p>
<h2 id="sec-2">.baocut 便携包</h2>
<p>包含<mark>视频快照、全部文档版本与素材版本</mark>，在另一台机器上打开可以继续编辑。<strong>不包含</strong>原视频的完整事务与撤销历史——跨机器是「继续剪」，不是「时光倒流」。</p>
<h2 id="sec-3">为什么改一处不用重导全片</h2>
<p>渲染缓存按<mark>实际依赖</mark>失效：改一条字幕，只重渲染受影响的合成；换一个镜头，只动涉及它的部分。所以审片阶段多改几轮不心疼——这也是「先审片再导出」值得当成习惯的原因。</p>
<div class="tu-note tu-note--amber"><strong>局部编辑有时仍会重渲染相关合成</strong><p>涉及合成（如动态图形）的编辑可能触及其所在合成层的重新渲染，属正常现象，不是把全片从头算。</p></div>
<h2 id="sec-4">交付建议</h2>
<ul>
<li>给平台上传：MP4 + SRT（多数平台认独立字幕文件）。</li>
<li>给协作的人：.baocut 包 + 说明，对方接着改。</li>
<li>归档：MP4 + 文稿 + 包，三样齐了项目可复原。</li>
</ul>
<h2 id="sec-5">下一步</h2>
<p>下一步：<a href="${L("guide/9-maintain")}">更新与维护</a>。</p>`,
};

const g9 = {
  path: "guide/9-maintain",
  title: "9 · 更新与维护",
  section: "完整教程",
  minutes: 4,
  desc: "更新从哪来、runtime 怎么管、退出码什么含义、怎么给 Agent 一个沙盒主目录。",
  crumb: crumb("guide/9-maintain", "9 · 更新与维护"),
  prev: { path: "guide/8-export", label: "8 · 导出与交付" },
  next: { path: "reference/commands", label: "命令速查" },
  body: (L) => `<h2 id="sec-1">更新</h2>
<p>应用通过各平台的更新源检查 <a href="https://github.com/JimLiu/baocut/releases" target="_blank" rel="noreferrer">GitHub Releases</a> 的新版本；skill 随 App 更新自动刷新，Agent 的用法说明不会过期。</p>
<h2 id="sec-2">Runtime 管理</h2>
<pre><code>baocut runtime status   # 看状态
baocut runtime ensure   # 没起就拉起
baocut runtime stop     # 停掉</code></pre>
<p>平时不用管：CLI 没找到 Runtime 会自动后台拉起，空闲后退出。</p>
<h2 id="sec-3">退出码</h2>
<table>
<thead><tr><th>码</th><th>含义</th><th>脚本里怎么用</th></tr></thead>
<tbody>
<tr><td>0</td><td>成功</td><td>继续</td></tr>
<tr><td>1</td><td>失败</td><td>报警</td></tr>
<tr><td>2</td><td>需要用户处理</td><td>停下来等人，别重试</td></tr>
<tr><td>3</td><td>Runtime 不可用</td><td>检查应用是否在跑</td></tr>
<tr><td>4</td><td>参数错误</td><td>修命令</td></tr>
</tbody>
</table>
<p>输出被管道接收时 CLI 发 JSON——CI 里抓 <code>exit code</code> 和 JSON 字段就够。</p>
<h2 id="sec-4">沙盒（源码用户）</h2>
<pre><code>npm run cli -- sandbox create ~/baocut-sandbox</code></pre>
<p>建一个独立主目录来测试，写入 <code>bin/baocut</code> 与 <code>env.sh</code> / <code>env.ps1</code>；source 之后那个 shell 里的 <code>baocut</code> 都走沙盒。加 <code>--link-accounts-from ~/.baocut</code> 只读链接模型账号（调用照常计费）。</p>
<h2 id="sec-5">卸载会留下什么</h2>
<p>卸载 App 后，<code>~/.baocut</code>（主目录）与 <code>~/BaoCut</code>（项目）仍在磁盘上——里面有你的项目和模型。彻底清理需要手动删这两个目录，删之前确认不再需要。</p>
<h2 id="sec-6">下一步</h2>
<p>十步走完。日常用<a href="${L("reference/commands")}">命令速查</a>，遇到怪事先翻<a href="${L("reference/pitfalls")}">十个坑</a>。</p>`,
};

export const guidePages = [guideIndex, g0, g1, g2, g3, g4, g5, g6, g7, g8, g9].map((p) => ({
  ...p,
  section: "完整教程",
  render: (L) => doc(p, L),
}));
