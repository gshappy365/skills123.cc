/* How-to 实操：一篇只讲一件事，每篇带能照抄的一段话。 */
import { doc } from "./shell.mjs";

const crumb = (path, last) => (L) => [
  { label: "首页", href: L("index") },
  { label: "How-to 实操", href: path === "howto" ? null : L("howto") },
  ...(last ? [{ label: last }] : []),
];

const howtoIndex = {
  path: "howto",
  title: "How-to 实操",
  section: "How-to 实操",
  minutes: 30,
  desc: "六篇只讲一件事：字幕、翻译配音、剪口播、切短视频、从零做视频、修素材。每篇都带能照抄的一段话。",
  crumb: [{ label: "首页", href: (L) => L("index") }, { label: "How-to 实操" }],
  prev: { path: "start/3-first-task", label: "3 · 第一次剪辑" },
  next: { path: "howto/subtitle", label: "给视频上双语字幕" },
  body: (L) => `<h2 id="s1">怎么用这些页面</h2>
<p>每篇结构一样：<mark>场景一句话 → 能照抄的一段话 → 验收要点 → 常见坑</mark>。把「能照抄的一段话」整段发给你的 Agent，尖括号换成自己的内容，就完事了。</p>
<div class="tu-cards">
<a class="tu-card" href="${L("howto/subtitle")}"><span class="tu-card__n">01</span><strong>给视频上双语字幕</strong><span class="tu-card__desc">中英同行还是分行、标点全角、字号——一次说清，不用返工。</span><span class="tu-card__meta">约 4 分钟</span></a>
<a class="tu-card" href="${L("howto/translate-dub")}"><span class="tu-card__n">02</span><strong>英文视频翻译配音</strong><span class="tu-card__desc">下载 → 翻译 → 分离人声 → 克隆或预设音色合成。</span><span class="tu-card__meta">约 6 分钟</span></a>
<a class="tu-card" href="${L("howto/cut-filler")}"><span class="tu-card__n">03</span><strong>把口播剪干净</strong><span class="tu-card__desc">删口癖和停顿、保留最后一遍重录，句子不剪破。</span><span class="tu-card__meta">约 4 分钟</span></a>
<a class="tu-card" href="${L("howto/shorts")}"><span class="tu-card__n">04</span><strong>切竖版短视频</strong><span class="tu-card__desc">从一条长口播出 3 条竖版，踩节拍、带字幕、首尾钩子。</span><span class="tu-card__meta">约 5 分钟</span></a>
<a class="tu-card" href="${L("howto/explainer")}"><span class="tu-card__n">05</span><strong>从零做讲解视频</strong><span class="tu-card__desc">一句话 brief → 虚拟主播出镜的 3 分钟讲解片。</span><span class="tu-card__meta">约 6 分钟</span></a>
<a class="tu-card" href="${L("howto/footage")}"><span class="tu-card__n">06</span><strong>修素材</strong><span class="tu-card__desc">超分、去抖、慢动作、统一色调、抠像、分轨，写成新文件。</span><span class="tu-card__meta">约 5 分钟</span></a>
</div>
<h2 id="s2">通用顺序</h2>
<p>六篇都默认同一个工作流：<mark>先审片、再导出</mark>。让 Agent 交活时停在审片链接，你看过、改过、说「可以了」，它才导出。这条顺序省的是你重导出的时间和算力。</p>`,
};

