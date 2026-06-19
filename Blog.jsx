// Folio portal — My Blog: public feed + author composer. window.FolioBlog
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const { Avatar, Button, Badge, Card } = DS;
  const I = (n, s) => <i data-lucide={n} style={{ width: s || 18, height: s || 18 }}></i>;

  let styled = false;
  function inject() {
    if (styled) return; styled = true;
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

  function Blog({ data, account }) {
    inject();
    React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
    const likes = [128, 86, 204];
    return (
      <div className="bg">
        <div className="bg__head">
          <div>
            <h1 className="bg__title">My Blog</h1>
            <div style={{ font: 'var(--type-body)', color: 'var(--text-muted)', marginTop: 8 }}>Author notes & spotlights — written by authors, read by everyone.</div>
          </div>
          <Button variant="accent" icon={I('feather', 18)}>Write a post</Button>
        </div>

        <Card className="bg__compose" elevation="default" padding="none">
          <Avatar name={account.name} size="md" />
          <div className="bg__fakeinput">Share an update, {account.name.split(' ')[0]}…</div>
          <Button variant="primary" size="sm">Post</Button>
        </Card>

        {data.BLOG.map((p, i) => (
          <article className="post" key={p.id}>
            <div className="post__by">
              <Avatar name={p.author} size="sm" />
              <div>
                <div className="post__name">{p.author}</div>
                <div className="post__meta">{p.date} · {p.read} read</div>
              </div>
              <Badge variant="accent" style={{ marginLeft: 'auto' }}>Author spotlight</Badge>
            </div>
            <h2 className="post__title">{p.title}</h2>
            <p className="post__body">{p.excerpt}</p>
            <div className="post__foot">
              <span>{I('heart', 16)} {likes[i]}</span>
              <span>{I('message-circle', 16)} {12 + i * 7}</span>
              <span>{I('bookmark', 16)} Save</span>
              <span>{I('share-2', 16)} Share</span>
            </div>
          </article>
        ))}
      </div>
    );
  }

  window.FolioBlog = Blog;
})();
