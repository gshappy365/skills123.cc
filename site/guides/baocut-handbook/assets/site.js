/* BaoCut 新手教程 —— 站点交互：主题切换、窄屏目录抽屉、代码复制、右栏目录高亮。 */
(() => {
  "use strict";

  /* ---------- 主题：跟随系统，可手动覆盖并记住 ---------- */
  const KEY = "baocut-handbook-theme";
  const root = document.documentElement;
  const saved = localStorage.getItem(KEY);
  if (saved === "dark" || saved === "light") root.setAttribute("data-theme", saved);

  const btn = document.getElementById("site-theme");
  const syncIcon = () => {
    if (!btn) return;
    const dark =
      root.getAttribute("data-theme") === "dark" ||
      (!root.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
    btn.innerHTML = dark ? ICON_SUN : ICON_MOON;
    btn.setAttribute("aria-label", dark ? "切换到亮色" : "切换到暗色");
  };
  const ICON_SUN =
    '<i class="ui-icon" data-size="16"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg></i>';
  const ICON_MOON =
    '<i class="ui-icon" data-size="16"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></i>';
  syncIcon();
  btn?.addEventListener("click", () => {
    const dark =
      root.getAttribute("data-theme") === "dark" ||
      (!root.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
    if (dark) root.setAttribute("data-theme", "light");
    else root.setAttribute("data-theme", "dark");
    localStorage.setItem(KEY, root.getAttribute("data-theme"));
    syncIcon();
  });

  /* ---------- 窄屏目录抽屉 ---------- */
  const nav = document.getElementById("site-nav");
  const scrim = document.getElementById("site-nav-scrim");
  const menu = document.getElementById("site-menu");
  const toggle = (on) => {
    if (!nav) return;
    nav.toggleAttribute("data-open", on);
    scrim?.toggleAttribute("data-open", on);
    menu?.setAttribute("aria-expanded", String(on));
    if (on && matchMedia("(max-width: 820px)").matches) nav.scrollTop = 0;
  };
  menu?.addEventListener("click", () => toggle(!nav.hasAttribute("data-open")));
  scrim?.addEventListener("click", () => toggle(false));
  nav?.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.hasAttribute("data-open")) { e.preventDefault(); toggle(false); }
  });
  nav?.addEventListener("click", (e) => {
    if (e.target.closest?.("a") && nav.hasAttribute("data-open")) toggle(false);
  });

  /* ---------- 每个代码块一个复制按钮 ---------- */
  for (const pre of document.querySelectorAll(".xxd-prose pre, .tu-codewrap pre")) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tu-copy";
    b.textContent = "复制";
    b.addEventListener("click", async () => {
      const code = pre.querySelector("code")?.innerText ?? pre.innerText;
      try { await navigator.clipboard.writeText(code); b.textContent = "已复制"; }
      catch { b.textContent = "请手动选中"; }
      setTimeout(() => { b.textContent = "复制"; }, 1600);
    });
    pre.appendChild(b);
  }

  /* ---------- 命令面板（⌘K 搜索） ---------- */
  const palette = document.getElementById("site-palette");
  const searchBtn = document.getElementById("site-search");
  const list = document.getElementById("site-palette-list");
  const input = document.getElementById("site-palette-input");
  let items = [];
  try { items = JSON.parse(document.getElementById("site-search-index").textContent); } catch {}
  let sel = 0;

  const renderList = () => {
    if (!list) return;
    const q = (input.value || "").trim().toLowerCase();
    const hit = q
      ? items.filter((it) => (it.label + it.hint + (it.keywords || "")).toLowerCase().includes(q))
      : items;
    sel = Math.min(sel, Math.max(0, hit.length - 1));
    list.innerHTML = hit.length
      ? hit
          .map((it, i) =>
            `<li data-i="${i}"${i === sel ? " data-sel" : ""} data-href="${it.href}"><b>${it.label}</b><i>${it.hint}</i>${q && it.keywords ? `<span>${(it.keywords || "").slice(0, 60)}</span>` : ""}</li>`
          )
          .join("")
      : `<li class="site-palette__empty">没找到，换个词试试</li>`;
  };
  const open = () => {
    if (!palette) return;
    palette.hidden = false;
    input.value = "";
    sel = 0;
    renderList();
    input.focus();
  };
  const close = () => { if (palette) palette.hidden = true; };
  const go = () => {
    const row = list?.querySelector("li[data-sel]") || list?.querySelector("li[data-href]");
    if (row?.dataset.href) location.href = row.dataset.href;
  };
  searchBtn?.addEventListener("click", open);
  input?.addEventListener("input", () => { sel = 0; renderList(); });
  input?.addEventListener("keydown", (e) => {
    const rows = list?.querySelectorAll("li[data-href]") ?? [];
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(sel + 1, rows.length - 1); renderList(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(sel - 1, 0); renderList(); }
    else if (e.key === "Enter") { e.preventDefault(); go(); }
  });
  list?.addEventListener("click", (e) => {
    const li = e.target.closest("li[data-href]");
    if (li) location.href = li.dataset.href;
  });
  palette?.addEventListener("click", (e) => { if (e.target === palette) close(); });
  addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); palette?.hidden ? open() : close(); }
    else if (e.key === "Escape" && palette && !palette.hidden) close();
  });

  /* ---------- 右栏目录：滚动到哪节就点亮哪节 ---------- */
  const spy = document.querySelector(".xxd-toc[data-spy]");
  if (spy) {
    const links = [...spy.querySelectorAll('a[href^="#"]')];
    const targets = links
      .map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))))
      .filter(Boolean);
    if (targets.length && "IntersectionObserver" in window) {
      const current = () => {
        let active = targets[0];
        for (const t of targets) if (t.getBoundingClientRect().top <= 120) active = t;
        for (const a of links) a.classList.toggle(
          "is-active", decodeURIComponent(a.hash.slice(1)) === active.id
        );
      };
      addEventListener("scroll", current, { passive: true });
      current();
    }
  }
})();
