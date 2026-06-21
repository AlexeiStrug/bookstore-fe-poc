# Folio — Portal Website (multi-page, deployable)

A multi-page static build of the Folio portal. Every section is its own HTML page, sharing the design-system styles, the compiled component bundle, and a set of screen scripts. No build step — open in a browser or serve as static files.

## Pages
| File | Section |
|---|---|
| `index.html` | Genres / Catalog (home) — genre sidebar + catalog |
| `library.html` | My Library (6 shelves) |
| `book.html` | Book detail + "Read sample" reader |
| `profile.html` | Personal Cabinet |
| `balance.html` | Balance (reader wallet / author earnings) |
| `my-books.html` | My Books (authors) |
| `blog.html` | My Blog |
| `login.html` | Login / Register (2 accounts per email) |

Navigation between pages is real URL navigation. Current account, selected book, genre, and the **Design kit** theme persist in `localStorage`, so they carry across pages.

## Run on localhost
The pages load scripts with relative paths, so you need a static server (opening `index.html` via `file://` will be blocked by the browser for module/asset loading).

```bash
# from inside this folder:
python3 -m http.server 8000
# then open http://localhost:8000
```
or
```bash
npx serve .        # then open the printed URL
```

## Publish on GitHub Pages
This folder is named `docs/` on purpose — GitHub Pages can serve directly from it.

1. Push the repo to GitHub (this folder at `docs/`).
2. Repo **Settings → Pages**.
3. **Source:** *Deploy from a branch*. **Branch:** `main`, **Folder:** `/docs`.
4. Save. Your site appears at `https://<user>.github.io/<repo>/` in a minute or two.

> If you'd rather serve from the repo root, move the contents of `docs/` to the root and pick `/ (root)` as the Pages folder.

## Structure
```
docs/
  *.html              # the 8 pages
  styles.css          # design-system entry (imports tokens/)
  tokens/             # color, type, spacing, fonts (CSS custom properties)
  lib/folio-bundle.js # compiled Folio components (Button, BookCard, GenreNav, …)
  app/
    data.js           # genre taxonomy + sample catalog/blog/user + sample prose
    theme.js          # Design-kit presets + hex→ramp generator + localStorage (applied on load)
    kit.jsx           # the floating Design-kit panel widget
    shell.jsx         # header + primary nav + bottom nav + account switcher
    home/library/book-detail/cabinet/balance/my-books/blog/login.jsx  # screens
    site.js           # per-page bootstrap (mounts the right screen by data-page)
```

## Dependencies (loaded from CDN)
React 18, ReactDOM, Babel standalone (transpiles the `.jsx` in the browser), Lucide icons, and the four Google Fonts. An internet connection is required for these to load. For a fully offline/production build, precompile the JSX and self-host React, Lucide, and the fonts.

## Updating
- **Components changed?** Re-copy the project's compiled `_ds_bundle.js` into `lib/` **and rename it to `folio-bundle.js`** (the pages load that name).
- **Screens/theme changed?** Edit the files in `app/` directly — they are plain scripts, no build step.

## Note on GitHub Pages & the `.nojekyll` file
GitHub Pages runs Jekyll, which **ignores files/folders that start with `_`**. That's why the component bundle is named `folio-bundle.js` (not `_ds_bundle.js`) and why this folder includes an empty **`.nojekyll`** file — it tells Pages to serve every file as-is. Keep `.nojekyll` in the deployed folder.
