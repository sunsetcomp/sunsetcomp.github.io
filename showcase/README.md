<div align="center">

<img src="banner.png" width="100%" alt="Sunset Showcase — works and experiments by sunsetcomp" />

<br/><br/>

[![Showcase website](https://img.shields.io/badge/🌐%20SHOWCASE-OPEN-FF5A3C?style=for-the-badge&labelColor=12131A)](https://sunsetcomp.github.io/showcase/)
[![GitHub profile](https://img.shields.io/badge/👤%20GITHUB-sunsetcomp-3157FF?style=for-the-badge&labelColor=12131A)](https://github.com/sunsetcomp)
[![LarpX Next](https://img.shields.io/badge/⭐%20LARPX-NEXT-f5b82e?style=for-the-badge&labelColor=12131A)](https://github.com/sunsetcomp/LarpX)

</div>

# Sunset Showcase

The second portfolio website by **sunsetcomp**: every project in one place — from the native **LarpX Next** launcher to a collection of mini-projects in **13 programming languages** (Python, Go, C++, Rust, JavaScript, Swift, Java, Kotlin, PHP, TypeScript, Lua, Zig and COBOL).

**Open the site:** https://sunsetcomp.github.io/showcase/

The source lives in the [`showcase/`](https://github.com/sunsetcomp/sunsetcomp.github.io/tree/main/showcase) folder of the `sunsetcomp/sunsetcomp.github.io` repository.

## What's inside

- **LarpX Next** — a launcher for GTA VI Recomp built with Rust + Tauri 2 + TypeScript: AI assistant, online chat, overlay, tweaks and auto-updates.
- **13 language mini-projects** — Python, Go, C++, Rust, JavaScript, Swift, Java, Kotlin, PHP, TypeScript, Lua, Zig and COBOL. Each has its own repository, banner, README and the same tiny CLI tool (`hello`, `fib`, `primes`). The COBOL edition is licensed under Apache 2.0; the rest use MIT.
- **Websites** — Sunset City (a drive-through neon GitHub profile), LarpX Stats (a live project dashboard) and Sunset Showcase itself.

## Website features

- Responsive editorial design with light and dark themes.
- Category filters and live search across all works.
- Language cards with banners and a details modal: description, quick start and sample output.
- Live GitHub API counters: public repositories, stars and LarpX Next downloads.
- SEO metadata, Open Graph, JSON-LD and a sitemap.

## Run locally

The site is static — open `index.html` directly or serve it with any HTTP server:

```bash
python -m http.server 8080
# then open http://localhost:8080/
```

## Structure

```text
.
├── index.html
├── styles.css
├── app.js
├── favicon.svg
├── banner.png / og-image.png
├── robots.txt
├── sitemap.xml
└── assets/
    ├── banners/      # 13 language banners
    └── screenshots/  # LarpX Next screenshot
```

---

<div align="center">

Handcrafted · 2026 · [sunsetcomp](https://github.com/sunsetcomp) · [Fluxer](https://fluxer.gg/lwgea7Sl)

</div>
