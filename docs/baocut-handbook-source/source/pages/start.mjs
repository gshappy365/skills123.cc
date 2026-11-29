/* 新手入门：栏目首页 + 三课。 */
import { doc, REPO } from "./shell.mjs";

const crumb = (path, last) => (L) => [
  { label: "首页", href: L("index") },
  { label: "新手入门", href: path === "start" ? null : L("start") },
  ...(last ? [{ label: last }] : []),
];

const noteTerm = (L, path, label) =>
  `<a href="${L(path)}">${label}</a>`;

/* ---------- 栏目首页 ---------- */
const startIndex = {
  path: "start",
  title: "新手入门",
  section: "新手入门",
  minutes: 20,
  desc: "三课 20 分钟：它能帮你什么 → 装上它 → 第一次剪辑。不会剪视频也能走完。",
  crumb: [{ label: "首页", href: (L) => L("index") }, { label: "新手入门" }],
  prev: null,
  next: { path: "start/1-what", label: "1 · 它能帮你什么" },
  body: (L) => `<h2 id="s1">这三课解决什么</h2>
<p>装一套新工具最怕两件事：装到一半发现用不上，或者装完了不知道从哪下手。三课的顺序就是照着这两个坑排的：<mark>先判断值不值得，再装，再立刻用一次</mark>。</p>
<table>
<thead><tr><th>课</th><th>你会做什么</th><th>走完你能</th></tr></thead>
<tbody>
<tr><td>1 · 它能帮你什么</td><td>不装任何东西，读四分钟</td><td>说出它适合和不适合的场景，决定装不装</td></tr>
<tr><td>2 · 装上它</td><td>装 App、装 skill、补 ffmpeg</td><td>用 <code>baocut status</code> 确认这台机器就绪</td></tr>
<tr><td>3 · 第一次剪辑</td><td>发一句话，让 Agent 剪一条口播</td><td>会看审片链接，知道怎么提修改意见</td></tr>
</tbody>
</table>
<h2 id="s2">开始前只需要准备</h2>
<ul>
<li>一台 macOS（Apple Silicon）或 Windows x64 的电脑</li>
<li>一段你自己的素材，5–15 分钟的口播或录屏最好</li>
<li>如果你已经有 Claude Code 或 Codex CLI 并登录过，第三课体验最完整；没有也能走完（用桌面应用里的对话）</li>
</ul>
<div class="tu-note tu-note--tip"><strong>只记一句话</strong><p>三课里所有方法都归结为这句模板：<strong>要什么 · 什么算做好 · 哪里改</strong>。第三课会把它展开成能照抄的原文。</p></div>
<h2 id="s3">从第 1 课开始</h2>
<p>去 ${noteTerm(L, "start/1-what", "第 1 课：它能帮你什么")} ——不用装任何东西，读完再决定。</p>`,
};

