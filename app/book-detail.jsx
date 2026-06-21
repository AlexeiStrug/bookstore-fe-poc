// Folio portal — Book Detail. window.FolioBookDetail
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const { BookCover, StarRating, Button, Badge, Avatar, Card, IconButton } = DS;
  const I = (n, s) => <i data-lucide={n} style={{ width: s || 18, height: s || 18 }}></i>;

  let styled = false;
  function inject() {
    if (styled) return; styled = true;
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

  function MetaItem({ k, v }) {
    return <div className="bd__metaitem"><div className="k">{k}</div><div className="v">{v}</div></div>;
  }

  // Paginated sample reader (one paragraph chunk per page).
  function SampleReader({ book, onClose, onAdd }) {
    const data = window.FOLIO_DATA;
    const paras = book.sample || data.SAMPLE;
    const PER = 3;
    const pages = [];
    for (let i = 0; i < paras.length; i += PER) pages.push(paras.slice(i, i + PER));
    const total = pages.length;
    const [pg, setPg] = React.useState(0);
    const free = book.price === 0;
    React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
    React.useEffect(() => {
      const onKey = (e) => {
        if (e.key === 'Escape') onClose();
        if (e.key === 'ArrowRight') setPg((p) => Math.min(total - 1, p + 1));
        if (e.key === 'ArrowLeft') setPg((p) => Math.max(0, p - 1));
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [total, onClose]);
    const last = pg === total - 1;
    const pageRef = React.useRef(null);
    React.useEffect(() => { if (pageRef.current) pageRef.current.scrollTop = 0; }, [pg]);

    return (
      <div className="rdr__scrim" onClick={onClose}>
        <div className="rdr" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={`Sample of ${book.title}`}>
          <div className="rdr__bar">
            <div>
              <div className="rdr__t">{book.title}</div>
              <div className="rdr__a">Free sample · by {book.author}</div>
            </div>
            <div className="rdr__x"><IconButton variant="plain" label="Close" onClick={onClose}>{I('x', 20)}</IconButton></div>
          </div>
          <div className="rdr__page" ref={pageRef}>
            {pg === 0 && <div className="rdr__chap">Chapter One · The Cold Throne</div>}
            <div className="rdr__drop">
              {pages[pg].map((p, i) => <p key={i}>{p}</p>)}
            </div>
            {last && (
              <div className="rdr__end">
                <div style={{ font: '600 var(--text-lg) var(--font-display)', color: 'var(--ink-900)', marginBottom: 6 }}>{data.SAMPLE_NOTE}</div>
                <div style={{ font: 'var(--type-body)', color: 'var(--text-muted)', marginBottom: 16 }}>Enjoying it? Keep reading the full book.</div>
                <Button variant="primary" icon={I('plus', 18)} onClick={() => { onAdd(); onClose(); }}>
                  {free ? 'Add to Library — Free' : `Add to Library · $${book.price.toFixed(2)}`}
                </Button>
              </div>
            )}
          </div>
          <div className="rdr__foot">
            <Button variant="ghost" size="sm" icon={I('chevron-left', 18)} disabled={pg === 0} onClick={() => setPg((p) => Math.max(0, p - 1))}>Prev</Button>
            <div className="rdr__prog"><i style={{ width: `${((pg + 1) / total) * 100}%` }} /></div>
            <span className="rdr__pg">{pg + 1} / {total}</span>
            <Button variant="ghost" size="sm" iconRight={I('chevron-right', 18)} disabled={last} onClick={() => setPg((p) => Math.min(total - 1, p + 1))}>Next</Button>
          </div>
        </div>
      </div>
    );
  }

  function BookDetail({ book, onBack, onAdd }) {
    inject();
    const [reading, setReading] = React.useState(false);
    React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
    const free = book.price === 0;
    return (
      <div className="bd">
        <span className="bd__back" onClick={onBack}>{I('arrow-left', 16)} Back to catalog</span>
        <div className="bd__top">
          <div style={{ position: 'sticky', top: 'calc(var(--header-height) + 24px)' }}>
            <BookCover title={book.title} author={book.author} genre={book.genre} theme={book.theme} width={232} />
          </div>
          <div>
            <span className="bd__genre">{book.genre}</span>
            <h1 className="bd__title">{book.title}</h1>
            <div className="bd__author">by {book.author}</div>
            <div className="bd__row">
              <StarRating value={book.rating} count={book.ratingCount} size="lg" />
              {(book.tags || []).map((t) => <Badge key={t} variant={t === 'Sale' ? 'danger' : t === 'Free' ? 'success' : t === 'New' ? 'accent' : 'ink'}>{t}</Badge>)}
            </div>
            <div className="bd__row">
              <span className={`bd__price${free ? ' bd__price--free' : ''}`}>{free ? 'Free' : `$${book.price.toFixed(2)}`}</span>
              <Button variant="primary" size="lg" icon={I('plus', 20)} onClick={onAdd}>Add to Library</Button>
              <Button variant="secondary" size="lg" icon={I('book-open', 20)} onClick={() => setReading(true)}>Read sample</Button>
            </div>
            <div className="bd__meta">
              <MetaItem k="Pages" v={book.pages || '—'} />
              <MetaItem k="Genre" v={book.genre} />
              <MetaItem k="Rating" v={`${book.rating} / 5`} />
              <MetaItem k="Reviews" v={(book.ratingCount || 0).toLocaleString()} />
            </div>
            <h3 style={{ font: '600 var(--text-xl) var(--font-display)', margin: '0 0 12px' }}>About this book</h3>
            <p className="bd__desc">{book.description || window.FOLIO_DATA.DESC}</p>
            <div className="bd__author-card">
              <Avatar name={book.author} size="lg" />
              <div>
                <div style={{ font: '600 var(--text-md) var(--font-display)', color: 'var(--ink-900)' }}>{book.author}</div>
                <div style={{ font: 'var(--type-caption)', color: 'var(--text-muted)' }}>Indie author on Folio · Follow for new releases</div>
              </div>
              <Button variant="secondary" style={{ marginLeft: 'auto' }} icon={I('plus', 16)}>Follow</Button>
            </div>
          </div>
        </div>
        {reading && <SampleReader book={book} onClose={() => setReading(false)} onAdd={onAdd} />}
      </div>
    );
  }

  window.FolioBookDetail = BookDetail;
})();
