(() => {
  "use strict";

  const D = window.SUNSET_DATA || {};
  const $ = (s, root = document) => root.querySelector(s);
  const fmt = (n) => new Intl.NumberFormat("en-US").format(Number(n) || 0);

  const days = Array.isArray(D.days) ? D.days : [];
  const totals = D.totals || {};
  const user = D.user || {};
  const larp = D.larp || {};
  const repos = Array.isArray(D.repos) ? D.repos : [];

  function prettyDate(iso) {
    if (!iso) return "—";
    const dt = new Date(iso + "T00:00:00Z");
    return dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  }

  /* ---------- Static profile blocks ---------- */

  function renderProfile() {
    const name = $("#profileName");
    if (name) name.textContent = user.name || user.login || "sunsetcomp";

    const bio = $("#profileBio");
    if (bio) bio.textContent = user.bio || "Independent developer • Windows tools, launchers and performance utilities.";

    const meta = $("#profileMeta");
    if (meta) {
      const rows = [
        ["◉", "Location", user.location || "Germany"],
        ["◆", "Company", user.company || "LarpX"],
        ["★", "Followers", `${fmt(user.followers)} · ${fmt(user.following)} following`],
        ["▣", "Public repos", fmt(user.publicRepos ?? repos.length)],
      ];
      meta.innerHTML = rows
        .map(([ico, label, value]) => `<div class="meta-row"><span class="meta-ico">${ico}</span><span>${label}</span><b>${value}</b></div>`)
        .join("");
    }

    const links = $("#profileLinks");
    if (links) {
      const items = [
        ["GitHub ↗", "https://github.com/sunsetcomp"],
        ["Website ↗", user.blog || "https://sunsetcomp.github.io/LarpX/"],
        ["Fluxer ↗", user.social || "https://fluxer.gg/lwgea7Sl"],
        ["LarpX ↗", "https://github.com/sunsetcomp/LarpX"],
        ["GitGTA city ↗", "https://www.gitgta.com/sunsetcomp"],
      ];
      links.innerHTML = items
        .map(([label, href]) => `<a href="${href}" target="_blank" rel="noopener">${label}</a>`)
        .join("");
    }

    const chips = $("#heroChips");
    if (chips) {
      const list = [
        [fmt(totals.contributions), "contributions / year"],
        [fmt(totals.stars), "GitHub stars"],
        [fmt(totals.releases), "releases"],
        [fmt(totals.downloads), "downloads"],
      ];
      chips.innerHTML = list.map(([v, l]) => `<span class="chip"><b>${v}</b>${l}</span>`).join("");
    }

    const snap = $("#snapshotLabel");
    if (snap) {
      const d = D.generatedAt ? new Date(D.generatedAt) : new Date();
      snap.textContent = "snapshot · " + d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
    }

    const footNote = $("#footerNote");
    if (footNote) {
      footNote.textContent = `Static snapshot of public GitHub data (${prettyDate((D.generatedAt || "").slice(0, 10))}) — contributions raise buildings, you just steer.`;
    }

    const fc = $("#footContrib");
    if (fc) fc.textContent = fmt(totals.contributions);
    const fm = $("#footMax");
    if (fm) fm.textContent = fmt(totals.maxDay);
    const fd = $("#footDays");
    if (fd) fd.textContent = fmt(days.length);

    const lx = $("#lxStars");
    if (lx) lx.textContent = fmt(larp.stars ?? totals.stars);
    const lr = $("#lxReleases");
    if (lr) lr.textContent = fmt(larp.releases ?? totals.releases);
    const ld = $("#lxDownloads");
    if (ld) ld.textContent = fmt(larp.downloads ?? totals.downloads);
    const lw = $("#lxWatchers");
    if (lw) lw.textContent = fmt(larp.watchers ?? 1);
    const ll = $("#lxLatest");
    if (ll) ll.textContent = larp.latest || "v4.0.0";
  }

  function renderStats() {
    const grid = $("#statsGrid");
    if (!grid) return;
    const busiest = days.reduce((best, d) => (d.count > (best ? best.count : -1) ? d : best), null);
    const cards = [
      { label: "Followers", value: fmt(user.followers), note: "GitHub community", accent: "#ff2e88" },
      { label: "Public repos", value: fmt(user.publicRepos ?? repos.length), note: "sunsetcomp", accent: "#24e5ff" },
      { label: "Contributions", value: fmt(totals.contributions), note: "in the last 12 months", accent: "#3ddc97" },
      { label: "Best day", value: fmt(totals.maxDay), note: busiest ? prettyDate(busiest.date) : "commits in one day", accent: "#ffd166" },
      { label: "LarpX stars", value: fmt(larp.stars ?? totals.stars), note: "GitHub stargazers", accent: "#ff2e88" },
      { label: "Releases", value: fmt(larp.releases ?? totals.releases), note: "latest " + (larp.latest || "v4.0.0"), accent: "#8b5cf6" },
      { label: "Downloads", value: fmt(larp.downloads ?? totals.downloads), note: "all release assets", accent: "#ff8a3d" },
      { label: "Main language", value: "Rust", note: "Tauri 2 + TypeScript", accent: "#24e5ff" },
    ];
    grid.innerHTML = cards
      .map((c) => `<div class="stat-card" style="--accent:${c.accent}"><div class="stat-label">${c.label}</div><div class="stat-value">${c.value}</div><div class="stat-note">${c.note}</div></div>`)
      .join("");
  }

  function renderHeatmap() {
    const map = $("#heatmap");
    if (!map || !days.length) return;
    const first = new Date(days[0].date + "T00:00:00Z");
    const offset = first.getUTCDay();
    let html = "";
    for (let i = 0; i < offset; i++) html += `<span class="hm-cell" style="visibility:hidden"></span>`;
    for (const d of days) {
      const lvl = Math.max(0, Math.min(4, Number(d.level) || 0));
      html += `<span class="hm-cell level-${lvl}" title="${prettyDate(d.date)} — ${fmt(d.count)} contribution${d.count === 1 ? "" : "s"}"></span>`;
    }
    map.innerHTML = html;

    const foot = $("#hmFoot");
    if (foot) {
      const busiest = days.reduce((best, d) => (d.count > (best ? best.count : -1) ? d : best), null);
      const activeDays = days.filter((d) => d.count > 0).length;
      foot.innerHTML = `<span><b>${fmt(totals.contributions)}</b> contributions in the last year</span><span><b>${fmt(activeDays)}</b> active days</span><span>busiest: <b>${busiest ? fmt(busiest.count) : "0"}</b> on ${busiest ? prettyDate(busiest.date) : "—"}</span>`;
    }
  }

  function renderRepos() {
    const list = $("#repoList");
    if (!list) return;
    if (!repos.length) {
      list.innerHTML = `<a class="repo-card" href="https://github.com/sunsetcomp" target="_blank" rel="noopener"><h4>sunsetcomp</h4><p>GitHub profile of Sunset — independent developer.</p></a>`;
      return;
    }
    list.innerHTML = repos
      .map((r) => {
        const desc = r.description || "No description provided.";
        const lang = r.language ? `<span class="repo-lang">${r.language}</span>` : "";
        const updated = r.updated ? `<span>updated ${String(r.updated).slice(0, 10)}</span>` : "";
        return `<a class="repo-card" href="${r.url || "https://github.com/sunsetcomp"}" target="_blank" rel="noopener"><h4>${r.name}</h4><p>${desc}</p><div class="repo-meta">${lang}<span>★ <b>${fmt(r.stars)}</b></span><span>⑂ <b>${fmt(r.forks)}</b></span>${updated}</div></a>`;
      })
      .join("");
  }

  /* ---------- Contribution City ---------- */

  const canvas = $("#cityCanvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const STEP = 22;
    const WORLD = Math.max(STEP * days.length, 1200);

    let W = 0;
    let H = 0;
    let DPR = 1;
    let roadTop = 360;
    let scaleH = 1;

    const rawHeights = days.map((d, i) => {
      if (!d.count) return 8 + hash(i * 1.37) * 14;
      return 28 + Math.pow(d.count, 0.62) * 13;
    });
    const maxIdx = days.reduce((m, d, i) => (d.count > (days[m] ? days[m].count : -1) ? i : m), 0);

    const car = { x: Math.max(120, WORLD - 360), vx: 0, facing: 1, wheel: 0 };
    let cam = car.x;
    const keys = { left: false, right: false, boost: false };
    let hoverIdx = null;
    let lastMood = "";
    let lastSpeed = "";
    let lastHudIdx = -2;

    const stars = Array.from({ length: 130 }, (_, i) => ({
      x: hash(i * 3.17),
      y: hash(i * 7.31 + 2) * 0.62,
      s: 0.6 + hash(i * 1.7 + 5) * 1.6,
      p: hash(i * 2.3 + 9) * Math.PI * 2,
    }));

    const rain = Array.from({ length: 90 }, (_, i) => ({
      x: hash(i * 4.1 + 1),
      y: hash(i * 5.7 + 3),
      len: 8 + hash(i * 2.9 + 7) * 16,
      sp: 0.55 + hash(i * 1.9 + 4) * 0.85,
    }));

    const particles = [];
    const PALETTES = [
      { a: "#171329", b: "#221a3d", edge: "#3b2d61" },
      { a: "#152039", b: "#1f3157", edge: "#315e94" },
      { a: "#221947", b: "#3a2673", edge: "#6a48cc" },
      { a: "#371a58", b: "#6a2a86", edge: "#ff5fb0" },
      { a: "#551a50", b: "#a82b72", edge: "#ff8ac4" },
    ];

    function hash(n) {
      const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    }

    function clamp(v, a, b) {
      return Math.max(a, Math.min(b, v));
    }

    function layout() {
      const rect = canvas.getBoundingClientRect();
      W = Math.max(300, Math.round(rect.width));
      H = Math.max(300, Math.round(rect.height));
      DPR = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      roadTop = H - 118;
      const maxH = roadTop - 28;
      scaleH = Math.min(1, maxH / 330);
      car.x = clamp(car.x, 70, WORLD - 70);
      const half = W * 0.5;
      cam = clamp(cam, Math.min(half, WORLD * 0.5), Math.max(half, WORLD - half));
    }

    function updateDayHud(idx) {
      if (idx === lastHudIdx) return;
      lastHudIdx = idx;
      const box = $("#dayInfo");
      const dateEl = $("#dayDate");
      const countEl = $("#dayCount");
      if (!dateEl || !countEl) return;
      if (idx == null || !days[idx]) {
        dateEl.textContent = "—";
        countEl.textContent = "hover a building to inspect a day";
        if (box) box.classList.remove("hot");
        return;
      }
      const d = days[idx];
      dateEl.textContent = prettyDate(d.date);
      countEl.textContent = `${fmt(d.count)} contribution${d.count === 1 ? "" : "s"} · level ${d.level}`;
      if (box) box.classList.add("hot");
    }

    function drawSky(t) {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#05040f");
      sky.addColorStop(0.42, "#160b2e");
      sky.addColorStop(0.68, "#4a1450");
      sky.addColorStop(0.86, "#c13567");
      sky.addColorStop(1, "#ff8a5b");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      for (const s of stars) {
        const a = 0.35 + 0.4 * Math.sin(t * 0.0012 + s.p);
        ctx.globalAlpha = Math.max(0, a);
        ctx.fillStyle = s.p > 4.6 ? "#ffd7ef" : "#dfe9ff";
        ctx.fillRect(s.x * W, s.y * roadTop, s.s, s.s);
      }
      ctx.globalAlpha = 1;

      const sunX = W * 0.74 - (cam * 0.012) % 40;
      const sunY = roadTop - Math.min(108, H * 0.22);
      const sunR = Math.min(105, H * 0.21);
      const glow = ctx.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 2.5);
      glow.addColorStop(0, "rgba(255, 110, 140, 0.34)");
      glow.addColorStop(0.5, "rgba(255, 46, 136, 0.12)");
      glow.addColorStop(1, "rgba(255, 46, 136, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(sunX - sunR * 2.6, sunY - sunR * 2.6, sunR * 5.2, sunR * 5.2);

      ctx.save();
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      ctx.clip();
      const sunGrad = ctx.createLinearGradient(0, sunY - sunR, 0, sunY + sunR);
      sunGrad.addColorStop(0, "#ffe08a");
      sunGrad.addColorStop(0.45, "#ff8a5b");
      sunGrad.addColorStop(1, "#ff2e88");
      ctx.fillStyle = sunGrad;
      ctx.fillRect(sunX - sunR, sunY - sunR, sunR * 2, sunR * 2);
      ctx.fillStyle = "rgba(16, 10, 36, 0.72)";
      for (let y = sunY - sunR * 0.05; y < sunY + sunR; y += 12) {
        const hgt = 2 + ((y - (sunY - sunR)) / (sunR * 2)) * 8;
        ctx.fillRect(sunX - sunR, y, sunR * 2, hgt);
      }
      ctx.restore();
      ctx.strokeStyle = "rgba(255, 200, 220, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      ctx.stroke();
    }

    function drawFarSkyline(parallax, color, baseH, seed, withLights) {
      const colW = 26;
      const shift = (cam * parallax) % colW;
      const startCol = Math.floor((cam * parallax) / colW);
      for (let c = -2; c < Math.ceil(W / colW) + 2; c++) {
        const k = c + startCol;
        const r = hash(k * 13.7 + seed);
        const h = baseH + r * baseH * 0.85;
        const x = c * colW - shift;
        const y = roadTop - h;
        ctx.fillStyle = color;
        ctx.fillRect(x, y, colW - 2, h + 2);
        if (r > 0.72) {
          ctx.fillRect(x + 7, y - 8, 2, 8);
          if (withLights) {
            ctx.fillStyle = r > 0.87 ? "rgba(255, 46, 136, 0.75)" : "rgba(36, 229, 255, 0.6)";
            ctx.fillRect(x + 6, y - 10, 4, 3);
          }
        }
        if (withLights) {
          const cols = 2;
          const rows = Math.floor(h / 14);
          for (let rr = 1; rr < rows; rr++) {
            for (let cc = 0; cc < cols; cc++) {
              if (hash(k * 31 + rr * 7 + cc * 3 + seed) > 0.62) {
                ctx.fillStyle = hash(k + rr + cc) > 0.65 ? "rgba(255, 211, 153, 0.38)" : "rgba(36, 229, 255, 0.28)";
                ctx.fillRect(x + 5 + cc * 8, y + rr * 14, 4, 5);
              }
            }
          }
        }
      }
    }

    function drawBuilding(i, sx, t) {
      const d = days[i];
      const pal = PALETTES[Math.max(0, Math.min(4, Number(d.level) || 0))];
      const w = STEP - 3;
      const h = rawHeights[i] * scaleH;
      const top = roadTop - h;

      ctx.save();
      if (hoverIdx === i || maxIdx === i) {
        ctx.shadowColor = hoverIdx === i ? "#24e5ff" : "rgba(255, 46, 136, 0.8)";
        ctx.shadowBlur = hoverIdx === i ? 22 : 12;
      }
      const grad = ctx.createLinearGradient(0, top, 0, roadTop);
      grad.addColorStop(0, pal.a);
      grad.addColorStop(1, pal.b);
      ctx.fillStyle = grad;
      ctx.fillRect(sx, top, w, h);

      ctx.shadowBlur = 0;
      ctx.fillStyle = pal.edge;
      ctx.fillRect(sx, top, w, 2);
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(sx, top, 2, h);
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(sx + w - 2, top, 2, h);

      const rows = Math.floor((h - 12) / 10);
      const cols = 2;
      const winW = 3;
      const winH = 5;
      for (let r = 0; r < Math.min(rows, 26); r++) {
        for (let c = 0; c < cols; c++) {
          if (hash(i * 17.3 + r * 7.1 + c * 3.7) > 0.48) {
            const lit = hash(i * 5.1 + r * 1.7 + c * 9.3);
            ctx.fillStyle = lit > 0.82 ? "rgba(255, 46, 136, 0.78)" : lit > 0.5 ? "rgba(36, 229, 255, 0.68)" : "rgba(255, 220, 160, 0.72)";
            ctx.fillRect(sx + 4 + c * 8, top + 7 + r * 10, winW, winH);
          }
        }
      }

      if (d.count >= 100) {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx + w / 2, top);
        ctx.lineTo(sx + w / 2, top - 22);
        ctx.stroke();
        const blink = 0.55 + 0.45 * Math.sin(t * 0.004 + i);
        ctx.fillStyle = `rgba(255, 46, 136, ${0.5 + blink * 0.5})`;
        ctx.shadowColor = "#ff2e88";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(sx + w / 2, top - 23, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (maxIdx === i) {
        ctx.font = "700 10px Rajdhani, Segoe UI, sans-serif";
        const label = "LARpX HQ";
        const tw = ctx.measureText(label).width;
        const bx = Math.min(W - tw - 14, Math.max(4, sx + w / 2 - tw / 2 - 5));
        const by = Math.max(6, top - 16);
        ctx.fillStyle = "rgba(8, 6, 18, 0.9)";
        ctx.strokeStyle = "#24e5ff";
        ctx.lineWidth = 1;
        ctx.fillRect(bx, by, tw + 10, 13);
        ctx.strokeRect(bx, by, tw + 10, 13);
        ctx.fillStyle = "#aef7ff";
        ctx.fillText(label, bx + 5, by + 10);
      }

      ctx.restore();

      if (hoverIdx === i) {
        ctx.save();
        ctx.strokeStyle = "#24e5ff";
        ctx.lineWidth = 2;
        ctx.shadowColor = "#24e5ff";
        ctx.shadowBlur = 18;
        ctx.strokeRect(sx + 1, top + 1, w - 2, h - 1);
        const beam = ctx.createLinearGradient(0, top - 60, 0, top);
        beam.addColorStop(0, "rgba(36, 229, 255, 0)");
        beam.addColorStop(1, "rgba(36, 229, 255, 0.35)");
        ctx.fillStyle = beam;
        ctx.fillRect(sx + w / 2 - 1, top - 60, 2, 60);
        ctx.restore();
      }
    }

    function drawCity(t) {
      const viewX = W * 0.5;
      const idxStart = Math.max(0, Math.floor((cam - viewX - 40) / STEP));
      const idxEnd = Math.min(days.length - 1, Math.ceil((cam - viewX + W + 40) / STEP));
      for (let i = idxStart; i <= idxEnd; i++) {
        const sx = i * STEP - cam + viewX;
        drawBuilding(i, sx, t);
      }
    }

    function drawRoad() {
      const road = ctx.createLinearGradient(0, roadTop, 0, H);
      road.addColorStop(0, "#17122c");
      road.addColorStop(0.25, "#0d0a18");
      road.addColorStop(1, "#07050e");
      ctx.fillStyle = road;
      ctx.fillRect(0, roadTop, W, H - roadTop);

      const curb = ctx.createLinearGradient(0, 0, W, 0);
      curb.addColorStop(0, "#24e5ff");
      curb.addColorStop(0.5, "#ff2e88");
      curb.addColorStop(1, "#ff8a3d");
      ctx.fillStyle = curb;
      ctx.globalAlpha = 0.75;
      ctx.fillRect(0, roadTop, W, 2);
      ctx.globalAlpha = 1;

      ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
      const dashSpacing = 74;
      const viewX = W * 0.5;
      const start = Math.floor((cam - viewX) / dashSpacing) * dashSpacing;
      for (let wx = start; wx < cam - viewX + W + dashSpacing; wx += dashSpacing) {
        const sx = wx - cam + viewX;
        ctx.fillRect(sx, roadTop + 62, 36, 3);
      }

      const glow = ctx.createLinearGradient(0, roadTop, 0, roadTop + 40);
      glow.addColorStop(0, "rgba(255, 46, 136, 0.16)");
      glow.addColorStop(1, "rgba(255, 46, 136, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, roadTop, W, 40);
    }

    function drawCar(t) {
      const viewX = W * 0.5;
      const sx = car.x - cam + viewX;
      const sy = roadTop + 79;
      const ratio = clamp(Math.abs(car.vx) / 760, 0, 1);

      ctx.save();
      ctx.translate(sx, sy);

      ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
      ctx.beginPath();
      ctx.ellipse(0, 15, 52, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      const ug = ctx.createRadialGradient(0, 12, 4, 0, 12, 62);
      ug.addColorStop(0, keys.boost && Math.abs(car.vx) > 40 ? "rgba(255, 138, 61, 0.55)" : "rgba(36, 229, 255, 0.36)");
      ug.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = ug;
      ctx.beginPath();
      ctx.ellipse(0, 12, 62, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      if (car.facing < 0) ctx.scale(-1, 1);

      const beamLen = 130 + ratio * 80;
      const beam = ctx.createLinearGradient(36, 0, beamLen, 0);
      beam.addColorStop(0, "rgba(255, 244, 196, 0.30)");
      beam.addColorStop(1, "rgba(255, 244, 196, 0)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(36, -3);
      ctx.lineTo(beamLen, -24);
      ctx.lineTo(beamLen, 20);
      ctx.lineTo(36, 7);
      ctx.closePath();
      ctx.fill();

      for (const wx of [-26, 27]) {
        ctx.fillStyle = "#090812";
        ctx.beginPath();
        ctx.arc(wx, 11, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#2c2742";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.save();
        ctx.translate(wx, 11);
        ctx.rotate(car.wheel);
        ctx.strokeStyle = "#8b5cf6";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-6, 0);
        ctx.lineTo(6, 0);
        ctx.moveTo(0, -6);
        ctx.lineTo(0, 6);
        ctx.stroke();
        ctx.restore();
      }

      const body = ctx.createLinearGradient(0, -20, 0, 12);
      body.addColorStop(0, "#ff9a4d");
      body.addColorStop(0.45, "#ff2e88");
      body.addColorStop(1, "#6d28d9");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.moveTo(-40, 8);
      ctx.lineTo(-42, -4);
      ctx.lineTo(-26, -10);
      ctx.lineTo(-10, -20);
      ctx.lineTo(16, -20);
      ctx.lineTo(32, -10);
      ctx.lineTo(42, -4);
      ctx.lineTo(41, 8);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(8, 6, 18, 0.78)";
      ctx.fillRect(-40, 6, 81, 5);

      const glass = ctx.createLinearGradient(0, -18, 0, -6);
      glass.addColorStop(0, "#c8f8ff");
      glass.addColorStop(1, "#245e8a");
      ctx.fillStyle = glass;
      ctx.beginPath();
      ctx.moveTo(-7, -17);
      ctx.lineTo(14, -17);
      ctx.lineTo(25, -8);
      ctx.lineTo(-15, -8);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = keys.boost && Math.abs(car.vx) > 40 ? "#ffd166" : "#24e5ff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-38, -1);
      ctx.lineTo(39, -1);
      ctx.stroke();

      ctx.fillStyle = "#0a0912";
      ctx.fillRect(-40, -18, 10, 4);
      ctx.fillRect(-40, -18, 3, 10);

      ctx.fillStyle = "#fff6c8";
      ctx.fillRect(38, -4, 5, 5);
      ctx.fillStyle = "#ff2e88";
      ctx.fillRect(-41, -4, 4, 6);

      if (keys.boost && Math.abs(car.vx) > 40 && particles.length) {
        ctx.fillStyle = "rgba(255, 138, 61, 0.75)";
        for (const p of particles) {
          const px = -42 - p.age * 70;
          const py = 2 + Math.sin(p.id * 3.1) * 4 + p.age * 10;
          ctx.beginPath();
          ctx.arc(px, py, Math.max(0.5, 3.5 - p.age * 2), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    }

    function drawRain(dt) {
      ctx.strokeStyle = "rgba(170, 225, 255, 0.18)";
      ctx.lineWidth = 1;
      for (const d of rain) {
        d.y += d.sp * dt * 0.55;
        d.x -= d.sp * dt * 0.05;
        if (d.y > 1.05) {
          d.y = -0.05;
          d.x = Math.random();
        }
        if (d.x < -0.05) d.x += 1.1;
        const x = d.x * W;
        const y = d.y * H;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 3, y + d.len);
        ctx.stroke();
      }
    }

    function updateHud(now) {
      const speed = Math.round(Math.abs(car.vx) * 0.3);
      const s = String(speed);
      if (s !== lastSpeed) {
        lastSpeed = s;
        const el = $("#speedVal");
        if (el) el.textContent = s;
      }
      const mood = keys.boost && Math.abs(car.vx) > 40 ? "NITRO engaged" : Math.abs(car.vx) > 360 ? "full throttle" : Math.abs(car.vx) > 40 ? "cruising" : "engine idle";
      if (mood !== lastMood) {
        lastMood = mood;
        const el = $("#moodVal");
        if (el && !(now && false)) el.textContent = mood;
      }
    }

    function frame(now) {
      const t = now || 0;
      const dt = Math.min(0.05, (t - (frame.last || t)) / 1000 || 0.016);
      frame.last = t;

      const dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      const target = dir * (keys.boost ? 760 : 430);
      const rate = dir !== 0 ? 1900 : 1500;
      car.vx += clamp(target - car.vx, -rate * dt, rate * dt);
      if (Math.abs(car.vx) < 2 && dir === 0) car.vx = 0;
      car.x = clamp(car.x + car.vx * dt, 70, WORLD - 70);
      if (Math.abs(car.vx) > 10) car.facing = car.vx >= 0 ? 1 : -1;
      car.wheel += (car.vx * dt) / 10;

      const half = W * 0.5;
      const camMin = Math.min(half, WORLD * 0.5);
      const camMax = Math.max(half, WORLD - half);
      const camTarget = clamp(car.x, camMin, camMax);
      cam += (camTarget - cam) * Math.min(1, dt * 5.5);
      cam = clamp(cam, camMin, camMax);

      if (keys.boost && Math.abs(car.vx) > 60) {
        particles.push({ age: 0, id: Math.random() * 100 });
        if (particles.length > 24) particles.shift();
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].age += dt * 2.2;
        if (particles[i].age > 1) particles.splice(i, 1);
      }

      drawSky(t);
      drawFarSkyline(0.14, "#1c1238", 34, 11.3, false);
      drawFarSkyline(0.32, "#120d26", 22, 47.9, true);
      drawCity(t);
      drawRoad();
      drawCar(t);
      drawRain(dt);
      updateHud(now);

      requestAnimationFrame(frame);
    }

    function pointerToIndex(e) {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const worldX = cam + mx - W * 0.5;
      const idx = Math.floor(worldX / STEP);
      if (idx < 0 || idx >= days.length || worldX < idx * STEP || worldX > idx * STEP + STEP - 3) return null;
      return idx;
    }

    canvas.addEventListener("pointermove", (e) => {
      hoverIdx = pointerToIndex(e);
      updateDayHud(hoverIdx);
    });
    canvas.addEventListener("pointerleave", () => {
      hoverIdx = null;
      updateDayHud(null);
    });
    canvas.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse") canvas.focus();
      hoverIdx = pointerToIndex(e);
      updateDayHud(hoverIdx);
    });
    canvas.addEventListener("keydown", (e) => {
      if (["ArrowLeft", "ArrowRight", " ", "Spacebar"].includes(e.key)) e.preventDefault();
    });

    const keyMap = {
      ArrowLeft: "left", a: "left", A: "left",
      ArrowRight: "right", d: "right", D: "right",
      Shift: "boost",
    };

    function cityVisible() {
      const r = canvas.getBoundingClientRect();
      return r.bottom > 60 && r.top < window.innerHeight - 40;
    }

    window.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
      const k = keyMap[e.key];
      if (!k) return;
      if (!cityVisible()) return;
      if (["ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
      keys[k] = true;
    });
    window.addEventListener("keyup", (e) => {
      const k = keyMap[e.key];
      if (k) keys[k] = false;
    });
    window.addEventListener("blur", () => {
      keys.left = keys.right = keys.boost = false;
    });

    document.querySelectorAll("[data-drive]").forEach((btn) => {
      const action = btn.getAttribute("data-drive");
      const on = (e) => {
        e.preventDefault();
        if (action === "left") keys.left = true;
        if (action === "right") keys.right = true;
        if (action === "boost") keys.boost = true;
        btn.classList.add("down");
        canvas.focus();
      };
      const off = (e) => {
        if (e) e.preventDefault();
        if (action === "left") keys.left = false;
        if (action === "right") keys.right = false;
        if (action === "boost") keys.boost = false;
        btn.classList.remove("down");
      };
      btn.addEventListener("pointerdown", on);
      btn.addEventListener("pointerup", off);
      btn.addEventListener("pointerleave", off);
      btn.addEventListener("pointercancel", off);
    });

    if (window.ResizeObserver) {
      new ResizeObserver(() => layout()).observe(canvas);
    } else {
      window.addEventListener("resize", layout);
    }

    layout();
    updateDayHud(null);
    requestAnimationFrame(frame);
  }

  renderProfile();
  renderStats();
  renderHeatmap();
  renderRepos();
})();