/* ---------- 第 1 课 ---------- */
const start1 = {
  path: "start/1-what",
  title: "1 · 它能帮你什么",
  section: "新手入门",
  minutes: 4,
  desc: "四分钟判断值不值得装：它把「剪视频」从学软件变成说一句话，以及你要付出什么。",
  crumb: crumb("start/1-what", "1 · 它能帮你什么"),
  prev: { path: "start", label: "新手入门" },
  next: { path: "start/2-setup", label: "2 · 装上它" },
  body: (L) => `<h2 id="sec-1">一句话说清它是什么</h2>
<p>你想剪一条视频，但不想先花二十个小时学剪辑软件。<strong>BaoCut 是第四种选择</strong>：它是一个桌面应用 + 一套给 Agent 用的命令，Agent（Claude Code、Codex、Cursor 这些）通过命令完成转写、字幕、配音、剪辑，做出来的不是一段死的视频，而是一条<mark>你随时能接着改的时间线</mark>。</p>
<p>它和「AI 一键生成视频」不是一回事：生成式工具给你一个成品，错了重来；BaoCut 给你一个<abbr class="tu-term" data-tip="BaoCut 里的视频本体：文稿、字幕层、配音、动态图形都属于同一条时间线" tabindex="0">时间线</abbr>，哪里不对改哪里，改错了还能撤销。</p>
<h2 id="sec-2">它到底能替你干什么</h2>
<table>
<thead><tr><th>你想要的</th><th>它交出来的</th><th>能不能直接用</th></tr></thead>
<tbody>
<tr><td>把口播剪干净</td><td>时间线上删掉口头语、长停顿、重录</td><td>能，验收后直接导出</td></tr>
<tr><td>中英双语字幕</td><td>带时间轴的字幕层，Agent 逐句翻译</td><td>能，可导出 SRT / WebVTT</td></tr>
<tr><td>翻译配音</td><td>分离人声、逐句合成新语言音轨</td><td>能，可在时间线上继续调</td></tr>
<tr><td>从零做讲解视频</td><td>旁白 + 画面 + 动态图形的完整时间线</td><td>能，虚拟主播出镜可选</td></tr>
<tr><td>竖版短视频</td><td>按节拍和内容切出的多条成片</td><td>能，一次出多条</td></tr>
<tr><td>章节、摘要、文稿</td><td>带时间戳定位的衍生文档</td><td>能，出处可回查</td></tr>
</tbody>
</table>
<h2 id="sec-3">和另外两条路比一比</h2>
<p>详细的对照表在<a href="${L("index")}">首页</a>。最关键的一条差别：<mark>传统工具你要自己动手，生成式工具不给改的机会，BaoCut 让 Agent 动手、你来拍板</mark>。你说「第 42 秒的字幕挡住脸了」，它只改那一处。</p>
<h2 id="sec-4">你要准备什么</h2>
<table>
<thead><tr><th>要准备的</th><th>说明</th></tr></thead>
<tbody>
<tr><td>桌面 App</td><td>macOS（Apple Silicon）或 Windows x64，约几百 MB，见<a href="${L("start/2-setup")}">第 2 课</a></td></tr>
<tr><td>一个登录好的引擎（可选）</td><td>Codex CLI 或 Claude Code。装了就能在自己的终端里指挥 BaoCut；不装也能在 App 的 Home 里直接对话</td></tr>
<tr><td><code>ffmpeg</code> / <code>ffprobe</code></td><td>媒体分析、转写音频准备和导出都靠它，安装包不附带</td></tr>
<tr><td>一段素材</td><td>你自己的口播、网课、访谈、录屏都行</td></tr>
<tr><td>一点验收的耐心</td><td>它剪完你看一遍再定稿，而不是直接发布</td></tr>
</tbody>
</table>
<h2 id="sec-5">要付出的代价</h2>
<ul>
<li><strong>首次要下模型。</strong>本地转写模型几百 MB 到几 GB，下载慢可以切 ModelScope 源。</li>
<li><strong>在线能力按量花钱。</strong>用在线 API（转写、合成、生成）会按提供方计费，应用里有用量账本可查。</li>
<li><strong>Windows 包未签名。</strong>要先装 VC++ 运行库，安装时系统会提醒。</li>
<li><strong>不是全自动出片。</strong>它给你一个可以发布的成片，但「发布前看一遍」这步省不掉，也不该省。</li>
</ul>
<div class="tu-note tu-note--warn"><strong>先把边界说清楚</strong><p>只拿它处理<strong>你有权使用和修改的素材</strong>：自己拍的、自己录的、拿到授权的。给别人的成品视频配音、去水印、二次分发，可能侵犯他人权利，不在本教程讨论范围。另外，部分本地模型权重（如某些语音合成模型）带非商业许可，选择时应用会提示。</p></div>
<h2 id="sec-6">它做不到什么</h2>
<ul>
<li><strong>把烂素材变成好素材。</strong>超分、去抖有提升但有限度，糊成马赛克的救不回来。</li>
<li><strong>替你做审美决定。</strong>它按明确规则剪（口癖、停顿、节拍），风格判断留给你。</li>
<li><strong>在手机上跑。</strong>它是桌面应用，macOS 和 Windows。</li>
<li><strong>跳过验收。</strong>「如实交付」是它的设计：检查失败会明说，而不是假装成功。</li>
</ul>
<h2 id="sec-7">你应该看到什么</h2>
<p>读完这页，你应该能回答三个问题：我最想让它替我干的是哪一件事（字幕 / 配音 / 剪口播 / 做视频）、我有没有能跑它的电脑、我愿不愿意花首装的那半小时。三个都有答案了再往下。</p>
<h2 id="sec-8">下一步</h2>
<p>去 ${noteTerm(L, "start/2-setup", "第 2 课：装上它")} ——装 App、装 skill、补 ffmpeg，三步装完。</p>`,
};

