# -*- coding: utf-8 -*-
"""Markdown → HTML 渲染（教学版）。

支持：##/###/#### 标题、段落、表格、有序/无序列表、引用、代码块（带复制按钮）、
行内标记（**粗体** *斜体* `代码` [链接](url) [[术语|提示]] ==荧光笔== ++粗下划线++）、
指令块（::: note … / ::: checkpoint …）、raw HTML 透传。
"""
import re
from html import escape

H2_COUNT = 0  # 不用全局计数，见 render_md 内部


def esc(s: str, attr: bool = True) -> str:
    return escape(str(s), quote=True)


def esc_text(s: str) -> str:
    return escape(str(s), quote=False)


def inline(s: str) -> str:
    """行内 md → html。先整串转义，再按顺序应用标记。"""
    s = esc(s)
    codes = []

    def stash(m):
        codes.append(m.group(1))
        return "\x00%d\x00" % (len(codes) - 1)

    s = re.sub(r"`([^`]+)`", stash, s)
    s = re.sub(r"\[\[([^|\]]+)\|([^\]]+)\]\]",
               lambda m: '<span class="term" tabindex="0" data-tip="%s">%s</span>'
                         % (m.group(2), m.group(1)), s)
    # <https://…> 自动链接
    s = re.sub(r"&lt;(https?://[^&]+?)&gt;",
               lambda m: '<a href="%s">%s</a>' % (m.group(1), m.group(1)), s)
    s = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)",
               lambda m: '<a href="%s">%s</a>' % (m.group(2), m.group(1)), s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"\*(.+?)\*", r"<em>\1</em>", s)
    s = re.sub(r"==(.+?)==", r"<mark>\1</mark>", s)
    s = re.sub(r"\+\+(.+?)\+\+", r"<u>\1</u>", s)
    s = re.sub(r"\x00(\d+)\x00",
               lambda m: "<code>%s</code>" % codes[int(m.group(1))], s)
    return s


def _slug(text: str, seen: set) -> str:
    base = re.sub(r"\s+", "-", text.strip())[:32] or "h"
    base = re.sub(r"[^\w\u4e00-\u9fff-]", "", base)
    slug = base
    n = 2
    while slug in seen:
        slug = "%s-%d" % (base, n)
        n += 1
    seen.add(slug)
    return slug


