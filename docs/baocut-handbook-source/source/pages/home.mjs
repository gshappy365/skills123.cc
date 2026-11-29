/* 首页。板块结构对照 rea-handbook 模板：hero → 三件事 → 痛点 → 对比表 → 流程 → 三课 → 两条路 → 适不适合 → 站点地图 → 试一句话。 */
import { icon, REPO } from "./shell.mjs";

const h1 = `手里有一段素材，<br>想让 AI 帮你剪出来？`;

export const home = {
  path: "index",
  title: "首页",
  home: true,
  toc: false,
  description: "让 Agent 替你剪视频：转写、字幕、翻译配音、剪口播，做完还是一条能继续改的时间线",
  html: (L) => `<div class="tu-home">
<section class="tu-hero">
<p class="tu-hero__eyebrow">非官方中文教程 · 核对到 2026-11 的官方 README · 37 篇</p>
<h1>${h1}</h1>
<p class="tu-hero__lead"><strong>BaoCut</strong> 是一个给 Agent 用的视频编辑器：你把 BaoCut 交给 Claude Code、Codex 这些 Agent，说一句「把这段口播的口头语剪掉，加中英字幕，导出 MP4」，它自己去转写、剪辑、排字幕，做完交给你一条<strong>能继续编辑的时间线</strong>。你打开编辑器看一遍，哪里不满意说一句让它改，或者自己动手拖。</p>
<div class="tu-hero__cta">
<a class="tu-btn" href="${L("start/1-what")}">新手三课，20 分钟 ${icon("arrow-right")}</a>
<a class="tu-btn tu-btn--ghost" href="${L("guide/0-what")}">我会动手，看完整教程</a>
<a class="tu-btn tu-btn--plain" href="${L("reference/fit")}">先判断适不适合我</a>
</div>
<p class="tu-hero__note">本站不是官方文档。命令与行为以 <a href="${REPO}">官方仓库</a> 为准。</p>
</section>

<div class="tu-note tu-note--warn tu-home__warn">
<strong>先说清楚三件事</strong>
<p>它交给你的是<strong>能继续改的时间线，不是一次成型的 MP4</strong>；Agent 功能<strong>需要一个已登录的引擎</strong>（Codex CLI 或 Claude Code，不装也能在桌面应用里直接对话）；<code>ffmpeg</code> 和 <code>ffprobe</code> 要<strong>自己装</strong>，安装包不附带。</p>
</div>

<section class="tu-section">
<h2 id="tu-pain">你是不是也卡在这里</h2>
<ul class="tu-pains">
<li><strong>打开剪辑软件，全是轨道和面板</strong><span>想剪掉几句口癖，光是学软件就劝退了。</span></li>
<li><strong>用了 AI 视频工具，一次生成一个 MP4</strong><span>第二句字幕翻错了？对不起，整条重来。</span></li>
<li><strong>想加双语字幕，时间轴一条条敲到凌晨</strong><span>敲完发现标点全角半角还混着。</span></li>
<li><strong>让 AI「帮忙剪」，它回你一段文字方案</strong><span>说了等于没说，活还是你自己干。</span></li>
</ul>
<p class="tu-section__lead">问题通常不在素材好不好，而在<mark>剪辑这件事没有真正交给能动手的 Agent</mark>，以及<mark>做完之后还能不能接着改</mark>。BaoCut 解决的正是这两件事。</p>
</section>

<section class="tu-section">
<h2 id="tu-diff">和另外两条路比</h2>
<div class="tu-table-wrap">
<table class="tu-table">
<thead><tr><th>什么时候</th><th>传统剪辑软件</th><th>一次成型的 AI 视频工具</th><th>BaoCut</th></tr></thead>
<tbody>
<tr><th>谁来动手</th><td>你自己拖轨道</td><td>AI 一次生成</td><td class="tu-table__hi">Agent 用命令剪，你验收</td></tr>
<tr><th>结果能不能改</th><td>能，但全靠你</td><td>难，错了从头再来</td><td class="tu-table__hi">能，时间线随时接着改</td></tr>
<tr><th>改一处会不会牵连全局</th><td>手动连调</td><td>常常整条重做</td><td class="tu-table__hi">只动你点名的部分，并返回回执</td></tr>
<tr><th>你和 AI 是不是共用一个编辑器</th><td>只有你</td><td>没有你的位置</td><td class="tu-table__hi">是，同一条时间线</td></tr>
<tr><th>要不要先学会剪辑</th><td>要熟练</td><td>不要，但没法细调</td><td class="tu-table__hi">说清要什么就行</td></tr>
<tr><th>原始素材会不会被改坏</th><td>看你操作</td><td>原件不进时间线</td><td class="tu-table__hi">原始媒体不动，处理写成新文件</td></tr>
</tbody>
</table>
</div>
</section>

<section class="tu-section">
<h2 id="tu-flow">一次剪辑怎么走</h2>
<ol class="tu-flow">
<li><span class="tu-flow__n">1</span><strong>你说一句</strong><span>「把这段口播的口头语剪掉」</span></li>
<li><span class="tu-flow__n">2</span><strong>Agent 挑工具</strong><span>按 BaoCut skill 的说明：先转写，再剪</span></li>
<li><span class="tu-flow__n">3</span><strong>BaoCut 装素材</strong><span>导入视频，时间线就绪</span></li>
<li><span class="tu-flow__n">4</span><strong>模型转写</strong><span>本地 Whisper / Qwen3-ASR，或在线 API</span></li>
<li><span class="tu-flow__n">5</span><strong>时间线成型</strong><span>删口癖、排字幕，给出审片链接</span></li>
<li><span class="tu-flow__n">6</span><strong>你验收微调</strong><span>看一遍，说意见，或自己拖</span></li>
</ol>
<p class="tu-section__lead">完整链路（含每一层出错时是什么样子）在 <a href="${L("reference/flow")}">概念全景图</a>。</p>
</section>

<section class="tu-section">
<h2 id="tu-lessons">新手只要三课</h2>
<p class="tu-section__lead">不会剪视频也能顺着走完。每课都写了「你应该看到什么」，不对也有地方查。</p>
<div class="tu-lessons">
<a class="tu-lesson" href="${L("start/1-what")}"><span class="tu-lesson__n">1</span><span class="tu-lesson__body"><strong>它能帮你什么</strong><span>四分钟判断值不值得装：它把「剪视频」从学软件变成说一句话，以及你要付出什么。</span></span><span class="tu-lesson__min">4 分钟 ${icon("arrow-right", 14)}</span></a>
<a class="tu-lesson" href="${L("start/2-setup")}"><span class="tu-lesson__n">2</span><span class="tu-lesson__body"><strong>装上它</strong><span>下载安装、装 skill 给你的 Agent、补 ffmpeg，每一步装完怎么确认真的成了。</span></span><span class="tu-lesson__min">6 分钟 ${icon("arrow-right", 14)}</span></a>
<a class="tu-lesson" href="${L("start/3-first-task")}"><span class="tu-lesson__n">3</span><span class="tu-lesson__body"><strong>第一次剪辑</strong><span>用一句三段式的话让 Agent 剪一条口播，并知道该盯哪几样东西验收。</span></span><span class="tu-lesson__min">9 分钟 ${icon("arrow-right", 14)}</span></a>
</div>
</section>

<section class="tu-section">
<h2 id="tu-paths">两条路，自己选</h2>
<div class="tu-paths">
<a class="tu-path" href="${L("start")}"><span class="tu-path__k">没剪过视频</span><strong>从这里开始</strong><span>三课 20 分钟：它能帮你什么 → 装上它 → 第一次剪辑。只记一句话：<em>要什么 · 什么算做好 · 哪里改</em>。</span><span class="tu-path__go">进入新手入门 ${icon("arrow-right", 14)}</span></a>
<a class="tu-path" href="${L("guide")}"><span class="tu-path__k">会动手</span><strong>看完整教程</strong><span>十步：是什么 → 环境 → 安装 → 引擎 → 第一个项目 → 字幕 → 配音 → 剪口播 → 导出 → 维护。</span><span class="tu-path__go">进入完整教程 ${icon("arrow-right", 14)}</span></a>
</div>
</section>

<section class="tu-section">
<h2 id="tu-fit">适不适合你</h2>
<div class="tu-fit">
<div class="tu-fit__card tu-fit__card--yes">
<strong>适合</strong>
<ul>
<li>想让 Agent 替你干剪辑的活，自己只验收</li>
<li>已经有 Claude Code、Codex CLI 之类的 Agent</li>
<li>素材在本机：口播、网课、访谈、录屏</li>
<li>在意结果能改、能撤销，不是抽盲盒</li>
<li>要批量出字幕、短视频、衍生文稿</li>
</ul>
</div>
<div class="tu-fit__card tu-fit__card--no">
<strong>先别用</strong>
<ul>
<li>想一键出片，之后一遍都不打算看</li>
<li>想在手机上剪，或者必须网页多人协作</li>
<li>机器跑不动本地模型，又不想用在线 API</li>
<li>要逐帧手工精修（那是传统剪辑软件的活）</li>
</ul>
</div>
</div>
<p class="tu-section__lead">拿不准就看 <a href="${L("reference/fit")}">适不适合你</a>，两分钟有结论。</p>
</section>

<section class="tu-section">
<h2 id="tu-inside">站里有什么</h2>
<div class="tu-cats">
<a class="tu-cat" href="${L("start")}"><span class="tu-cat__top">${icon("compass", 20)}<span>4 页</span></span><strong>新手入门</strong><span class="tu-cat__sum">三课 20 分钟，不会剪视频也能走完</span><span class="tu-cat__go">进入 ${icon("arrow-right", 14)}</span></a>
<a class="tu-cat" href="${L("guide")}"><span class="tu-cat__top">${icon("route", 20)}<span>11 页</span></span><strong>完整教程</strong><span class="tu-cat__sum">十步：架构、环境、安装、引擎、项目、字幕、配音、剪辑、导出、维护</span><span class="tu-cat__go">进入 ${icon("arrow-right", 14)}</span></a>
<a class="tu-cat" href="${L("howto")}"><span class="tu-cat__top">${icon("wrench", 20)}<span>7 页</span></span><strong>How-to 实操</strong><span class="tu-cat__sum">一篇只讲一件事，每篇都带能照抄的一段话</span><span class="tu-cat__go">进入 ${icon("arrow-right", 14)}</span></a>
<a class="tu-cat" href="${L("wiki")}"><span class="tu-cat__top">${icon("book-open", 20)}<span>7 页</span></span><strong>术语表</strong><span class="tu-cat__sum">六个概念：一句话、一个比方、一个误区</span><span class="tu-cat__go">进入 ${icon("arrow-right", 14)}</span></a>
<a class="tu-cat" href="${L("faq")}"><span class="tu-cat__top">${icon("files", 20)}<span>1 页</span></span><strong>常见问题</strong><span class="tu-cat__sum">费用、隐私、引擎、GPU、改错了怎么办</span><span class="tu-cat__go">进入 ${icon("arrow-right", 14)}</span></a>
<a class="tu-cat" href="${L("reference")}"><span class="tu-cat__top">${icon("map", 20)}<span>6 页</span></span><strong>站点资料</strong><span class="tu-cat__sum">全景图、命令速查、十个坑、关于本站</span><span class="tu-cat__go">进入 ${icon("arrow-right", 14)}</span></a>
</div>
</section>

<section class="tu-section">
<h2>现在就试一句话</h2>
<p class="tu-section__lead">装好之后，把下面这段发给你的 Agent。尖括号换成你自己的内容。</p>
<div class="tu-codewrap"><pre><code>用 BaoCut 剪一下 &lt;这段口播的路径&gt;：
把口头语和超过 1 秒的停顿删掉，保留内容完整，然后加中英双语字幕。

做好的标准：从头到尾播放顺滑，没有把正句剪破，字幕无错别字。
做完给我审片链接，我自己再核对一遍字幕。</code></pre></div>
<p class="tu-section__lead">更多场景在 <a href="${L("howto")}">How-to 实操</a>，每个都能直接照抄。</p>
</section>

<footer class="tu-home__foot">
<p>非官方中文教程。内容依据官方仓库的 <code>README.zh-Hans.md</code> 与 <code>apps/desktop/README.md</code>，并在 2026 年 11 月核对过命令与下载链接。信息架构参考自公开的 skills123 教程站方法。详见 <a href="${L("reference/about")}">关于本站</a>。</p>
</footer>
</div>`,
};
