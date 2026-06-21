/* @ds-bundle: {"format":3,"namespace":"FolioDesignSystem_baaf45","components":[{"name":"BookCard","sourcePath":"components/book/BookCard.jsx"},{"name":"COVER_THEMES","sourcePath":"components/book/BookCover.jsx"},{"name":"BookCover","sourcePath":"components/book/BookCover.jsx"},{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"StarRating","sourcePath":"components/core/StarRating.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"SearchBar","sourcePath":"components/forms/SearchBar.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Card","sourcePath":"components/layout/Card.jsx"},{"name":"StatTile","sourcePath":"components/layout/StatTile.jsx"},{"name":"GenreNav","sourcePath":"components/navigation/GenreNav.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/book/BookCard.jsx":"1075619aaa56","components/book/BookCover.jsx":"e790f3f78c55","components/core/Avatar.jsx":"f1739006c8ea","components/core/Badge.jsx":"0c64217db18d","components/core/Button.jsx":"4a14f4000f49","components/core/IconButton.jsx":"4c9aa7aec0e4","components/core/StarRating.jsx":"8f770562f3c1","components/forms/Input.jsx":"30bb544d9842","components/forms/SearchBar.jsx":"12d8c3c61048","components/forms/Switch.jsx":"54860f2a9a7a","components/layout/Card.jsx":"376eb5d8cb52","components/layout/StatTile.jsx":"233dbbf3b764","components/navigation/GenreNav.jsx":"bd934e8a4be9","components/navigation/Tabs.jsx":"2838d859db4b","ui_kits/portal/Balance.jsx":"2fb6399e5d27","ui_kits/portal/Blog.jsx":"6823f3ede6a3","ui_kits/portal/BookDetail.jsx":"951af6ff51c1","ui_kits/portal/Cabinet.jsx":"7bf3dbad0da5","ui_kits/portal/Homepage.jsx":"5cb854547bf4","ui_kits/portal/Login.jsx":"0eddb6a02937","ui_kits/portal/MyBooks.jsx":"bf47b988704c","ui_kits/portal/MyLibrary.jsx":"8dae69157417","ui_kits/portal/Shell.jsx":"044d51b88709","ui_kits/portal/data.js":"693510580868","ui_kits/portal/theme-presets.js":"628725a38f42","ui_kits/portal/tweaks-panel.jsx":"6591467622ed"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.FolioDesignSystem_baaf45 = window.FolioDesignSystem_baaf45 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/book/BookCover.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Genre-tinted cover themes: [bg, fg, ruleColor, eyebrowColor]
const COVER_THEMES = {
  ink: ['#1E3A5F', '#F0F5F9', '#C2603A', 'rgba(240,245,249,.7)'],
  night: ['#14273B', '#8AAAC7', '#356395', 'rgba(138,170,199,.85)'],
  ember: ['#9A3F1E', '#FBF0E9', '#F0C9B6', 'rgba(251,240,233,.75)'],
  forest: ['#2F5D50', '#E8F0EC', '#D99A2B', 'rgba(232,240,236,.7)'],
  plum: ['#4A3A63', '#EDE7F2', '#C2603A', 'rgba(237,231,242,.7)'],
  paper: ['#F7F1E7', '#14273B', '#C2603A', '#B14E29']
};
function pickTheme(key, seed = '') {
  if (key && COVER_THEMES[key]) return COVER_THEMES[key];
  const keys = Object.keys(COVER_THEMES);
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = h * 31 + seed.charCodeAt(i) >>> 0;
  return COVER_THEMES[keys[h % keys.length]];
}

/**
 * Folio's signature typographic book cover — no stock art.
 * Renders title + author on a genre-tinted block, or an image when `src` is set.
 */
function BookCover({
  title = 'Untitled',
  author = '',
  genre = '',
  theme,
  src = null,
  width = 150,
  radius,
  style = {},
  ...rest
}) {
  const [bg, fg, rule, eye] = pickTheme(theme, title + author);
  const w = typeof width === 'number' ? `${width}px` : width;
  const wrap = {
    width: w,
    aspectRatio: '2 / 3',
    borderRadius: radius ?? 'var(--radius-book)',
    boxShadow: 'var(--shadow-book)',
    overflow: 'hidden',
    flex: 'none',
    position: 'relative',
    ...style
  };
  if (src) {
    return /*#__PURE__*/React.createElement("div", _extends({
      style: wrap
    }, rest), /*#__PURE__*/React.createElement("img", {
      src: src,
      alt: title,
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }
    }));
  }
  const isPaper = bg[0] === '#' && bg.toUpperCase() === '#F7F1E7';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      ...wrap,
      background: bg,
      color: fg,
      border: isPaper ? '1px solid var(--paper-300)' : '1px solid rgba(255,255,255,.08)'
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(160deg, rgba(255,255,255,.12), transparent 55%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '100%',
      padding: '12% 11%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, genre && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 0.5rem var(--font-sans)',
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: eye
    }
  }, genre), /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 'auto',
      font: '600 clamp(13px, 12cqw, 20px)/1.1 var(--font-display)'
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 2,
      background: rule,
      opacity: .7,
      margin: '8% 0 6%'
    }
  }), author && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 0.56rem var(--font-sans)',
      letterSpacing: '.02em',
      opacity: .85
    }
  }, author)));
}
Object.assign(__ds_scope, { COVER_THEMES, BookCover });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/book/BookCover.jsx", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const PALETTE = ['#1E3A5F', '#9A3F1E', '#2F5D50', '#356395', '#C2603A', '#5A4A7A'];
function hashName(s = '') {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = h * 31 + s.charCodeAt(i) >>> 0;
  return h;
}
function initials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  return (parts[0][0] + (parts[1]?.[0] || '')).toUpperCase();
}
const SIZES = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 56,
  xl: 80
};

/** Round user avatar — image when provided, otherwise tinted initials. */
function Avatar({
  name = '',
  src = null,
  size = 'md',
  ring = false,
  style = {},
  ...rest
}) {
  const px = SIZES[size] || SIZES.md;
  const bg = PALETTE[hashName(name) % PALETTE.length];
  const base = {
    width: px,
    height: px,
    borderRadius: '999px',
    flex: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-sans)',
    fontWeight: 600,
    color: '#fff',
    fontSize: Math.round(px * 0.4),
    overflow: 'hidden',
    background: bg,
    boxShadow: ring ? '0 0 0 2px var(--surface-card), 0 0 0 4px var(--ink-200)' : 'none',
    ...style
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: base
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : initials(name));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let _injected = false;
function inject() {
  if (_injected || typeof document === 'undefined') return;
  _injected = true;
  const el = document.createElement('style');
  el.textContent = `
  .folio-badge {
    display: inline-flex; align-items: center; gap: 5px;
    font-family: var(--font-sans); font-weight: var(--weight-semibold);
    font-size: var(--text-xs); line-height: 1; letter-spacing: .01em;
    padding: 4px 9px; border-radius: var(--radius-pill); white-space: nowrap;
    border: 1px solid transparent;
  }
  .folio-badge--neutral { background: var(--slate-100); color: var(--slate-600); }
  .folio-badge--ink { background: var(--ink-50); color: var(--ink-700); }
  .folio-badge--accent { background: var(--ember-100); color: var(--ember-700); }
  .folio-badge--success { background: var(--success-100); color: var(--success-600); }
  .folio-badge--danger { background: var(--danger-100); color: var(--danger-600); }
  .folio-badge--warning { background: var(--warning-100); color: var(--warning-600); }
  .folio-badge--solid { background: var(--brand); color: #fff; }
  .folio-badge--outline { background: transparent; border-color: var(--border-default); color: var(--text-muted); }
  .folio-badge__dot { width: 6px; height: 6px; border-radius: 999px; background: currentColor; }
  `;
  document.head.appendChild(el);
}

/** Small status / category pill. */
function Badge({
  variant = 'neutral',
  dot = false,
  className = '',
  children,
  ...rest
}) {
  inject();
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['folio-badge', `folio-badge--${variant}`, className].filter(Boolean).join(' ')
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    className: "folio-badge__dot"
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let _injected = false;
function useFolioButtonStyles() {
  if (_injected || typeof document === 'undefined') return;
  _injected = true;
  const el = document.createElement('style');
  el.id = 'folio-button-styles';
  el.textContent = `
  .folio-btn {
    --_bg: var(--brand); --_fg: #fff; --_bd: transparent;
    display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2);
    font-family: var(--font-sans); font-weight: var(--weight-semibold);
    border: var(--border-width) solid var(--_bd); border-radius: var(--radius-md);
    background: var(--_bg); color: var(--_fg); cursor: pointer; white-space: nowrap;
    transition: background var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out);
    text-decoration: none; user-select: none;
  }
  .folio-btn:hover { text-decoration: none; }
  .folio-btn:active { transform: translateY(1px); }
  .folio-btn:focus-visible { outline: none; box-shadow: var(--shadow-focus); }
  .folio-btn[disabled] { opacity: .5; cursor: not-allowed; transform: none; }

  .folio-btn--sm { font-size: var(--text-sm); padding: 0 var(--space-3); height: 32px; }
  .folio-btn--md { font-size: var(--text-base); padding: 0 var(--space-5); height: 40px; }
  .folio-btn--lg { font-size: var(--text-md); padding: 0 var(--space-6); height: 48px; }
  .folio-btn--full { width: 100%; }

  .folio-btn--primary { --_bg: var(--brand); --_fg: #fff; }
  .folio-btn--primary:hover { --_bg: var(--brand-hover); }
  .folio-btn--accent { --_bg: var(--accent); --_fg: #fff; }
  .folio-btn--accent:hover { --_bg: var(--accent-hover); }
  .folio-btn--secondary { --_bg: var(--white); --_fg: var(--ink-800); --_bd: var(--border-default); }
  .folio-btn--secondary:hover { --_bg: var(--paper-100); }
  .folio-btn--ghost { --_bg: transparent; --_fg: var(--ink-700); }
  .folio-btn--ghost:hover { --_bg: var(--ink-50); }
  .folio-btn--success { --_bg: var(--success-500); --_fg: #fff; }
  .folio-btn--success:hover { --_bg: var(--success-600); }
  .folio-btn--danger { --_bg: var(--white); --_fg: var(--danger-600); --_bd: var(--danger-100); }
  .folio-btn--danger:hover { --_bg: var(--danger-100); }
  .folio-btn--solid-danger { --_bg: var(--danger-500); --_fg: #fff; }
  .folio-btn--solid-danger:hover { --_bg: var(--danger-600); }
  .folio-btn svg { width: 1.05em; height: 1.05em; }
  `;
  document.head.appendChild(el);
}

/**
 * Folio primary button. Variants map to the brand action hierarchy.
 */
function Button({
  variant = 'primary',
  size = 'md',
  icon = null,
  iconRight = null,
  fullWidth = false,
  as = 'button',
  className = '',
  children,
  ...rest
}) {
  useFolioButtonStyles();
  const Tag = as;
  const cls = ['folio-btn', `folio-btn--${variant}`, `folio-btn--${size}`, fullWidth ? 'folio-btn--full' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), icon, children ? /*#__PURE__*/React.createElement("span", null, children) : null, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let _injected = false;
function inject() {
  if (_injected || typeof document === 'undefined') return;
  _injected = true;
  const el = document.createElement('style');
  el.textContent = `
  .folio-iconbtn {
    display: inline-flex; align-items: center; justify-content: center;
    border: var(--border-width) solid transparent; border-radius: var(--radius-md);
    background: transparent; color: var(--ink-700); cursor: pointer;
    transition: background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out);
  }
  .folio-iconbtn:hover { background: var(--ink-50); }
  .folio-iconbtn:active { transform: translateY(1px); }
  .folio-iconbtn:focus-visible { outline: none; box-shadow: var(--shadow-focus); }
  .folio-iconbtn[disabled] { opacity: .45; cursor: not-allowed; }
  .folio-iconbtn--sm { width: 32px; height: 32px; }
  .folio-iconbtn--md { width: 40px; height: 40px; }
  .folio-iconbtn--lg { width: 48px; height: 48px; }
  .folio-iconbtn--solid { background: var(--brand); color: #fff; }
  .folio-iconbtn--solid:hover { background: var(--brand-hover); }
  .folio-iconbtn--outline { border-color: var(--border-default); }
  .folio-iconbtn--outline:hover { background: var(--paper-100); }
  .folio-iconbtn svg { width: 20px; height: 20px; }
  .folio-iconbtn--sm svg { width: 17px; height: 17px; }
  `;
  document.head.appendChild(el);
}

/** Square icon-only button for toolbars and card affordances. */
function IconButton({
  variant = 'plain',
  size = 'md',
  label,
  className = '',
  children,
  ...rest
}) {
  inject();
  const cls = ['folio-iconbtn', `folio-iconbtn--${size}`, variant !== 'plain' ? `folio-iconbtn--${variant}` : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    "aria-label": label,
    title: label
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/StarRating.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Star({
  fill
}) {
  // fill: 0..1
  const id = React.useId();
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 20 20",
    width: "1em",
    height: "1em",
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: id
  }, /*#__PURE__*/React.createElement("stop", {
    offset: `${fill * 100}%`,
    stopColor: "var(--rating)"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: `${fill * 100}%`,
    stopColor: "var(--paper-300)"
  }))), /*#__PURE__*/React.createElement("path", {
    d: "M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.2l-4.95 2.6.94-5.5-4-3.9 5.53-.8z",
    fill: `url(#${id})`
  }));
}

/** Five-star rating display with optional numeric value and review count. */
function StarRating({
  value = 0,
  count = null,
  size = 'md',
  showValue = true,
  style = {},
  ...rest
}) {
  const fontSize = size === 'sm' ? 13 : size === 'lg' ? 22 : 16;
  const stars = [0, 1, 2, 3, 4].map(i => Math.max(0, Math.min(1, value - i)));
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      fontSize,
      gap: 1
    },
    "aria-label": `${value} out of 5`
  }, stars.map((f, i) => /*#__PURE__*/React.createElement(Star, {
    key: i,
    fill: f
  }))), showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '600 var(--text-sm)/1 var(--font-mono)',
      color: 'var(--ink-800)'
    }
  }, value.toFixed(1)), count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-caption)',
      color: 'var(--text-faint)'
    }
  }, "(", count.toLocaleString(), ")"));
}
Object.assign(__ds_scope, { StarRating });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StarRating.jsx", error: String((e && e.message) || e) }); }