const h1 = {
  path: "howto/subtitle",
  title: "给视频上双语字幕",
  section: "How-to 实操",
  minutes: 4,
  desc: "一次说清样式和标准，字幕一遍到位。",
  crumb: crumb("howto/subtitle", "给视频上双语字幕"),
  prev: { path: "howto", label: "How-to 实操" },
  next: { path: "howto/translate-dub", label: "英文视频翻译配音" },
  body: (L) => `<h2 id="sec-1">场景</h2>
<p>一段中文口播（或任何语言），要配中英双语字幕，导出 MP4 和独立 SRT。</p>
<h2 id="sec-2">能照抄的一段话</h2>
<div class="tu-codewrap"><pre><code>用 BaoCut 给 &lt;视频路径&gt; 加中英双语字幕：
中文在上、英文在下，字号加大 10%，中文标点用全角；
英文按英文排版习惯，不逐词硬译。

做好的标准：字幕与语音对齐（句尾不拖）、
术语前后一致、不挡人脸、每行不超过 18 个汉字。
做完给我审片链接，我抽查后导出 MP4（烧录）和 SRT 文件。</code></pre></div>
<h2 id="sec-3">验收要点</h2>
<ul>
<li>开头、中间、结尾各抽两句：转写对不对、译文是否一致。</li>
<li>快进看一遍排版：挡脸、出画、行数过多都记下时间点。</li>
<li>专有名词列一张两三个词的清单发给它，比事后改省事。</li>
</ul>
<h2 id="sec-4">常见坑</h2>
<ul>
<li><strong>没说样式，每句都不满意</strong>：样式（字号、位置、语言排版）要在第一句话里给，应用会按项目记住，下次不用重复。</li>
<li><strong>烧录和 SRT 混淆</strong>：烧录进画面的字幕改不了了，SRT 才能改；两个都要就说「都要」。</li>
<li><strong>整段翻译式的译文</strong>：如果译文和原句对不上号，提醒它「按句对齐翻译」。</li>
</ul>`,
};

const h2p = {
  path: "howto/translate-dub",
  title: "英文视频翻译配音",
  section: "How-to 实操",
  minutes: 6,
  desc: "下载、翻译、分离人声、克隆音色合成，一条链路跑完。",
  crumb: crumb("howto/translate-dub", "英文视频翻译配音"),
  prev: { path: "howto/subtitle", label: "给视频上双语字幕" },
  next: { path: "howto/cut-filler", label: "把口播剪干净" },
  body: (L) => `<h2 id="sec-1">场景</h2>
<p>一个英文视频（在线链接或本地文件），要中文配音、保留背景声，最好用熟悉的音色。</p>
<h2 id="sec-2">能照抄的一段话</h2>
<div class="tu-codewrap"><pre><code>把这个链接的视频下载下来，翻译成中文并配音：&lt;视频页面链接&gt;
音色用克隆：参考录音在 &lt;音频路径&gt;，说中文时的语速比原文略慢一点。
背景声（音乐、环境音）保留，人声替换。
标准：每句配音和画面动作对齐，音色全程一致。
先给我审片链接，我听开头和中间各一段，再导出。</code></pre></div>
<h2 id="sec-3">验收要点</h2>
<ul>
<li>听三处：第一句、中间一句、最后一句——音色是否一致。</li>
<li>看转场：背景音乐没有被吃掉。</li>
<li>挑一句长句：语速是否自然，断句是否合理。</li>
</ul>
<h2 id="sec-4">常见坑</h2>
<ul>
<li><strong>克隆了别人的声音</strong>：只克隆自己或获授权的声音；部分模型权重非商业许可，注意提示。</li>
<li><strong>参考录音太短或太吵</strong>：用 30 秒以上、安静环境的干声。</li>
<li><strong>忘记保留背景声</strong>：默认它会处理人声轨；「背景声保留」这句要写明。</li>
</ul>`,
};

