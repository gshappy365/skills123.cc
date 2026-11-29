/* 常见问题：一页答完。 */
import { doc } from "./shell.mjs";

const faq = {
  path: "faq",
  title: "常见问题",
  section: "常见问题",
  minutes: 5,
  desc: "费用、隐私、引擎、GPU、字幕、改错了怎么办——一页答完。",
  crumb: [{ label: "首页", href: (L) => L("index") }, { label: "常见问题" }],
  prev: { path: "wiki/cache", label: "渲染缓存" },
  next: { path: "reference", label: "站点资料" },
  body: (L) => `<h2 id="sec-1">要钱吗？</h2>
<p>应用免费下载。本地模型免费但要下载（几百 MB 到几 GB）；<mark>用在线 API 才按提供方计费</mark>，用量账本按任务记录，用之前心里有数。</p>
<h2 id="sec-2">我的视频会被上传吗？</h2>
<p>项目、转写、剪辑都在本机进行；本地模型推理不出网。只有两种情况素材会离开机器：<mark>你选了在线 API</mark>（发给对应提供方），或你主动导出、分发成片。</p>
<h2 id="sec-3">不装 Claude Code / Codex 能用吗？</h2>
<p>桌面应用的 Home 里可以直接对话，但它由<strong>本机已登录的</strong> Codex CLI 或 Claude Code 驱动——所以 Agent 功能总得有一个引擎登录着。一个都没有时：浏览、打开、手动编辑历史项目不受影响，让 Agent 干活不行。</p>
<h2 id="sec-4">必须有 GPU 吗？</h2>
<p>不必。CPU 版可以完整工作；GPU 版更快（macOS 用 Apple 芯片的 MLX / Core ML，Windows 按 CUDA 13 或 Vulkan 选包）。先用 CPU 版起步完全没问题，觉得慢再换。</p>
<h2 id="sec-5">第一次转写为什么很慢？</h2>
<p>在下载本地转写模型，不是卡死。下载源默认 Hugging Face，慢就切 ModelScope（设置 › 通用 › 模型下载来源）。之后同型号模型不再重复下载。</p>
<h2 id="sec-6">字幕能导出成文件吗？</h2>
<p>能：SRT 和 WebVTT，或烧录进 MP4。烧录的改不了，独立文件随时能改——要发布到平台，通常导 MP4 + SRT 两样。</p>
<h2 id="sec-7">改错了怎么办？</h2>
<p>三个方向都能救：<mark>Agent 的编辑可撤销</mark>（说一声「撤销刚才那步」）；你在编辑器里的操作有自己的撤销；<strong>原始媒体文件从头到尾不动</strong>，任何处理都写成新文件。</p>
<h2 id="sec-8">模型下载失败 / 太慢？</h2>
<p>切 ModelScope 源，或自定义镜像基址。少数 ModelScope 上没有的文件仍走 Hugging Face，每个文件按内置校验值核对，不怕下错。</p>
<h2 id="sec-9">Windows 安装时提示未签名？</h2>
<p>Windows 包未签名，系统会提醒；从官方 <a href="https://github.com/JimLiu/baocut/releases" target="_blank" rel="noreferrer">GitHub Releases</a> 下载的包按发布页的校验值核对后再装。另外先装 VC++ v14 x64 运行库。</p>
<h2 id="sec-10">.baocut 包换台电脑打开，什么都在吗？</h2>
<p>视频快照、全部文档版本与素材版本都在，可以继续编辑；<mark>不包含完整事务与撤销历史</mark>——跨机器是「接着剪」，不是「时光倒流」。</p>
<h2 id="sec-11">还有别的问题？</h2>
<p>先翻 <a href="${L("reference/pitfalls")}">十个坑</a>；查命令看 <a href="${L("reference/commands")}">命令速查</a>；都不行就去<a href="https://github.com/JimLiu/baocut/issues" target="_blank" rel="noreferrer">官方仓库提 issue</a>。</p>`,
};

export const faqPages = [{ ...faq, render: (L) => doc(faq, L) }];
