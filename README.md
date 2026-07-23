# The Art of Readable Code — Docs Site

A complete, searchable documentation build of **The Art of Readable Code** by Dustin
Boswell and Trevor Foucher (O'Reilly, 2011) — all 15 chapters and the appendix,
turned into a fast static docs site. Pure HTML, CSS, and vanilla JavaScript: no
build step, no framework, no dependencies.

> This is an unofficial, personal study companion. It is not affiliated with or
> endorsed by the authors or O'Reilly Media. All content is adapted from the
> original book for personal/educational use.

## Features

- **Every chapter, in full** — not summarized. Each chapter is its own page with
  its original subsections, tables, code samples, and "Key Idea" / "Advice" boxes.
- **Dark theme by default** (a warm charcoal, not pure black), with a one-click
  light theme, remembered via `localStorage`.
- **Instant search** — press `/` anywhere to search chapter and section titles.
- **Built-in syntax highlighting** — a small dependency-free tokenizer
  (`assets/js/highlight.js`) colors comments, strings, numbers, keywords, and
  function calls in every code block. No CDN required.
- **Per-chapter "on this page" outline** that tracks scroll position.
- **Copy buttons** on every code block.
- **Cheat sheet** (`cheatsheet.html`) — every Key Idea/Advice box in one place.
- **Glossary** (`glossary.html`) — an A–Z index of concepts, linking back into
  the chapters (a web-friendly rebuild of the book's own index).
- Fully responsive, with a collapsible sidebar on mobile.

## Project structure

```
.
├── index.html                 Landing page
├── cheatsheet.html             Quick-reference summary of every Key Idea/Advice
├── glossary.html                A–Z term index
├── chapters/
│   ├── ch01.html … ch15.html   One page per chapter
│   └── appendix.html           Appendix A: Further Reading
├── assets/
│   ├── css/style.css           The entire design system (dark + light themes)
│   ├── js/
│   │   ├── toc-data.js         Table-of-contents data (single source of truth)
│   │   ├── search-index.js     Section-level search index
│   │   ├── nav.js               Renders the sidebar + prev/next links
│   │   ├── highlight.js         Syntax highlighter
│   │   └── app.js                Theme toggle, search, progress bar, copy buttons
│   └── img/favicon.svg
└── README.md
```

## Running locally

No build step is required — it's static HTML. Just open `index.html` in a
browser, or serve the folder with any static file server for the best
experience (some browsers restrict `fetch`/module behavior on `file://`, but
this site doesn't use either, so opening the file directly works fine too):

```bash
# Option A: just open it
open index.html          # macOS
start index.html          # Windows

# Option B: serve it (recommended)
npx serve .
# or
python -m http.server 8000
```

## Hosting on GitHub Pages

1. Create a new GitHub repository and push this folder to it:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: docs site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

2. On GitHub, go to **Settings → Pages**.
3. Under **Source**, choose the `main` branch and the `/ (root)` folder.
4. Save. GitHub will publish the site at
   `https://<your-username>.github.io/<your-repo>/` within a minute or two.

No further configuration is needed — every path in this project is a relative
link, so it works whether it's served from a domain root or a repository
subpath.

## Customizing

- **Colors / theme**: all design tokens are CSS custom properties at the top of
  `assets/css/style.css` (`:root` for dark, `:root[data-theme="light"]` for
  light). Change the values there to retheme the whole site.
- **Navigation**: the sidebar, prev/next links, and search are all generated
  from `assets/js/toc-data.js` — add, remove, or reorder chapters there and
  every page updates automatically.
- **Content**: each chapter is a self-contained HTML file. Headings use
  `<h2 id="...">` / `<h3 id="...">` — keep the `id`s in sync with
  `assets/js/search-index.js` if you rename a section.

## Credits

Content adapted from *The Art of Readable Code* by Dustin Boswell and Trevor
Foucher, published by O'Reilly Media (ISBN 978-0-596-80229-5). All rights to
the original text belong to the authors and publisher.
