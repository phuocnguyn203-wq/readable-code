/**
 * app.js
 * Cross-cutting page behaviors: theme toggle, reading progress bar,
 * copy-to-clipboard on code blocks, the "On this page" mini table of
 * contents, and the topbar search box.
 */
(function () {
  var ROOT = window.ROOT || "./";
  var STORAGE_KEY = "arc-theme";

  /* ---------------- Theme ---------------- */
  function initTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {}
    var theme = saved || "dark";
    document.documentElement.setAttribute("data-theme", theme);
    updateThemeBtn(theme);

    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme");
        var next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        updateThemeBtn(next);
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (e) {}
      });
    }
  }

  function updateThemeBtn(theme) {
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    btn.textContent = theme === "dark" ? "☀️" : "🌙";
    btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    btn.title = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  }

  /* ---------------- Reading progress ---------------- */
  function initProgress() {
    var bar = document.getElementById("progressBar");
    if (!bar) return;
    var article = document.getElementById("content");
    function update() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      bar.style.width = pct + "%";
    }
    document.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------------- Copy buttons ---------------- */
  function initCopyButtons() {
    document.querySelectorAll(".code-block").forEach(function (block) {
      var btn = block.querySelector(".copy-btn");
      var codeEl = block.querySelector("pre code");
      if (!btn || !codeEl) return;
      btn.addEventListener("click", function () {
        var text = codeEl.textContent;
        var done = function () {
          var original = "Copy";
          btn.textContent = "Copied!";
          btn.classList.add("copied");
          setTimeout(function () {
            btn.textContent = original;
            btn.classList.remove("copied");
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, done);
        } else {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try {
            document.execCommand("copy");
          } catch (e) {}
          document.body.removeChild(ta);
          done();
        }
      });
    });
  }

  /* ---------------- On this page (right rail) ---------------- */
  function initOnThisPage() {
    var mount = document.getElementById("onThisPage");
    var article = document.getElementById("content");
    if (!mount || !article) return;

    var headings = article.querySelectorAll("h2[id], h3[id]");
    if (!headings.length) {
      mount.style.display = "none";
      return;
    }

    var list = document.createElement("ul");
    list.className = "otp-list";
    var links = [];
    headings.forEach(function (h) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent.replace(/\s*¶\s*$/, "");
      if (h.tagName === "H3") a.className = "lvl3";
      li.appendChild(a);
      list.appendChild(li);
      links.push({ id: h.id, a: a });
    });

    var title = document.createElement("div");
    title.className = "otp-title";
    title.textContent = "On this page";
    mount.appendChild(title);
    mount.appendChild(list);

    var byId = {};
    links.forEach(function (l) {
      byId[l.id] = l.a;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var a = byId[entry.target.id];
          if (!a) return;
          if (entry.isIntersecting) {
            links.forEach(function (l) {
              l.a.classList.remove("active");
            });
            a.classList.add("active");
          }
        });
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );
    headings.forEach(function (h) {
      observer.observe(h);
    });
  }

  /* ---------------- Anchor links on headings ---------------- */
  function initAnchorLinks() {
    var article = document.getElementById("content");
    if (!article) return;
    article.querySelectorAll("h2[id], h3[id]").forEach(function (h) {
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.className = "anchor-link";
      a.textContent = "#";
      a.setAttribute("aria-label", "Link to this section");
      h.appendChild(a);
    });
  }

  /* ---------------- Search ---------------- */
  function initSearch() {
    var input = document.getElementById("searchInput");
    var results = document.getElementById("searchResults");
    if (!input || !results || !window.SEARCH_INDEX) return;

    var index = window.SEARCH_INDEX;

    function render(items, query) {
      if (!items.length) {
        results.innerHTML = '<div class="search-empty">No results for “' + escapeHtml(query) + '”.</div>';
        results.classList.add("open");
        return;
      }
      var byChapter = {};
      var order = [];
      items.forEach(function (item) {
        if (!byChapter[item.chapter]) {
          byChapter[item.chapter] = [];
          order.push(item.chapter);
        }
        byChapter[item.chapter].push(item);
      });
      var html = "";
      order.slice(0, 6).forEach(function (chapter) {
        html += '<div class="sr-group-title">' + escapeHtml(chapter) + "</div>";
        byChapter[chapter].slice(0, 5).forEach(function (item) {
          html +=
            '<a href="' +
            ROOT +
            item.href +
            '"><span class="sr-title">' +
            highlightMatch(item.title, query) +
            '</span><span class="sr-meta">' +
            escapeHtml(item.kind) +
            "</span></a>";
        });
      });
      results.innerHTML = html;
      results.classList.add("open");
    }

    function highlightMatch(text, query) {
      var esc = escapeHtml(text);
      if (!query) return esc;
      var idx = esc.toLowerCase().indexOf(query.toLowerCase());
      if (idx === -1) return esc;
      return (
        esc.slice(0, idx) + "<mark>" + esc.slice(idx, idx + query.length) + "</mark>" + esc.slice(idx + query.length)
      );
    }

    function escapeHtml(s) {
      return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    function search(query) {
      query = query.trim();
      if (!query) {
        results.classList.remove("open");
        return;
      }
      var q = query.toLowerCase();
      var matches = index.filter(function (item) {
        return item.title.toLowerCase().indexOf(q) !== -1 || (item.text && item.text.toLowerCase().indexOf(q) !== -1);
      });
      render(matches.slice(0, 40), query);
    }

    input.addEventListener("input", function () {
      search(input.value);
    });
    input.addEventListener("focus", function () {
      if (input.value.trim()) search(input.value);
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var first = results.querySelector("a");
        if (first) {
          window.location.href = first.getAttribute("href");
        }
      } else if (e.key === "Escape") {
        results.classList.remove("open");
        input.blur();
      }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".search-wrap")) {
        results.classList.remove("open");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && document.activeElement !== input) {
        var tag = (document.activeElement && document.activeElement.tagName) || "";
        if (tag !== "INPUT" && tag !== "TEXTAREA") {
          e.preventDefault();
          input.focus();
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initProgress();
    initOnThisPage();
    initAnchorLinks();
    initCopyButtons();
    initSearch();
  });
})();