/* ---------- 第 2 课 ---------- */
const start2 = {
  path: "start/2-setup",
  title: "2 · 装上它",
  section: "新手入门",
  minutes: 6,
  desc: "下载安装、把 skill 装给你的 Agent、补 ffmpeg，每一步装完怎么确认真的成了。",
  crumb: crumb("start/2-setup", "2 · 装上它"),
  prev: { path: "start/1-what", label: "1 · 它能帮你什么" },
  next: { path: "start/3-first-task", label: "3 · 第一次剪辑" },
  body: (L) => `<h2 id="sec-1">三步装完</h2>
<p>整个安装就是三件事：<mark>装 App、把使用说明（skill）交给你的 Agent、补上 ffmpeg</mark>。每一步后面都写了「你应该看到什么」，对不上就照着排错小节查。</p>
<h2 id="sec-2">第 1 步：装 App，并打开一次</h2>
<table>
<thead><tr><th>平台</th><th>选哪个包</th><th>说明</th></tr></thead>
<tbody>
<tr><td>macOS 14+ · Apple Silicon</td><td><a href="https://baocut.com/download/mac-dmg" target="_blank" rel="noreferrer">DMG</a></td><td>已签名公证，拖进「应用程序」即可</td></tr>
<tr><td>Windows x64 · 无独显 / 老显卡</td><td><a href="https://baocut.com/download/win-setup" target="_blank" rel="noreferrer">CPU 版 EXE</a></td><td>先用 CPU 推理，够用</td></tr>
<tr><td>Windows x64 · RTX 30 及以上</td><td><a href="https://baocut.com/download/win-cuda-setup" target="_blank" rel="noreferrer">CUDA 版 EXE</a></td><td>NVIDIA 显卡走 CUDA 13，更快</td></tr>
<tr><td>Windows x64 · AMD / Intel 显卡</td><td><a href="https://baocut.com/download/win-vulkan-setup" target="_blank" rel="noreferrer">Vulkan 版 EXE</a></td><td>Whisper 与语音合成用 GPU</td></tr>
</tbody>
</table>
<p>Windows 先装 <a href="https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist/" target="_blank" rel="noreferrer">Microsoft Visual C++ v14 x64 运行库</a>，再运行安装器。装完<mark>把 App 打开一次</mark>——第一次启动时，它才会把 <code>baocut</code> 命令装进你的终端。</p>
<div class="tu-note tu-note--tip"><strong>你应该看到什么</strong><p>App 打开后进入 Home 页面；新开一个终端，输入 <code>baocut status</code>，它列出这台机器现在能做什么、还缺什么（本地模型、<code>ffmpeg</code> 等），缺的每一项都带补救办法。</p></div>
<p>终端提示找不到 <code>baocut</code>？Windows 先<mark>新开一个终端</mark>再试；macOS 可以用完整路径装一次：</p>
<pre><code>/Applications/BaoCut.app/Contents/MacOS/baocut-cli cli install</code></pre>
<p>它会说明要不要把某个目录加进 PATH。其他情况见官方仓库 <code>apps/desktop/README.md</code> 的「外部 Agent 与 CLI」一节。</p>
<h2 id="sec-3">第 2 步：把 skill 装给你的 Agent</h2>
<pre><code>baocut skill install</code></pre>
<p>skill 是一份「怎么用 BaoCut」的说明书。装好后，你的 Agent 自己知道什么时候用、怎么用——你不用背命令。默认装进 <code>~/.agents/skills</code> 和 <code>~/.claude/skills</code>，随 App 更新；想装到别处加 <code>--dir &lt;文件夹&gt;</code>。走 MCP 的 Agent 运行 <code>baocut mcp install</code>。</p>
<h2 id="sec-4">第 3 步：补 ffmpeg</h2>
<p>媒体分析、转写音频准备和导出都需要 <code>ffmpeg</code> 和 <code>ffprobe</code>，安装包不附带。检查：</p>
<pre><code>ffmpeg -version
ffprobe -version</code></pre>
<p>没有就装一个，装完<mark>新开终端</mark>让 PATH 生效：</p>
<pre><code># macOS（Homebrew）
brew install ffmpeg

# Windows（winget）
winget install Gyan.FFmpeg</code></pre>
<div class="tu-note tu-note--ok"><strong>验收：装好的标志</strong><p><code>baocut status</code> 不再报缺少 ffmpeg；skill 一栏显示已安装；如果选了本地转写，第一次真正转写时它会先下载模型——不是卡死，是下载，可以在设置里把下载源切到 ModelScope 加速。</p></div>
<h2 id="sec-5">常见问题速答</h2>
<ul>
<li><strong>装完 App 没有生成 <code>baocut</code> 命令？</strong>确认打开过 App 一次；然后新开终端；还不行就用上面的完整路径命令。</li>
<li><strong>模型下载卡住？</strong>设置 › 通用 › 模型下载来源，切到 ModelScope 或自定义镜像。</li>
<li><strong>CUDA 版装完报显卡不兼容？</strong>CUDA 13 从 RTX 30（Ampere）起支持，更老的卡换 Vulkan 版或 CPU 版。</li>
</ul>
<h2 id="sec-6">下一步</h2>
<p>去 ${noteTerm(L, "start/3-first-task", "第 3 课：第一次剪辑")} ——发一句话，剪出第一条成片。</p>`,
};

