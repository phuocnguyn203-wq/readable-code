/**
 * nav.js
 * Renders the left sidebar navigation from SITE (toc-data.js), marks the
 * active page, and wires up prev/next links + the mobile drawer toggle.
 *
 * Expects each page to set `window.ROOT` ("./" for root pages, "../" for
 * pages inside /chapters/) and optionally `window.PAGE_ID` matching an id
 * in SITE.flat or SITE.extras.
 */
(function () {
  var ROOT = window.ROOT || "./";
  var PAGE_ID = window.PAGE_ID || null;

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        e.setAttribute(k, attrs[k]);
      });
    }
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function renderSidebar() {
    var mount = document.getElementById("sidebar");
    if (!mount) return;

    var frag = document.createDocumentFragment();

    // Home link
    var homeWrap = el("div", { class: "side-part" });
    var homeList = el("ul", { class: "side-list" });
    var homeLi = el("li");
    var homeA = el(
      "a",
      { class: "side-link" + (PAGE_ID === "home" ? " active" : ""), href: ROOT + "index.html" },
      '<span class="num">🏠</span><span>Home</span>'
    );
    homeLi.appendChild(homeA);
    homeList.appendChild(homeLi);
    homeWrap.appendChild(homeList);
    frag.appendChild(homeWrap);

    window.SITE.parts.forEach(function (part) {
      var partWrap = el("div", { class: "side-part" });
      partWrap.appendChild(el("div", { class: "side-part-title" }, part.title));
      var list = el("ul", { class: "side-list" });
      part.items.forEach(function (item) {
        var li = el("li");
        var a = el(
          "a",
          {
            class: "side-link" + (PAGE_ID === item.id ? " active" : ""),
            href: ROOT + item.href
          },
          '<span class="num">' + item.num + "</span><span>" + item.title + "</span>"
        );
        li.appendChild(a);
        list.appendChild(li);
      });
      partWrap.appendChild(list);
      frag.appendChild(partWrap);
    });

    var extraWrap = el("div", { class: "side-part side-extra" });
    extraWrap.appendChild(el("div", { class: "side-part-title" }, "Reference"));
    var extraList = el("ul", { class: "side-list" });
    window.SITE.extras.forEach(function (item) {
      var li = el("li");
      var a = el(
        "a",
        {
          class: "side-link" + (PAGE_ID === item.id ? " active" : ""),
          href: ROOT + item.href
        },
        '<span class="num">' + item.icon + "</span><span>" + item.title + "</span>"
      );
      li.appendChild(a);
      extraList.appendChild(li);
    });
    extraWrap.appendChild(extraList);
    frag.appendChild(extraWrap);

    mount.appendChild(frag);
  }

  function renderPrevNext() {
    var mount = document.getElementById("prevNext");
    if (!mount || !PAGE_ID) return;
    var flat = window.SITE.flat;
    var idx = -1;
    for (var i = 0; i < flat.length; i++) {
      if (flat[i].id === PAGE_ID) {
        idx = i;
        break;
      }
    }
    if (idx === -1) return;

    var prev = idx > 0 ? flat[idx - 1] : null;
    var next = idx < flat.length - 1 ? flat[idx + 1] : null;

    var html = "";
    if (prev) {
      html +=
        '<a class="prev" href="' +
        ROOT +
        prev.href +
        '"><span class="pn-label">← Previous</span><span class="pn-title">' +
        prev.title +
        "</span></a>";
    } else {
      html += "<span></span>";
    }
    if (next) {
      html +=
        '<a class="next" href="' +
        ROOT +
        next.href +
        '"><span class="pn-label">Next →</span><span class="pn-title">' +
        next.title +
        "</span></a>";
    } else {
      html +=
        '<a class="next" href="' +
        ROOT +
        'appendix.html' +
        '"><span class="pn-label">Wrap up</span><span class="pn-title">Further Reading →</span></a>';
    }
    mount.innerHTML = html;
  }

  function wireMobileToggle() {
    var btn = document.getElementById("sidebarToggle");
    var backdrop = document.getElementById("sidebarBackdrop");
    if (!btn) return;
    btn.addEventListener("click", function () {
      document.body.classList.toggle("sidebar-open");
    });
    if (backdrop) {
      backdrop.addEventListener("click", function () {
        document.body.classList.remove("sidebar-open");
      });
    }
    document.addEventListener("click", function (e) {
      if (
        document.body.classList.contains("sidebar-open") &&
        !e.target.closest(".sidebar") &&
        !e.target.closest("#sidebarToggle")
      ) {
        document.body.classList.remove("sidebar-open");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderSidebar();
    renderPrevNext();
    wireMobileToggle();
  });
})();
