/* =============================================================================
   main.js — rendering + interaction for the TRACLET portfolio.
   You should not need to edit this file to change content.
   All content lives in assets/data/content.js.
   ========================================================================== */
(function () {
  "use strict";

  var D = window.SITE_DATA || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------- helpers */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function chips(list) {
    return (list || []).map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("");
  }
  function emptyState(title, msg) {
    return '<div class="empty"><p class="empty__glyph">[ &nbsp;∅&nbsp; ]</p><strong>' +
      esc(title) + "</strong><p>" + esc(msg) + "</p></div>";
  }

  /* accent maps ------------------------------------------------------------ */
  var PROJECT_ACCENT = { Enterprise: "cyan", Automation: "lime", Personal: "violet" };
  var CERT_ACCENT = { SAP: "red", Cloud: "cyan", Security: "lime", Linux: "amber", Other: "violet" };

  /* interest icons — inline SVG, currentColor -------------------------------*/
  var ICONS = {
    terminal:
      '<svg viewBox="0 0 40 40" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" aria-hidden="true">' +
      '<path d="M20 3.5 33.5 8v11.5c0 8-5.6 14.2-13.5 17-7.9-2.8-13.5-9-13.5-17V8L20 3.5Z"/>' +
      '<path d="m15 17 3.4 3.4L15 23.8"/><path d="M21.5 24h4"/></svg>',
    cloud:
      '<svg viewBox="0 0 40 40" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" aria-hidden="true">' +
      '<path d="M11 24.5a5.5 5.5 0 0 1 .6-11 8.5 8.5 0 0 1 16.2 2.2 5.4 5.4 0 0 1-.8 8.8"/>' +
      '<path d="M20 22v6M20 28l-7 5M20 28l7 5"/>' +
      '<rect x="17.6" y="19.6" width="4.8" height="4.8"/><rect x="10.6" y="31.6" width="4.8" height="4.8"/><rect x="24.6" y="31.6" width="4.8" height="4.8"/></svg>',
    chip:
      '<svg viewBox="0 0 40 40" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" aria-hidden="true">' +
      '<rect x="11" y="11" width="18" height="18" rx="1.5"/><rect x="17" y="17" width="6" height="6"/>' +
      '<path d="M16 11V6M24 11V6M16 34v-5M24 34v-5M11 16H6M11 24H6M34 16h-5M34 24h-5"/></svg>',
    gamepad:
      '<svg viewBox="0 0 40 40" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" aria-hidden="true">' +
      '<path d="M14.5 12h11a8 8 0 0 1 7.7 5.9l2 7.5a4.3 4.3 0 0 1-7.6 3.6l-2.3-3H14.7l-2.3 3a4.3 4.3 0 0 1-7.6-3.6l2-7.5A8 8 0 0 1 14.5 12Z"/>' +
      '<path d="M12 18.5v4M10 20.5h4"/><circle cx="26.5" cy="19.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="29.5" cy="22.5" r="1.1" fill="currentColor" stroke="none"/></svg>'
  };
  var EXT_ICON =
    '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 3h7v7"/><path d="M13 3 4 12"/></svg>';

  /* =========================================================== data binding */
  function bindStatic() {
    var p = D.profile || {};
    var l = D.links || {};
    var map = {
      github: l.github, linkedin: l.linkedin, instagram: l.instagram,
      cloudSkillsBoost: l.cloudSkillsBoost, oldSite: l.oldSite
    };
    $$("[data-bind]").forEach(function (el) {
      var key = el.getAttribute("data-bind");
      if (map[key]) { el.setAttribute("href", map[key]); return; }
      if (key === "email") { el.textContent = p.email || ""; return; }
      if (key === "emailHref") { el.setAttribute("href", "mailto:" + (p.email || "")); return; }
      if (key === "location") { el.textContent = p.locationShort || p.location || ""; return; }
      if (key === "brandLower") { el.textContent = (p.brand || "").toLowerCase(); return; }
    });
    var ec = $("#emailCard"); if (ec && p.email) ec.setAttribute("href", "mailto:" + p.email);
    var photo = $("#heroPhoto");
    if (photo) {
      if (p.photo) photo.setAttribute("src", p.photo);
      photo.setAttribute("alt", p.photoAlt || (p.name ? "Portrait of " + p.name : "Portrait"));
    }
    var year = $("#portraitYear");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ================================================================== HERO  */
  function renderStats() {
    var strip = $("#statStrip");
    var stats = (D.profile && D.profile.stats) || [];
    if (!strip) return;
    strip.innerHTML = stats.map(function (s) {
      return '<div><dt data-count="' + esc(s.value) + '" data-suffix="' + esc(s.suffix || "") + '">0' +
        esc(s.suffix || "") + "</dt><dd>" + esc(s.label) + "</dd>" +
        (s.note ? '<p class="statstrip__note">' + esc(s.note) + "</p>" : "") + "</div>";
    }).join("");
  }

  function renderFacts() {
    var grid = $("#factsGrid");
    if (!grid) return;
    var p = D.profile || {};
    var rows = [
      ["Location", p.locationShort || p.location],
      ["Degree", p.degree],
      ["Current role", p.currentRole],
      ["Focus", p.focus],
      ["Now", p.now],
      ["Off-hours", p.offHours]
    ];
    grid.innerHTML = rows.filter(function (r) { return r[1]; }).map(function (r) {
      return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
    }).join("");
  }

  function rotator() {
    var wordEl = $("#rotatorWord");
    var words = (D.profile && D.profile.rotatingWords) || [];
    if (!wordEl || !words.length) return;
    if (reduceMotion) { wordEl.textContent = words.join(" · "); return; }
    var wi = 0, ci = 0, deleting = false;
    function tick() {
      var word = words[wi];
      ci += deleting ? -1 : 1;
      wordEl.textContent = word.slice(0, ci);
      var delay = deleting ? 34 : 68;
      if (!deleting && ci === word.length) { deleting = true; delay = 1500; }
      else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 320; }
      setTimeout(tick, delay);
    }
    setTimeout(tick, 500);
  }

  /* ========================================================== SIGNAL STRIP  */
  function renderSignal() {
    var track = $("#signalTrack");
    var label = $("#signalLabel");
    var items = (D.profile && D.profile.ticker) || [];
    if (!track || !items.length) return;
    if (label) label.textContent = items.join(", ");
    var group = items.map(function (t) {
      return '<span class="signal__item">' + esc(t) + '</span><span class="signal__sep" aria-hidden="true">//</span>';
    }).join("");
    track.innerHTML =
      '<div class="signal__group">' + group + "</div>" +
      '<div class="signal__group">' + group + "</div>";
  }

  /* ============================================================ EXPERIENCE  */
  function renderExperience() {
    var host = $("#timeline");
    if (!host) return;
    var list = D.experience || [];
    if (!list.length) { host.innerHTML = emptyState("No roles listed yet", "Add entries to the experience list in assets/data/content.js."); return; }
    host.innerHTML = list.map(function (job) {
      var featured = !!job.featured;
      return '<li class="tl-item reveal' + (featured ? " tl-item--featured" : "") + '">' +
        '<article class="tl-card">' +
          '<div class="tl-meta">' +
            '<span class="tl-period">' + esc(job.period) + "</span>" +
            (job.location ? '<span class="tl-loc">' + esc(job.location) + "</span>" : "") +
            (/present/i.test(job.period || "") ? '<span class="tl-badge">Current</span>' : "") +
          "</div>" +
          '<h3 class="tl-role">' + esc(job.role) + "</h3>" +
          '<p class="tl-company"><b>' + esc(job.company) + "</b></p>" +
          '<ul class="tl-bullets">' + (job.bullets || []).map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" +
          ((job.tech || []).length ? '<div class="tl-tech">' + chips(job.tech) + "</div>" : "") +
        "</article></li>";
    }).join("");
  }

  /* ================================================================ SKILLS  */
  function renderSkills() {
    var host = $("#skillsGrid");
    if (!host) return;
    var list = D.skills || [];
    if (!list.length) { host.innerHTML = emptyState("No skills listed yet", "Add clusters to the skills list in assets/data/content.js."); return; }
    host.innerHTML = list.map(function (c, i) {
      return '<article class="card skill-card reveal" data-accent="' + esc(c.accent || "lime") + '">' +
        '<div class="skill-card__head"><h3>' + esc(c.cluster) + "</h3>" +
        '<span class="skill-card__idx">' + String(i + 1).padStart(2, "0") + " / " + String(list.length).padStart(2, "0") + "</span></div>" +
        '<div class="skill-card__tags">' + chips(c.items) + "</div></article>";
    }).join("");
  }

  /* ============================================================= INTERESTS  */
  function renderInterests() {
    var host = $("#interestsGrid");
    if (!host) return;
    var list = D.interests || [];
    if (!list.length) { host.innerHTML = emptyState("No interests listed yet", "Add entries to the interests list in assets/data/content.js."); return; }
    host.innerHTML = list.map(function (it, i) {
      return '<article class="interest reveal" data-accent="' + esc(it.accent || "lime") + '">' +
        '<div class="interest__top"><span class="interest__icon">' + (ICONS[it.icon] || ICONS.terminal) + "</span>" +
        '<span class="interest__idx">0' + (i + 1) + "</span></div>" +
        "<h3>" + esc(it.title) + "</h3>" +
        '<span class="interest__rule" aria-hidden="true"></span>' +
        '<p class="interest__blurb">' + esc(it.blurb) + "</p>" +
        '<ul class="interest__points">' + (it.points || []).map(function (pt) { return "<li>" + esc(pt) + "</li>"; }).join("") + "</ul>" +
        "</article>";
    }).join("");
  }

  /* =============================================================== BENCH    */
  function renderBench() {
    var host = $("#benchList");
    if (!host) return;
    var list = D.bench || [];
    if (!list.length) { host.innerHTML = emptyState("Nothing on the bench", "Add entries to the bench list in assets/data/content.js."); return; }
    host.innerHTML = list.map(function (b) {
      return '<article class="bench__item reveal" data-accent="' + esc(b.accent || "lime") + '">' +
        '<div class="bench__meta"><span class="bench__period">' + esc(b.period) + "</span>" +
        '<span class="bench__tag">' + esc(b.tag) + "</span></div>" +
        "<h3>" + esc(b.title) + "</h3>" +
        "<p>" + esc(b.detail) + "</p></article>";
    }).join("");
  }

  /* ============================================================== PROJECTS  */
  function schematic(list) {
    if (!list || !list.length) return "";
    var nodes = list.map(function (n, i) {
      return '<span class="schematic__node">' + esc(n) + "</span>" +
        (i < list.length - 1 ? '<span class="schematic__arrow" aria-hidden="true">→</span>' : "");
    }).join("");
    return '<div class="schematic" role="img" aria-label="Flow: ' + esc(list.join(" to ")) + '">' + nodes + "</div>";
  }
  function caseStudy(cs) {
    if (!cs) return "";
    var rows = [["Problem", cs.problem], ["Move", cs.action], ["Result", cs.result]].filter(function (r) { return r[1]; });
    if (!rows.length) return "";
    return '<details class="project__case"><summary>Read the trace</summary><dl class="project__casegrid">' +
      rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") +
      "</dl></details>";
  }
  function projectCard(pr) {
    var accent = PROJECT_ACCENT[pr.category] || "lime";
    return '<article class="card project reveal" data-accent="' + accent + '" data-category="' + esc(pr.category) + '">' +
      '<div class="project__top"><span class="project__dot" aria-hidden="true"></span>' +
      '<span class="project__cat">' + esc(pr.category) + "</span></div>" +
      "<h3>" + esc(pr.title) + "</h3>" +
      '<p class="project__org">' + esc(pr.org) + (pr.year ? " · " + esc(pr.year) : "") + "</p>" +
      schematic(pr.schematic) +
      '<p class="project__desc">' + esc(pr.description) + "</p>" +
      caseStudy(pr.caseStudy) +
      '<div class="project__foot">' +
        ((pr.tags || []).length ? '<div class="project__tags">' + chips(pr.tags) + "</div>" : "") +
        (pr.link ? '<a class="project__link" href="' + esc(pr.link) + '" target="_blank" rel="noopener">View project ' + EXT_ICON +
          '<span class="sr-only"> — ' + esc(pr.title) + " (opens in a new tab)</span></a>" : "") +
      "</div></article>";
  }

  /* =========================================================== CERTS ====== */
  function certCard(c) {
    var accent = CERT_ACCENT[c.category] || "violet";
    var inner =
      '<span class="cert__cat">' + esc(c.category) + "</span>" +
      "<h3>" + esc(c.name) + "</h3>" +
      '<p class="cert__issuer"><span>Issued by</span> ' + esc(c.issuer) + "</p>";
    if (c.link) {
      return '<a class="card cert reveal" data-accent="' + accent + '" data-category="' + esc(c.category) +
        '" href="' + esc(c.link) + '" target="_blank" rel="noopener">' + inner + "</a>";
    }
    return '<article class="card cert reveal" data-accent="' + accent + '" data-category="' + esc(c.category) + '">' + inner + "</article>";
  }

  /* generic filter wiring -------------------------------------------------- */
  function buildFilterable(opts) {
    var grid = $(opts.grid), bar = $(opts.filters);
    if (!grid || !bar) return;
    var data = opts.data || [];
    if (!data.length) { grid.innerHTML = emptyState(opts.emptyTitle, opts.emptyMsg); bar.remove(); return; }

    var cats = ["All"];
    opts.categories.forEach(function (c) {
      if (data.some(function (d) { return d.category === c; })) cats.push(c);
    });

    bar.innerHTML = cats.map(function (c, i) {
      var n = c === "All" ? data.length : data.filter(function (d) { return d.category === c; }).length;
      return '<button class="filter" type="button" data-filter="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' +
        esc(c) + '<span class="filter__count">' + n + "</span></button>";
    }).join("");

    function paint(cat) {
      var items = cat === "All" ? data : data.filter(function (d) { return d.category === cat; });
      grid.innerHTML = items.length
        ? items.map(opts.render).join("")
        : emptyState("Nothing here yet", "No entries in the “" + cat + "” category.");
      revealScan(grid);
      spotlightScan(grid);
    }

    bar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter");
      if (!btn) return;
      $$(".filter", bar).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      paint(btn.getAttribute("data-filter"));
    });

    paint("All");
  }

  /* ============================================================= EDUCATION  */
  function renderEducation() {
    var host = $("#eduList");
    if (!host) return;
    var list = D.education || [];
    if (!list.length) { host.innerHTML = emptyState("No education listed yet", "Add entries to the education list in assets/data/content.js."); return; }
    host.innerHTML = list.map(function (e) {
      return '<article class="card edu reveal">' +
        '<p class="edu__period">' + esc(e.period) + "</p>" +
        "<div><h3>" + esc(e.institution) + "</h3>" +
        '<p class="edu__qual">' + esc(e.qualification) + "</p>" +
        ((e.highlights || []).length ? '<div class="edu__hl">' + chips(e.highlights) + "</div>" : "") +
        "</div>" +
        (e.result ? '<p class="edu__result">' + esc(e.result) + "</p>" : "<span></span>") +
        "</article>";
    }).join("");
  }

  /* =================================================================== UI   */
  /* theme ----------------------------------------------------------------- */
  function initTheme() {
    var root = document.documentElement;
    var btn = $("#themeToggle");
    var stored = null;
    try {
      var m = document.cookie.match(/(?:^|;\s*)traclet-theme=(light|dark)/);
      stored = m ? m[1] : null;
    } catch (err) { /* blocked: ignore */ }
    var theme = stored === "light" || stored === "dark" ? stored : "dark";
    apply(theme);
    if (btn) btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      if (document.startViewTransition && !reduceMotion) {
        document.startViewTransition(function () { apply(next); });
      } else {
        apply(next);
      }
    });
    function apply(next) {
      root.setAttribute("data-theme", next);
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", next === "light" ? "#f4f4f1" : "#08090B");
      if (btn) {
        btn.setAttribute("aria-pressed", String(next === "light"));
        btn.setAttribute("aria-label", next === "light" ? "Switch to dark theme" : "Switch to light theme");
      }
      try {
        document.cookie = "traclet-theme=" + next + ";path=/;max-age=31536000;samesite=lax";
      } catch (err) { /* blocked: ignore */ }
    }
  }

  /* reveal ---------------------------------------------------------------- */
  var revealObserver = null;
  function initReveal() {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var sibs = Array.prototype.slice.call(el.parentElement ? el.parentElement.children : []);
        var idx = Math.max(0, sibs.indexOf(el));
        el.style.transitionDelay = Math.min(idx, 6) * 70 + "ms";
        el.classList.add("is-in");
        revealObserver.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    revealScan(document);
  }
  function revealScan(root) {
    var els = $$(".reveal:not(.is-in)", root);
    if (!revealObserver) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    els.forEach(function (el) { revealObserver.observe(el); });
  }

  /* counters -------------------------------------------------------------- */
  function initCounters() {
    var els = $$("[data-count]");
    if (!els.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.textContent = el.getAttribute("data-count") + el.getAttribute("data-suffix"); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        obs.unobserve(el);
        var target = parseFloat(el.getAttribute("data-count")) || 0;
        var suffix = el.getAttribute("data-suffix") || "";
        var start = performance.now(), dur = 1100;
        (function step(now) {
          var t = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (t < 1) requestAnimationFrame(step);
        })(start);
      });
    }, { threshold: 0.5 });
    els.forEach(function (el) { obs.observe(el); });
  }

  /* nav: scroll-spy, header state, progress ------------------------------- */
  function initNav() {
    var header = $("#siteHeader");
    var progress = $("#headerProgress");
    var links = $$('.nav__list a[href^="#"]');
    var sections = links
      .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
      .filter(Boolean);

    function onScroll() {
      var y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 8);
      if (progress) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";
      }
      var mid = y + window.innerHeight * 0.32;
      var current = null;
      sections.forEach(function (s) { if (s.offsetTop <= mid) current = s; });
      // bottom of page always highlights the last nav target
      if (y + window.innerHeight >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
      links.forEach(function (a) {
        a.classList.toggle("is-active", !!current && a.getAttribute("href") === "#" + current.id);
      });
      var tl = $("#timeline");
      if (tl) {
        var r = tl.getBoundingClientRect();
        var vh = window.innerHeight || 1;
        var p = (vh * 0.82 - r.top) / (r.height + vh * 0.35);
        tl.style.setProperty("--tl-progress", Math.max(0, Math.min(1, p)).toFixed(3));
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  /* spotlight / tilt / clock ---------------------------------------------- */
  function spotlightScan(root) {
    $$(".card, .interest, .bench__item, .tl-card, .cform, .contact-card", root).forEach(function (el) {
      el.classList.add("spotlight");
    });
  }
  function initSpotlight() {
    var canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
    if (reduceMotion || !canHover) return;
    spotlightScan(document);
    document.addEventListener("pointermove", function (e) {
      var el = e.target && e.target.closest ? e.target.closest(".spotlight") : null;
      if (!el) return;
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
      el.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
    }, { passive: true });
  }

  function initTilt() {
    var hero = $(".hero__inner");
    var frame = $(".portrait__frame");
    var glow = $(".hero__glow");
    if (!hero || reduceMotion) return;
    if (!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches)) return;
    var raf = 0, last = null;
    function apply() {
      raf = 0;
      if (!last) return;
      var r = hero.getBoundingClientRect();
      var nx = (last.clientX - r.left) / r.width - 0.5;
      var ny = (last.clientY - r.top) / r.height - 0.5;
      if (frame) {
        frame.style.transform = "perspective(900px) rotateY(" + (nx * 5).toFixed(2) +
          "deg) rotateX(" + (-ny * 5).toFixed(2) + "deg)";
      }
      if (glow) {
        glow.style.transform = "translateX(-58%) translate(" + (nx * 26).toFixed(1) +
          "px," + (ny * 18).toFixed(1) + "px)";
      }
    }
    hero.addEventListener("pointermove", function (e) {
      last = e;
      if (frame) frame.classList.add("is-tilting");
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    hero.addEventListener("pointerleave", function () {
      last = null;
      if (frame) { frame.classList.remove("is-tilting"); frame.style.transform = ""; }
      if (glow) glow.style.transform = "";
    });
  }

  function initClock() {
    var el = $("#localTime");
    var yr = $("#footerYear");
    if (yr) yr.textContent = String(new Date().getFullYear());
    if (!el) return;
    function tick() {
      try {
        var t = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false
        }).format(new Date());
        el.textContent = "· " + t + " IST";
      } catch (err) { el.textContent = ""; }
    }
    tick();
    setInterval(tick, 30000);
  }

  /* smooth anchor scroll (respects reduced motion) ------------------------ */
  function initAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href").slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      closeDrawer();
      var headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) || 68;
      var top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
      window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
      if (history.replaceState) history.replaceState(null, "", "#" + id);
    });
  }

  /* drawer ---------------------------------------------------------------- */
  var lastFocused = null;
  function openDrawer() {
    var d = $("#mobileDrawer"), t = $("#navToggle");
    if (!d) return;
    lastFocused = document.activeElement;
    d.hidden = false;
    document.body.style.overflow = "hidden";
    if (t) t.setAttribute("aria-expanded", "true");
    var first = d.querySelector("a, button");
    if (first) first.focus();
  }
  function closeDrawer() {
    var d = $("#mobileDrawer"), t = $("#navToggle");
    if (!d || d.hidden) return;
    d.hidden = true;
    document.body.style.overflow = "";
    if (t) t.setAttribute("aria-expanded", "false");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  function initDrawer() {
    var t = $("#navToggle"), d = $("#mobileDrawer");
    if (t) t.addEventListener("click", openDrawer);
    if (d) d.addEventListener("click", function (e) { if (e.target.closest("[data-drawer-close]")) closeDrawer(); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      closeDrawer();
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 1100) closeDrawer(); });
  }

  /* contact form → mailto ------------------------------------------------- */
  function initForm() {
    var form = $("#contactForm");
    if (!form) return;
    var status = $("#formStatus");
    var to = (D.profile && D.profile.email) || "";

    function setErr(input, msg) {
      var field = input.closest(".field");
      var err = field ? field.querySelector(".field__err") : null;
      if (field) field.classList.toggle("is-invalid", !!msg);
      if (err) err.textContent = msg || "";
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      return !msg;
    }
    function validate(input) {
      var v = input.value.trim();
      if (!v) return setErr(input, "This field is required.");
      if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return setErr(input, "Enter a valid email address.");
      if (input.id === "cf-message" && v.length < 10) return setErr(input, "A little more detail, please (10+ characters).");
      return setErr(input, "");
    }

    $$("input, textarea", form).forEach(function (input) {
      input.addEventListener("blur", function () { validate(input); });
      input.addEventListener("input", function () {
        if (input.closest(".field").classList.contains("is-invalid")) validate(input);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var inputs = $$("input, textarea", form);
      var ok = inputs.map(validate).every(Boolean);
      if (!ok) {
        if (status) status.textContent = "Please fix the highlighted fields.";
        var bad = form.querySelector(".field.is-invalid input, .field.is-invalid textarea");
        if (bad) bad.focus();
        return;
      }
      var name = $("#cf-name").value.trim();
      var email = $("#cf-email").value.trim();
      var subject = $("#cf-subject").value.trim();
      var message = $("#cf-message").value.trim();
      var body = message + "\n\n—\n" + name + "\n" + email;
      window.location.href = "mailto:" + to +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      if (status) status.textContent = "Opening your mail client… if nothing happens, email " + to + " directly.";
    });
  }

  /* ============================================================ TRACE LAB   */
  function initTrace() {
    var data = D.trace || {};
    var hops = data.hops || [];
    var failures = data.failures || [];
    var flow = $("#traceFlow");
    if (!flow || !hops.length) return;
    var runBtn = $("#traceRun"), breakBtn = $("#traceBreak");
    var logEl = $("#traceLog"), detail = $("#traceDetail");
    var packetEl = null;
    var timers = [];
    var busy = false;
    var activeFailure = null;
    var failureIndex = 0;
    var currentIdx = -1;
    var stepDelay = reduceMotion ? 60 : 460;

    flow.innerHTML = hops.map(function (h, i) {
      return '<div class="trace__hop" role="listitem" data-hop="' + esc(h.id) + '">' +
        '<button class="trace__node" type="button" data-hop-index="' + i + '" aria-label="Inspect hop ' + (i + 1) + ": " + esc(h.label) + '">' +
          '<span class="trace__node-head"><span class="trace__dot" aria-hidden="true"></span>' +
          '<span class="trace__label">' + esc(h.label) + "</span>" +
          '<span class="trace__idx">' + String(i + 1).padStart(2, "0") + "</span></span>" +
          '<span class="trace__sub">' + esc(h.role || "") + "</span>" +
        "</button></div>";
    }).join("") + '<span class="trace__packet" id="tracePacket" aria-hidden="true"></span>';
    packetEl = $("#tracePacket", flow);

    function fmt(sec) { return "t+" + sec.toFixed(1); }
    function hopNodes() { return $$(".trace__hop", flow); }
    function hopIndex(id) {
      for (var i = 0; i < hops.length; i++) if (hops[i].id === id) return i;
      return 0;
    }
    function clearTimers() {
      timers.forEach(function (t) { clearTimeout(t); });
      timers = [];
    }
    function setBusy(b) {
      busy = b;
      if (runBtn) runBtn.disabled = b;
      if (breakBtn) breakBtn.disabled = b;
      flow.setAttribute("aria-busy", String(b));
    }
    function clearLog() { if (logEl) logEl.innerHTML = ""; }
    function logLine(text, kind, stamp) {
      if (!logEl) return;
      var row = document.createElement("div");
      row.className = "trace__line" + (kind ? " trace__line--" + kind : "");
      var tm = document.createElement("span");
      tm.className = "trace__line-time";
      tm.textContent = stamp || "";
      var tx = document.createElement("span");
      tx.className = "trace__line-text";
      tx.textContent = text;
      row.appendChild(tm);
      row.appendChild(tx);
      logEl.appendChild(row);
    }
    function clearFlow() {
      hopNodes().forEach(function (el) { el.classList.remove("is-active", "is-ok", "is-fail", "is-selected"); });
      flow.classList.remove("is-live", "is-failed");
      currentIdx = -1;
    }
    function markHop(index, mode) {
      hopNodes().forEach(function (el, idx) {
        el.classList.remove("is-active", "is-fail");
        if (idx < index) {
          el.classList.add("is-ok");
        } else {
          if (idx > index) el.classList.remove("is-ok");
          if (idx === index) {
            if (mode === "fail") el.classList.add("is-fail");
            else if (mode === "ok") el.classList.add("is-ok");
            else el.classList.add("is-active");
          }
        }
      });
    }
    function positionPacket(i) {
      currentIdx = i;
      if (!packetEl) return;
      var el = hopNodes()[i];
      if (!el) return;
      var dot = el.querySelector(".trace__dot") || el;
      var r = dot.getBoundingClientRect();
      var fr = flow.getBoundingClientRect();
      packetEl.style.left = (r.left - fr.left + r.width / 2) + "px";
      packetEl.style.top = (r.top - fr.top + r.height / 2) + "px";
    }
    function renderHopDetail(i) {
      var h = hops[i];
      if (!h || !detail) return;
      detail.classList.remove("is-fail");
      detail.innerHTML =
        '<p class="mono-label">Hop ' + String(i + 1).padStart(2, "0") + (h.role ? " · " + esc(h.role) : "") + "</p>" +
        "<strong>" + esc(h.label) + "</strong>" +
        '<p class="trace__detail-text">' + esc(h.note || "") + "</p>";
    }
    function renderFailDetail(f) {
      var h = hops[hopIndex(f.hop)] || {};
      if (!detail) return;
      detail.classList.add("is-fail");
      detail.innerHTML =
        '<p class="mono-label">Failure · ' + esc(f.code) + "</p>" +
        "<strong>" + esc(h.label || f.hop) + " blocked</strong>" +
        '<p class="trace__detail-text">' + esc(f.message) + "</p>" +
        '<p class="trace__detail-text trace__fix"><span class="mono-label">Fix</span> ' + esc(f.fix) + "</p>";
    }
    function selectHop(i) {
      hopNodes().forEach(function (el, idx) { el.classList.toggle("is-selected", idx === i); });
    }

    flow.addEventListener("click", function (e) {
      var btn = e.target.closest(".trace__node");
      if (!btn) return;
      var i = parseInt(btn.getAttribute("data-hop-index"), 10);
      if (isNaN(i)) return;
      selectHop(i);
      renderHopDetail(i);
    });

    function runTrace(withFix) {
      if (busy) return;
      clearTimers();
      clearLog();
      clearFlow();
      activeFailure = null;
      if (detail) detail.classList.remove("is-fail");
      if (runBtn) runBtn.textContent = "Run trace";
      setBusy(true);
      flow.classList.add("is-live");
      if (withFix) logLine("Fix applied — replaying packet", "info", fmt(0.0));
      logLine("Packet queued: " + (data.packet || "INVOICE"), "info", fmt(withFix ? 0.2 : 0.0));
      hops.forEach(function (h, i) {
        timers.push(setTimeout(function () {
          markHop(i, "active");
          positionPacket(i);
          renderHopDetail(i);
          logLine(h.label + " — " + (h.ok || "Processing complete"), "ok", fmt(0.4 + i * 0.45));
        }, 180 + i * stepDelay));
      });
      timers.push(setTimeout(function () {
        markHop(hops.length - 1, "ok");
        positionPacket(hops.length - 1);
        logLine("Delivered — acknowledgement routed back into SAP ECC", "ok", fmt(0.5 + hops.length * 0.45));
        setBusy(false);
      }, 180 + hops.length * stepDelay));
    }

    function breakTrace() {
      if (busy || !failures.length) return;
      var f = failures[failureIndex % failures.length];
      failureIndex++;
      clearTimers();
      clearLog();
      clearFlow();
      activeFailure = f;
      if (detail) detail.classList.remove("is-fail");
      if (runBtn) runBtn.textContent = "Fix & retry";
      setBusy(true);
      flow.classList.add("is-live", "is-failed");
      logLine("Packet queued: " + (data.packet || "INVOICE"), "info", fmt(0.0));
      var failAt = hopIndex(f.hop);
      hops.forEach(function (h, i) {
        if (i > failAt) return;
        timers.push(setTimeout(function () {
          if (i === failAt) {
            markHop(i, "fail");
            positionPacket(i);
            flow.classList.add("is-failed");
            renderFailDetail(f);
            logLine(h.label + " — " + f.code + ": " + f.message, "fail", fmt(0.4 + i * 0.45));
            setBusy(false);
          } else {
            markHop(i, "active");
            positionPacket(i);
            renderHopDetail(i);
            logLine(h.label + " — " + (h.ok || "Processing complete"), "ok", fmt(0.4 + i * 0.45));
          }
        }, 180 + i * stepDelay));
      });
    }

    if (runBtn) runBtn.addEventListener("click", function () {
      if (busy) return;
      var hadFailure = !!activeFailure;
      runTrace(hadFailure);
    });
    if (breakBtn) breakBtn.addEventListener("click", breakTrace);
    window.addEventListener("resize", function () {
      if (currentIdx >= 0 && flow.classList.contains("is-live")) positionPacket(currentIdx);
    });

    logLine("Console ready · packet: " + (data.packet || "INVOICE"), "info", "00.0");
  }

  /* ========================================================= BADGE HUNT     */
  function initBadgeGame() {
    var certs = D.certifications || [];
    var body = $("#gameBody");
    if (!body || certs.length < 4) return;
    var roundEl = $("#gameRound"), scoreEl = $("#gameScore"), streakEl = $("#gameStreak");
    var resetBtn = $("#gameReset");
    var MAX_ROUNDS = 5;
    var state = { qs: [], idx: 0, score: 0, streak: 0, best: 0, answered: false };

    function shuffle(arr) {
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }
    function uniq(arr) {
      return arr.filter(function (v, i) { return arr.indexOf(v) === i; });
    }
    function buildQuestions() {
      var issuerCount = {};
      certs.forEach(function (c) { issuerCount[c.issuer] = (issuerCount[c.issuer] || 0) + 1; });
      var singleIssuer = certs.filter(function (c) { return issuerCount[c.issuer] === 1; });
      var allTargets = shuffle(certs);
      var singleTargets = shuffle(singleIssuer);
      var used = [];
      function pick(pool) {
        for (var i = 0; i < pool.length; i++) {
          if (used.indexOf(pool[i].name) === -1) { used.push(pool[i].name); return pool[i]; }
        }
        return null;
      }
      var types = shuffle(["issuer", "findByIssuer", "category", "findByIssuer", "issuer"]);
      var out = [];
      for (var t = 0; t < types.length && out.length < MAX_ROUNDS; t++) {
        var type = types[t];
        var target = pick(type === "findByIssuer" ? singleTargets : allTargets) || pick(singleTargets) || pick(allTargets);
        if (!target) continue;
        if (type === "issuer") {
          var otherIssuers = shuffle(uniq(certs.map(function (c) { return c.issuer; })).filter(function (x) {
            return x !== target.issuer;
          })).slice(0, 3);
          out.push({
            kind: "issuer", eyebrow: "Find the issuer",
            prompt: "Who issued “" + target.name + "”?",
            options: shuffle([target.issuer].concat(otherIssuers)),
            answer: target.issuer, target: target
          });
        } else if (type === "findByIssuer") {
          var otherNames = shuffle(certs.filter(function (c) {
            return c.name !== target.name && c.issuer !== target.issuer;
          }).map(function (c) { return c.name; })).slice(0, 3);
          out.push({
            kind: "badge", eyebrow: "Find the badge",
            prompt: "Which badge was issued by " + target.issuer + "?",
            options: shuffle([target.name].concat(otherNames)),
            answer: target.name, target: target
          });
        } else {
          var cats = uniq(certs.map(function (c) { return c.category; }));
          var otherCats = shuffle(cats.filter(function (x) { return x !== target.category; })).slice(0, 3);
          out.push({
            kind: "category", eyebrow: "Find the category",
            prompt: "Which category does “" + target.name + "” belong to?",
            options: shuffle([target.category].concat(otherCats)),
            answer: target.category, target: target
          });
        }
      }
      return out;
    }
    function updateHud() {
      var total = state.qs.length || MAX_ROUNDS;
      if (roundEl) roundEl.textContent = Math.min(state.idx + 1, total) + " / " + total;
      if (scoreEl) scoreEl.textContent = String(state.score);
      if (streakEl) streakEl.textContent = String(state.streak);
    }
    function renderResult() {
      var total = state.qs.length;
      var msg = state.score === total
        ? "Flawless sweep — the whole shelf is yours."
        : state.score >= Math.ceil(total * 0.6)
          ? "Solid trace. A couple of badges are still hiding."
          : "Plenty left to explore — scroll the wall above and go again.";
      updateHud();
      body.innerHTML =
        '<div class="game__result">' +
          '<p class="game__eyebrow">Result · best streak ' + state.best + "</p>" +
          '<p class="game__result-score">' + state.score + "<span> / " + total + "</span></p>" +
          "<p>" + esc(msg) + "</p>" +
          '<div class="game__actions">' +
            '<button class="btn btn--primary" type="button" data-game-again>Play again</button>' +
            '<a class="btn btn--quiet" href="#certsGrid">Browse the wall</a>' +
          "</div>" +
        "</div>";
      var again = $("[data-game-again]", body);
      if (again) again.focus();
    }
    function renderQuestion(focus) {
      var q = state.qs[state.idx];
      if (!q) { renderResult(); return; }
      state.answered = false;
      body.innerHTML =
        '<p class="game__eyebrow">Round ' + (state.idx + 1) + " · " + esc(q.eyebrow) + "</p>" +
        '<h4 class="game__prompt" id="gamePrompt" tabindex="-1">' + esc(q.prompt) + "</h4>" +
        '<div class="game__options" role="group" aria-labelledby="gamePrompt">' +
          q.options.map(function (opt, i) {
            return '<button class="game__opt" type="button" data-opt="' + esc(opt) + '">' +
              '<span class="game__opt-key" aria-hidden="true">' + "ABCD".charAt(i) + "</span>" +
              "<span>" + esc(opt) + "</span></button>";
          }).join("") +
        "</div>" +
        '<div class="game__feedback" id="gameFeedback" role="status" aria-live="polite"></div>' +
        '<div class="game__actions" id="gameActions"></div>';
      updateHud();
      if (focus) {
        var first = $(".game__opt", body);
        if (first) first.focus();
      }
    }
    function choose(btn) {
      if (state.answered) return;
      var q = state.qs[state.idx];
      if (!q) return;
      state.answered = true;
      var picked = btn.getAttribute("data-opt");
      var correct = picked === q.answer;
      $$(".game__opt", body).forEach(function (b) {
        b.disabled = true;
        if (b.getAttribute("data-opt") === q.answer) b.classList.add("is-correct");
        else if (b === btn) b.classList.add("is-wrong");
        else b.classList.add("is-dim");
      });
      if (correct) {
        state.score++;
        state.streak++;
        state.best = Math.max(state.best, state.streak);
      } else {
        state.streak = 0;
      }
      updateHud();
      var t = q.target;
      var sentence = q.kind === "issuer"
        ? "“" + t.name + "” is issued by " + t.issuer + "."
        : q.kind === "badge"
          ? t.issuer + " issued “" + t.name + "”."
          : "“" + t.name + "” sits in the " + t.category + " category.";
      var linkHtml = t.link
        ? '<a href="' + esc(t.link) + '" target="_blank" rel="noopener">Open credential ' + EXT_ICON +
          '<span class="sr-only"> — ' + esc(t.name) + " (opens in a new tab)</span></a>"
        : "";
      var fb = $("#gameFeedback", body);
      if (fb) {
        fb.className = "game__feedback" + (correct ? "" : " is-wrong");
        fb.innerHTML = "<strong>" + (correct ? "✓ Locked on." : "✕ Not quite.") + "</strong>" +
          "<span>" + esc(sentence) + "</span>" + linkHtml;
      }
      var isLast = state.idx >= state.qs.length - 1;
      var actions = $("#gameActions", body);
      if (actions) {
        actions.innerHTML = '<button class="btn btn--primary" type="button" data-game-next>' +
          (isLast ? "See result" : "Next badge") + "</button>";
        var nextBtn = $("[data-game-next]", actions);
        if (nextBtn) nextBtn.focus();
      }
    }
    function start(focus) {
      state.qs = buildQuestions();
      state.idx = 0;
      state.score = 0;
      state.streak = 0;
      state.best = 0;
      state.answered = false;
      renderQuestion(!!focus);
    }

    body.addEventListener("click", function (e) {
      var opt = e.target.closest(".game__opt");
      if (opt) { choose(opt); return; }
      if (e.target.closest("[data-game-next]")) {
        state.idx++;
        if (state.idx >= state.qs.length) renderResult();
        else renderQuestion(true);
        return;
      }
      if (e.target.closest("[data-game-again]")) start(true);
    });
    if (resetBtn) resetBtn.addEventListener("click", function () { start(true); });
    start(false);
  }

  /* =================================================================== go   */
  function init() {
    if (!window.SITE_DATA) {
      console.error("SITE_DATA missing — check that assets/data/content.js loaded.");
    }
    bindStatic();
    renderStats();
    renderFacts();
    renderExperience();
    renderSkills();
    renderInterests();
    renderBench();
    buildFilterable({
      grid: "#projectsGrid", filters: "#projectFilters",
      data: D.projects || [], categories: ["Enterprise", "Automation", "Personal"],
      render: projectCard,
      emptyTitle: "No projects yet", emptyMsg: "Add entries to the projects list in assets/data/content.js."
    });
    buildFilterable({
      grid: "#certsGrid", filters: "#certFilters",
      data: D.certifications || [], categories: ["SAP", "Cloud", "Security", "Linux", "Other"],
      render: certCard,
      emptyTitle: "No certifications yet", emptyMsg: "Add entries to the certifications list in assets/data/content.js."
    });
    renderEducation();
    initTheme();
    initReveal();
    initCounters();
    initNav();
    initAnchors();
    initDrawer();
    initForm();
    rotator();
    renderSignal();
    initTrace();
    initBadgeGame();
    initSpotlight();
    initTilt();
    initClock();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
