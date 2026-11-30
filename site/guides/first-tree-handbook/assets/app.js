/* First-Tree 入门教程 — 交互：主题、搜索、目录高亮、复制、检查点、移动端抽屉 */
(function () {
  "use strict";
  var doc = document;
  var root = doc.documentElement;

  /* ---------- 主题 ---------- */
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function applyTheme(mode) {
    var t = mode === "system" ? (media && media.matches ? "dark" : "light") : mode;
    root.dataset.theme = t;
    try { localStorage.setItem("ft-theme", mode); } catch (e) {}
  }
  function getMode() {
    try { return localStorage.getItem("ft-theme") || "system"; } catch (e) { return "system"; }
  }
  if (media && media.addEventListener) {
    media.addEventListener("change", function () { if (getMode() === "system") applyTheme("system"); });
  }

  var themeBtn = doc.getElementById("themeBtn");
  var themePop = doc.getElementById("themePop");
  if (themeBtn && themePop) {
    function syncPop() {
      var mode = getMode();
      [].forEach.call(themePop.querySelectorAll(".pop__item"), function (b) {
        b.classList.toggle("is-on", b.dataset.mode === mode);
      });
    }
    themeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = themePop.hidden;
      themePop.hidden = !open;
      themeBtn.setAttribute("aria-expanded", String(open));
      if (open) syncPop();
    });
    doc.addEventListener("click", function (e) {
      if (!themePop.hidden && !themePop.contains(e.target) && e.target !== themeBtn) {
        themePop.hidden = true;
        themeBtn.setAttribute("aria-expanded", "false");
      }
    });
    [].forEach.call(themePop.querySelectorAll(".pop__item"), function (b) {
      b.addEventListener("click", function () {
        applyTheme(b.dataset.mode);
        themePop.hidden = true;
        themeBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- 移动端抽屉 ---------- */
  var menuBtn = doc.getElementById("menuBtn");
  var nav = doc.getElementById("nav");
  var scrim = doc.getElementById("scrim");
  function drawer(open) {
    if (!nav) return;
    nav.dataset.open = open ? "1" : "";
    if (scrim) scrim.hidden = !open;
    if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { drawer(!nav.dataset.open); });
  if (scrim) scrim.addEventListener("click", function () { drawer(false); });
  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav && nav.dataset.open) drawer(false);
  });

  /* ---------- 复制按钮 ---------- */
  [].forEach.call(doc.querySelectorAll("[data-copy]"), function (btn) {
    btn.addEventListener("click", function () {
      var fig = btn.closest(".code");
      var code = fig && fig.querySelector("code");
      if (!code) return;
      var text = code.textContent;
      function done(ok) {
        btn.textContent = ok ? "已复制" : "复制失败";
        btn.classList.add("is-done");
        setTimeout(function () {
          btn.textContent = "复制";
          btn.classList.remove("is-done");
        }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        var ta = doc.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        doc.body.appendChild(ta);
        ta.select();
        try { doc.execCommand("copy"); done(true); } catch (e) { done(false); }
        doc.body.removeChild(ta);
      }
    });
  });

  /* ---------- 检查点（localStorage） ---------- */
  try {
    [].forEach.call(doc.querySelectorAll(".ck"), function (ck) {
      var key = "ft-ck:" + ck.dataset.ck;
      if (localStorage.getItem(key) === "1") ck.checked = true;
      ck.addEventListener("change", function () {
        if (ck.checked) localStorage.setItem(key, "1");
        else localStorage.removeItem(key);
      });
    });
  } catch (e) {}

  /* ---------- 目录高亮（scroll-spy） ---------- */
  var tocLinks = [].slice.call(doc.querySelectorAll(".toc a[href^='#']"));
  if (tocLinks.length && "IntersectionObserver" in window) {
    var heads = tocLinks
      .map(function (a) { return doc.getElementById(a.getAttribute("href").slice(1)); })
      .filter(Boolean);
    var current = null;
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) current = en.target;
        });
        if (!current) return;
        tocLinks.forEach(function (a) {
          a.classList.toggle("is-cur", a.getAttribute("href") === "#" + current.id);
        });
      },
      { rootMargin: "-70px 0px -66% 0px", threshold: 0 }
    );
    heads.forEach(function (h) { io.observe(h); });
  }

  /* ---------- 搜索 ---------- */
  var dlg = doc.getElementById("searchDlg");
  var searchBtn = doc.getElementById("searchBtn");
  var input = doc.getElementById("searchInput");
  var results = doc.getElementById("searchResults");
  var DATA = window.__SEARCH__ || [];

  function norm(s) {
    return (s || "").toLowerCase().replace(/\s+/g, " ");
  }
  function search(q) {
    q = norm(q).trim();
    if (!q) return [];
    var terms = q.split(" ");
    var scored = [];
    for (var i = 0; i < DATA.length; i++) {
      var it = DATA[i];
      var hay = norm(it.t + " " + (it.s || "") + " " + it.x);
      var score = 0;
      var ok = true;
      for (var j = 0; j < terms.length; j++) {
        var t = terms[j];
        var inTitle = norm(it.t).indexOf(t) > -1;
        var inSec = norm(it.s || "").indexOf(t) > -1;
        var inBody = hay.indexOf(t) > -1;
        if (!inBody) { ok = false; break; }
        score += inTitle ? 6 : inSec ? 4 : 1;
      }
      if (ok && score > 0) {
        scored.push({ it: it, score: score });
      }
    }
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, 12).map(function (x) { return x.it; });
  }
  function renderResults(list) {
    if (!list.length) {
      results.innerHTML = '<p class="sr-empty">没有找到。换个更短的词试试，比如「Context Tree」「daemon」「登录」。</p>';
      return;
    }
    results.innerHTML = list
      .map(function (it) {
        var sec = it.s ? '<span class="sr-item__s">' + esc(it.s) + "</span>" : "";
        return (
          '<a class="sr-item" href="' + it.u + '"><span class="sr-item__t">' +
          esc(it.t) + sec + '</span><span class="sr-item__x">' + esc(it.x.slice(0, 120)) +
          "</span></a>"
        );
      })
      .join("");
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function openDlg() {
    if (!dlg) return;
    dlg.hidden = false;
    input.value = "";
    renderResults([]);
    setTimeout(function () { input.focus(); }, 30);
  }
  function closeDlg() {
    if (dlg) dlg.hidden = true;
  }
  if (searchBtn) searchBtn.addEventListener("click", openDlg);
  doc.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      if (dlg && !dlg.hidden) closeDlg();
      else openDlg();
    } else if (e.key === "Escape") {
      closeDlg();
    }
  });
  if (dlg) {
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) closeDlg();
    });
  }
  if (input) {
    input.addEventListener("input", function () {
      renderResults(search(input.value));
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var first = results.querySelector(".sr-item");
        if (first) first.click();
      }
    });
  }
  // 搜索结果点击后关闭弹层
  if (results) {
    results.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest(".sr-item");
      if (a) closeDlg();
    });
  }
})();