// components/book/BookCard.jsx
try { (() => {
let _injected = false;
function inject() {
  if (_injected || typeof document === 'undefined') return;
  _injected = true;
  const el = document.createElement('style');
  el.textContent = `
  .folio-bookcard { width: 100%; display: flex; flex-direction: column; gap: 10px; cursor: pointer; }
  .folio-bookcard__art { position: relative; transition: transform var(--dur-base) var(--ease-out); }
  .folio-bookcard:hover .folio-bookcard__art { transform: translateY(-4px); }
  .folio-bookcard__art > div { width: 100% !important; }
  .folio-bookcard__quick {
    position: absolute; left: 8px; right: 8px; bottom: 8px; opacity: 0;
    transform: translateY(6px); transition: opacity var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out);
  }
  .folio-bookcard:hover .folio-bookcard__quick { opacity: 1; transform: none; }
  .folio-bookcard__title { font: 600 var(--text-md)/1.2 var(--font-display); color: var(--text-heading); }
  .folio-bookcard__author { font: var(--type-caption); color: var(--text-muted); margin-top: 2px; }
  .folio-bookcard__meta { display: flex; align-items: center; justify-content: space-between; margin-top: 2px; }
  .folio-bookcard__price { font: 600 var(--text-base)/1 var(--font-mono); color: var(--ink-800); }
  .folio-bookcard__price--free { color: var(--success-600); }
  `;
  document.head.appendChild(el);
}

/** Catalog book card: cover, title, author, rating, price, hover quick-add. */
function BookCard({
  book = {},
  onAdd,
  onClick
}) {
  inject();
  const {
    title,
    author,
    genre,
    theme,
    cover,
    rating,
    ratingCount,
    price
  } = book;
  const free = price === 0 || price == null;
  return /*#__PURE__*/React.createElement("div", {
    className: "folio-bookcard",
    onClick: onClick
  }, /*#__PURE__*/React.createElement("div", {
    className: "folio-bookcard__art"
  }, /*#__PURE__*/React.createElement(__ds_scope.BookCover, {
    title: title,
    author: author,
    genre: genre,
    theme: theme,
    src: cover
  }), /*#__PURE__*/React.createElement("div", {
    className: "folio-bookcard__quick",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "sm",
    fullWidth: true,
    onClick: onAdd
  }, "\uFF0B Add to Library"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "folio-bookcard__title"
  }, title), /*#__PURE__*/React.createElement("div", {
    className: "folio-bookcard__author"
  }, author)), /*#__PURE__*/React.createElement("div", {
    className: "folio-bookcard__meta"
  }, rating != null ? /*#__PURE__*/React.createElement(__ds_scope.StarRating, {
    value: rating,
    count: ratingCount,
    size: "sm"
  }) : /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", {
    className: `folio-bookcard__price${free ? ' folio-bookcard__price--free' : ''}`
  }, free ? 'Free' : `$${Number(price).toFixed(2)}`)));
}
Object.assign(__ds_scope, { BookCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/book/BookCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let _injected = false;
function inject() {
  if (_injected || typeof document === 'undefined') return;
  _injected = true;
  const el = document.createElement('style');
  el.textContent = `
  .folio-field { display: flex; flex-direction: column; gap: 6px; }
  .folio-field__label { font: var(--type-label); color: var(--text-heading); }
  .folio-field__hint { font: var(--type-caption); color: var(--text-muted); }
  .folio-field__error { font: var(--type-caption); color: var(--danger-600); }
  .folio-input-wrap { position: relative; display: flex; align-items: center; }
  .folio-input {
    width: 100%; font: var(--type-body); color: var(--text-heading);
    background: var(--white); border: var(--border-width) solid var(--border-default);
    border-radius: var(--radius-md); padding: 0 var(--space-3); height: 40px;
    transition: border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
  }
  .folio-input::placeholder { color: var(--text-faint); }
  .folio-input:hover { border-color: var(--border-strong); }
  .folio-input:focus { outline: none; border-color: var(--border-focus); box-shadow: var(--shadow-focus); }
  .folio-input--has-icon { padding-left: 38px; }
  .folio-input--invalid { border-color: var(--danger-500); }
  .folio-input--invalid:focus { box-shadow: 0 0 0 3px var(--danger-100); }
  .folio-input__icon { position: absolute; left: 12px; display: flex; color: var(--text-faint); pointer-events: none; }
  .folio-input__icon svg { width: 18px; height: 18px; }
  .folio-input[disabled] { background: var(--paper-100); color: var(--text-faint); cursor: not-allowed; }
  `;
  document.head.appendChild(el);
}

/** Labeled text input with optional leading icon, hint, and error states. */
function Input({
  label,
  hint,
  error,
  icon = null,
  id,
  className = '',
  style = {},
  ...rest
}) {
  inject();
  const autoId = React.useId();
  const inputId = id || autoId;
  return /*#__PURE__*/React.createElement("div", {
    className: "folio-field",
    style: style
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "folio-field__label",
    htmlFor: inputId
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "folio-input-wrap"
  }, icon && /*#__PURE__*/React.createElement("span", {
    className: "folio-input__icon"
  }, icon), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    className: ['folio-input', icon ? 'folio-input--has-icon' : '', error ? 'folio-input--invalid' : '', className].filter(Boolean).join(' '),
    "aria-invalid": !!error
  }, rest))), error ? /*#__PURE__*/React.createElement("span", {
    className: "folio-field__error"
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    className: "folio-field__hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/SearchBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let _injected = false;
function inject() {
  if (_injected || typeof document === 'undefined') return;
  _injected = true;
  const el = document.createElement('style');
  el.textContent = `
  .folio-search { position: relative; display: flex; align-items: center; width: 100%; }
  .folio-search__icon { position: absolute; left: 14px; display: flex; color: var(--text-faint); pointer-events: none; }
  .folio-search__icon svg { width: 18px; height: 18px; }
  .folio-search input {
    width: 100%; font: var(--type-body); color: var(--text-heading);
    background: var(--paper-100); border: var(--border-width) solid transparent;
    border-radius: var(--radius-pill); height: 42px; padding: 0 16px 0 42px;
    transition: background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
  }
  .folio-search input::placeholder { color: var(--text-faint); }
  .folio-search input:hover { background: var(--paper-200); }
  .folio-search input:focus { outline: none; background: var(--white); border-color: var(--border-focus); box-shadow: var(--shadow-focus); }
  `;
  document.head.appendChild(el);
}

/** Pill-shaped catalog search field with a leading magnifier. */
function SearchBar({
  icon = null,
  placeholder = 'Search titles, authors, genres…',
  style = {},
  ...rest
}) {
  inject();
  return /*#__PURE__*/React.createElement("div", {
    className: "folio-search",
    style: style
  }, /*#__PURE__*/React.createElement("span", {
    className: "folio-search__icon"
  }, icon || /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 21l-4.3-4.3"
  }))), /*#__PURE__*/React.createElement("input", _extends({
    type: "search",
    placeholder: placeholder
  }, rest)));
}
Object.assign(__ds_scope, { SearchBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SearchBar.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let _injected = false;
function inject() {
  if (_injected || typeof document === 'undefined') return;
  _injected = true;
  const el = document.createElement('style');
  el.textContent = `
  .folio-switch { display: inline-flex; align-items: center; gap: 10px; cursor: pointer; user-select: none; }
  .folio-switch input { position: absolute; opacity: 0; width: 0; height: 0; }
  .folio-switch__track {
    width: 40px; height: 23px; border-radius: 999px; background: var(--slate-300);
    position: relative; flex: none; transition: background var(--dur-base) var(--ease-out);
  }
  .folio-switch__thumb {
    position: absolute; top: 2px; left: 2px; width: 19px; height: 19px; border-radius: 999px;
    background: #fff; box-shadow: var(--shadow-sm);
    transition: transform var(--dur-base) var(--ease-spring);
  }
  .folio-switch input:checked + .folio-switch__track { background: var(--brand); }
  .folio-switch input:checked + .folio-switch__track .folio-switch__thumb { transform: translateX(17px); }
  .folio-switch input:focus-visible + .folio-switch__track { box-shadow: var(--shadow-focus); }
  .folio-switch__label { font: var(--type-body); color: var(--text-heading); }
  .folio-switch[data-disabled="true"] { opacity: .5; cursor: not-allowed; }
  `;
  document.head.appendChild(el);
}

/** Accessible on/off toggle — used for privacy, visibility, settings. */
function Switch({
  checked,
  defaultChecked,
  onChange,
  label,
  disabled = false,
  style = {},
  ...rest
}) {
  inject();
  return /*#__PURE__*/React.createElement("label", {
    className: "folio-switch",
    "data-disabled": disabled,
    style: style
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: checked,
    defaultChecked: defaultChecked,
    onChange: onChange,
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "folio-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "folio-switch__thumb"
  })), label && /*#__PURE__*/React.createElement("span", {
    className: "folio-switch__label"
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/layout/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let _injected = false;
function inject() {
  if (_injected || typeof document === 'undefined') return;
  _injected = true;
  const el = document.createElement('style');
  el.textContent = `
  .folio-card {
    background: var(--surface-card); border: var(--border-width) solid var(--border-subtle);
    border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);
  }
  .folio-card--flat { box-shadow: none; }
  .folio-card--raised { box-shadow: var(--shadow-md); border-color: transparent; }
  .folio-card--interactive { cursor: pointer; transition: box-shadow var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out); }
  .folio-card--interactive:hover { box-shadow: var(--shadow-lg); transform: translateY(-2px); border-color: transparent; }
  .folio-card--pad-sm { padding: var(--space-4); }
  .folio-card--pad-md { padding: var(--space-6); }
  .folio-card--pad-lg { padding: var(--space-8); }
  `;
  document.head.appendChild(el);
}

/** Generic surface container with elevation + padding presets. */
function Card({
  elevation = 'default',
  padding = 'md',
  interactive = false,
  as = 'div',
  className = '',
  children,
  ...rest
}) {
  inject();
  const Tag = as;
  const cls = ['folio-card', elevation === 'flat' ? 'folio-card--flat' : elevation === 'raised' ? 'folio-card--raised' : '', interactive ? 'folio-card--interactive' : '', padding !== 'none' ? `folio-card--pad-${padding}` : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Card.jsx", error: String((e && e.message) || e) }); }

// components/layout/StatTile.jsx
try { (() => {
/** Compact metric tile for dashboards (balance, sales, followers). */
function StatTile({
  label,
  value,
  delta = null,
  icon = null,
  accent = false,
  style = {}
}) {
  const up = delta != null && delta >= 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: accent ? 'var(--ink-700)' : 'var(--surface-card)',
      border: '1px solid ' + (accent ? 'transparent' : 'var(--border-subtle)'),
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-5)',
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-eyebrow)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-caps)',
      color: accent ? 'var(--text-on-ink-muted)' : 'var(--text-faint)'
    }
  }, label), icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: accent ? 'var(--ember-400)' : 'var(--ink-400)',
      display: 'flex'
    }
  }, icon)), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '600 var(--text-3xl)/1 var(--font-mono)',
      color: accent ? '#fff' : 'var(--ink-900)',
      letterSpacing: '-0.01em'
    }
  }, value), delta != null && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-caption)',
      fontWeight: 600,
      color: up ? 'var(--success-600)' : 'var(--danger-600)'
    }
  }, up ? '▲' : '▼', " ", Math.abs(delta), "% ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: accent ? 'var(--text-on-ink-muted)' : 'var(--text-faint)',
      fontWeight: 400
    }
  }, "vs last month")));
}
Object.assign(__ds_scope, { StatTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/StatTile.jsx", error: String((e && e.message) || e) }); }

// components/navigation/GenreNav.jsx
try { (() => {
let _injected = false;
function inject() {
  if (_injected || typeof document === 'undefined') return;
  _injected = true;
  const el = document.createElement('style');
  el.textContent = `
  .folio-genrenav { display: flex; flex-direction: column; }
  .folio-genrenav__head { font: var(--type-eyebrow); text-transform: uppercase; letter-spacing: var(--tracking-caps); color: var(--text-faint); padding: 0 12px 10px; }
  .folio-genre-row {
    display: flex; align-items: center; gap: 10px; width: 100%; text-align: left;
    appearance: none; background: none; border: none; cursor: pointer;
    font: var(--type-label); color: var(--ink-900); padding: 9px 12px; border-radius: var(--radius-md);
    transition: background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out);
  }
  .folio-genre-row:hover { background: var(--ink-50); }
  .folio-genre-row[data-active="true"] { background: var(--ink-100); color: var(--ink-700); }
  .folio-genre-row__icon { width: 18px; height: 18px; flex: none; color: var(--ember-500); display: flex; }
  .folio-genre-row__icon svg { width: 18px; height: 18px; }
  .folio-genre-row__label { flex: 1; }
  .folio-genre-row__count { font: 600 var(--text-2xs) var(--font-mono); color: var(--text-faint); }
  .folio-genre-row__chev {
    width: 16px; height: 16px; color: var(--text-faint); transition: transform var(--dur-base) var(--ease-out);
  }
  .folio-genre-row[data-open="true"] .folio-genre-row__chev { transform: rotate(90deg); }
  .folio-genre-sub {
    overflow: hidden; display: grid; grid-template-rows: 0fr;
    transition: grid-template-rows var(--dur-slow) var(--ease-out);
  }
  .folio-genre-sub[data-open="true"] { grid-template-rows: 1fr; }
  .folio-genre-sub__inner { min-height: 0; }
  .folio-subgenre {
    display: block; width: 100%; text-align: left; appearance: none; background: none; border: none; cursor: pointer;
    font: var(--type-body); color: var(--text-muted); padding: 7px 12px 7px 40px; border-radius: var(--radius-sm);
    transition: color var(--dur-fast) var(--ease-out), background var(--dur-fast) var(--ease-out);
  }
  .folio-subgenre:hover { color: var(--ink-700); background: var(--ink-50); }
  .folio-subgenre[data-active="true"] { color: var(--ember-600); font-weight: 600; }
  `;
  document.head.appendChild(el);
}
function Chevron() {
  return /*#__PURE__*/React.createElement("svg", {
    className: "folio-genre-row__chev",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 6l6 6-6 6"
  }));
}

/** Always-visible, expandable genre menu for the catalog sidebar. */
function GenreNav({
  genres = [],
  activeId,
  activeSub,
  onSelect,
  title = 'Genres',
  style = {}
}) {
  inject();
  const [open, setOpen] = React.useState({});
  const toggle = id => setOpen(o => ({
    ...o,
    [id]: !o[id]
  }));
  return /*#__PURE__*/React.createElement("nav", {
    className: "folio-genrenav",
    style: style
  }, title && /*#__PURE__*/React.createElement("div", {
    className: "folio-genrenav__head"
  }, title), genres.map(g => {
    const isOpen = open[g.id] ?? activeId === g.id;
    const hasSubs = g.subgenres && g.subgenres.length > 0;
    return /*#__PURE__*/React.createElement("div", {
      key: g.id
    }, /*#__PURE__*/React.createElement("button", {
      className: "folio-genre-row",
      "data-active": activeId === g.id && !activeSub,
      "data-open": isOpen,
      onClick: () => {
        if (hasSubs) toggle(g.id);
        onSelect && onSelect(g.id, null);
      }
    }, g.icon && /*#__PURE__*/React.createElement("span", {
      className: "folio-genre-row__icon"
    }, g.icon), /*#__PURE__*/React.createElement("span", {
      className: "folio-genre-row__label"
    }, g.label), g.count != null && /*#__PURE__*/React.createElement("span", {
      className: "folio-genre-row__count"
    }, g.count), hasSubs && /*#__PURE__*/React.createElement(Chevron, null)), hasSubs && /*#__PURE__*/React.createElement("div", {
      className: "folio-genre-sub",
      "data-open": isOpen
    }, /*#__PURE__*/React.createElement("div", {
      className: "folio-genre-sub__inner"
    }, g.subgenres.map(s => {
      const sid = typeof s === 'string' ? s : s.id;
      const slabel = typeof s === 'string' ? s : s.label;
      return /*#__PURE__*/React.createElement("button", {
        key: sid,
        className: "folio-subgenre",
        "data-active": activeId === g.id && activeSub === sid,
        onClick: () => onSelect && onSelect(g.id, sid)
      }, slabel);
    }))));
  }));
}
Object.assign(__ds_scope, { GenreNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/GenreNav.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
let _injected = false;
function inject() {
  if (_injected || typeof document === 'undefined') return;
  _injected = true;
  const el = document.createElement('style');
  el.textContent = `
  .folio-tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--border-subtle); }
  .folio-tabs--pill { border: none; gap: 6px; }
  .folio-tab {
    appearance: none; background: none; border: none; cursor: pointer;
    font: var(--type-label); color: var(--text-muted); padding: 10px 14px;
    position: relative; display: inline-flex; align-items: center; gap: 7px;
    transition: color var(--dur-fast) var(--ease-out);
  }
  .folio-tab:hover { color: var(--text-heading); }
  .folio-tab[aria-selected="true"] { color: var(--brand); }
  .folio-tab[aria-selected="true"]::after {
    content: ''; position: absolute; left: 10px; right: 10px; bottom: -1px; height: 2px;
    background: var(--brand); border-radius: 2px;
  }
  .folio-tab__count {
    font: 600 var(--text-2xs)/1 var(--font-mono); padding: 2px 6px; border-radius: 999px;
    background: var(--slate-100); color: var(--text-muted);
  }
  .folio-tab[aria-selected="true"] .folio-tab__count { background: var(--ink-100); color: var(--ink-700); }
  .folio-tabs--pill .folio-tab { border-radius: var(--radius-pill); padding: 8px 16px; }
  .folio-tabs--pill .folio-tab[aria-selected="true"] { background: var(--brand); color: #fff; }
  .folio-tabs--pill .folio-tab[aria-selected="true"]::after { display: none; }
  .folio-tabs--pill .folio-tab[aria-selected="true"] .folio-tab__count { background: rgba(255,255,255,.22); color: #fff; }
  `;
  document.head.appendChild(el);
}

/** Tab strip — underline (default) or pill style. Items: {id,label,count?,icon?}. */
function Tabs({
  items = [],
  value,
  onChange,
  variant = 'underline',
  style = {}
}) {
  inject();
  return /*#__PURE__*/React.createElement("div", {
    className: `folio-tabs${variant === 'pill' ? ' folio-tabs--pill' : ''}`,
    role: "tablist",
    style: style
  }, items.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.id,
    role: "tab",
    "aria-selected": value === it.id,
    className: "folio-tab",
    onClick: () => onChange && onChange(it.id)
  }, it.icon, it.label, it.count != null && /*#__PURE__*/React.createElement("span", {
    className: "folio-tab__count"
  }, it.count))));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/Balance.jsx
try { (() => {
// Folio portal — Balance: reader wallet (recharge) vs author earnings (withdraw). window.FolioBalance
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const {
    StatTile,
    Button,
    Card,
    Badge,
    Tabs
  } = DS;
  const I = (n, s) => /*#__PURE__*/React.createElement("i", {
    "data-lucide": n,
    style: {
      width: s || 18,
      height: s || 18
    }
  });
  let styled = false;
  function inject() {
    if (styled) return;
    styled = true;
    const el = document.createElement('style');
    el.textContent = `
      .bal { max-width: var(--container-max); margin: 0 auto; padding: 28px 24px 60px; }
      .bal__title { font: 600 var(--text-4xl)/1 var(--font-display); letter-spacing: var(--tracking-tight); margin-bottom: 6px; }
      .bal__sub { font: var(--type-body); color: var(--text-muted); margin-bottom: 26px; }
      .bal__tiles { display: grid; grid-template-columns: repeat(3,1fr); gap: 18px; margin-bottom: 28px; }
      .bal__main { display: grid; grid-template-columns: 1.6fr 1fr; gap: 24px; align-items: start; }
      .tx { display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid var(--border-subtle); }
      .tx:last-child { border-bottom: none; }
      .tx__ic { width: 38px; height: 38px; border-radius: var(--radius-md); display: grid; place-items: center; flex: none; }
      .tx__amt { margin-left: auto; font: 600 var(--text-md) var(--font-mono); }
      .recharge { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; margin: 16px 0; }
      .recharge button { font: 600 var(--text-md) var(--font-mono); color: var(--ink-800); background: var(--white);
        border: 1px solid var(--border-default); border-radius: var(--radius-md); padding: 14px 0; cursor: pointer; }
      .recharge button[data-on="true"] { border-color: var(--ink-600); background: var(--ink-50); color: var(--ink-700); box-shadow: var(--shadow-focus); }
      @media (max-width: 800px) { .bal__main { grid-template-columns: 1fr; } .bal__tiles { grid-template-columns: 1fr; } }
      @media (max-width: 600px) { .bal { padding: 18px 16px 50px; } .bal__title { font-size: var(--text-3xl); } }
    `;
    document.head.appendChild(el);
  }
  const READER_TX = [{
    ic: 'arrow-down-left',
    tone: 'success',
    label: 'Wallet recharge',
    sub: 'Visa ···· 4421',
    amt: '+$25.00',
    date: 'Jun 16'
  }, {
    ic: 'book',
    tone: 'ink',
    label: 'The Ember Throne',
    sub: 'Purchase',
    amt: '−$4.99',
    date: 'Jun 15'
  }, {
    ic: 'gift',
    tone: 'accent',
    label: 'Gift · Spindrift',
    sub: 'To @lila',
    amt: '−$3.49',
    date: 'Jun 12'
  }, {
    ic: 'book',
    tone: 'ink',
    label: 'Gilded Ashes',
    sub: 'Purchase',
    amt: '−$3.99',
    date: 'Jun 8'
  }];
  const AUTHOR_TX = [{
    ic: 'arrow-up-right',
    tone: 'success',
    label: 'Royalty payout',
    sub: '17 sales',
    amt: '+$71.40',
    date: 'Jun 16'
  }, {
    ic: 'banknote',
    tone: 'ink',
    label: 'Withdrawal',
    sub: 'To bank ···· 0192',
    amt: '−$500.00',
    date: 'Jun 14'
  }, {
    ic: 'arrow-up-right',
    tone: 'success',
    label: 'Royalty payout',
    sub: '32 sales',
    amt: '+$128.90',
    date: 'Jun 9'
  }, {
    ic: 'sparkles',
    tone: 'accent',
    label: 'Featured bonus',
    sub: 'Trending list',
    amt: '+$20.00',
    date: 'Jun 3'
  }];
  const toneBg = {
    success: ['var(--success-100)', 'var(--success-600)'],
    ink: ['var(--ink-50)', 'var(--ink-700)'],
    accent: ['var(--ember-100)', 'var(--ember-600)']
  };
  function TxList({
    rows
  }) {
    return rows.map((t, i) => /*#__PURE__*/React.createElement("div", {
      className: "tx",
      key: i
    }, /*#__PURE__*/React.createElement("div", {
      className: "tx__ic",
      style: {
        background: toneBg[t.tone][0],
        color: toneBg[t.tone][1]
      }
    }, I(t.ic, 18)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-label)',
        color: 'var(--ink-900)'
      }
    }, t.label), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-caption)',
        color: 'var(--text-faint)'
      }
    }, t.sub, " \xB7 ", t.date)), /*#__PURE__*/React.createElement("span", {
      className: "tx__amt",
      style: {
        color: t.amt[0] === '+' ? 'var(--success-600)' : 'var(--ink-900)'
      }
    }, t.amt)));
  }
  function Balance({
    account,
    balance
  }) {
    inject();
    const isAuthor = account.role === 'author';
    const [view, setView] = React.useState(isAuthor ? 'author' : 'reader');
    const [amt, setAmt] = React.useState(25);
    React.useEffect(() => {
      window.lucide && window.lucide.createIcons();
    });
    const showAuthor = view === 'author';
    return /*#__PURE__*/React.createElement("div", {
      className: "bal"
    }, /*#__PURE__*/React.createElement("h1", {
      className: "bal__title"
    }, "Balance"), /*#__PURE__*/React.createElement("div", {
      className: "bal__sub"
    }, showAuthor ? 'Your earnings, payouts, and withdrawals.' : 'Your wallet for buying and gifting books.'), isAuthor && /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 22
      }
    }, /*#__PURE__*/React.createElement(Tabs, {
      variant: "pill",
      value: view,
      onChange: setView,
      items: [{
        id: 'reader',
        label: 'Reader wallet'
      }, {
        id: 'author',
        label: 'Author earnings'
      }]
    })), /*#__PURE__*/React.createElement("div", {
      className: "bal__tiles"
    }, showAuthor ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(StatTile, {
      label: "Available to withdraw",
      value: `$${balance.toLocaleString()}`,
      delta: 12,
      icon: I('wallet', 20),
      accent: true
    }), /*#__PURE__*/React.createElement(StatTile, {
      label: "This month",
      value: "$340.20",
      delta: 8,
      icon: I('trending-up', 20)
    }), /*#__PURE__*/React.createElement(StatTile, {
      label: "Lifetime earnings",
      value: "$11,902",
      icon: I('coins', 20)
    })) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(StatTile, {
      label: "Wallet balance",
      value: "$37.80",
      icon: I('wallet', 20),
      accent: true
    }), /*#__PURE__*/React.createElement(StatTile, {
      label: "Spent this year",
      value: "$214.50",
      icon: I('receipt', 20)
    }), /*#__PURE__*/React.createElement(StatTile, {
      label: "Books owned",
      value: "41",
      icon: I('book-marked', 20)
    }))), /*#__PURE__*/React.createElement("div", {
      className: "bal__main"
    }, /*#__PURE__*/React.createElement(Card, {
      padding: "lg"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("h3", {
      style: {
        font: '600 var(--text-xl) var(--font-display)'
      }
    }, "Recent activity"), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-label)',
        color: 'var(--text-link)',
        cursor: 'pointer'
      }
    }, "Export")), /*#__PURE__*/React.createElement(TxList, {
      rows: showAuthor ? AUTHOR_TX : READER_TX
    })), /*#__PURE__*/React.createElement(Card, {
      padding: "lg"
    }, showAuthor ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h3", {
      style: {
        font: '600 var(--text-xl) var(--font-display)',
        marginBottom: 6
      }
    }, "Withdraw funds"), /*#__PURE__*/React.createElement("p", {
      style: {
        font: 'var(--type-body)',
        color: 'var(--text-muted)',
        margin: '0 0 16px'
      }
    }, "$", balance.toLocaleString(), " available. Arrives in 1\u20132 business days."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '12px 14px',
        background: 'var(--paper-100)',
        borderRadius: 'var(--radius-md)',
        marginBottom: 16
      }
    }, I('building-2', 18), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-label)'
      }
    }, "Bank \xB7\xB7\xB7\xB7 0192"), /*#__PURE__*/React.createElement(Badge, {
      variant: "success",
      dot: true,
      style: {
        marginLeft: 'auto'
      }
    }, "Verified")), /*#__PURE__*/React.createElement(Button, {
      variant: "success",
      fullWidth: true,
      size: "lg",
      icon: I('banknote', 20)
    }, "Withdraw $", balance.toLocaleString())) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h3", {
      style: {
        font: '600 var(--text-xl) var(--font-display)',
        marginBottom: 6
      }
    }, "Recharge wallet"), /*#__PURE__*/React.createElement("p", {
      style: {
        font: 'var(--type-body)',
        color: 'var(--text-muted)',
        margin: '0 0 8px'
      }
    }, "Top up to buy and gift books instantly."), /*#__PURE__*/React.createElement("div", {
      className: "recharge"
    }, [10, 25, 50].map(v => /*#__PURE__*/React.createElement("button", {
      key: v,
      "data-on": amt === v,
      onClick: () => setAmt(v)
    }, "$", v))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '12px 14px',
        background: 'var(--paper-100)',
        borderRadius: 'var(--radius-md)',
        marginBottom: 16
      }
    }, I('credit-card', 18), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-label)'
      }
    }, "Visa \xB7\xB7\xB7\xB7 4421"), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-caption)',
        color: 'var(--text-link)',
        marginLeft: 'auto',
        cursor: 'pointer'
      }
    }, "Change")), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      fullWidth: true,
      size: "lg",
      icon: I('plus', 20)
    }, "Add $", amt, ".00 to wallet")))));
  }
  window.FolioBalance = Balance;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/Balance.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/Blog.jsx
