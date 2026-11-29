# -*- coding: utf-8 -*-
"""First-Tree 入门教程站点生成器。

用法：python build.py
读取 content/ 下的页面模块，渲染成 site/ 下的纯静态 HTML。
"""
import hashlib
import importlib
import json
import os
import re
import shutil
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mdrender import render_md, esc, esc_text  # noqa: E402

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "site")

# ---------------------------------------------------------------- 站点元数据
# 部署子路径与站点绝对地址可由环境变量覆盖（skills123.cc 子路径发布用）：
#   SITE_BASE=/guides/first-tree-handbook  SITE_URL=https://skills123.cc
_base = os.environ.get("SITE_BASE", "/").strip() or "/"
if not _base.startswith("/"):
    _base = "/" + _base
SITE = {
    "name": "First-Tree 入门教程",
    "short": "First-Tree 教程",
    "desc": "让 Agent 带着团队上下文工作，并让每一次工作沉淀回团队记忆",
    "repo": "https://github.com/first-tree-ai/first-tree",
    "app": "https://first-tree.ai",
    "base": _base if _base.endswith("/") else _base + "/",
    "url": os.environ.get("SITE_URL", "https://skills123.cc").rstrip("/"),
}

SECTIONS = {
    "start": {"label": "新手入门", "url": "start/",
              "desc": "三课 20 分钟，不会写代码也能走完"},
    "guide": {"label": "完整教程", "url": "guide/",
              "desc": "九步：架构 → 环境 → 安装 → Agent → 工作空间 → Context Tree → 消息 → 观测 → 维护"},
    "howto": {"label": "How-to 实操", "url": "howto/",
              "desc": "一篇只讲一件事，每篇都带能照抄的一段话"},
    "wiki": {"label": "术语", "url": "wiki/",
             "desc": "八个概念：一句话、一个比方、一个误区"},
    "faq": {"label": "常见问题", "url": "faq/",
            "desc": "费用、系统、Windows、会不会替代编程 agent"},
    "reference": {"label": "站点资料", "url": "reference/",
                  "desc": "命令速查、适配自查清单、关于本站"},
}
SECTION_ORDER = ["start", "guide", "howto", "wiki", "faq", "reference"]

# ---------------------------------------------------------------- 页面收集
def load_pages():
    pages = []
    for mod_name in ["home", "start", "guide", "howto", "wiki", "misc"]:
        mod = importlib.import_module("content." + mod_name)
        for p in mod.PAGES:
            p.setdefault("kind", "lesson")
            pages.append(p)
    return pages


def page_url(p):
    """页面输出路径（相对 site/）。"""
    return p["path"] + "/index.html" if p["path"] else "index.html"


def href(p):
    base = SITE["base"].rstrip("/")
    if not p["path"]:
        return base + "/"
    return base + "/" + p["path"] + "/"


