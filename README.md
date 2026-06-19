# Folio Portal — UI Kit

A high-fidelity, clickable recreation of the Folio reader/author portal. Open `index.html` for the full interactive prototype.

## What it demonstrates
- **Homepage / Genre catalog** (`Homepage.jsx`) — the always-visible expandable **genre sidebar** beside a full-width catalog: ink-blue hero, Trending, Browse-by-genre chips, New arrivals, Free this month.
- **My Library** (`MyLibrary.jsx`) — the six shelves (Reading Now · Want to Read · Read · Favorites · Purchased · Gift) as no-reload tabs, with a **privacy toggle** and **sort** (date / A–Z / rating).
- **Book Detail** (`BookDetail.jsx`) — cover, rating, price, description, metadata, Add-to-Library, author follow, and a **"Read sample" reader**: a paginated modal of the book's opening pages (drop-cap, prev/next + keyboard ←/→, progress bar, Esc to close) ending in an Add-to-Library CTA. Sample text lives in `data.js` (`SAMPLE`).
- **Personal Cabinet** (`Cabinet.jsx`) — avatar + name, followers/following (hideable), books & blog tabs, the **two-pen-names** explainer, logout.
- **Balance** (`Balance.jsx`) — switches between **reader wallet (recharge)** and **author earnings (withdraw)**, with activity history.
- **My Books** (`MyBooks.jsx`, authors) — publish / edit / delete table with sales stats.
- **My Blog** (`Blog.jsx`) — public author feed + composer.
- **Login / Register** (`Login.jsx`) — includes the **2-accounts-per-email** chooser.

## Golden rules honored
1. **My Library is first** in the primary nav and visually emphasized (filled ink pill when active).
2. **Genres are the homepage hero**, with the **genre sidebar always visible** on desktop (collapses on narrow widths).
3. **Two accounts per email** — switch pen names from the account menu (top-right); role drives the nav (My Books only for authors) and the Balance view.

## Design kit (live configurator)
Open the **Tweaks** toggle in the toolbar to reveal the **Design kit** panel — it re-themes the whole portal at runtime by overriding the design-system CSS custom properties on `:root`:
- **Brand** — 7 presets (Ink Blue · Forest · Plum · Charcoal · Burgundy · Espresso · Midnight) **+ Custom**: pick any hex and a full `--ink-50…950` tonal ramp is generated from it.
- **Accent** — 7 presets (Terracotta · Amber · Rose · Teal · Coral · Violet · Olive) **+ Custom hex** → generates the `--ember-*` ramp + `--rating`.
- **Background** — Warm paper · Cool white · Cream · Soft gray · Sand (`--paper-*` + surfaces)
- **Headline / Body font** — curated serif & sans families (`--font-display`, `--font-sans`)
- **Type scale** — 0.85×–1.2× multiplier across the whole `--text-*` ramp
- **Corners** — Compact · Default · Rounded (`--radius-*`)
- **Density** — Compact · Cozy · Comfortable (scales the `--space-*` ramp)
- **Elevation** — Flat · Soft · Lifted (`--shadow-*`)
- **Reset to Folio defaults**

The hex→ramp generator (HSL-based, fixed-lightness anchors per step) lives in `theme-presets.js` alongside the presets; the panel is wired in `index.html` via `tweaks-panel.jsx` + `useTweaks`. A **floating toggle button** (bottom-left) opens/closes the panel in addition to the toolbar's Tweaks switch. Because every component reads the tokens (never hard-coded colors/fonts), one change cascades everywhere.

## How it's built
- `index.html` wires routing + account/role state and mounts each screen. Plain `<script>` for `_ds_bundle.js` and `data.js`; `<script type="text/babel" src>` for each screen.
- Screens **compose the design-system components** from `window.FolioDesignSystem_baaf45` (Button, BookCard, GenreNav, Tabs, StatTile, …) — they don't re-implement primitives.
- Icons: **Lucide** via CDN. Book art: **typographic covers** (`BookCover`) — no stock imagery.
- `data.js` holds the genre taxonomy (11 categories + subgenres), a sample catalog, blog posts, and the demo user.

> This is a from-scratch product recreation (no prior codebase/Figma). It prioritizes component coverage and the brief's golden rules over exhaustively building every sub-view.