try { (() => {
// Folio portal — My Blog: public feed + author composer. window.FolioBlog
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const {
    Avatar,
    Button,
    Badge,
    Card
  } = DS;
  const I = (n, s) => /*#__PURE__*/React.createElement("i", {
    "data-lucide": n,
    style: {
      width: s || 18,
      height: s || 18
    }
  });
  let styled = false;
  function inject() {
    if (styled) return;
    styled = true;
    const el = document.createElement('style');
    el.textContent = `
      .bg { max-width: 880px; margin: 0 auto; padding: 28px 24px 60px; }
      .bg__head { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 22px; }
      .bg__title { font: 600 var(--text-4xl)/1 var(--font-display); letter-spacing: var(--tracking-tight); }
      .bg__compose { display: flex; gap: 14px; align-items: center; padding: 16px 18px; margin-bottom: 26px; }
      .bg__fakeinput { flex: 1; font: var(--type-body); color: var(--text-faint); background: var(--paper-100);
        border-radius: var(--radius-pill); padding: 11px 18px; cursor: text; }
      .post { padding: 24px 0; border-bottom: 1px solid var(--border-subtle); }
      .post__by { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
      .post__name { font: var(--type-label); color: var(--ink-900); }
      .post__meta { font: var(--type-caption); color: var(--text-faint); }
      .post__title { font: 600 var(--text-2xl)/1.15 var(--font-display); color: var(--ink-950); margin: 0 0 10px; letter-spacing: var(--tracking-snug); }
      .post__body { font: var(--type-reading); color: var(--text-body); max-width: 64ch; }
      .post__foot { display: flex; gap: 20px; margin-top: 16px; font: var(--type-label); color: var(--text-muted); }
      .post__foot span { display: inline-flex; align-items: center; gap: 7px; cursor: pointer; }
      .post__foot span:hover { color: var(--ink-700); }
    `;
    document.head.appendChild(el);
  }
  function Blog({
    data,
    account
  }) {
    inject();
    React.useEffect(() => {
      window.lucide && window.lucide.createIcons();
    });
    const likes = [128, 86, 204];
    return /*#__PURE__*/React.createElement("div", {
      className: "bg"
    }, /*#__PURE__*/React.createElement("div", {
      className: "bg__head"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
      className: "bg__title"
    }, "My Blog"), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-body)',
        color: 'var(--text-muted)',
        marginTop: 8
      }
    }, "Author notes & spotlights \u2014 written by authors, read by everyone.")), /*#__PURE__*/React.createElement(Button, {
      variant: "accent",
      icon: I('feather', 18)
    }, "Write a post")), /*#__PURE__*/React.createElement(Card, {
      className: "bg__compose",
      elevation: "default",
      padding: "none"
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: account.name,
      size: "md"
    }), /*#__PURE__*/React.createElement("div", {
      className: "bg__fakeinput"
    }, "Share an update, ", account.name.split(' ')[0], "\u2026"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "sm"
    }, "Post")), data.BLOG.map((p, i) => /*#__PURE__*/React.createElement("article", {
      className: "post",
      key: p.id
    }, /*#__PURE__*/React.createElement("div", {
      className: "post__by"
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: p.author,
      size: "sm"
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "post__name"
    }, p.author), /*#__PURE__*/React.createElement("div", {
      className: "post__meta"
    }, p.date, " \xB7 ", p.read, " read")), /*#__PURE__*/React.createElement(Badge, {
      variant: "accent",
      style: {
        marginLeft: 'auto'
      }
    }, "Author spotlight")), /*#__PURE__*/React.createElement("h2", {
      className: "post__title"
    }, p.title), /*#__PURE__*/React.createElement("p", {
      className: "post__body"
    }, p.excerpt), /*#__PURE__*/React.createElement("div", {
      className: "post__foot"
    }, /*#__PURE__*/React.createElement("span", null, I('heart', 16), " ", likes[i]), /*#__PURE__*/React.createElement("span", null, I('message-circle', 16), " ", 12 + i * 7), /*#__PURE__*/React.createElement("span", null, I('bookmark', 16), " Save"), /*#__PURE__*/React.createElement("span", null, I('share-2', 16), " Share")))));
  }
  window.FolioBlog = Blog;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/Blog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/BookDetail.jsx