# ---------------------------------------------------------------- 外壳
def shell(p, body_html, nav_html, toc_html, prev_html, crumb_html, head_extra=""):
    sec = SECTIONS.get(p.get("section", ""), {})
    is_home = p["path"] == ""
    title = p["title"]
    if not is_home:
        title += " · " + SITE["short"]
    desc = p.get("desc") or SITE["desc"]
    return """<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%s</title>
<meta name="description" content="%s">
<meta property="og:type" content="website">
<meta property="og:title" content="%s">
<meta property="og:description" content="%s">
<link rel="canonical" href="__CANONICAL__">
<link rel="icon" href="%sfavicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="%sassets/style.css">
<script>__THEME_BOOT__</script>
<script src="%sassets/app.js" defer></script>
%s
</head>
<body>
<a class="skip" href="#main">跳到正文</a>
<header class="topbar">
  <div class="topbar__in">
    <button class="iconbtn menu" id="menuBtn" type="button" aria-label="打开目录" aria-controls="nav" aria-expanded="false">
      <svg viewBox="0 0 20 20" width="18" height="18"><path d="M3 5h14M3 10h14M3 15h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
    <a class="brand" href="%s">
      <svg class="brand__mark" viewBox="0 0 20 20" aria-hidden="true"><rect class="brand__bg" width="20" height="20" rx="4.5"/><path class="brand__tree" d="M10 4v9M10 13l-3.2 3M10 13l3.2 3M10 6.5 7.6 8.4M10 6.5l2.4 1.9" fill="none" stroke-width="1.5" stroke-linecap="round"/></svg>
      <span class="brand__name">%s</span>
    </a>
    <span class="topbar__spacer"></span>
    <div class="topbar__end">
      <button class="searchbox" id="searchBtn" type="button" aria-label="搜索教程"__SECTIONS_ATTR__>
        <svg viewBox="0 0 20 20" width="15" height="15"><circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m13.2 13.2 3.3 3.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        <span>搜索 %d 篇</span>
        <kbd>Ctrl K</kbd>
      </button>
      <a class="uplink" href="%s" target="_blank" rel="noopener" aria-label="GitHub 仓库">GitHub</a>
      <div class="tools-right">
        <div class="theme" id="themeWrap">
        <button class="iconbtn" id="themeBtn" type="button" aria-label="外观设置" aria-haspopup="true" aria-expanded="false">
          <svg class="i-sun" viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="10" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M3.9 3.9l1.4 1.4M14.7 14.7l1.4 1.4M16.1 3.9l-1.4 1.4M5.3 14.7l-1.4 1.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
          <svg class="i-moon" viewBox="0 0 20 20" width="16" height="16"><path d="M16 12.4A6.5 6.5 0 0 1 7.6 4 6.8 6.8 0 1 0 16 12.4Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
        </button>
        <div class="pop" id="themePop" hidden>
          <button class="pop__item" data-mode="light" type="button">浅色</button>
          <button class="pop__item" data-mode="dark" type="button">深色</button>
          <button class="pop__item" data-mode="system" type="button">跟随系统</button>
        </div>
        </div>
      </div>
    </div>
  </div>
</header>
<div class="body">
%s
<main id="main" class="main">
%s
<nav class="prevnext" aria-label="上一篇和下一篇">%s</nav>
<footer class="foot">
  <p>本站不是 <a href="%s" target="_blank" rel="noopener">first-tree</a> 的官方文档。命令与行为以官方仓库为准；本页更新于 2026-11。</p>
  <p>教程文字为本站原创整理，产品名与商标归各自所有者。</p>
</footer>
</main>
<nav class="toc" aria-label="本页目录">%s</nav>
</div>
<div class="scrim" id="scrim" hidden></div>
<div class="searchdlg" id="searchDlg" hidden>
  <div class="searchdlg__panel" role="dialog" aria-label="搜索">
    <div class="searchdlg__bar">
      <svg viewBox="0 0 20 20" width="16" height="16"><circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m13.2 13.2 3.3 3.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      <input id="searchInput" type="search" placeholder="搜索标题和正文小节…" autocomplete="off">
      <kbd>Esc</kbd>
    </div>
    <div class="searchdlg__results" id="searchResults"></div>
  </div>
</div>
<script>__SEARCH_DATA__</script>
</body>
</html>""" % (
        esc(title), esc(desc), esc(title), esc(desc),
        SITE["base"], SITE["base"], SITE["base"],
        head_extra,
        SITE["base"], esc(SITE["name"]),
        TOTAL_PAGES[0],
        SITE["repo"],
        nav_html, body_html, prev_html, SITE["repo"], toc_html,
    )


def render_nav(pages, current):
    """左侧栏：分组 + 编号列表。分组标签本身链接到栏目首页。"""
    groups = []
    for sec_key in SECTION_ORDER:
        sec = SECTIONS[sec_key]
        items = [p for p in pages
                 if p.get("section") == sec_key and p.get("kind") not in ("section-index", "faq")]
        label_url = SITE["base"].rstrip("/") + "/" + sec["url"]
        label_cls = "nav__label is-faq" if sec_key == "faq" else "nav__label"
        label_text = sec["label"] if sec_key != "faq" else \
            '%s<i class="ping"></i>' % sec["label"]
        lis = []
        for it in items:
            url = href(it)
            num = ""
            if it.get("num"):
                num = '<span class="nav__num">%s</span>' % esc_text(it["num"])
            title = esc_text(it["nav"]) if it.get("nav") else esc_text(it["title"])
            cls = " is-cur" if it is current else ""
            cur = ' aria-current="page"' if it is current else ""
            lis.append('<li class="nav__item%s"><a href="%s"%s>%s<span class="nav__t">%s</span></a></li>'
                       % (cls, url, cur, num, title))
        groups.append(
            '<div class="nav__group"><a class="%s" href="%s">%s</a><ul>%s</ul></div>'
            % (label_cls, label_url, label_text, "".join(lis))
        )
    return '<nav class="sidebar" id="nav" aria-label="网站目录"><div class="sidebar__body">%s</div></nav>' % "".join(groups)


