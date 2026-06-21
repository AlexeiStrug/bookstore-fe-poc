// Folio portal — My Books (author): manage, publish, sales stats. window.FolioMyBooks
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const { StatTile, Button, Badge, BookCover, IconButton, Card } = DS;
  const I = (n, s) => <i data-lucide={n} style={{ width: s || 18, height: s || 18 }}></i>;

  let styled = false;
  function inject() {
    if (styled) return; styled = true;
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

  function MyBooks({ data, account, onOpenBook }) {
    inject();
    React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
    const mine = data.BOOKS.filter((b) => b.author === account.name || b.author === window.FOLIO_DATA.USER.pen).slice(0, 5);
    return (
      <div className="mb">
        <div className="mb__head">
          <div>
            <h1 className="mb__title">My Books</h1>
            <div style={{ font: 'var(--type-body)', color: 'var(--text-muted)', marginTop: 8 }}>Manage your published titles and track sales.</div>
          </div>
          <Button variant="accent" size="lg" icon={I('plus', 20)}>Publish new book</Button>
        </div>

        <div className="mb__tiles">
          <StatTile label="Published" value={mine.length} icon={I('book-open', 20)} />
          <StatTile label="Copies sold" value="2,365" delta={9} icon={I('shopping-bag', 20)} />
          <StatTile label="Avg. rating" value="4.6" icon={I('star', 20)} />
          <StatTile label="Royalties (mo)" value="$340" delta={8} icon={I('coins', 20)} accent />
        </div>

        <Card padding="none">
          <div className="mb__row mb__row--head">
            <span></span><span>Title</span><span>Status</span><span>Sales</span><span>Rating</span><span>Actions</span>
          </div>
          {mine.map((b, i) => (
            <div className="mb__row" key={i}>
              <BookCover title={b.title} author={b.author} genre={b.genre} theme={b.theme} width={40} radius="var(--radius-xs)" />
              <div><div className="mb__bt">{b.title}</div><div className="mb__bg">{b.genre}</div></div>
              <span>{i === 2 ? <Badge variant="warning" dot>Draft</Badge> : <Badge variant="success" dot>Published</Badge>}</span>
              <span className="mb__num">{[318, 1204, 0, 540, 211][i]}</span>
              <span className="mb__num">{b.rating}</span>
              <div className="mb__actions">
                <IconButton label="Stats" onClick={() => onOpenBook(b)}>{I('bar-chart-3', 18)}</IconButton>
                <IconButton label="Edit">{I('pencil', 18)}</IconButton>
                <IconButton label="Delete">{I('trash-2', 18)}</IconButton>
              </div>
            </div>
          ))}
        </Card>
      </div>
    );
  }

  window.FolioMyBooks = MyBooks;
})();
