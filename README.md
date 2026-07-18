# Marginalia — Responsive Frontend Interface

**DecodeLabs Full Stack Development Internship — Project 1**

A small independent bookshop site, built as the required "responsive frontend interface for a simple web application." No frameworks, no build step — pure HTML, CSS, and JavaScript.

🔗 Live structure: `index.html` + `styles.css` + `script.js`

---

## What it is

Marginalia is a fictional local bookshop. Visitors can browse this week's shelf, filter books by genre, save titles to a reading list, and find visit/contact details — all in a layout that adapts from phone to tablet to desktop.

## Features

- **Semantic HTML5** — `header`, `nav`, `main`, `article`, `aside`, `footer` landmarks throughout
- **Responsive, mobile-first layout** — single column on phones, sidebar + grid from 768px, wider grid from 1024px
- **CSS Grid** for page-level structure, **Flexbox** for components (nav, cards, filters)
- **Container queries** on the book grid so cards reflow based on their own container, not just the viewport
- **Fluid typography** via `clamp()` — no jump between breakpoints
- **Interactive JavaScript**
  - Hamburger menu that opens/closes on mobile, disappears on larger screens
  - Genre filter buttons that show/hide books live
  - "Save" buttons with a running counter in the header
- **Accessibility** — skip link, visible focus states, `aria-pressed`/`aria-expanded` on interactive controls, `prefers-reduced-motion` respected

## Tech stack

| Layer | Tool |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (Grid, Flexbox, Container Queries, custom properties) |
| Behavior | Vanilla JavaScript (no libraries, no build tools) |
| Fonts | Montserrat (headings), Roboto (body) via Google Fonts |

## File structure

```
marginalia/
├── index.html      # page markup and content
├── styles.css       # all styling, tokens, and responsive rules
├── script.js         # nav toggle, filtering, save-list logic
└── README.md
```

## Running it locally

No installation or build step required.

**Option A — just open it**
Double-click `index.html`, or drag it into your browser.

**Option B — Live Server (recommended)**
1. Open the `marginalia` folder in VS Code
2. Install the **Live Server** extension (Ritwick Dey)
3. Right-click `index.html` → **Open with Live Server**
4. It opens at `http://127.0.0.1:5500` and auto-reloads on save

## Checking the responsive behavior

Open dev tools (`F12` or `Cmd+Opt+I`) → toggle device toolbar → resize, or drag the browser window and watch the layout shift at:
- **768px** — nav collapses into a horizontal bar, sidebar appears
- **1024px** — book grid moves from 2 to 3 columns

## Design notes

Color palette and type pairing follow the brief's 2025 aesthetic spec:

| Token | Hex | Use |
|---|---|---|
| Mocha Mousse | `#A5958F` | stability / secondary text accents |
| Ethereal Blue | `#A0D4E0` | trust / saved-pill background |
| Moonlit Grey | `#F2F0EA` | page background |
| Forest (added) | `#4B5D3A` | primary actions, active states |
| Amber (added) | `#D98E4A` | supporting accent |

Two type families only, per the brief's constraint: Montserrat for headlines, Roboto for body text.

---

Built for DecodeLabs · Batch 2026
