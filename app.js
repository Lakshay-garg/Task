/* Minimal shared interactions: theme, sidebar, dropdowns, tabs, segments */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---- Theme (persisted in-memory only per session via variable) ---- */
  function setTheme(mode) {
    root.setAttribute("data-theme", mode);
    document.querySelectorAll("[data-theme-btn]").forEach(function (b) {
      b.classList.toggle(
        "is-active",
        b.getAttribute("data-theme-btn") === mode,
      );
    });
    try {
      window.__theme = mode;
    } catch (e) {}
  }

  document.addEventListener("click", function (e) {
    /* Theme buttons */
    var themeBtn = e.target.closest("[data-theme-btn]");
    if (themeBtn) {
      setTheme(themeBtn.getAttribute("data-theme-btn"));
    }

    /* Sidebar open */
    if (e.target.closest("[data-menu-open]")) {
      document.querySelector(".sidebar").classList.add("is-open");
      document.querySelector(".scrim").classList.add("is-open");
    }
    /* Sidebar close */
    if (
      e.target.closest("[data-menu-close]") ||
      e.target.classList.contains("scrim")
    ) {
      document.querySelector(".sidebar").classList.remove("is-open");
      document.querySelector(".scrim").classList.remove("is-open");
    }

    /* Kebab dropdowns */
    var kebab = e.target.closest("[data-kebab]");
    document.querySelectorAll(".menu.is-open").forEach(function (m) {
      if (!kebab || m !== kebab.parentElement.querySelector(".menu")) {
        m.classList.remove("is-open");
        var k = m.parentElement.querySelector(".kebab");
        if (k) k.classList.remove("is-open");
      }
    });
    if (kebab) {
      var menu = kebab.parentElement.querySelector(".menu");
      if (menu) {
        menu.classList.toggle("is-open");
        kebab.classList.toggle("is-open");
      }
    }

    /* Segmented / tab groups */
    var seg = e.target.closest(
      "[data-group] .segment__btn, [data-group] .tabs__tab",
    );
    if (seg) {
      var group = seg.closest("[data-group]");
      var cls = seg.classList.contains("tabs__tab")
        ? "tabs__tab"
        : "segment__btn";
      group.querySelectorAll("." + cls).forEach(function (b) {
        b.classList.remove("is-active");
      });
      seg.classList.add("is-active");
    }

    /* Import cards */
    var imp = e.target.closest(".import-card");
    if (imp) {
      document.querySelectorAll(".import-card").forEach(function (c) {
        c.classList.remove("is-selected");
      });
      imp.classList.add("is-selected");
    }

    /* Checkboxes */
    var cb = e.target.closest("[data-check]");
    if (cb) {
      cb.classList.toggle("is-checked");
    }
  });

  /* restore theme within session navigation */
  if (window.__theme) setTheme(window.__theme);
})();
