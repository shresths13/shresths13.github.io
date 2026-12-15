# Shresth Singh — Personal portfolio

Static, dependency-free portfolio. No analytics, trackers, credentials, build system or server required.

## Preview

Open `index.html` directly, or run `python3 -m http.server 8000` from this folder and visit http://localhost:8000.

## Publish on GitHub Pages (only after reviewing the content)

1. Create a **public** GitHub repository called `shresths13.github.io` if that name is unused on your account. If it already exists, inspect it first; don't overwrite it.
2. Upload the files from this folder at the repository root (not the enclosing folder). Commit to `main`.
3. In repository Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`, and Save.
4. Once GitHub Pages successfully deploys, check the site at `https://shresths13.github.io/`.

The site contains a public-safe copy of the resume (phone number omitted and unpublished lab metrics generalized). Review the resume, photo and all text before publishing. Update dates, education, incoming roles and project claims as they change. MarketMind figures describe documented synthetic experiments, not profits or a live trading record. The dashboard image belongs to the separate HFT Matching Engine project. The voice pipeline art is a diagram, not a screenshot.

## Files

- `index.html` — content and semantic structure
- `style.css` — responsive design, dark and light theme
- `script.js` — theme, mobile navigation, project filters, research result explorer and email copy
- `assets/` — profile photo, dashboard screenshot, favicon and public resume

Copyright © 2026 Shresth Singh. No open-source license is granted.

## Version 2 — Motion & interactive engineering lab

- Pointer-responsive projected 3D network, animated typography, card tilt, scroll progress, section reveals, and animated voice visualizer.
- Interactive browser limit-order-book demo: deterministic synthetic order flow, price-time matching, depth, chart, market buy/sell, run/pause, single step, and reset. Starts with a seeded 24-event preview; reset starts at event zero. This is a standalone educational JavaScript model, not the MarketMind C++ engine or real financial data.
- Quick navigation via Command/Ctrl+K; searchable links and keyboard support.
- Decorative motion toggle and respect for system reduced-motion preference. Simulated event playback pauses when the lab is offscreen or tab is hidden.
- No external JS dependencies, build steps, or network services are required for local functionality.

### Preview

Open `index.html` in a browser. On a Mac, after extracting the ZIP to Downloads:

```bash
open ~/Downloads/shresth-portfolio-v2/index.html
```

### Validation

JavaScript syntax and local asset references checked. Chromium interaction tests passed using an inline copy of the exact HTML, CSS, JavaScript and image assets (the test environment blocks file:// navigation). Tested market orders, run/pause/reset, research tabs, project filtering, command search, theme, motion toggle, mobile menu, and widths 320, 390, 768, 1024 and 1440 pixels. Actual local-file navigation and hosting still need verification on your Mac. Nothing is deployed.
