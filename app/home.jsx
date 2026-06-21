// Folio portal — Homepage: always-visible genre sidebar + full-width catalog. window.FolioHome
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const { GenreNav, BookCard, Badge, Button, BookCover } = DS;
  const I = (n, s) => <i data-lucide={n} style={{ width: s || 18, height: s || 18 }}></i>;

  let styled = false;
  function inject() {
    if (styled) return; styled = true;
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

  function Section({ title, link, books, onOpen, onAdd, cols }) {
    return (
      <section className="sec">
        <div className="sec__head">
          <h2>{title}</h2>
          {link && <span className="sec__link">{link} →</span>}
        </div>
        <div className="grid-books" style={cols ? { gridTemplateColumns: `repeat(${cols},1fr)` } : null}>
          {books.map((b, i) => <BookCard key={i} book={b} onClick={() => onOpen(b)} onAdd={(e) => onAdd(b, e)} />)}
        </div>
      </section>
    );
  }

  function Homepage({ data, onSelectGenre, onOpenBook, onAdd, activeGenre, activeSub }) {
    inject();
    React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
    const genres = data.GENRES.map((g) => ({ ...g, icon: I(g.icon) }));
    const featured = data.BOOKS[0];
    const trending = data.BOOKS.slice(1, 6);
    const newArrivals = data.BOOKS.slice(6, 11);
    const free = data.BOOKS.filter((b) => b.price === 0).slice(0, 5);

    return (
      <div className="home">
        <aside className="home__side">
          <div className="home__sidecard">
            <GenreNav genres={genres} activeId={activeGenre} activeSub={activeSub} onSelect={onSelectGenre} />
          </div>
        </aside>
        <main>
          <div className="home__hero">
            <div style={{ flex: 1 }}>
              <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-caps)', color: 'var(--ember-400)' }}>Featured this week</span>
              <h1>Stories worth keeping.</h1>
              <p style={{ color: 'var(--text-on-ink-muted)', font: 'var(--type-body-lg)', maxWidth: 460, margin: '0 0 22px' }}>
                Discover indie authors across {data.GENRES.length} genres. Build a library that’s entirely your own.
              </p>
              <div style={{ display: 'flex', gap: 12 }}>
                <Button variant="accent" onClick={() => onOpenBook(featured)}>Start reading</Button>
                <Button variant="secondary" onClick={() => onSelectGenre('fantasy', null)}>Browse catalog</Button>
              </div>
            </div>
            <div onClick={() => onOpenBook(featured)} style={{ cursor: 'pointer' }}>
              <BookCover title={featured.title} author={featured.author} genre={featured.genre} theme={featured.theme} width={172} />
            </div>
          </div>

          <Section title="Trending now" link="See all" books={trending} onOpen={onOpenBook} onAdd={onAdd} />

          <section className="sec">
            <div className="sec__head"><h2>Browse by genre</h2></div>
            <div className="chips">
              {data.GENRES.map((g) => <span key={g.id} className="chip" onClick={() => onSelectGenre(g.id, null)}>{g.label}</span>)}
            </div>
          </section>

          <Section title="New arrivals" link="See all" books={newArrivals} onOpen={onOpenBook} onAdd={onAdd} />
          {free.length > 0 && <Section title="Free this month" link="See all" books={free} onOpen={onOpenBook} onAdd={onAdd} />}
        </main>
      </div>
    );
  }

  window.FolioHome = Homepage;
})();