def render_toc(toc):
    if not toc:
        return ""
    lis = []
    for level, slug, text in toc:
        lis.append('<li class="toc__l%d"><a href="#%s">%s</a></li>' % (level, slug, esc_text(text)))
    return '<p class="toc__title">本页目录</p><ul>%s</ul>' % "".join(lis)


def render_prevnext(pages, current):
    idx = pages.index(current)
    prev = pages[idx - 1] if idx > 0 else None
    nxt = pages[idx + 1] if idx < len(pages) - 1 else None
    cells = []
    if prev:
        cells.append('<a class="pn pn--prev" href="%s"><small>上一篇</small><span>%s</span></a>'
                     % (href(prev), esc_text(prev["title"])))
    else:
        cells.append('<span class="pn pn--prev"><small>上一篇</small><span>首页</span></span>')
    if nxt:
        cells.append('<a class="pn pn--next" href="%s"><small>下一篇</small><span>%s</span></a>'
                     % (href(nxt), esc_text(nxt["title"])))
    else:
        cells.append('<span class="pn pn--next"><small>下一篇</small><span>—</span></span>')
    return "".join(cells)


def render_crumb(p):
    if p["path"] == "":
        return ""
    sec = SECTIONS.get(p.get("section", ""), {})
    parts = ['<a href="%s">首页</a>' % SITE["base"]]
    if p.get("section") and p["path"] != p["section"]:
        parts.append('<a href="%s%s">%s</a>' % (SITE["base"], SECTIONS[p["section"]]["url"], sec["label"]))
    parts.append("<span>%s</span>" % esc_text(p["title"]))
    return '<nav class="crumb" aria-label="面包屑">%s</nav>' % ' <i class="crumb__sep">/</i> '.join(parts)


def render_doc(p, html):
    """首页、栏目首页和内容页共用的正文容器。"""
    if p.get("kind") == "home":
        return ('<article class="doc doc--home"><h1 class="home-h1">%s</h1>'
                '<div class="prose">%s</div></article>' % (esc_text(p["title"]), html))
    meta = []
    if p.get("eyebrow"):
        meta.append('<span class="badge">%s</span>' % esc_text(p["eyebrow"]))
    if p.get("minutes"):
        meta.append("<span>约 %d 分钟</span>" % p["minutes"])
    meta_html = ('<p class="doc__meta">%s</p>' % "".join(meta)) if meta else ""
    tldr = ('<p class="tldr"><span class="tldr__label">一句话</span>%s</p>' % p["tldr"]) if p.get("tldr") else ""
    desc = ('<p class="doc__desc">%s</p>' % p["desc_html"]) if p.get("desc_html") else ""
    head = ('<header class="doc__head">%s<h1>%s</h1>%s%s</header>'
            % (meta_html, esc_text(p["title"]), tldr, desc))
    return '<article class="doc">%s<div class="prose">%s</div></article>' % (head, html)


TOTAL_PAGES = [0]