/* ---------- 第 3 课 ---------- */
const start3 = {
  path: "start/3-first-task",
  title: "3 · 第一次剪辑",
  section: "新手入门",
  minutes: 9,
  desc: "用一句三段式的话让 Agent 剪一条口播，并知道该盯哪几样东西验收。",
  crumb: crumb("start/3-first-task", "3 · 第一次剪辑"),
  prev: { path: "start/2-setup", label: "2 · 装上它" },
  next: { path: "guide", label: "完整教程" },
  body: (L) => `<h2 id="sec-1">选一段素材</h2>
<p>第一次别拿重要项目练手。选一段<strong>5–15 分钟、你自己录的口播或录屏</strong>：有说话声、有一点口头语和停顿最好——这样剪完对比明显。确认第 2 课的三步都验收过（<code>baocut status</code> 没有红色缺项）。</p>
<h2 id="sec-2">发一句三段式的话</h2>
<p>打开你的 Agent（Claude Code / Codex 终端，或 BaoCut 桌面应用的 Home），把这段发过去，尖括号换成你自己的：</p>
<div class="tu-codewrap"><pre><code>用 BaoCut 剪一下 &lt;视频路径&gt;：
删掉口头语和超过 1 秒的停顿，正句内容一个字不要动，
保留原有的画面顺序。

做好的标准：从头到尾播放顺滑，没有把句子剪破。
做完给我审片链接，不要直接导出，我看完再定。</code></pre></div>
<p>这三段就是全部诀窍：<mark>要什么 · 什么算做好 · 哪里改</mark>。第一段说清动作和边界，第二段给验收标准，第三段定工作流（先审片再导出）。</p>
<h2 id="sec-3">Agent 会做什么</h2>
<ol>
<li><strong>检查环境</strong>：跑 <code>baocut status</code>，缺什么先补什么。</li>
<li><strong>转写</strong>：第一次会先下载本地转写模型，然后逐句转写，片段随任务进行流进时间线。</li>
<li><strong>剪辑</strong>：在时间线上定位口头语和长停顿，逐段删除；原始视频文件不动。</li>
<li><strong>停下来交审</strong>：时间线能从头播放时，Agent 停下给你一个审片链接。</li>
</ol>
<div class="tu-note tu-note--tip"><strong>你应该看到什么</strong><p>终端里 Agent 会逐步报告它在跑什么；结束时给你一个链接。在浏览器打开，就是这条视频的编辑器：能播放、能看到每一段、能直接拖。</p></div>
<h2 id="sec-4">验收时盯这四样</h2>
<table>
<thead><tr><th>盯什么</th><th>标准</th><th>不对怎么办</th></tr></thead>
<tbody>
<tr><td>转写对不对</td><td>抽查三句，文稿和音频一致</td><td>直接说「第 X 秒那句话转错了，应该是……」</td></tr>
<tr><td>剪掉的是不是口癖</td><td>没有正句被剪破，语义完整</td><td>说「把第 X 秒剪掉的片段恢复回来」</td></tr>
<tr><td>节奏</td><td>停顿删掉后不显得赶</td><td>说「停顿只删超过 1.5 秒的」重新跑</td></tr>
<tr><td>首尾干净</td><td>没有半句开头和拖尾</td><td>说「掐掉开头 / 结尾多余的部分」</td></tr>
</tbody>
</table>
<h2 id="sec-5">不满意就改，改错能撤</h2>
<p>审片时有三种改法，混着用都行：</p>
<ul>
<li><strong>说一句</strong>：「0:42 的字幕挡住脸了，往下挪一点」——Agent 只改这一处，并返回回执。</li>
<li><strong>自己拖</strong>：在编辑器里直接拖片段、改字幕文本；你和 Agent 改的是同一条时间线。</li>
<li><strong>撤销</strong>：Agent 改错了就让它撤销；你在编辑器里的操作也有自己的撤销。</li>
</ul>
<h2 id="sec-6">验收通过后导出</h2>
<p>说一句「确认没问题，导出 MP4 和 SRT」。它会渲染成片并输出字幕文件；烧录字幕还是另出字幕文件，说清楚即可。</p>
<h2 id="sec-7">常见翻车与自救</h2>
<ul>
<li><strong>它迟迟不动</strong>：多半在下载模型或转写，看进度输出；真卡住就让它停下重试。</li>
<li><strong>它说要导出才能给你看</strong>：提醒它「给我审片链接，先别导出」。</li>
<li><strong>剪得太狠</strong>：把验收标准里的「删停顿」改成带阈值（如「只删超过 1.5 秒的」），重跑。</li>
<li><strong>它报错 ffmpeg 缺失</strong>：回到<a href="${L("start/2-setup")}">第 2 课</a>第 3 步。</li>
</ul>
<h2 id="sec-8">下一步</h2>
<p>三课走完了。想系统了解它，去 <a href="${L("guide")}">完整教程</a>；想抄现成的话术，去 <a href="${L("howto")}">How-to 实操</a>。</p>`,
};

export const startPages = [startIndex, start1, start2, start3].map((p) => ({
  ...p,
  section: "新手入门",
  render: (L) => doc(p, L),
}));