const h3p = {
  path: "howto/cut-filler",
  title: "把口播剪干净",
  section: "How-to 实操",
  minutes: 4,
  desc: "删口癖和停顿、重录保留最后一遍，句子不剪破。",
  crumb: crumb("howto/cut-filler", "把口播剪干净"),
  prev: { path: "howto/translate-dub", label: "英文视频翻译配音" },
  next: { path: "howto/shorts", label: "切竖版短视频" },
  body: (L) => `<h2 id="sec-1">场景</h2>
<p>一段录完的口播，口头语多、停顿长、中间有说错重来的部分，想剪成一条干净的可发布成片。</p>
<h2 id="sec-2">能照抄的一段话</h2>
<div class="tu-codewrap"><pre><code>用 BaoCut 剪 &lt;视频路径&gt;：
删掉口头语（嗯、啊、然后然后）和超过 1 秒的停顿；
说错重来的段落保留最后一遍，前面的删掉。
标准：句子不剪破、删完语义连贯、首尾没有半句话。
做完给我审片链接，先不要导出。</code></pre></div>
<h2 id="sec-3">验收要点</h2>
<ul>
<li>盯四样：转写准不准、剪的是不是口癖、节奏赶不赶、首尾干不干净（清单见<a href="${L("start/3-first-task")}">新手第 3 课</a>）。</li>
<li>重录段落：确认保留的是最后一遍，不是第一遍。</li>
<li>一句话一句话快进，比一口气看完更容易发现问题。</li>
</ul>
<h2 id="sec-4">常见坑</h2>
<ul>
<li><strong>「剪干净」没给阈值</strong>：不写「超过 1 秒」，它可能把有表现力的停顿也删了。带数字的规则最稳。</li>
<li><strong>剪完想找回某段</strong>：直接说恢复第 X 秒删掉的片段——原始媒体没动，都在。</li>
<li><strong>口癖列表没给</strong>：它按常见口头语处理；你说话特有的口癖，列出来更好。</li>
</ul>`,
};

const h4p = {
  path: "howto/shorts",
  title: "切竖版短视频",
  section: "How-to 实操",
  minutes: 5,
  desc: "从长口播出 3 条竖版：选点、裁切、字幕、首尾钩子。",
  crumb: crumb("howto/shorts", "切竖版短视频"),
  prev: { path: "howto/cut-filler", label: "把口播剪干净" },
  next: { path: "howto/explainer", label: "从零做讲解视频" },
  body: (L) => `<h2 id="sec-1">场景</h2>
<p>一条 20 分钟的口播，要切 3 条竖版（9:16）短视频发平台，每条带字幕、踩点、有开头钩子。</p>
<h2 id="sec-2">能照抄的一段话</h2>
<div class="tu-codewrap"><pre><code>用 BaoCut 从 &lt;视频路径&gt; 切 3 条竖版短视频（9:16）：
选信息最完整、能独立成立的三段，每条 45–60 秒；
每条开头保留一个钩子句，结尾收在完整语义；
加中文大字幕，剪切点落在语音节拍上。
标准：不看原片也能看懂每条讲了什么。
做完给我 3 个审片链接，我各看一遍再导出。</code></pre></div>
<h2 id="sec-3">验收要点</h2>
<ul>
<li>每条<strong>单看</strong>能否成立：不知道原片的人能不能看懂。</li>
<li>首帧是否有钩子，而不是半句入场。</li>
<li>竖版裁切后人脸和关键画面在框内（它做主体裁切，但值得抽查）。</li>
</ul>
<h2 id="sec-4">常见坑</h2>
<ul>
<li><strong>三条内容重叠</strong>：让它选段时说明「三段主题互不重复」。</li>
<li><strong>条数贪多</strong>：一条长口播稳定出 3 条高质量短条比出 8 条凑数强。</li>
<li><strong>节拍没对齐</strong>：它支持读语音节拍落切点；发现明显抢拍就让它重排切点。</li>
</ul>`,
};

