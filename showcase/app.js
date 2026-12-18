// Sunset Showcase — portfolio of sunsetcomp
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const nf = new Intl.NumberFormat("en-US");
  const fmt = (n) => nf.format(Number(n || 0));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const LANG_DATA = {
    python: {
      n: 1, name: "Python", repo: "lang-python", file: "main.py", run: "python main.py", tagline: "Readable, batteries-included CLI playground",
      desc: "Clean, readable Python: typed functions, a slicing Eratosthenes sieve and argument parsing with zero third-party packages.",
      start: "python main.py hello Sunset\npython main.py fib 10\npython main.py primes 30",
      sample: "Hello, Sunset! Welcome to Python x Sunset Polyglot.\n0 1 1 2 3 5 8 13 21 34\n2 3 5 7 11 13 17 19 23 29"
    },
    go: {
      n: 2, name: "Go", repo: "lang-go", file: "main.go", run: "go run .", tagline: "Simple, fast and compiled. One tiny binary",
      desc: "Go at its most minimal: one main.go, the standard library and instant compilation into a native binary.",
      start: "go run . hello Sunset\ngo run . fib 10\ngo run . primes 30",
      sample: "Hello, Sunset! Welcome to Go x Sunset Polyglot.\n0 1 1 2 3 5 8 13 21 34\n2 3 5 7 11 13 17 19 23 29"
    },
    cpp: {
      n: 3, name: "C++", repo: "lang-cpp", file: "main.cpp", run: "g++ -std=c++17 -O2 main.cpp -o sunset && ./sunset", tagline: "Native speed with zero-dependency elegance",
      desc: "C++17 with no external dependencies: vectors, templates and a prime sieve compiled into a tiny native executable.",
      start: "g++ -std=c++17 -O2 main.cpp -o sunset\n./sunset hello Sunset\n./sunset fib 10",
      sample: "Hello, Sunset! Welcome to C++ x Sunset Polyglot.\n0 1 1 2 3 5 8 13 21 34\n2 3 5 7 11 13 17 19 23 29"
    },
    rust: {
      n: 4, name: "Rust", repo: "lang-rust", file: "src/main.rs", run: "cargo run --", tagline: "Fearless concurrency, zero-cost abstractions",
      desc: "Rust with zero crates: careful ownership, unit tests right inside main.rs and helpful compiler diagnostics.",
      start: "cargo run -- hello Sunset\ncargo run -- fib 10\ncargo test",
      sample: "Hello, Sunset! Welcome to Rust x Sunset Polyglot.\n0 1 1 2 3 5 8 13 21 34\n2 3 5 7 11 13 17 19 23 29"
    },
    javascript: {
      n: 5, name: "JavaScript", repo: "lang-javascript", file: "index.js", run: "node index.js", tagline: "The language of the web, now on your CLI",
      desc: "Plain Node.js with no dependencies: array destructuring, modern syntax and a single-command start.",
      start: "node index.js hello Sunset\nnode index.js fib 10\nnode index.js primes 30",
      sample: "Hello, Sunset! Welcome to JavaScript x Sunset Polyglot.\n0 1 1 2 3 5 8 13 21 34\n2 3 5 7 11 13 17 19 23 29"
    },
    swift: {
      n: 6, name: "Swift", repo: "lang-swift", file: "main.swift", run: "swift main.swift", tagline: "Safe, expressive and delightfully fast",
      desc: "Swift at its most expressive: optionals, closures and a single main.swift that runs with swift main.swift.",
      start: "swift main.swift hello Sunset\nswift main.swift fib 10\nswift main.swift primes 30",
      sample: "Hello, Sunset! Welcome to Swift x Sunset Polyglot.\n0 1 1 2 3 5 8 13 21 34\n2 3 5 7 11 13 17 19 23 29"
    },
    java: {
      n: 7, name: "Java", repo: "lang-java", file: "SunsetCli.java", run: "java SunsetCli.java", tagline: "Write once, run everywhere — even in 2026",
      desc: "Java 17 as a single-file program: switch expressions, ArrayList and StringJoiner, runnable without a prior compile step.",
      start: "java SunsetCli.java hello Sunset\njava SunsetCli.java fib 10\njava SunsetCli.java primes 30",
      sample: "Hello, Sunset! Welcome to Java x Sunset Polyglot.\n0 1 1 2 3 5 8 13 21 34\n2 3 5 7 11 13 17 19 23 29"
    },
    kotlin: {
      n: 8, name: "Kotlin", repo: "lang-kotlin", file: "Main.kt", run: "kotlinc Main.kt -include-runtime -d sunset.jar && java -jar sunset.jar", tagline: "Concise, modern, multiplatform JVM power",
      desc: "Kotlin in one file: concise functions, coerceIn, repeat and joinToString — full JVM power without the verbosity.",
      start: "kotlinc Main.kt -include-runtime -d sunset.jar\njava -jar sunset.jar hello Sunset\njava -jar sunset.jar fib 10",
      sample: "Hello, Sunset! Welcome to Kotlin x Sunset Polyglot.\n0 1 1 2 3 5 8 13 21 34\n2 3 5 7 11 13 17 19 23 29"
    },
    php: {
      n: 9, name: "PHP", repo: "lang-php", file: "index.php", run: "php index.php", tagline: "The pragmatic web workhorse, clean and simple",
      desc: "Modern PHP 8.1: strict_types, array destructuring, functions and a tidy CLI script without Composer.",
      start: "php index.php hello Sunset\nphp index.php fib 10\nphp index.php primes 30",
      sample: "Hello, Sunset! Welcome to PHP x Sunset Polyglot.\n0 1 1 2 3 5 8 13 21 34\n2 3 5 7 11 13 17 19 23 29"
    },
    typescript: {
      n: 10, name: "TypeScript", repo: "lang-typescript", file: "src/main.ts", run: "npm run build && node dist/main.js", tagline: "JavaScript with types and a safety net",
      desc: "Strict TypeScript with tsconfig and a tsc build step: a neat example of how types make even a tiny CLI safer.",
      start: "npm install\nnpm run build\nnode dist/main.js hello Sunset",
      sample: "Hello, Sunset! Welcome to TypeScript x Sunset Polyglot.\n0 1 1 2 3 5 8 13 21 34\n2 3 5 7 11 13 17 19 23 29"
    },
    lua: {
      n: 11, name: "Lua", repo: "lang-lua", file: "main.lua", run: "lua main.lua", tagline: "Small, embeddable and lightning fast",
      desc: "Lua 5.4: tables, functions, table.concat and the global arg. Minimal syntax with maximum readability.",
      start: "lua main.lua hello Sunset\nlua main.lua fib 10\nlua main.lua primes 30",
      sample: "Hello, Sunset! Welcome to Lua x Sunset Polyglot.\n0 1 1 2 3 5 8 13 21 34\n2 3 5 7 11 13 17 19 23 29"
    },
    zig: {
      n: 12, name: "Zig", repo: "lang-zig", file: "main.zig", run: "zig run main.zig --", tagline: "Modern systems programming without hidden magic",
      desc: "Zig 0.13: explicit allocators, ArrayList, @min and @memset with zero hidden magic — a great look into systems programming.",
      start: "zig run main.zig -- hello Sunset\nzig run main.zig -- fib 10\nzig run main.zig -- primes 30",
      sample: "Hello, Sunset! Welcome to Zig x Sunset Polyglot.\n0 1 1 2 3 5 8 13 21 34\n2 3 5 7 11 13 17 19 23 29"
    },
    cobol: {
      n: 13, name: "COBOL", repo: "lang-cobol", file: "main.cob", run: "cobc -x -free main.cob -o sunset && ./sunset", tagline: "Classic enterprise COBOL with a modern twist",
      desc: "Classic COBOL divisions compiled with GnuCOBOL: IDENTIFICATION, DATA and PROCEDURE, an Apache 2.0 license and the same tiny CLI.",
      start: "cobc -x -free main.cob -o sunset\n./sunset hello Sunset\n./sunset fib 10",
      sample: "Hello, Sunset! Welcome to COBOL x Sunset Polyglot.\n0 1 1 2 3 5 8 13 21 34\n2 3 5 7 11 13 17 19 23 29"
    }
  };

  // ---------- Theme ----------
  const THEME_KEY = "showcase-theme";
  function applyTheme(theme) {
    if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0a0b10" : "#f4efe6");
  }
  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch { /* ignore */ }
  applyTheme(saved === "dark" ? "dark" : "light");
  $("#theme-toggle")?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* ignore */ }
  });

  // ---------- Header ----------
  function onScroll() {
    const h = $("#site-header");
    if (h) h.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Reveal ----------
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  // ---------- Build language cards ----------
  function buildLangCards() {
    const grid = $("#works-grid");
    if (!grid) return;
    const firstSite = $(".site-card", grid);
    const order = Object.keys(LANG_DATA);
    const html = order.map((key) => {
      const d = LANG_DATA[key];
      const num = String(d.n).padStart(2, "0");
      return '<article class="work-card lang-card" data-category="languages" data-key="' + esc(key) + '" data-search="' +
        esc((key + " " + d.name + " " + d.tagline + " " + d.desc + " cli programming language").toLowerCase()) + '">' +
        '<div class="card-cover"><img src="./assets/banners/' + esc(key) + '.png" alt="' + esc(d.name) + ' — Sunset Polyglot" width="1280" height="640" loading="lazy">' +
        '<span class="cover-badge">Language · ' + num + '</span></div>' +
        '<div class="card-body">' +
        '<div class="card-top"><span class="card-num">' + num + ' / 13</span><span class="card-tag">CLI · 0 dependencies</span></div>' +
        '<h3>' + esc(d.name) + '</h3>' +
        '<p>' + esc(d.tagline) + '. Tiny CLI: <code>hello</code>, <code>fib</code>, <code>primes</code>.</p>' +
        '<div class="card-code"><span class="prompt">$</span>' + esc(d.run) + ' hello Sunset</div>' +
        '<div class="card-links">' +
        '<button class="lang-open" type="button" data-lang="' + esc(key) + '">Details</button>' +
        '<a href="https://github.com/sunsetcomp/' + esc(d.repo) + '" target="_blank" rel="noopener">GitHub ↗</a>' +
        '</div></div></article>';
    }).join("");
    if (firstSite) firstSite.insertAdjacentHTML("beforebegin", html);
    else grid.insertAdjacentHTML("beforeend", html);
  }

  // ---------- Works filtering ----------
  let activeFilter = "all";
  let searchQuery = "";

  function worksLabel(n) {
    return n + (n === 1 ? " work" : " works");
  }

  function applyFilters() {
    let visible = 0;
    $$(".work-card").forEach((card) => {
      const category = card.getAttribute("data-category") || "";
      const hay = (card.getAttribute("data-search") || "").toLowerCase();
      const show = (activeFilter === "all" || category === activeFilter) && (!searchQuery || hay.includes(searchQuery));
      card.classList.toggle("hidden-card", !show);
      if (show) visible++;
    });
    const count = $("#work-count");
    if (count) count.textContent = "Showing " + worksLabel(visible);
    const empty = $("#work-empty");
    if (empty) empty.hidden = visible > 0;
  }

  function initWorks() {
    buildLangCards();
    $$(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter") || "all";
        $$(".filter-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        applyFilters();
      });
    });
    $("#work-search")?.addEventListener("input", (e) => {
      searchQuery = (e.target.value || "").trim().toLowerCase();
      applyFilters();
    });
    applyFilters();
  }

  // ---------- Language modal ----------
  let lastFocus = null;
  function openLangModal(key) {
    const d = LANG_DATA[key];
    const modal = $("#lang-modal");
    if (!d || !modal) return;
    lastFocus = document.activeElement;
    $("#modal-banner").src = "./assets/banners/" + key + ".png";
    $("#modal-banner").alt = d.name + " — Sunset Polyglot banner";
    $("#modal-num").textContent = String(d.n).padStart(2, "0") + " / 13";
    $("#modal-tag").textContent = d.file;
    $("#modal-title").textContent = d.name;
    $("#modal-desc").textContent = d.desc;
    $("#modal-start").textContent = d.start;
    $("#modal-sample").textContent = d.sample;
    $("#modal-repo").href = "https://github.com/sunsetcomp/" + d.repo;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    $(".modal-close", modal)?.focus();
  }
  function closeLangModal() {
    const modal = $("#lang-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }
  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-lang]");
    if (openBtn) {
      e.preventDefault();
      openLangModal(openBtn.getAttribute("data-lang"));
      return;
    }
    if (e.target.closest("[data-close-modal]")) closeLangModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLangModal();
  });

  // ---------- Live GitHub stats ----------
  function setStat(key, value) {
    $$('[data-stat="' + key + '"]').forEach((el) => { el.textContent = value; });
  }
  function setLarp(key, value) {
    $$("[data-larp-" + key + "]").forEach((el) => { el.textContent = value; });
  }
  async function loadLive() {
    const note = $("#live-note");
    try {
      const [user, repos, larpStats, larpRepo] = await Promise.all([
        fetch("https://api.github.com/users/sunsetcomp", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
        fetch("https://api.github.com/users/sunsetcomp/repos?per_page=100&sort=updated", { cache: "no-store" }).then((r) => (r.ok ? r.json() : [])).catch(() => []),
        fetch("https://sunsetcomp.github.io/LarpX/stats.json?t=" + Date.now(), { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
        fetch("https://api.github.com/repos/sunsetcomp/LarpX", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      ]);
      let updated = false;
      const repoCount = user && typeof user.public_repos === "number"
        ? user.public_repos
        : (Array.isArray(repos) ? repos.length : null);
      if (repoCount) { setStat("repos", fmt(repoCount)); updated = true; }
      if (Array.isArray(repos) && repos.length) {
        const totalStars = repos.reduce((sum, r) => sum + Number(r.stargazers_count || 0), 0);
        setStat("stars", fmt(totalStars));
        if (larpRepo && typeof larpRepo.stargazers_count === "number") setLarp("stars", fmt(larpRepo.stargazers_count));
        updated = true;
      }
      if (larpRepo) setLarp("stars", fmt(larpRepo.stargazers_count));
      if (larpStats) {
        setStat("downloads", fmt(larpStats.totalDownloads));
        setLarp("downloads", fmt(larpStats.totalDownloads));
        updated = true;
      }
      if (note) note.textContent = updated ? "GitHub API · updated " + new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) : "GitHub API unavailable — showing static data";
    } catch {
      if (note) note.textContent = "GitHub API unavailable — showing static data";
    }
  }

  initWorks();
  loadLive();
})();