try { (() => {
// Folio portal — Book Detail. window.FolioBookDetail
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const {
    BookCover,
    StarRating,
    Button,
    Badge,
    Avatar,
    Card,
    IconButton
  } = DS;
  const I = (n, s) => /*#__PURE__*/React.createElement("i", {
    "data-lucide": n,
    style: {
      width: s || 18,
      height: s || 18
    }
  });
  let styled = false;
  function inject() {
    if (styled) return;
    styled = true;
    const el = document.createElement('style');
    el.textContent = `
      .bd { max-width: 980px; margin: 0 auto; padding: 28px 24px 60px; }
      .bd__back { display: inline-flex; align-items: center; gap: 7px; font: var(--type-label);
        color: var(--text-muted); cursor: pointer; margin-bottom: 22px; }
      .bd__back:hover { color: var(--ink-700); }
      .bd__top { display: grid; grid-template-columns: 232px 1fr; gap: 40px; align-items: start; }
      .bd__genre { font: var(--type-eyebrow); text-transform: uppercase; letter-spacing: var(--tracking-caps); color: var(--ember-600); }
      .bd__title { font: 600 var(--text-4xl)/1.05 var(--font-display); letter-spacing: var(--tracking-tight); margin: 10px 0 6px; }
      .bd__author { font: var(--type-body-lg); color: var(--text-muted); }
      .bd__row { display: flex; align-items: center; gap: 20px; margin: 18px 0 22px; flex-wrap: wrap; }
      .bd__price { font: 600 var(--text-3xl)/1 var(--font-mono); color: var(--ink-900); }
      .bd__price--free { color: var(--success-600); }
      .bd__meta { display: flex; gap: 28px; margin: 22px 0; padding: 18px 0; border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle); }
      .bd__metaitem .k { font: var(--type-caption); color: var(--text-faint); text-transform: uppercase; letter-spacing: .08em; }
      .bd__metaitem .v { font: 600 var(--text-md) var(--font-sans); color: var(--ink-900); margin-top: 3px; }
      .bd__desc { font: var(--type-reading); color: var(--text-body); max-width: 62ch; }
      .bd__author-card { display: flex; align-items: center; gap: 14px; margin-top: 30px; }
      @media (max-width: 760px) { .bd__top { grid-template-columns: 1fr; justify-items: center; text-align: center; } }
      @media (max-width: 600px) {
        .bd { padding: 18px 16px 50px; }
        .bd__title { font-size: var(--text-3xl); }
        .bd__row { justify-content: center; }
        .bd__meta { gap: 18px; flex-wrap: wrap; justify-content: center; }
        .rdr__page { padding: 28px 22px; }
      }

      /* Read-sample reader */
      .rdr__scrim { position: fixed; inset: 0; z-index: 900; background: var(--overlay-scrim);
        -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px);
        display: grid; place-items: center; padding: 24px; animation: rdrFade .2s var(--ease-out); }
      @keyframes rdrFade { from { opacity: 0; } to { opacity: 1; } }
      .rdr { width: min(680px, 100%); height: min(82vh, 760px); background: var(--surface-card);
        border-radius: var(--radius-xl); box-shadow: var(--shadow-xl); display: flex; flex-direction: column; overflow: hidden; }
      .rdr__bar { display: flex; align-items: center; gap: 12px; padding: 14px 18px; border-bottom: 1px solid var(--border-subtle); }
      .rdr__t { font: 600 var(--text-md) var(--font-display); color: var(--ink-900); line-height: 1.1; }
      .rdr__a { font: var(--type-caption); color: var(--text-muted); }
      .rdr__x { margin-left: auto; }
      .rdr__page { flex: 1; overflow-y: auto; padding: 40px clamp(28px, 7%, 64px); background: var(--surface-page); }
      .rdr__chap { font: var(--type-eyebrow); text-transform: uppercase; letter-spacing: var(--tracking-caps); color: var(--ember-600); margin-bottom: 14px; }
      .rdr__drop { font: var(--type-reading); color: var(--text-body); font-size: var(--text-md); max-width: 60ch; margin: 0 auto; }
      .rdr__drop p { margin: 0 0 1.1em; }
      .rdr__drop p:first-of-type::first-letter { font-family: var(--font-display); font-weight: 600;
        font-size: 3.1em; line-height: .8; float: left; padding: 6px 10px 0 0; color: var(--ink-800); }
      .rdr__end { max-width: 60ch; margin: 28px auto 0; padding: 22px; text-align: center; background: var(--surface-card);
        border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); }
      .rdr__foot { display: flex; align-items: center; gap: 14px; padding: 12px 18px; border-top: 1px solid var(--border-subtle); }
      .rdr__prog { flex: 1; height: 4px; border-radius: 999px; background: var(--paper-200); overflow: hidden; }
      .rdr__prog i { display: block; height: 100%; background: var(--ember-500); transition: width var(--dur-base) var(--ease-out); }
      .rdr__pg { font: var(--type-mono); color: var(--text-muted); min-width: 64px; text-align: center; }
    `;
    document.head.appendChild(el);
  }
  function MetaItem({
    k,
    v
  }) {
    return /*#__PURE__*/React.createElement("div", {
      className: "bd__metaitem"
    }, /*#__PURE__*/React.createElement("div", {
      className: "k"
    }, k), /*#__PURE__*/React.createElement("div", {
      className: "v"
    }, v));
  }

  // Paginated sample reader (one paragraph chunk per page).
  function SampleReader({
    book,
    onClose,
    onAdd
  }) {
    const data = window.FOLIO_DATA;
    const paras = book.sample || data.SAMPLE;
    const PER = 3;
    const pages = [];
    for (let i = 0; i < paras.length; i += PER) pages.push(paras.slice(i, i + PER));
    const total = pages.length;
    const [pg, setPg] = React.useState(0);
    const free = book.price === 0;
    React.useEffect(() => {
      window.lucide && window.lucide.createIcons();
    });
    React.useEffect(() => {
      const onKey = e => {
        if (e.key === 'Escape') onClose();
        if (e.key === 'ArrowRight') setPg(p => Math.min(total - 1, p + 1));
        if (e.key === 'ArrowLeft') setPg(p => Math.max(0, p - 1));
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [total, onClose]);
    const last = pg === total - 1;
    const pageRef = React.useRef(null);
    React.useEffect(() => {
      if (pageRef.current) pageRef.current.scrollTop = 0;
    }, [pg]);
    return /*#__PURE__*/React.createElement("div", {
      className: "rdr__scrim",
      onClick: onClose
    }, /*#__PURE__*/React.createElement("div", {
      className: "rdr",
      onClick: e => e.stopPropagation(),
      role: "dialog",
      "aria-label": `Sample of ${book.title}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "rdr__bar"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "rdr__t"
    }, book.title), /*#__PURE__*/React.createElement("div", {
      className: "rdr__a"
    }, "Free sample \xB7 by ", book.author)), /*#__PURE__*/React.createElement("div", {
      className: "rdr__x"
    }, /*#__PURE__*/React.createElement(IconButton, {
      variant: "plain",
      label: "Close",
      onClick: onClose
    }, I('x', 20)))), /*#__PURE__*/React.createElement("div", {
      className: "rdr__page",
      ref: pageRef
    }, pg === 0 && /*#__PURE__*/React.createElement("div", {
      className: "rdr__chap"
    }, "Chapter One \xB7 The Cold Throne"), /*#__PURE__*/React.createElement("div", {
      className: "rdr__drop"
    }, pages[pg].map((p, i) => /*#__PURE__*/React.createElement("p", {
      key: i
    }, p))), last && /*#__PURE__*/React.createElement("div", {
      className: "rdr__end"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: '600 var(--text-lg) var(--font-display)',
        color: 'var(--ink-900)',
        marginBottom: 6
      }
    }, data.SAMPLE_NOTE), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-body)',
        color: 'var(--text-muted)',
        marginBottom: 16
      }
    }, "Enjoying it? Keep reading the full book."), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      icon: I('plus', 18),
      onClick: () => {
        onAdd();
        onClose();
      }
    }, free ? 'Add to Library — Free' : `Add to Library · $${book.price.toFixed(2)}`))), /*#__PURE__*/React.createElement("div", {
      className: "rdr__foot"
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      icon: I('chevron-left', 18),
      disabled: pg === 0,
      onClick: () => setPg(p => Math.max(0, p - 1))
    }, "Prev"), /*#__PURE__*/React.createElement("div", {
      className: "rdr__prog"
    }, /*#__PURE__*/React.createElement("i", {
      style: {
        width: `${(pg + 1) / total * 100}%`
      }
    })), /*#__PURE__*/React.createElement("span", {
      className: "rdr__pg"
    }, pg + 1, " / ", total), /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      iconRight: I('chevron-right', 18),
      disabled: last,
      onClick: () => setPg(p => Math.min(total - 1, p + 1))
    }, "Next"))));
  }
  function BookDetail({
    book,
    onBack,
    onAdd
  }) {
    inject();
    const [reading, setReading] = React.useState(false);
    React.useEffect(() => {
      window.lucide && window.lucide.createIcons();
    });
    const free = book.price === 0;
    return /*#__PURE__*/React.createElement("div", {
      className: "bd"
    }, /*#__PURE__*/React.createElement("span", {
      className: "bd__back",
      onClick: onBack
    }, I('arrow-left', 16), " Back to catalog"), /*#__PURE__*/React.createElement("div", {
      className: "bd__top"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'sticky',
        top: 'calc(var(--header-height) + 24px)'
      }
    }, /*#__PURE__*/React.createElement(BookCover, {
      title: book.title,
      author: book.author,
      genre: book.genre,
      theme: book.theme,
      width: 232
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "bd__genre"
    }, book.genre), /*#__PURE__*/React.createElement("h1", {
      className: "bd__title"
    }, book.title), /*#__PURE__*/React.createElement("div", {
      className: "bd__author"
    }, "by ", book.author), /*#__PURE__*/React.createElement("div", {
      className: "bd__row"
    }, /*#__PURE__*/React.createElement(StarRating, {
      value: book.rating,
      count: book.ratingCount,
      size: "lg"
    }), (book.tags || []).map(t => /*#__PURE__*/React.createElement(Badge, {
      key: t,
      variant: t === 'Sale' ? 'danger' : t === 'Free' ? 'success' : t === 'New' ? 'accent' : 'ink'
    }, t))), /*#__PURE__*/React.createElement("div", {
      className: "bd__row"
    }, /*#__PURE__*/React.createElement("span", {
      className: `bd__price${free ? ' bd__price--free' : ''}`
    }, free ? 'Free' : `$${book.price.toFixed(2)}`), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "lg",
      icon: I('plus', 20),
      onClick: onAdd
    }, "Add to Library"), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "lg",
      icon: I('book-open', 20),
      onClick: () => setReading(true)
    }, "Read sample")), /*#__PURE__*/React.createElement("div", {
      className: "bd__meta"
    }, /*#__PURE__*/React.createElement(MetaItem, {
      k: "Pages",
      v: book.pages || '—'
    }), /*#__PURE__*/React.createElement(MetaItem, {
      k: "Genre",
      v: book.genre
    }), /*#__PURE__*/React.createElement(MetaItem, {
      k: "Rating",
      v: `${book.rating} / 5`
    }), /*#__PURE__*/React.createElement(MetaItem, {
      k: "Reviews",
      v: (book.ratingCount || 0).toLocaleString()
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        font: '600 var(--text-xl) var(--font-display)',
        margin: '0 0 12px'
      }
    }, "About this book"), /*#__PURE__*/React.createElement("p", {
      className: "bd__desc"
    }, book.description || window.FOLIO_DATA.DESC), /*#__PURE__*/React.createElement("div", {
      className: "bd__author-card"
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: book.author,
      size: "lg"
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: '600 var(--text-md) var(--font-display)',
        color: 'var(--ink-900)'
      }
    }, book.author), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-caption)',
        color: 'var(--text-muted)'
      }
    }, "Indie author on Folio \xB7 Follow for new releases")), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      style: {
        marginLeft: 'auto'
      },
      icon: I('plus', 16)
    }, "Follow")))), reading && /*#__PURE__*/React.createElement(SampleReader, {
      book: book,
      onClose: () => setReading(false),
      onAdd: onAdd
    }));
  }
  window.FolioBookDetail = BookDetail;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/BookDetail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/Cabinet.jsx
try { (() => {
// Folio portal — Personal Cabinet (profile). window.FolioCabinet
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const {
    Avatar,
    Button,
    Tabs,
    Switch,
    BookCard,
    Badge,
    Card
  } = DS;
  const I = (n, s) => /*#__PURE__*/React.createElement("i", {
    "data-lucide": n,
    style: {
      width: s || 18,
      height: s || 18
    }
  });
  let styled = false;
  function inject() {
    if (styled) return;
    styled = true;
    const el = document.createElement('style');
    el.textContent = `
      .cab { max-width: var(--container-max); margin: 0 auto; padding: 28px 24px 60px; }
      .cab__banner { height: 132px; border-radius: var(--radius-xl) var(--radius-xl) 0 0;
        background: linear-gradient(120deg, var(--ink-800), var(--ink-600)); position: relative; }
      .cab__id { display: flex; align-items: center; gap: 18px; padding: 0 28px; margin-top: -34px; position: relative; }
      .cab__idcard { flex: 1; display: flex; align-items: flex-end; gap: 18px; }
      .cab__name { font: 600 var(--text-3xl)/1 var(--font-display); color: var(--ink-950); }
      .cab__handle { font: var(--type-body); color: var(--text-muted); margin-top: 4px; }
      .cab__body { background: var(--white); border: 1px solid var(--border-subtle); border-top: none;
        border-radius: 0 0 var(--radius-xl) var(--radius-xl); padding: 0 28px 28px; }
      .cab__statbar { display: flex; gap: 36px; padding: 22px 0; border-bottom: 1px solid var(--border-subtle); }
      .cab__stat .n { font: 600 var(--text-2xl) var(--font-mono); color: var(--ink-900); }
      .cab__stat .l { font: var(--type-caption); color: var(--text-muted); }
      .cab__bio { font: var(--type-body-lg); color: var(--text-body); max-width: 64ch; margin: 20px 0; }
      .cab__grid { display: grid; grid-template-columns: repeat(5,1fr); gap: 22px; margin-top: 22px; }
      .blogitem { display: flex; gap: 16px; padding: 18px 0; border-bottom: 1px solid var(--border-subtle); }
      @media (max-width: 900px) { .cab__grid { grid-template-columns: repeat(2,1fr); } }
      @media (max-width: 600px) {
        .cab { padding: 16px 12px 50px; }
        .cab__id { flex-direction: column; align-items: flex-start; padding: 0 16px; }
        .cab__idcard { flex-direction: column; align-items: flex-start; gap: 12px; width: 100%; }
        .cab__idcard > div:last-child { margin-left: 0 !important; }
        .cab__body { padding: 0 16px 24px; }
        .cab__statbar { gap: 22px; flex-wrap: wrap; }
        .cab__name { font-size: var(--text-2xl); }
      }
    `;
    document.head.appendChild(el);
  }
  function Cabinet({
    data,
    account,
    onOpenBook,
    onRoute
  }) {
    inject();
    const [tab, setTab] = React.useState('books');
    const [hideFollow, setHideFollow] = React.useState(false);
    React.useEffect(() => {
      window.lucide && window.lucide.createIcons();
    });
    const u = data.USER;
    const isAuthor = account.role === 'author';
    const tabs = [{
      id: 'books',
      label: 'Books',
      count: u.books
    }, {
      id: 'blog',
      label: 'Blog',
      count: data.BLOG.length
    }, {
      id: 'about',
      label: 'About'
    }];
    return /*#__PURE__*/React.createElement("div", {
      className: "cab"
    }, /*#__PURE__*/React.createElement("div", {
      className: "cab__banner"
    }), /*#__PURE__*/React.createElement("div", {
      className: "cab__id"
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: account.name,
      size: "xl",
      ring: true
    }), /*#__PURE__*/React.createElement("div", {
      className: "cab__idcard"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        paddingBottom: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "cab__name"
    }, account.name), isAuthor && /*#__PURE__*/React.createElement(Badge, {
      variant: "accent"
    }, "Author")), /*#__PURE__*/React.createElement("div", {
      className: "cab__handle"
    }, u.handle, " \xB7 also writes as ", account.name === u.name ? u.pen : u.name)), /*#__PURE__*/React.createElement("div", {
      style: {
        marginLeft: 'auto',
        display: 'flex',
        gap: 10,
        paddingBottom: 6
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      icon: I('settings', 16),
      onClick: () => onRoute('balance')
    }, "Settings"), /*#__PURE__*/React.createElement(Button, {
      variant: "danger",
      icon: I('log-out', 16),
      onClick: () => onRoute('login')
    }, "Log out")))), /*#__PURE__*/React.createElement("div", {
      className: "cab__body"
    }, /*#__PURE__*/React.createElement("div", {
      className: "cab__statbar"
    }, !hideFollow && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "cab__stat"
    }, /*#__PURE__*/React.createElement("div", {
      className: "n"
    }, u.followers.toLocaleString()), /*#__PURE__*/React.createElement("div", {
      className: "l"
    }, "Followers")), /*#__PURE__*/React.createElement("div", {
      className: "cab__stat"
    }, /*#__PURE__*/React.createElement("div", {
      className: "n"
    }, u.following), /*#__PURE__*/React.createElement("div", {
      className: "l"
    }, "Following"))), /*#__PURE__*/React.createElement("div", {
      className: "cab__stat"
    }, /*#__PURE__*/React.createElement("div", {
      className: "n"
    }, u.books), /*#__PURE__*/React.createElement("div", {
      className: "l"
    }, "Books")), /*#__PURE__*/React.createElement("div", {
      className: "cab__stat"
    }, /*#__PURE__*/React.createElement("div", {
      className: "n"
    }, u.library.read), /*#__PURE__*/React.createElement("div", {
      className: "l"
    }, "Read")), /*#__PURE__*/React.createElement("div", {
      style: {
        marginLeft: 'auto',
        alignSelf: 'center'
      }
    }, /*#__PURE__*/React.createElement(Switch, {
      label: "Hide followers",
      checked: hideFollow,
      onChange: e => setHideFollow(e.target.checked)
    }))), /*#__PURE__*/React.createElement("p", {
      className: "cab__bio"
    }, u.bio), /*#__PURE__*/React.createElement(Tabs, {
      items: tabs,
      value: tab,
      onChange: setTab
    }), tab === 'books' && /*#__PURE__*/React.createElement("div", {
      className: "cab__grid"
    }, data.BOOKS.filter(b => b.author === u.name || b.author === u.pen).slice(0, 5).map((b, i) => /*#__PURE__*/React.createElement(BookCard, {
      key: i,
      book: b,
      onClick: () => onOpenBook(b)
    }))), tab === 'blog' && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8
      }
    }, data.BLOG.map(p => /*#__PURE__*/React.createElement("div", {
      className: "blogitem",
      key: p.id
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: '600 var(--text-lg) var(--font-display)',
        color: 'var(--ink-900)'
      }
    }, p.title), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-body)',
        color: 'var(--text-muted)',
        margin: '6px 0 8px'
      }
    }, p.excerpt), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-caption)',
        color: 'var(--text-faint)'
      }
    }, p.date, " \xB7 ", p.read, " read"))))), tab === 'about' && /*#__PURE__*/React.createElement("p", {
      className: "cab__bio",
      style: {
        marginTop: 22
      }
    }, "Folio account since 2023. Two pen names under one email: ", /*#__PURE__*/React.createElement("strong", null, u.name), " (epic & romantic fantasy) and ", /*#__PURE__*/React.createElement("strong", null, u.pen), " (contemporary romance). Switch between them anytime from the account menu \u2014 each keeps its own library, books, and blog.")));
  }
  window.FolioCabinet = Cabinet;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/Cabinet.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/Homepage.jsx
try { (() => {
// Folio portal — Homepage: always-visible genre sidebar + full-width catalog. window.FolioHome
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const {
    GenreNav,
    BookCard,
    Badge,
    Button,
    BookCover
  } = DS;
  const I = (n, s) => /*#__PURE__*/React.createElement("i", {
    "data-lucide": n,
    style: {
      width: s || 18,
      height: s || 18
    }
  });
  let styled = false;
  function inject() {
    if (styled) return;
    styled = true;
    const el = document.createElement('style');
    el.textContent = `
      .home { max-width: var(--container-max); margin: 0 auto; padding: 24px;
        display: grid; grid-template-columns: var(--sidebar-width) 1fr; gap: 32px; align-items: start; }
      .home__side { position: sticky; top: calc(var(--header-height) + 24px); }
      .home__sidecard { background: var(--white); border: 1px solid var(--border-subtle);
        border-radius: var(--radius-lg); padding: 16px 8px; box-shadow: var(--shadow-sm); }
      .home__hero { position: relative; overflow: hidden; border-radius: var(--radius-xl);
        background: var(--ink-900); color: var(--text-on-ink); padding: 40px 44px; display: flex;
        align-items: center; gap: 32px; }
      .home__hero h1 { color: #fff; font: 600 var(--text-4xl)/1.05 var(--font-display);
        letter-spacing: var(--tracking-tight); margin: 0 0 12px; }
      .sec { margin-top: 40px; }
      .sec__head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 18px; }
      .sec__head h2 { font: 600 var(--text-2xl)/1 var(--font-display); }
      .sec__link { font: var(--type-label); color: var(--text-link); cursor: pointer; }
      .grid-books { display: grid; grid-template-columns: repeat(5, 1fr); gap: 24px; }
      .chips { display: flex; flex-wrap: wrap; gap: 8px; }
      .chip { font: var(--type-label); color: var(--ink-800); background: var(--white);
        border: 1px solid var(--border-default); border-radius: var(--radius-pill); padding: 7px 14px; cursor: pointer;
        transition: background var(--dur-fast) var(--ease-out), border-color var(--dur-fast); }
      .chip:hover { background: var(--paper-100); border-color: var(--border-strong); }
      @media (max-width: 900px) { .home { grid-template-columns: 1fr; } .home__side { display: none; } .grid-books { grid-template-columns: repeat(2,1fr); } }
      @media (max-width: 600px) {
        .home { padding: 16px; }
        .home__hero { flex-direction: column; align-items: flex-start; padding: 26px 22px; gap: 20px; }
        .home__hero h1 { font-size: var(--text-3xl); }
        .home__hero > div:last-child { align-self: center; }
        .sec { margin-top: 30px; }
        .grid-books { gap: 16px; }
      }
    `;
    document.head.appendChild(el);
  }
  function Section({
    title,
    link,
    books,
    onOpen,
    onAdd,
    cols
  }) {
    return /*#__PURE__*/React.createElement("section", {
      className: "sec"
    }, /*#__PURE__*/React.createElement("div", {
      className: "sec__head"
    }, /*#__PURE__*/React.createElement("h2", null, title), link && /*#__PURE__*/React.createElement("span", {
      className: "sec__link"
    }, link, " \u2192")), /*#__PURE__*/React.createElement("div", {
      className: "grid-books",
      style: cols ? {
        gridTemplateColumns: `repeat(${cols},1fr)`
      } : null
    }, books.map((b, i) => /*#__PURE__*/React.createElement(BookCard, {
      key: i,
      book: b,
      onClick: () => onOpen(b),
      onAdd: e => onAdd(b, e)
    }))));
  }
  function Homepage({
    data,
    onSelectGenre,
    onOpenBook,
    onAdd,
    activeGenre,
    activeSub
  }) {
    inject();
    React.useEffect(() => {
      window.lucide && window.lucide.createIcons();
    });
    const genres = data.GENRES.map(g => ({
      ...g,
      icon: I(g.icon)
    }));
    const featured = data.BOOKS[0];
    const trending = data.BOOKS.slice(1, 6);
    const newArrivals = data.BOOKS.slice(6, 11);
    const free = data.BOOKS.filter(b => b.price === 0).slice(0, 5);
    return /*#__PURE__*/React.createElement("div", {
      className: "home"
    }, /*#__PURE__*/React.createElement("aside", {
      className: "home__side"
    }, /*#__PURE__*/React.createElement("div", {
      className: "home__sidecard"
    }, /*#__PURE__*/React.createElement(GenreNav, {
      genres: genres,
      activeId: activeGenre,
      activeSub: activeSub,
      onSelect: onSelectGenre
    }))), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("div", {
      className: "home__hero"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-eyebrow)',
        textTransform: 'uppercase',
        letterSpacing: 'var(--tracking-caps)',
        color: 'var(--ember-400)'
      }
    }, "Featured this week"), /*#__PURE__*/React.createElement("h1", null, "Stories worth keeping."), /*#__PURE__*/React.createElement("p", {
      style: {
        color: 'var(--text-on-ink-muted)',
        font: 'var(--type-body-lg)',
        maxWidth: 460,
        margin: '0 0 22px'
      }
    }, "Discover indie authors across ", data.GENRES.length, " genres. Build a library that\u2019s entirely your own."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "accent",
      onClick: () => onOpenBook(featured)
    }, "Start reading"), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      onClick: () => onSelectGenre('fantasy', null)
    }, "Browse catalog"))), /*#__PURE__*/React.createElement("div", {
      onClick: () => onOpenBook(featured),
      style: {
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement(BookCover, {
      title: featured.title,
      author: featured.author,
      genre: featured.genre,
      theme: featured.theme,
      width: 172
    }))), /*#__PURE__*/React.createElement(Section, {
      title: "Trending now",
      link: "See all",
      books: trending,
      onOpen: onOpenBook,
      onAdd: onAdd
    }), /*#__PURE__*/React.createElement("section", {
      className: "sec"
    }, /*#__PURE__*/React.createElement("div", {
      className: "sec__head"
    }, /*#__PURE__*/React.createElement("h2", null, "Browse by genre")), /*#__PURE__*/React.createElement("div", {
      className: "chips"
    }, data.GENRES.map(g => /*#__PURE__*/React.createElement("span", {
      key: g.id,
      className: "chip",
      onClick: () => onSelectGenre(g.id, null)
    }, g.label)))), /*#__PURE__*/React.createElement(Section, {
      title: "New arrivals",
      link: "See all",
      books: newArrivals,
      onOpen: onOpenBook,
      onAdd: onAdd
    }), free.length > 0 && /*#__PURE__*/React.createElement(Section, {
      title: "Free this month",
      link: "See all",
      books: free,
      onOpen: onOpenBook,
      onAdd: onAdd
    })));
  }
  window.FolioHome = Homepage;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/Homepage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/Login.jsx
try { (() => {
// Folio portal — Login / Register with 2 accounts per email. window.FolioLogin
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const {
    Input,
    Button,
    Avatar,
    Badge
  } = DS;
  const I = (n, s) => /*#__PURE__*/React.createElement("i", {
    "data-lucide": n,
    style: {
      width: s || 18,
      height: s || 18
    }
  });
  let styled = false;
  function inject() {
    if (styled) return;
    styled = true;
    const el = document.createElement('style');
    el.textContent = `
      .lg { min-height: calc(100vh - var(--header-height)); display: grid; grid-template-columns: 1fr 1fr; }
      .lg__art { background: var(--ink-900); color: var(--text-on-ink); padding: 56px; display: flex; flex-direction: column; justify-content: space-between; }
      .lg__art h2 { color: #fff; font: 600 var(--text-4xl)/1.1 var(--font-display); letter-spacing: var(--tracking-tight); }
      .lg__panel { display: grid; place-items: center; padding: 48px 24px; }
      .lg__card { width: 100%; max-width: 380px; }
      .lg__h { font: 600 var(--text-3xl) var(--font-display); letter-spacing: var(--tracking-tight); }
      .lg__seg { display: flex; gap: 4px; background: var(--paper-100); border-radius: var(--radius-md); padding: 4px; margin: 20px 0 24px; }
      .lg__seg button { flex: 1; appearance: none; border: none; background: none; cursor: pointer; padding: 9px 0;
        border-radius: var(--radius-sm); font: var(--type-label); color: var(--text-muted); }
      .lg__seg button[data-on="true"] { background: var(--white); color: var(--ink-800); box-shadow: var(--shadow-sm); }
      .lg__accts { display: flex; flex-direction: column; gap: 10px; margin: 18px 0; }
      .lg__acct { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border: 1px solid var(--border-default);
        border-radius: var(--radius-md); cursor: pointer; background: var(--white); text-align: left; width: 100%; transition: border-color var(--dur-fast), background var(--dur-fast); }
      .lg__acct:hover { border-color: var(--ink-400); background: var(--ink-50); }
      .lg__note { display: flex; gap: 10px; padding: 12px 14px; background: var(--ember-50); border: 1px solid var(--ember-100);
        border-radius: var(--radius-md); font: var(--type-caption); color: var(--ember-700); margin-top: 18px; }
      @media (max-width: 820px) { .lg { grid-template-columns: 1fr; } .lg__art { display: none; } }
    `;
    document.head.appendChild(el);
  }
  function Login({
    accounts,
    onLogin
  }) {
    inject();
    const [mode, setMode] = React.useState('login'); // login | register
    const [step, setStep] = React.useState('email'); // email | choose
    React.useEffect(() => {
      window.lucide && window.lucide.createIcons();
    });
    return /*#__PURE__*/React.createElement("div", {
      className: "lg"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lg__art"
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/folio-logo-inverse.svg",
      alt: "Folio",
      style: {
        height: 34
      }
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, "A library of your own."), /*#__PURE__*/React.createElement("p", {
      style: {
        color: 'var(--text-on-ink-muted)',
        font: 'var(--type-body-lg)',
        maxWidth: 380,
        marginTop: 14
      }
    }, "Buy, collect, and review books from independent authors. Write under two pen names from a single account.")), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-caption)',
        color: 'var(--text-on-ink-muted)'
      }
    }, "\xA9 2026 Folio \xB7 Self-published literature")), /*#__PURE__*/React.createElement("div", {
      className: "lg__panel"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lg__card"
    }, /*#__PURE__*/React.createElement("h1", {
      className: "lg__h"
    }, mode === 'login' ? 'Welcome back' : 'Create your account'), /*#__PURE__*/React.createElement("div", {
      className: "lg__seg"
    }, /*#__PURE__*/React.createElement("button", {
      "data-on": mode === 'login',
      onClick: () => {
        setMode('login');
        setStep('email');
      }
    }, "Log in"), /*#__PURE__*/React.createElement("button", {
      "data-on": mode === 'register',
      onClick: () => {
        setMode('register');
        setStep('email');
      }
    }, "Register")), step === 'email' && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement(Input, {
      label: "Email",
      type: "email",
      placeholder: "you@email.com",
      defaultValue: "rae@folio.co",
      icon: I('mail')
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Password",
      type: "password",
      defaultValue: "secretpass",
      icon: I('lock')
    }), mode === 'register' && /*#__PURE__*/React.createElement(Input, {
      label: "Pen name",
      placeholder: "Your author or reader name",
      icon: I('feather'),
      hint: "You can add a second pen name later."
    }), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "lg",
      fullWidth: true,
      onClick: () => mode === 'login' ? setStep('choose') : onLogin(accounts[0])
    }, mode === 'login' ? 'Continue' : 'Create account'), /*#__PURE__*/React.createElement("div", {
      className: "lg__note"
    }, I('users', 16), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "Two accounts, one email."), " Folio lets authors keep separate libraries and pen names under the same login \u2014 switch anytime."))), step === 'choose' && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
      style: {
        font: 'var(--type-body)',
        color: 'var(--text-muted)',
        marginBottom: 4
      }
    }, "Two profiles use this email. Choose one to continue:"), /*#__PURE__*/React.createElement("div", {
      className: "lg__accts"
    }, accounts.map(a => /*#__PURE__*/React.createElement("button", {
      key: a.name,
      className: "lg__acct",
      onClick: () => onLogin(a)
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: a.name,
      size: "md"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-label)',
        color: 'var(--ink-900)'
      }
    }, a.name), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-caption)',
        color: 'var(--text-muted)'
      }
    }, a.role === 'author' ? 'Author profile' : 'Reader profile')), I('chevron-right', 18)))), /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      fullWidth: true,
      onClick: () => setStep('email')
    }, "\u2190 Use a different email")))));
  }
  window.FolioLogin = Login;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/Login.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/MyBooks.jsx
try { (() => {
// Folio portal — My Books (author): manage, publish, sales stats. window.FolioMyBooks
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const {
    StatTile,
    Button,
    Badge,
    BookCover,
    IconButton,
    Card
  } = DS;
  const I = (n, s) => /*#__PURE__*/React.createElement("i", {
    "data-lucide": n,
    style: {
      width: s || 18,
      height: s || 18
    }
  });
  let styled = false;
  function inject() {
    if (styled) return;
    styled = true;
    const el = document.createElement('style');
    el.textContent = `
      .mb { max-width: var(--container-max); margin: 0 auto; padding: 28px 24px 60px; }
      .mb__head { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 24px; }
      .mb__title { font: 600 var(--text-4xl)/1 var(--font-display); letter-spacing: var(--tracking-tight); }
      .mb__tiles { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin-bottom: 28px; }
      .mb__row { display: grid; grid-template-columns: 44px 1.6fr 1fr 1fr 1fr auto; gap: 16px; align-items: center;
        padding: 14px 18px; border-bottom: 1px solid var(--border-subtle); }
      .mb__row--head { font: var(--type-eyebrow); text-transform: uppercase; letter-spacing: .08em; color: var(--text-faint); border-bottom: 1px solid var(--border-default); }
      .mb__bt { font: 600 var(--text-md) var(--font-display); color: var(--ink-900); }
      .mb__bg { font: var(--type-caption); color: var(--text-muted); }
      .mb__num { font: 600 var(--text-md) var(--font-mono); color: var(--ink-800); }
      .mb__actions { display: flex; gap: 4px; }
      @media (max-width: 680px) {
        .mb { padding: 18px 16px 50px; }
        .mb__head { flex-direction: column; align-items: flex-start; gap: 14px; }
        .mb__title { font-size: var(--text-3xl); }
        .mb__tiles { grid-template-columns: repeat(2,1fr); }
        .mb__row { grid-template-columns: 40px 1fr auto; gap: 12px; }
        .mb__row--head, .mb__row > :nth-child(3), .mb__row > :nth-child(4), .mb__row > :nth-child(5) { display: none; }
      }
    `;
    document.head.appendChild(el);
  }
  function MyBooks({
    data,
    account,
    onOpenBook
  }) {
    inject();
    React.useEffect(() => {
      window.lucide && window.lucide.createIcons();
    });
    const mine = data.BOOKS.filter(b => b.author === account.name || b.author === window.FOLIO_DATA.USER.pen).slice(0, 5);
    return /*#__PURE__*/React.createElement("div", {
      className: "mb"
    }, /*#__PURE__*/React.createElement("div", {
      className: "mb__head"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
      className: "mb__title"
    }, "My Books"), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-body)',
        color: 'var(--text-muted)',
        marginTop: 8
      }
    }, "Manage your published titles and track sales.")), /*#__PURE__*/React.createElement(Button, {
      variant: "accent",
      size: "lg",
      icon: I('plus', 20)
    }, "Publish new book")), /*#__PURE__*/React.createElement("div", {
      className: "mb__tiles"
    }, /*#__PURE__*/React.createElement(StatTile, {
      label: "Published",
      value: mine.length,
      icon: I('book-open', 20)
    }), /*#__PURE__*/React.createElement(StatTile, {
      label: "Copies sold",
      value: "2,365",
      delta: 9,
      icon: I('shopping-bag', 20)
    }), /*#__PURE__*/React.createElement(StatTile, {
      label: "Avg. rating",
      value: "4.6",
      icon: I('star', 20)
    }), /*#__PURE__*/React.createElement(StatTile, {
      label: "Royalties (mo)",
      value: "$340",
      delta: 8,
      icon: I('coins', 20),
      accent: true
    })), /*#__PURE__*/React.createElement(Card, {
      padding: "none"
    }, /*#__PURE__*/React.createElement("div", {
      className: "mb__row mb__row--head"
    }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null, "Title"), /*#__PURE__*/React.createElement("span", null, "Status"), /*#__PURE__*/React.createElement("span", null, "Sales"), /*#__PURE__*/React.createElement("span", null, "Rating"), /*#__PURE__*/React.createElement("span", null, "Actions")), mine.map((b, i) => /*#__PURE__*/React.createElement("div", {
      className: "mb__row",
      key: i
    }, /*#__PURE__*/React.createElement(BookCover, {
      title: b.title,
      author: b.author,
      genre: b.genre,
      theme: b.theme,
      width: 40,
      radius: "var(--radius-xs)"
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "mb__bt"
    }, b.title), /*#__PURE__*/React.createElement("div", {
      className: "mb__bg"
    }, b.genre)), /*#__PURE__*/React.createElement("span", null, i === 2 ? /*#__PURE__*/React.createElement(Badge, {
      variant: "warning",
      dot: true
    }, "Draft") : /*#__PURE__*/React.createElement(Badge, {
      variant: "success",
      dot: true
    }, "Published")), /*#__PURE__*/React.createElement("span", {
      className: "mb__num"
    }, [318, 1204, 0, 540, 211][i]), /*#__PURE__*/React.createElement("span", {
      className: "mb__num"
    }, b.rating), /*#__PURE__*/React.createElement("div", {
      className: "mb__actions"
    }, /*#__PURE__*/React.createElement(IconButton, {
      label: "Stats",
      onClick: () => onOpenBook(b)
    }, I('bar-chart-3', 18)), /*#__PURE__*/React.createElement(IconButton, {
      label: "Edit"
    }, I('pencil', 18)), /*#__PURE__*/React.createElement(IconButton, {
      label: "Delete"
    }, I('trash-2', 18)))))));
  }
  window.FolioMyBooks = MyBooks;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/MyBooks.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/MyLibrary.jsx
try { (() => {
// Folio portal — My Library: 6 shelves, tabs, privacy + sort. window.FolioLibrary
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const {
    Tabs,
    BookCard,
    Switch,
    Badge
  } = DS;
  const I = (n, s) => /*#__PURE__*/React.createElement("i", {
    "data-lucide": n,
    style: {
      width: s || 16,
      height: s || 16
    }
  });
  let styled = false;
  function inject() {
    if (styled) return;
    styled = true;
    const el = document.createElement('style');
    el.textContent = `
      .lib { max-width: var(--container-max); margin: 0 auto; padding: 28px 24px 60px; }
      .lib__head { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 18px; gap: 20px; flex-wrap: wrap; }
      .lib__title { font: 600 var(--text-4xl)/1 var(--font-display); letter-spacing: var(--tracking-tight); white-space: nowrap; }
      .lib__sub { font: var(--type-body); color: var(--text-muted); margin-top: 8px; }
      .lib__tools { display: flex; align-items: center; gap: 18px; }
      .lib__sort { display: inline-flex; align-items: center; gap: 8px; font: var(--type-label); color: var(--ink-800);
        background: var(--white); border: 1px solid var(--border-default); border-radius: var(--radius-md); padding: 8px 12px; cursor: pointer; }
      .lib__grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 24px; margin-top: 26px; }
      .lib__empty { text-align: center; padding: 70px 20px; color: var(--text-muted); }
      @media (max-width: 900px) { .lib__grid { grid-template-columns: repeat(3,1fr); } }
      @media (max-width: 600px) {
        .lib { padding: 18px 16px 50px; }
        .lib__title { font-size: var(--text-3xl); }
        .lib__grid { grid-template-columns: repeat(2,1fr); gap: 16px; }
        .lib__tools { width: 100%; justify-content: space-between; }
        .folio-tabs { overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: none; }
        .folio-tabs::-webkit-scrollbar { display: none; }
      }
    `;
    document.head.appendChild(el);
  }
  function MyLibrary({
    data,
    onOpenBook
  }) {
    inject();
    const [tab, setTab] = React.useState('reading');
    const [priv, setPriv] = React.useState(false);
    const [sort, setSort] = React.useState('added');
    React.useEffect(() => {
      window.lucide && window.lucide.createIcons();
    });
    const counts = data.USER.library;
    const tabs = [{
      id: 'reading',
      label: 'Reading Now',
      count: counts.reading
    }, {
      id: 'want',
      label: 'Want to Read',
      count: counts.want
    }, {
      id: 'read',
      label: 'Read',
      count: counts.read
    }, {
      id: 'fav',
      label: 'Favorites',
      count: counts.fav
    }, {
      id: 'purchased',
      label: 'Purchased',
      count: counts.purchased
    }, {
      id: 'gift',
      label: 'Gift',
      count: counts.gift
    }];
    // deterministic slice per shelf
    const start = {
      reading: 0,
      want: 3,
      read: 6,
      fav: 1,
      purchased: 4,
      gift: 9
    }[tab] || 0;
    let shelf = data.BOOKS.slice(start, start + 6);
    if (sort === 'az') shelf = [...shelf].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === 'rating') shelf = [...shelf].sort((a, b) => b.rating - a.rating);
    const sortLabel = {
      added: 'Date added',
      az: 'Title A–Z',
      rating: 'Rating'
    }[sort];
    return /*#__PURE__*/React.createElement("div", {
      className: "lib"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lib__head"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("h1", {
      className: "lib__title"
    }, "My Library"), priv && /*#__PURE__*/React.createElement(Badge, {
      variant: "ink",
      dot: true
    }, "Private")), /*#__PURE__*/React.createElement("div", {
      className: "lib__sub"
    }, "Everything you\u2019re reading, saving, and loving \u2014 in one place.")), /*#__PURE__*/React.createElement("div", {
      className: "lib__tools"
    }, /*#__PURE__*/React.createElement(Switch, {
      label: "Private library",
      checked: priv,
      onChange: e => setPriv(e.target.checked)
    }), /*#__PURE__*/React.createElement("button", {
      className: "lib__sort",
      onClick: () => setSort(s => s === 'added' ? 'az' : s === 'az' ? 'rating' : 'added')
    }, I('arrow-up-down'), " ", sortLabel))), /*#__PURE__*/React.createElement(Tabs, {
      items: tabs,
      value: tab,
      onChange: setTab
    }), shelf.length > 0 ? /*#__PURE__*/React.createElement("div", {
      className: "lib__grid"
    }, shelf.map((b, i) => /*#__PURE__*/React.createElement(BookCard, {
      key: i,
      book: b,
      onClick: () => onOpenBook(b)
    }))) : /*#__PURE__*/React.createElement("div", {
      className: "lib__empty"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: '500 var(--text-lg) var(--font-display)',
        color: 'var(--ink-800)'
      }
    }, "This shelf is waiting."), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 6
      }
    }, "Browse the catalog to add your first book.")));
  }
  window.FolioLibrary = MyLibrary;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/MyLibrary.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/Shell.jsx
try { (() => {
// Folio portal — app shell: top bar, primary nav, account switcher. Exports window.FolioShell
(function () {
  const {
    Avatar,
    SearchBar,
    Badge
  } = window.FolioDesignSystem_baaf45;
  const NAV = [{
    id: 'library',
    label: 'My Library',
    icon: 'library',
    roles: ['reader', 'author']
  }, {
    id: 'catalog',
    label: 'Genres',
    icon: 'compass',
    roles: ['reader', 'author', 'anon']
  }, {
    id: 'books',
    label: 'My Books',
    icon: 'pen-tool',
    roles: ['author']
  }, {
    id: 'balance',
    label: 'Balance',
    icon: 'wallet',
    roles: ['reader', 'author']
  }, {
    id: 'blog',
    label: 'My Blog',
    icon: 'feather',
    roles: ['reader', 'author', 'anon']
  }];
  let styled = false;
  function injectStyles() {
    if (styled) return;
    styled = true;
    const el = document.createElement('style');
    el.textContent = `
      .fs-header { position: sticky; top: 0; z-index: 100; height: var(--header-height);
        background: rgba(252,250,245,.86); backdrop-filter: saturate(1.4) blur(10px);
        border-bottom: 1px solid var(--border-subtle); }
      .fs-header__inner { max-width: var(--container-max); margin: 0 auto; height: 100%;
        display: flex; align-items: center; gap: 20px; padding: 0 24px; }
      .fs-nav { display: flex; align-items: center; gap: 2px; }
      .fs-navbtn { appearance: none; border: none; background: none; cursor: pointer;
        display: inline-flex; align-items: center; gap: 8px; height: 38px; padding: 0 13px;
        border-radius: var(--radius-md); font: var(--type-label); color: var(--text-body);
        transition: background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out); }
      .fs-navbtn:hover { background: var(--ink-50); color: var(--ink-800); }
      .fs-navbtn[data-active="true"] { background: var(--ink-100); color: var(--ink-700); }
      .fs-navbtn[data-queen="true"] { color: var(--ink-700); font-weight: 700; }
      .fs-navbtn[data-queen="true"][data-active="true"] { background: var(--ink-700); color: #fff; }
      .fs-navbtn svg { width: 17px; height: 17px; }
      .fs-acct { position: relative; }
      .fs-acct__btn { display: flex; align-items: center; gap: 8px; cursor: pointer;
        background: none; border: 1px solid var(--border-subtle); border-radius: var(--radius-pill);
        padding: 4px 10px 4px 4px; transition: background var(--dur-fast) var(--ease-out); }
      .fs-acct__btn:hover { background: var(--paper-100); }
      .fs-acct__name { font: var(--type-label); color: var(--ink-900); }
      .fs-menu { position: absolute; right: 0; top: 50px; width: 264px; background: var(--white);
        border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); box-shadow: var(--shadow-lg);
        padding: 8px; z-index: 200; }
      .fs-menu__sec { font: var(--type-eyebrow); text-transform: uppercase; letter-spacing: var(--tracking-caps);
        color: var(--text-faint); padding: 10px 10px 6px; }
      .fs-acctrow { display: flex; align-items: center; gap: 10px; width: 100%; text-align: left; cursor: pointer;
        background: none; border: none; border-radius: var(--radius-md); padding: 8px 10px; }
      .fs-acctrow:hover { background: var(--ink-50); }
      .fs-acctrow[data-active="true"] { background: var(--ink-50); }
      .fs-menu__item { display: flex; align-items: center; gap: 10px; width: 100%; text-align: left; cursor: pointer;
        background: none; border: none; border-radius: var(--radius-md); padding: 9px 10px; font: var(--type-body);
        color: var(--text-body); }
      .fs-menu__item:hover { background: var(--ink-50); color: var(--ink-800); }
      .fs-menu__item svg { width: 17px; height: 17px; color: var(--text-faint); }
      .fs-menu hr { border: none; border-top: 1px solid var(--border-subtle); margin: 6px 4px; }
      .fs-mono { font: var(--type-mono); }

      /* Bottom nav (phones) */
      .fs-bottomnav { display: none; }
      @media (max-width: 1024px) { .fs-nav .fs-navbtn span { display: none; } .fs-search { display: none; } }
      @media (max-width: 640px) {
        .fs-header__inner { padding: 0 16px; gap: 12px; }
        .fs-nav { display: none; }
        .fs-acct__name { display: none; }
        .fs-acct { margin-left: auto; }
        .fs-menu { width: min(280px, calc(100vw - 32px)); }
        .fs-bottomnav { display: flex; position: fixed; left: 0; right: 0; bottom: 0; z-index: 120;
          background: rgba(252,250,245,.94); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
          border-top: 1px solid var(--border-subtle); padding: 6px 4px calc(6px + env(safe-area-inset-bottom));
          justify-content: space-around; }
        .fs-bnbtn { appearance: none; border: none; background: none; cursor: pointer; flex: 1;
          display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 6px 2px; min-height: 48px;
          border-radius: var(--radius-md); color: var(--text-muted); }
        .fs-bnbtn span { font: 600 10px/1 var(--font-sans); letter-spacing: .01em; }
        .fs-bnbtn svg { width: 21px; height: 21px; }
        .fs-bnbtn[data-active="true"] { color: var(--ink-700); }
        .fs-bnbtn[data-queen="true"][data-active="true"] { color: var(--ember-600); }
        .fs-mobpad { padding-bottom: 76px; }
      }
    `;
    document.head.appendChild(el);
  }
  const Icon = (n, s) => React.createElement('i', {
    'data-lucide': n,
    style: {
      width: s || 17,
      height: s || 17
    }
  });
  function AppShell({
    route,
    onRoute,
    role = 'author',
    account,
    accounts,
    onSwitch,
    balance,
    children
  }) {
    injectStyles();
    const [menu, setMenu] = React.useState(false);
    React.useEffect(() => {
      window.lucide && window.lucide.createIcons();
    });
    const items = NAV.filter(n => n.roles.includes(role));
    return React.createElement('div', null, React.createElement('header', {
      className: 'fs-header'
    }, React.createElement('div', {
      className: 'fs-header__inner'
    }, React.createElement('img', {
      src: '../../assets/folio-logo.svg',
      alt: 'Folio',
      style: {
        height: 30,
        cursor: 'pointer'
      },
      onClick: () => onRoute('catalog')
    }), React.createElement('nav', {
      className: 'fs-nav'
    }, items.map(n => React.createElement('button', {
      key: n.id,
      className: 'fs-navbtn',
      'data-active': route === n.id,
      'data-queen': n.id === 'library',
      onClick: () => onRoute(n.id)
    }, Icon(n.icon), React.createElement('span', null, n.label)))), React.createElement('div', {
      className: 'fs-search',
      style: {
        flex: 1,
        maxWidth: 360,
        marginLeft: 'auto'
      }
    }, React.createElement(SearchBar, {
      placeholder: 'Search titles, authors, genres\u2026'
    })), React.createElement('div', {
      className: 'fs-acct',
      style: {
        marginLeft: 'auto'
      }
    }, React.createElement('button', {
      className: 'fs-acct__btn',
      onClick: () => setMenu(m => !m)
    }, React.createElement(Avatar, {
      name: account.name,
      size: 'sm'
    }), React.createElement('span', {
      className: 'fs-acct__name'
    }, account.name), Icon('chevron-down', 16)), menu && React.createElement(AccountMenu, {
      account,
      accounts,
      role,
      balance,
      onSwitch: a => {
        onSwitch(a);
        setMenu(false);
      },
      onRoute: r => {
        onRoute(r);
        setMenu(false);
      },
      onClose: () => setMenu(false)
    })))), React.createElement('div', {
      className: 'fs-mobpad'
    }, children), React.createElement('nav', {
      className: 'fs-bottomnav'
    }, items.map(n => React.createElement('button', {
      key: n.id,
      className: 'fs-bnbtn',
      'data-active': route === n.id,
      'data-queen': n.id === 'library',
      onClick: () => onRoute(n.id)
    }, Icon(n.icon, 21), React.createElement('span', null, n.id === 'library' ? 'Library' : n.id === 'catalog' ? 'Genres' : n.id === 'books' ? 'Books' : n.id === 'balance' ? 'Balance' : 'Blog')))));
  }
  function AccountMenu({
    account,
    accounts,
    role,
    balance,
    onSwitch,
    onRoute
  }) {
    return React.createElement('div', {
      className: 'fs-menu'
    }, React.createElement('div', {
      className: 'fs-menu__sec'
    }, 'Accounts (1 email \u00b7 2 pen names)'), accounts.map(a => React.createElement('button', {
      key: a.name,
      className: 'fs-acctrow',
      'data-active': a.name === account.name,
      onClick: () => onSwitch(a)
    }, React.createElement(Avatar, {
      name: a.name,
      size: 'sm'
    }), React.createElement('div', {
      style: {
        flex: 1
      }
    }, React.createElement('div', {
      style: {
        font: 'var(--type-label)',
        color: 'var(--ink-900)'
      }
    }, a.name), React.createElement('div', {
      style: {
        font: 'var(--type-caption)',
        color: 'var(--text-muted)'
      }
    }, a.role === 'author' ? 'Author' : 'Reader')), a.name === account.name && React.createElement(Badge, {
      variant: 'success',
      dot: true
    }, 'Active'))), React.createElement('hr'), React.createElement('button', {
      className: 'fs-menu__item',
      onClick: () => onRoute('cabinet')
    }, Icon('user'), 'Personal cabinet'), React.createElement('button', {
      className: 'fs-menu__item',
      onClick: () => onRoute('balance')
    }, Icon('wallet'), 'Balance', React.createElement('span', {
      className: 'fs-mono',
      style: {
        marginLeft: 'auto',
        color: 'var(--ink-700)'
      }
    }, '$' + balance.toLocaleString())), React.createElement('button', {
      className: 'fs-menu__item',
      onClick: () => onRoute('cabinet')
    }, Icon('settings'), 'Settings'), React.createElement('hr'), React.createElement('button', {
      className: 'fs-menu__item',
      onClick: () => onRoute('login'),
      style: {
        color: 'var(--danger-600)'
      }
    }, Icon('log-out'), 'Log out'));
  }
  window.FolioShell = AppShell;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/data.js
try { (() => {
// Folio portal — shared mock data. Assigns to window.FOLIO_DATA.
(function () {
  // Lucide icon name per genre (rendered in screens)
  const GENRES = [{
    id: 'fantasy',
    label: 'Fantasy',
    icon: 'wand-sparkles',
    count: 842,
    subgenres: ['Romantic', 'Humorous', 'Adventure', 'Urban', 'Cozy', 'Magic Academies', 'Dark', 'Epic', 'Combat', 'Slavic']
  }, {
    id: 'scifi',
    label: 'Science Fiction',
    icon: 'rocket',
    count: 511,
    subgenres: ['Comedy', 'Romantic', 'Hard', 'Cyberpunk', 'Steampunk', 'Dystopian']
  }, {
    id: 'romance',
    label: 'Contemporary Romance',
    icon: 'heart',
    count: 677,
    subgenres: ['Contemporary', 'Suspense', 'Romantic Comedy', 'Dark Romance']
  }, {
    id: 'romfantasy',
    label: 'Romantic Fantasy',
    icon: 'sparkle',
    count: 304,
    subgenres: []
  }, {
    id: 'transmigration',
    label: 'Transmigration',
    icon: 'repeat',
    count: 188,
    subgenres: ['Other World (F)', 'Other World (M)', 'Time (F)', 'Time (M)', 'Body (F)', 'Body (M)']
  }, {
    id: 'erotica',
    label: 'Erotica',
    icon: 'flame',
    count: 142,
    subgenres: ['Fantasy', 'Sci-Fi', 'Romantic', 'Hardcore']
  }, {
    id: 'historical',
    label: 'Historical Fiction',
    icon: 'scroll',
    count: 231,
    subgenres: ['Romance', 'Fiction', 'Gothic']
  }, {
    id: 'academies',
    label: 'Magic Academies',
    icon: 'graduation-cap',
    count: 167,
    subgenres: []
  }, {
    id: 'asian',
    label: 'Asian Fantasy',
    icon: 'swords',
    count: 213,
    subgenres: ['Wuxia', 'Xianxia', 'Isekai']
  }, {
    id: 'mystery',
    label: 'Mystery / Detective',
    icon: 'search',
    count: 298,
    subgenres: ['Classic', 'Magical', 'Historical']
  }, {
    id: 'litrpg',
    label: 'LitRPG',
    icon: 'gamepad-2',
    count: 143,
    subgenres: ['LitRPG', 'RealRPG', 'Boyar-Anime']
  }];
  const B = (title, author, genre, theme, rating, ratingCount, price, extra) => Object.assign({
    title,
    author,
    genre,
    theme,
    rating,
    ratingCount,
    price
  }, extra || {});
  const BOOKS = [B('The Ember Throne', 'Rae Vance', 'Epic Fantasy', 'ink', 4.7, 1284, 4.99, {
    gid: 'fantasy',
    tags: ['Bestseller'],
    pages: 512
  }), B('Neon Static', 'Kofi Osei', 'Cyberpunk', 'night', 4.4, 512, 0, {
    gid: 'scifi',
    tags: ['Free'],
    pages: 288
  }), B('Letters We Never Sent', 'Min Calloway', 'Contemporary Romance', 'ember', 4.9, 3120, 2.99, {
    gid: 'romance',
    tags: ['New'],
    pages: 344
  }), B('River of Nine Blades', 'Liang Wen', 'Wuxia', 'forest', 4.6, 880, 5.99, {
    gid: 'asian',
    pages: 602
  }), B('The Quiet Hour', 'Dana Marsh', 'Mystery', 'paper', 4.3, 421, 3.49, {
    gid: 'mystery',
    pages: 276
  }), B('Saltglass City', 'Iris Boon', 'Dystopian', 'night', 4.2, 233, 3.99, {
    gid: 'scifi',
    pages: 410
  }), B('A Court of Quiet Magic', 'Rae Vance', 'Romantic Fantasy', 'plum', 4.8, 2044, 4.49, {
    gid: 'romfantasy',
    tags: ['Bestseller'],
    pages: 488
  }), B('The Tenth Door', 'Owen Pryce', 'Dark Fantasy', 'ink', 4.5, 712, 4.99, {
    gid: 'fantasy',
    pages: 533
  }), B('Brewed for Trouble', 'Posy Hale', 'Cozy Fantasy', 'forest', 4.6, 1502, 1.99, {
    gid: 'fantasy',
    tags: ['Sale'],
    pages: 301
  }), B('Heartwire', 'Kofi Osei', 'Romantic Sci-Fi', 'ember', 4.1, 188, 2.49, {
    gid: 'scifi',
    pages: 266
  }), B('Gilded Ashes', 'Noor Hadid', 'Gothic Historical', 'plum', 4.7, 654, 3.99, {
    gid: 'historical',
    pages: 392
  }), B('Frostmark Academy', 'Edda Lind', 'Magic Academies', 'night', 4.4, 990, 0, {
    gid: 'academies',
    tags: ['Free'],
    pages: 355
  }), B('The Cartographer\u2019s Wife', 'Dana Marsh', 'Historical Fiction', 'paper', 4.5, 377, 4.29, {
    gid: 'historical',
    pages: 430
  }), B('Boss of the Iron Ward', 'Liang Wen', 'Boyar-Anime', 'ink', 4.0, 142, 2.99, {
    gid: 'litrpg',
    pages: 288
  }), B('Spindrift', 'Min Calloway', 'Suspense Romance', 'ember', 4.8, 1820, 3.49, {
    gid: 'romance',
    tags: ['New'],
    pages: 312
  }), B('Xianxia: The Pale Sect', 'Liang Wen', 'Xianxia', 'forest', 4.3, 502, 5.49, {
    gid: 'asian',
    pages: 710
  })];
  const DESC = 'When the old throne cools, a hedge-witch and a disgraced cartographer must redraw the borders of a kingdom that no longer remembers their names. A sweeping, character-driven epic about maps, memory, and the cost of keeping a promise.';

  // Sample "first pages" — shown in the Read-sample reader. Each string is a paragraph.
  const SAMPLE = ['The throne had been cold for three days before anyone dared to sit beside it.', 'Maren found the cartographer where the rumors said he would be — at the back of the Inkpot, a tavern that smelled of tallow and wet wool, bent over a map he was either mending or ruining. She could not tell which. His hands moved with the particular carelessness of a man who had decided the work no longer mattered.', '\u201cYou\u2019re the one they exiled,\u201d she said, sitting without being asked. \u201cThe king\u2019s mapmaker.\u201d', '\u201cThe late king,\u201d he corrected, not looking up. \u201cAnd they didn\u2019t exile me. They simply stopped paying me, which amounts to the same thing in a smaller hand.\u201d', 'Maren set the coin on the table between them. It was old \u2014 older than the kingdom, older than the borders he had spent his life drawing. He looked at it for a long moment, and for the first time, he set down his pen.', '\u201cWhere did you get this,\u201d he said. It was not a question. It was the sound of a man remembering something he had worked very hard to forget.', '\u201cThe same place you got the scar you keep your sleeve over,\u201d Maren said. \u201cThe edge of the map. The part you were told not to draw.\u201d', 'Outside, the bells began to ring for the third night of mourning, and somewhere past the city walls, in a country that had no name on any of his maps, something very old turned over in its sleep and began, slowly, to wake.'];
  const SAMPLE_NOTE = 'End of sample \u00b7 7 pages';
  const BLOG = [{
    id: 1,
    author: 'Rae Vance',
    title: 'Writing the slow middle of an epic',
    excerpt: 'The sagging middle isn\u2019t a problem to fix \u2014 it\u2019s where your characters decide who they\u2019ll become. Here\u2019s how I outline act two.',
    date: 'Jun 14',
    read: '6 min',
    theme: 'ink'
  }, {
    id: 2,
    author: 'Min Calloway',
    title: 'On writing a kissing scene that earns it',
    excerpt: 'Tension is a promise. Pay it off too early and the rest of the book deflates. A few rules I keep taped above my desk.',
    date: 'Jun 10',
    read: '4 min',
    theme: 'ember'
  }, {
    id: 3,
    author: 'Kofi Osei',
    title: 'Cyberpunk without the clich\u00e9s',
    excerpt: 'Rain, neon, noodles. We\u2019ve seen it. Building a believable future means choosing which three details to obsess over.',
    date: 'Jun 2',
    read: '7 min',
    theme: 'night'
  }];
  const USER = {
    name: 'Rae Vance',
    handle: '@raevance',
    role: 'author',
    pen: 'M. Calloway',
    followers: 9243,
    following: 184,
    books: 7,
    bio: 'Writes epic & romantic fantasy. Tea-fueled. Two pen names, one overactive imagination.',
    library: {
      reading: 3,
      want: 24,
      read: 88,
      fav: 12,
      purchased: 41,
      gift: 5
    }
  };
  window.FOLIO_DATA = {
    GENRES,
    BOOKS,
    DESC,
    SAMPLE,
    SAMPLE_NOTE,
    BLOG,
    USER
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/data.js", error: String((e && e.message) || e) }); }

// ui_kits/portal/theme-presets.js
try { (() => {
// Folio portal — design-kit presets + live token application.
// window.FOLIO_THEME exposes preset lists, swatches, a hex→ramp generator,
// and apply(t) which writes every CSS custom property onto :root.
(function () {
  // ───────────────────────── color math ─────────────────────────
  function hexToRgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const n = parseInt(h, 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  function rgbToHex(r, g, b) {
    const c = x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0');
    return '#' + c(r) + c(g) + c(b);
  }
  function rgbToHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b),
      min = Math.min(r, g, b);
    let h,
      s,
      l = (max + min) / 2;
    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        default:
          h = (r - g) / d + 4;
      }
      h /= 6;
    }
    return [h * 360, s * 100, l * 100];
  }
  function hslToHex(h, s, l) {
    h /= 360;
    s /= 100;
    l /= 100;
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    let r, g, b;
    if (s === 0) {
      r = g = b = l;
    } else {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    return rgbToHex(r * 255, g * 255, b * 255);
  }
  // Generate a tonal ramp from a base hex. `anchorStep` says which step the base is.
  // steps: [{key, L, sMul}] — fixed lightness targets keep ramps coherent across hues.
  function ramp(baseHex, steps) {
    const [h, s] = rgbToHsl(...hexToRgb(baseHex));
    const out = {};
    steps.forEach(([key, L, sMul]) => {
      out[key] = hslToHex(h, Math.min(100, s * sMul), L);
    });
    return out;
  }
  const INK_STEPS = [['50', 96, 0.45], ['100', 91, 0.55], ['200', 82, 0.65], ['300', 68, 0.75], ['400', 52, 0.9], ['500', 40, 1], ['600', 33, 1.05], ['700', 28, 1.1], ['800', 23, 1.12], ['900', 15, 1.15], ['950', 10, 1.18]];
  const EMBER_STEPS = [['50', 95, 0.6], ['100', 90, 0.7], ['200', 80, 0.85], ['400', 62, 1], ['500', 50, 1], ['600', 43, 1.05], ['700', 35, 1.08]];
  function brandVars(baseHex) {
    const r = ramp(baseHex, INK_STEPS);
    const v = {};
    Object.entries(r).forEach(([k, val]) => {
      v['--ink-' + k] = val;
    });
    return v;
  }
  function accentVars(baseHex, rating) {
    const r = ramp(baseHex, EMBER_STEPS);
    const v = {};
    Object.entries(r).forEach(([k, val]) => {
      v['--ember-' + k] = val;
    });
    v['--rating'] = rating || '#D99A2B';
    return v;
  }

  // ───────────────────────── presets ─────────────────────────
  // Brand presets are stored as a single base hex (the 700 step); ramp is generated.
  const BRAND = {
    'Ink Blue': '#1E3A5F',
    'Forest': '#1F5141',
    'Plum': '#4A3363',
    'Charcoal': '#2C3742',
    'Burgundy': '#5E2235',
    'Espresso': '#4A3525',
    'Midnight': '#1B2A4A'
  };
  const ACCENT = {
    'Terracotta': '#C2603A',
    'Amber': '#CE8E1E',
    'Rose': '#C2486A',
    'Teal': '#2C8E7E',
    'Coral': '#D45C4E',
    'Violet': '#7A52B3',
    'Olive': '#7E8B3A'
  };
  const PAPER = {
    'Warm paper': {
      '--paper-50': '#FCFAF5',
      '--paper-100': '#F7F1E7',
      '--paper-200': '#EFE6D6',
      '--paper-300': '#E2D5BF'
    },
    'Cool white': {
      '--paper-50': '#FCFCFD',
      '--paper-100': '#F4F6F8',
      '--paper-200': '#E7ECF0',
      '--paper-300': '#D8DFE6'
    },
    'Cream': {
      '--paper-50': '#FAF4E6',
      '--paper-100': '#F3EAD4',
      '--paper-200': '#E9DCBE',
      '--paper-300': '#DCCAA3'
    },
    'Soft gray': {
      '--paper-50': '#FAFAFA',
      '--paper-100': '#F2F2F3',
      '--paper-200': '#E6E6E8',
      '--paper-300': '#D6D6D9'
    },
    'Sand': {
      '--paper-50': '#F8F5EF',
      '--paper-100': '#EFEADF',
      '--paper-200': '#E2D9C8',
      '--paper-300': '#D0C3AB'
    }
  };
  function paperVars(name) {
    const p = PAPER[name];
    if (!p) return {};
    return {
      ...p,
      '--surface-page': p['--paper-50'],
      '--surface-alt': p['--paper-100'],
      '--surface-sunken': p['--paper-100']
    };
  }
  const RADIUS = {
    'Compact': {
      '--radius-book': '2px',
      '--radius-sm': '4px',
      '--radius-md': '6px',
      '--radius-lg': '8px',
      '--radius-xl': '12px',
      '--radius-2xl': '16px'
    },
    'Default': {
      '--radius-book': '3px',
      '--radius-sm': '6px',
      '--radius-md': '8px',
      '--radius-lg': '12px',
      '--radius-xl': '16px',
      '--radius-2xl': '24px'
    },
    'Rounded': {
      '--radius-book': '4px',
      '--radius-sm': '8px',
      '--radius-md': '12px',
      '--radius-lg': '18px',
      '--radius-xl': '24px',
      '--radius-2xl': '32px'
    }
  };

  // Density scales the whole spacing ramp by a multiplier.
  const DENSITY = {
    'Compact': 0.82,
    'Cozy': 1,
    'Comfortable': 1.18
  };
  const SPACE_BASE = {
    '--space-1': 4,
    '--space-2': 8,
    '--space-3': 12,
    '--space-4': 16,
    '--space-5': 20,
    '--space-6': 24,
    '--space-8': 32,
    '--space-10': 40,
    '--space-12': 48,
    '--space-16': 64,
    '--space-20': 80,
    '--space-24': 96,
    '--space-32': 128
  };
  function densityVars(name) {
    const m = DENSITY[name] || 1;
    const v = {};
    Object.entries(SPACE_BASE).forEach(([k, val]) => {
      v[k] = Math.round(val * m) + 'px';
    });
    return v;
  }

  // Elevation overrides the shadow tokens.
  const ELEVATION = {
    'Flat': {
      '--shadow-xs': '0 0 0 1px rgba(20,39,59,.05)',
      '--shadow-sm': '0 0 0 1px rgba(20,39,59,.07)',
      '--shadow-md': '0 1px 2px rgba(20,39,59,.06)',
      '--shadow-lg': '0 2px 6px rgba(20,39,59,.08)',
      '--shadow-book': '0 2px 6px rgba(20,39,59,.14)'
    },
    'Soft': {
      '--shadow-xs': '0 1px 2px rgba(20,39,59,.06)',
      '--shadow-sm': '0 1px 3px rgba(20,39,59,.08), 0 1px 2px rgba(20,39,59,.04)',
      '--shadow-md': '0 4px 12px rgba(20,39,59,.08), 0 1px 3px rgba(20,39,59,.05)',
      '--shadow-lg': '0 12px 28px rgba(20,39,59,.12), 0 2px 6px rgba(20,39,59,.06)',
      '--shadow-book': '0 10px 24px rgba(20,39,59,.20), 0 2px 6px rgba(20,39,59,.12)'
    },
    'Lifted': {
      '--shadow-xs': '0 1px 3px rgba(20,39,59,.10)',
      '--shadow-sm': '0 3px 8px rgba(20,39,59,.13)',
      '--shadow-md': '0 8px 22px rgba(20,39,59,.16), 0 2px 6px rgba(20,39,59,.08)',
      '--shadow-lg': '0 20px 44px rgba(20,39,59,.20), 0 4px 12px rgba(20,39,59,.10)',
      '--shadow-book': '0 18px 40px rgba(20,39,59,.28), 0 4px 10px rgba(20,39,59,.16)'
    }
  };

  // Fonts (must be loaded via <link> in the page).
  const DISPLAY = {
    'Newsreader': "'Newsreader', Georgia, serif",
    'Playfair Display': "'Playfair Display', Georgia, serif",
    'Spectral': "'Spectral', Georgia, serif",
    'Libre Baskerville': "'Libre Baskerville', Georgia, serif",
    'Plus Jakarta Sans': "'Plus Jakarta Sans', system-ui, sans-serif"
  };
  const SANS = {
    'Hanken Grotesk': "'Hanken Grotesk', system-ui, sans-serif",
    'Plus Jakarta Sans': "'Plus Jakarta Sans', system-ui, sans-serif",
    'Work Sans': "'Work Sans', system-ui, sans-serif",
    'Public Sans': "'Public Sans', system-ui, sans-serif"
  };

  // Type scale multiplier on the whole --text-* ramp.
  const TEXT_BASE = {
    '--text-2xs': 11,
    '--text-xs': 12,
    '--text-sm': 13,
    '--text-base': 15,
    '--text-md': 17,
    '--text-lg': 20,
    '--text-xl': 24,
    '--text-2xl': 30,
    '--text-3xl': 38,
    '--text-4xl': 48,
    '--text-5xl': 60,
    '--text-6xl': 76
  };
  function typeScaleVars(mult) {
    const m = mult || 1;
    const v = {};
    Object.entries(TEXT_BASE).forEach(([k, val]) => {
      v[k] = +(val * m).toFixed(2) + 'px';
    });
    return v;
  }

  // ───────────────────────── apply ─────────────────────────
  function apply(t) {
    const r = document.documentElement.style;
    const set = m => m && Object.entries(m).forEach(([k, v]) => r.setProperty(k, v));
    const brandHex = t.brand === 'Custom' ? t.brandColor || '#1E3A5F' : BRAND[t.brand] || BRAND['Ink Blue'];
    const accentHex = t.accent === 'Custom' ? t.accentColor || '#C2603A' : ACCENT[t.accent] || ACCENT['Terracotta'];
    set(brandVars(brandHex));
    set(accentVars(accentHex));
    set(paperVars(t.paper));
    set(RADIUS[t.radius]);
    set(densityVars(t.density));
    set(ELEVATION[t.elevation]);
    set(typeScaleVars(t.typeScale));
    if (DISPLAY[t.display]) r.setProperty('--font-display', DISPLAY[t.display]);
    if (SANS[t.sans]) r.setProperty('--font-sans', SANS[t.sans]);
  }
  window.FOLIO_THEME = {
    brands: Object.keys(BRAND),
    accents: Object.keys(ACCENT),
    papers: Object.keys(PAPER),
    radii: Object.keys(RADIUS),
    densities: Object.keys(DENSITY),
    elevations: Object.keys(ELEVATION),
    displays: Object.keys(DISPLAY),
    sansList: Object.keys(SANS),
    base: {
      brand: BRAND,
      accent: ACCENT
    },
    swatch: {
      brand: Object.fromEntries(Object.entries(BRAND).map(([k, hex]) => [k, hex])),
      accent: Object.fromEntries(Object.entries(ACCENT).map(([k, hex]) => [k, hex])),
      paper: Object.fromEntries(Object.entries(PAPER).map(([k, v]) => [k, v['--paper-50']]))
    },
    brandVars,
    accentVars,
    apply
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/theme-presets.js", error: String((e && e.message) || e) }); }

// ui_kits/portal/tweaks-panel.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/tweaks-panel.jsx", error: String((e && e.message) || e) }); }

__ds_ns.BookCard = __ds_scope.BookCard;

__ds_ns.COVER_THEMES = __ds_scope.COVER_THEMES;

__ds_ns.BookCover = __ds_scope.BookCover;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.StarRating = __ds_scope.StarRating;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.SearchBar = __ds_scope.SearchBar;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.StatTile = __ds_scope.StatTile;

__ds_ns.GenreNav = __ds_scope.GenreNav;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
