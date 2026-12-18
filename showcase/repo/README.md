<div align="center">

<img src="banner.png" width="100%" alt="Sunset Showcase — работы и эксперименты sunsetcomp" />

<br/><br/>

[![Showcase website](https://img.shields.io/badge/🌐%20SHOWCASE-OPEN-FF5A3C?style=for-the-badge&labelColor=12131A)](https://sunsetcomp.github.io/showcase/)
[![GitHub profile](https://img.shields.io/badge/👤%20GITHUB-sunsetcomp-3157FF?style=for-the-badge&labelColor=12131A)](https://github.com/sunsetcomp)
[![LarpX Next](https://img.shields.io/badge/⭐%20LARPX-NEXT-f5b82e?style=for-the-badge&labelColor=12131A)](https://github.com/sunsetcomp/LarpX)

</div>

# Sunset Showcase

Второй сайт-портфолио **sunsetcomp**: все работы в одном месте — от нативного лаунчера **LarpX Next** до коллекции мини-проектов на **12 языках программирования**.

**Открыть сайт:** https://sunsetcomp.github.io/showcase/

Исходники сайта живут в папке [`showcase/`](https://github.com/sunsetcomp/sunsetcomp.github.io/tree/main/showcase) репозитория `sunsetcomp/sunsetcomp.github.io`.

## Что внутри

- **LarpX Next** — лаунчер для GTA VI Recomp на Rust + Tauri 2 + TypeScript: ИИ-помощник, онлайн-чат, оверлей, твики и автообновление.
- **12 языковых мини-проектов** — Python, Go, C++, Rust, JavaScript, Swift, Java, Kotlin, PHP, TypeScript, Lua, Zig. У каждого свой репозиторий, баннер, README и одинаковая маленькая CLI-утилита (`hello`, `fib`, `primes`).
- **Сайты** — Sunset City (GitHub-профиль в виде неонового города), LarpX Stats (живой дашборд проекта) и сам Sunset Showcase.

## Возможности сайта

- Адаптивный редакционный дизайн в светлой и тёмной теме.
- Фильтр работ по категориям и живой поиск по названиям и языкам.
- Карточки языков с баннерами и модальным окном: описание, быстрый старт и пример вывода.
- Живые счётчики GitHub API: количество репозиториев, звёзды, скачивания LarpX Next.
- SEO-мета-теги, Open Graph, JSON-LD и карта сайта.

## Локальный запуск

Сайт статический — достаточно открыть `index.html` или поднять простой HTTP-сервер:

```bash
python -m http.server 8080
# затем открыть http://localhost:8080/
```

## Структура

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
    ├── banners/      # 12 баннеров языков
    └── screenshots/  # скриншот LarpX Next
```

---

<div align="center">

Сделано вручную · 2026 · [sunsetcomp](https://github.com/sunsetcomp) · [Fluxer](https://fluxer.gg/lwgea7Sl)

</div>
