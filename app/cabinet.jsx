// Folio portal — Personal Cabinet (profile). window.FolioCabinet
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const { Avatar, Button, Tabs, Switch, BookCard, Badge, Card } = DS;
  const I = (n, s) => <i data-lucide={n} style={{ width: s || 18, height: s || 18 }}></i>;

  let styled = false;
  function inject() {
    if (styled) return; styled = true;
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

  function Cabinet({ data, account, onOpenBook, onRoute }) {
    inject();
    const [tab, setTab] = React.useState('books');
    const [hideFollow, setHideFollow] = React.useState(false);
    React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
    const u = data.USER;
    const isAuthor = account.role === 'author';
    const tabs = [{ id: 'books', label: 'Books', count: u.books }, { id: 'blog', label: 'Blog', count: data.BLOG.length }, { id: 'about', label: 'About' }];

    return (
      <div className="cab">
        <div className="cab__banner"></div>
        <div className="cab__id">
          <Avatar name={account.name} size="xl" ring />
          <div className="cab__idcard">
            <div style={{ paddingBottom: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="cab__name">{account.name}</span>
                {isAuthor && <Badge variant="accent">Author</Badge>}
              </div>
              <div className="cab__handle">{u.handle} · also writes as {account.name === u.name ? u.pen : u.name}</div>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 10, paddingBottom: 6 }}>
              <Button variant="secondary" icon={I('settings', 16)} onClick={() => onRoute('balance')}>Settings</Button>
              <Button variant="danger" icon={I('log-out', 16)} onClick={() => onRoute('login')}>Log out</Button>
            </div>
          </div>
        </div>
        <div className="cab__body">
          <div className="cab__statbar">
            {!hideFollow && <>
              <div className="cab__stat"><div className="n">{u.followers.toLocaleString()}</div><div className="l">Followers</div></div>
              <div className="cab__stat"><div className="n">{u.following}</div><div className="l">Following</div></div>
            </>}
            <div className="cab__stat"><div className="n">{u.books}</div><div className="l">Books</div></div>
            <div className="cab__stat"><div className="n">{u.library.read}</div><div className="l">Read</div></div>
            <div style={{ marginLeft: 'auto', alignSelf: 'center' }}>
              <Switch label="Hide followers" checked={hideFollow} onChange={(e) => setHideFollow(e.target.checked)} />
            </div>
          </div>

          <p className="cab__bio">{u.bio}</p>
          <Tabs items={tabs} value={tab} onChange={setTab} />

          {tab === 'books' && (
            <div className="cab__grid">
              {data.BOOKS.filter((b) => b.author === u.name || b.author === u.pen).slice(0, 5).map((b, i) =>
                <BookCard key={i} book={b} onClick={() => onOpenBook(b)} />)}
            </div>
          )}
          {tab === 'blog' && (
            <div style={{ marginTop: 8 }}>
              {data.BLOG.map((p) => (
                <div className="blogitem" key={p.id}>
                  <div style={{ flex: 1 }}>
                    <div style={{ font: '600 var(--text-lg) var(--font-display)', color: 'var(--ink-900)' }}>{p.title}</div>
                    <div style={{ font: 'var(--type-body)', color: 'var(--text-muted)', margin: '6px 0 8px' }}>{p.excerpt}</div>
                    <div style={{ font: 'var(--type-caption)', color: 'var(--text-faint)' }}>{p.date} · {p.read} read</div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab === 'about' && (
            <p className="cab__bio" style={{ marginTop: 22 }}>
              Folio account since 2023. Two pen names under one email: <strong>{u.name}</strong> (epic & romantic fantasy) and <strong>{u.pen}</strong> (contemporary romance). Switch between them anytime from the account menu — each keeps its own library, books, and blog.
            </p>
          )}
        </div>
      </div>
    );
  }

  window.FolioCabinet = Cabinet;
})();