const h5p = {
  path: "howto/explainer",
  title: "从零做讲解视频",
  section: "How-to 实操",
  minutes: 6,
  desc: "一句 brief 到虚拟主播出镜的 3 分钟讲解片：先配音再剪画面。",
  crumb: crumb("howto/explainer", "从零做讲解视频"),
  prev: { path: "howto/shorts", label: "切竖版短视频" },
  next: { path: "howto/footage", label: "修素材：超分、去抖" },
  body: (L) => `<h2 id="sec-1">场景</h2>
<p>没有素材，只有一个主题，要做一条 3 分钟讲解视频，让虚拟主播出镜讲解。</p>
<h2 id="sec-2">能照抄的一段话</h2>
<div class="tu-codewrap"><pre><code>用 BaoCut 做一条 3 分钟的讲解视频，讲清楚 &lt;主题&gt;：
面向 &lt;观众&gt;，结构是「是什么 → 为什么重要 → 一个例子 → 怎么开始」；
先出文稿给我看，我确认后再配音；
虚拟主播出镜（用内置原创主播），画面按旁白节奏排。
标准：信息准确、例子具体、总时长 2:50–3:10。</code></pre></div>
<h2 id="sec-3">验收要点</h2>
<ul>
<li><strong>文稿先行</strong>：文稿错了后面全错，所以这条链路是「先审文稿、再配音、再剪画面」。要求它分两步交。</li>
<li>配音听情绪：讲解类要平稳，不像广告。</li>
<li>画面与旁白对齐：说到例子时画面出现例子。</li>
</ul>
<h2 id="sec-4">常见坑</h2>
<ul>
<li><strong>一步到位不给文稿</strong>：没有「先出文稿给我看」这句，它会直接做完——改起来反而慢。</li>
<li><strong>主播角色随便选</strong>：内置原创主播可换；也可以从一张正面肖像生成自己的角色。</li>
<li><strong>时间没约束</strong>：不给区间，时长容易飘；给「2:50–3:10」这样的硬区间。</li>
</ul>`,
};

const h6p = {
  path: "howto/footage",
  title: "修素材：超分、去抖",
  section: "How-to 实操",
  minutes: 5,
  desc: "超分、去抖、慢动作、统一色调、抠像、分轨——每种都写成新文件，不动原片。",
  crumb: crumb("howto/footage", "修素材：超分、去抖"),
  prev: { path: "howto/explainer", label: "从零做讲解视频" },
  next: { path: "wiki", label: "术语表" },
  body: (L) => `<h2 id="sec-1">场景</h2>
<p>素材本身有问题：拍糊了、手抖了、想升格慢动作、几段机器拍的色调不一致、背景想抠掉。</p>
<h2 id="sec-2">能照抄的一段话</h2>
<div class="tu-codewrap"><pre><code>用 BaoCut 处理这几段素材（都在 &lt;文件夹路径&gt;）：
1. &lt;a.mp4&gt;：Real-ESRGAN 超分到 1080p；
2. &lt;b.mp4&gt;：去抖；
3. &lt;c.mp4&gt;：做 2 倍慢动作；
4. &lt;d.mp4&gt; 和 &lt;e.mp4&gt;：色调统一到 &lt;d.mp4&gt;；
全部写成新文件（原名 + 后缀），原文件不动。
做完列出每个新文件的路径和前后对比截图。</code></pre></div>
<h2 id="sec-3">能做什么</h2>
<table>
<thead><tr><th>处理</th><th>用什么</th></tr></thead>
<tbody>
<tr><td>超分</td><td>Real-ESRGAN</td></tr>
<tr><td>去抖</td><td>vid.stab（走你的 ffmpeg）或 deshake</td></tr>
<tr><td>慢动作</td><td>RIFE 插帧</td></tr>
<tr><td>统一色调</td><td>对齐到一张参考镜头</td></tr>
<tr><td>抠主体</td><td>rembg 权重，无需绿幕</td></tr>
<tr><td>音轨分 stems</td><td>HTDemucs</td></tr>
</tbody>
</table>
<h2 id="sec-4">验收要点</h2>
<ul>
<li>超分<strong>救不了糊成马赛克</strong>的画面，先抽一帧看效果再跑全片。</li>
<li>去抖后画面边缘可能有裁切，确认构图没坏。</li>
<li>色调统一后看三段接起来是否自然。</li>
</ul>
<h2 id="sec-5">常见坑</h2>
<ul>
<li><strong>没说「写成新文件」</strong>：默认它也会保护原文件，但明确写出更稳。</li>
<li><strong>一口气全跑</strong>：GPU 版跑得快；CPU 版先挑最要紧的一段试效果。</li>
<li><strong>期待过高</strong>：这些是「修」，不是「重生」；期望值放在「明显改善」。</li>
</ul>`,
};

export const howtoPages = [howtoIndex, h1, h2p, h3p, h4p, h5p, h6p].map((p) => ({
  ...p,
  section: "How-to 实操",
  render: (L) => doc(p, L),
}));