def main():
    pages = load_pages()
    TOTAL_PAGES[0] = len(pages)
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(os.path.join(OUT, "assets"))

    # 静态资源
    for name in ("style.css", "app.js"):
        src = os.path.join(ROOT, "assets", name)
        shutil.copy(src, os.path.join(OUT, "assets", name))

    # favicon
    with open(os.path.join(OUT, "favicon.svg"), "w", encoding="utf-8") as f:
        f.write(FAVICON)

    # 搜索索引
    search_index = []
    renders = []

    # 第一遍：渲染正文，收集完整搜索索引
    for p in pages:
        html, toc, sections = render_md(p["md"], p["path"] or "home")
        search_index.append({
            "u": href(p), "t": p["title"],
            "s": "", "x": _strip(html)[:280],
        })
        for s in sections:
            search_index.append({
                "u": href(p) + "#" + s["id"],
                "t": p["title"],
                "s": s["title"],
                "x": _strip(" ".join(s["text"]))[:280],
            })
        renders.append((p, html, toc))

    # 第二遍：套外壳写文件（每页都嵌入完整索引）
    search_json = json.dumps(search_index, ensure_ascii=False).replace("</", "<\\/")
    # search-sections.json：宿主站约定的整站小节索引，按内容 sha256 前 16 位盖章
    sections_payload = [
        {"label": it["s"] or it["t"], "hint": it["t"] + (" · " + it["s"] if it["s"] else ""),
         "keywords": it["x"], "href": it["u"]}
        for it in search_index
    ]
    sections_bytes = json.dumps(sections_payload, ensure_ascii=False).encode("utf-8")
    with open(os.path.join(OUT, "search-sections.json"), "wb") as f:
        f.write(sections_bytes)
    stamp_hash = hashlib.sha256(sections_bytes).hexdigest()[:16]
    sections_attr = ' data-sections="%ssearch-sections.json?v=%s"' % (SITE["base"], stamp_hash)
    for p, html, toc in renders:
        # 正文里内容作者写的根相对链接（/start/…）落到部署子路径下；外壳与导航已带 base，不在此列
        if SITE["base"] != "/":
            html = html.replace('href="/', 'href="' + SITE["base"]) \
                       .replace('src="/', 'src="' + SITE["base"])
        nav_html = render_nav(pages, p)
        toc_html = render_toc(toc)
        prev_html = render_prevnext(pages, p)
        crumb_html = render_crumb(p)
        body = crumb_html + render_doc(p, html)
        page = shell(p, body, nav_html, toc_html, prev_html, crumb_html)
        page = page.replace("__THEME_BOOT__", THEME_BOOT)
        page = page.replace("__SEARCH_DATA__", "window.__SEARCH__=" + search_json)
        page = page.replace("__CANONICAL__", SITE["url"] + href(p))
        page = page.replace("__SECTIONS_ATTR__", sections_attr)
        out_path = os.path.join(OUT, page_url(p))
        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(page)

    # search-index.json（独立文件，app.js 优先用页面内数据）
    with open(os.path.join(OUT, "search-index.json"), "w", encoding="utf-8") as f:
        json.dump(search_index, f, ensure_ascii=False)

    _verify(pages)
    print("built %d pages -> %s" % (len(pages), OUT))


def _strip(html):
    text = re.sub(r"<[^>]+>", "", html)
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def _verify(pages):
    """自检：内链全部落在已生成的页面上；无未渲染标记残留。"""
    urls = {""}  # 首页
    for p in pages:
        urls.add(href(p).lstrip("/").rstrip("/"))
    assets = {"favicon.svg", "assets/style.css", "assets/app.js", "search-index.json"}
    dead = []
    residue = []
    for p in pages:
        out_path = os.path.join(OUT, page_url(p))
        with open(out_path, encoding="utf-8") as f:
            html = f.read()
        for m in re.finditer(r'href="([^"]+)"', html):
            u = m.group(1)
            if u.startswith(("http://", "https://", "mailto:", "data:")) or u.startswith("#"):
                continue
            path = u.split("#")[0]
            if not path.startswith("/"):
                path = os.path.normpath(os.path.join(href(p), path)).replace("\\", "/")
            path = path.lstrip("/")
            if path in assets or path.endswith((".svg", ".css", ".js", ".json", ".png", ".txt", ".xml")):
                continue
            target = path.rstrip("/")
            if target.endswith(".html"):
                target = target[:-5]
            if target not in urls:
                dead.append((p["path"], u))
        for pat in ("[[", "==", "++", "::: "):
            # 排除 <script>（主题脚本里的 === 之类会误报）
            html_ns = re.sub(r"<script.*?</script>", "", html, flags=re.S)
            if pat in html_ns:
                residue.append((p["path"], pat))
    if dead:
        print("DEAD LINKS:")
        for src, u in dead[:20]:
            print("  %s -> %s" % (src, u))
        sys.exit(1)
    if residue:
        print("UNRENDERED MARKUP:")
        for src, pat in residue[:20]:
            print("  %s contains %r" % (src, pat))
        sys.exit(1)
    print("verify: %d pages, 0 dead links, 0 residue" % len(pages))


THEME_BOOT = """(function(){try{var m=localStorage.getItem('ft-theme')||'system';var d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var t=m==='system'?(d?'dark':'light'):m;document.documentElement.dataset.theme=t;}catch(e){}})();"""

FAVICON = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><rect width="20" height="20" rx="4.5" fill="#1f7a45"/><path d="M10 4v9M10 13l-3.2 3M10 13l3.2 3M10 6.5 7.6 8.4M10 6.5l2.4 1.9" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>"""

if __name__ == "__main__":
    main()