def render_md(md: str, key: str = "p"):
    """md → (html, toc, sections)。toc = [(level, id, text)]；sections 用于搜索索引。"""
    lines = md.replace("\r\n", "\n").strip("\n").split("\n")
    out = []
    toc = []
    sections = []  # [{id,title,text:[...]}]
    seen = set()
    i = 0
    while i < len(lines):
        st = lines[i].strip()
        if st == "":
            i += 1
            continue

        # ---------- 代码块 ----------
        if st.startswith("```"):
            info = st[3:].strip()
            lang, _, label = info.partition("|")
            lang = lang or "text"
            buf = []
            i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                buf.append(lines[i])
                i += 1
            i += 1
            code_text = "\n".join(buf)
            lang_disp = {"bash": "shell", "sh": "shell", "text": "文本",
                         "json": "JSON", "prompt": "提示词"}.get(lang, lang)
            label_disp = label or lang_disp
            out.append(
                '<figure class="code" data-lang="%s">'
                '<figcaption class="code__head"><span>%s</span>'
                '<button class="copy" type="button" data-copy aria-label="复制代码">复制</button>'
                "</figcaption>"
                "<pre><code>%s</code></pre></figure>"
                % (esc(lang), esc(label_disp), escape(code_text))
            )
            continue

        # ---------- 指令块 ----------
        if st.startswith("::: "):
            parts = st[4:].split()
            kind = parts[0] if parts else "note"
            rest = st[4:][len(kind):].strip()
            buf = []
            i += 1
            while i < len(lines) and lines[i].strip() != ":::":
                buf.append(lines[i])
                i += 1
            i += 1
            body = "\n".join(buf)

            if kind == "note":
                note_kind, title = "info", ""
                if rest:
                    toks = rest.split(None, 1)
                    if toks[0] in ("info", "ok", "tip", "warn"):
                        note_kind = toks[0]
                        title = toks[1] if len(toks) > 1 else ""
                if rest and not title:
                    title = rest
                note_html = _fragment(body)
                title_html = '<p class="note__title">%s</p>' % esc_text(title) if title else ""
                out.append('<aside class="note note--%s">%s%s</aside>'
                           % (note_kind, title_html, note_html))
                continue

            if kind == "checkpoint":
                items = []
                for ln in buf:
                    m = re.match(r"[-*] \[ \] (.*)", ln.strip())
                    if m:
                        items.append(m.group(1))
                lis = []
                for n, it in enumerate(items, 1):
                    ck_id = "%s:ck%d" % (key, n)
                    lis.append('<li><label><input type="checkbox" class="ck" data-ck="%s"> '
                               "<span>%s</span></label></li>" % (ck_id, inline(it)))
                title = rest or "做到这里，你应该看到"
                out.append('<aside class="checkpoint" data-cp="%s">'
                           '<p class="checkpoint__title">%s</p><ul>%s</ul></aside>'
                           % (esc(key), esc_text(title), "".join(lis)))
                continue

            if kind == "cols":
                # ::: cols → 双栏卡片容器（内容为 raw html）
                out.append('<div class="cols">%s</div>' % body)
                continue
            # 未知指令：原样输出
            out.append(body)
            continue

        # ---------- raw HTML 透传（到空行结束） ----------
        if st.startswith("<"):
            buf = [lines[i]]
            i += 1
            while i < len(lines) and lines[i].strip() != "":
                buf.append(lines[i])
                i += 1
            out.append("\n".join(buf))
            continue

        # ---------- 标题 ----------
        m = re.match(r"(#{2,4})\s+(.*)", st)
        if m:
            level = len(m.group(1))
            text = m.group(2).strip()
            slug = _slug(text, seen)
            if level <= 3:
                toc.append((level, slug, text))
            out.append('<h%d id="%s">%s</h%d>' % (level, slug, inline(text), level))
            if level == 2:
                sections.append({"id": slug, "title": text, "text": []})
            elif level == 3 and sections:
                sections[-1]["text"].append(text)
            i += 1
            continue

        # ---------- 表格（单元格里的竖线写 \| 转义） ----------
        if st.startswith("|") and i + 1 < len(lines) \
                and re.match(r"^\|[\s:\-|]+\|$", lines[i + 1].strip()):
            def cells_of(line):
                body = line.strip().strip("|").replace("\\|", "\x01")
                return [c.strip().replace("\x01", "|") for c in body.split("|")]
            header = cells_of(st)
            i += 2
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append(cells_of(lines[i]))
                i += 1
            ths = "".join("<th>%s</th>" % inline(c) for c in header)
            trs = ""
            for r in rows:
                tds = "".join("<td>%s</td>" % inline(c) for c in r)
                trs += "<tr>%s</tr>" % tds
            out.append('<div class="table-wrap"><table><thead><tr>%s</tr></thead>'
                       "<tbody>%s</tbody></table></div>" % (ths, trs))
            continue

        # ---------- 无序列表（- 或 * 项目符号） ----------
        if re.match(r"^[-*]\s+", st):
            items = []
            while i < len(lines) and re.match(r"^[-*]\s+", lines[i].strip()):
                items.append(re.sub(r"^[-*]\s+", "", lines[i].strip()))
                i += 1
            out.append("<ul>%s</ul>" % "".join("<li>%s</li>" % inline(x) for x in items))
            continue

        # ---------- 有序列表 ----------
        if re.match(r"^\d+[.、] ", st):
            items = []
            while i < len(lines) and re.match(r"^\d+[.、] ", lines[i].strip()):
                items.append(re.sub(r"^\d+[.、] ", "", lines[i].strip()))
                i += 1
            out.append("<ol>%s</ol>" % "".join("<li>%s</li>" % inline(x) for x in items))
            continue

        # ---------- 引用 ----------
        if st.startswith("> "):
            buf = []
            while i < len(lines) and lines[i].strip().startswith("> "):
                buf.append(lines[i].strip()[2:])
                i += 1
            out.append("<blockquote>%s</blockquote>" % _fragment("\n".join(buf)))
            continue

        # ---------- hr ----------
        if st == "---":
            out.append("<hr>")
            i += 1
            continue

        # ---------- 段落 ----------
        para = []
        while i < len(lines):
            st2 = lines[i].strip()
            if st2 == "" or st2.startswith(("#", "```", "|", "- ", "> ", "::: ", "<", "*")) \
                    or re.match(r"^\d+[.、] ", st2) or st2 == ":::" or st2 == "---":
                break
            para.append(st2)
            i += 1
        if para:
            out.append("<p>%s</p>" % inline(" ".join(para)))
        else:
            i += 1  # 该行不属于任何已知块（如非表格的 | 行）：跳过，避免原地打转

    return "\n".join(out), toc, sections


def _fragment(body: str) -> str:
    """note / blockquote 内的轻量渲染：段落 + 行内标记。"""
    out = []
    for ln in body.strip().split("\n"):
        if ln.strip():
            out.append("<p>%s</p>" % inline(ln.strip()))
    return "".join(out)
