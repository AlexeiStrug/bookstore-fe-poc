// Folio portal — My Library: 6 shelves, tabs, privacy + sort. window.FolioLibrary
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const { Tabs, BookCard, Switch, Badge } = DS;
  const I = (n, s) => <i data-lucide={n} style={{ width: s || 16, height: s || 16 }}></i>;

  let styled = false;
  function inject() {
    if (styled) return; styled = true;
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

  function MyLibrary({ data, onOpenBook }) {
    inject();
    const [tab, setTab] = React.useState('reading');
    const [priv, setPriv] = React.useState(false);
    const [sort, setSort] = React.useState('added');
    React.useEffect(() => { window.lucide && window.lucide.createIcons(); });

    const counts = data.USER.library;
    const tabs = [
      { id: 'reading', label: 'Reading Now', count: counts.reading },
      { id: 'want', label: 'Want to Read', count: counts.want },
      { id: 'read', label: 'Read', count: counts.read },
      { id: 'fav', label: 'Favorites', count: counts.fav },
      { id: 'purchased', label: 'Purchased', count: counts.purchased },
      { id: 'gift', label: 'Gift', count: counts.gift },
    ];
    // deterministic slice per shelf
    const start = { reading: 0, want: 3, read: 6, fav: 1, purchased: 4, gift: 9 }[tab] || 0;
    let shelf = data.BOOKS.slice(start, start + 6);
    if (sort === 'az') shelf = [...shelf].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === 'rating') shelf = [...shelf].sort((a, b) => b.rating - a.rating);
    const sortLabel = { added: 'Date added', az: 'Title A–Z', rating: 'Rating' }[sort];

    return (
      <div className="lib">
        <div className="lib__head">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <h1 className="lib__title">My Library</h1>
              {priv && <Badge variant="ink" dot>Private</Badge>}
            </div>
            <div className="lib__sub">Everything you’re reading, saving, and loving — in one place.</div>
          </div>
          <div className="lib__tools">
            <Switch label="Private library" checked={priv} onChange={(e) => setPriv(e.target.checked)} />
            <button className="lib__sort" onClick={() => setSort((s) => (s === 'added' ? 'az' : s === 'az' ? 'rating' : 'added'))}>
              {I('arrow-up-down')} {sortLabel}
            </button>
          </div>
        </div>

        <Tabs items={tabs} value={tab} onChange={setTab} />

        {shelf.length > 0 ? (
          <div className="lib__grid">
            {shelf.map((b, i) => <BookCard key={i} book={b} onClick={() => onOpenBook(b)} />)}
          </div>
        ) : (
          <div className="lib__empty">
            <div style={{ font: '500 var(--text-lg) var(--font-display)', color: 'var(--ink-800)' }}>This shelf is waiting.</div>
            <div style={{ marginTop: 6 }}>Browse the catalog to add your first book.</div>
          </div>
        )}
      </div>
    );
  }

  window.FolioLibrary = MyLibrary;
})();
