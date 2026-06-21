// Folio portal — Balance: reader wallet (recharge) vs author earnings (withdraw). window.FolioBalance
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const { StatTile, Button, Card, Badge, Tabs } = DS;
  const I = (n, s) => <i data-lucide={n} style={{ width: s || 18, height: s || 18 }}></i>;

  let styled = false;
  function inject() {
    if (styled) return; styled = true;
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

  const READER_TX = [
    { ic: 'arrow-down-left', tone: 'success', label: 'Wallet recharge', sub: 'Visa ···· 4421', amt: '+$25.00', date: 'Jun 16' },
    { ic: 'book', tone: 'ink', label: 'The Ember Throne', sub: 'Purchase', amt: '−$4.99', date: 'Jun 15' },
    { ic: 'gift', tone: 'accent', label: 'Gift · Spindrift', sub: 'To @lila', amt: '−$3.49', date: 'Jun 12' },
    { ic: 'book', tone: 'ink', label: 'Gilded Ashes', sub: 'Purchase', amt: '−$3.99', date: 'Jun 8' },
  ];
  const AUTHOR_TX = [
    { ic: 'arrow-up-right', tone: 'success', label: 'Royalty payout', sub: '17 sales', amt: '+$71.40', date: 'Jun 16' },
    { ic: 'banknote', tone: 'ink', label: 'Withdrawal', sub: 'To bank ···· 0192', amt: '−$500.00', date: 'Jun 14' },
    { ic: 'arrow-up-right', tone: 'success', label: 'Royalty payout', sub: '32 sales', amt: '+$128.90', date: 'Jun 9' },
    { ic: 'sparkles', tone: 'accent', label: 'Featured bonus', sub: 'Trending list', amt: '+$20.00', date: 'Jun 3' },
  ];
  const toneBg = { success: ['var(--success-100)', 'var(--success-600)'], ink: ['var(--ink-50)', 'var(--ink-700)'], accent: ['var(--ember-100)', 'var(--ember-600)'] };

  function TxList({ rows }) {
    return rows.map((t, i) => (
      <div className="tx" key={i}>
        <div className="tx__ic" style={{ background: toneBg[t.tone][0], color: toneBg[t.tone][1] }}>{I(t.ic, 18)}</div>
        <div>
          <div style={{ font: 'var(--type-label)', color: 'var(--ink-900)' }}>{t.label}</div>
          <div style={{ font: 'var(--type-caption)', color: 'var(--text-faint)' }}>{t.sub} · {t.date}</div>
        </div>
        <span className="tx__amt" style={{ color: t.amt[0] === '+' ? 'var(--success-600)' : 'var(--ink-900)' }}>{t.amt}</span>
      </div>
    ));
  }

  function Balance({ account, balance }) {
    inject();
    const isAuthor = account.role === 'author';
    const [view, setView] = React.useState(isAuthor ? 'author' : 'reader');
    const [amt, setAmt] = React.useState(25);
    React.useEffect(() => { window.lucide && window.lucide.createIcons(); });

    const showAuthor = view === 'author';
    return (
      <div className="bal">
        <h1 className="bal__title">Balance</h1>
        <div className="bal__sub">{showAuthor ? 'Your earnings, payouts, and withdrawals.' : 'Your wallet for buying and gifting books.'}</div>

        {isAuthor && (
          <div style={{ marginBottom: 22 }}>
            <Tabs variant="pill" value={view} onChange={setView} items={[{ id: 'reader', label: 'Reader wallet' }, { id: 'author', label: 'Author earnings' }]} />
          </div>
        )}

        <div className="bal__tiles">
          {showAuthor ? <>
            <StatTile label="Available to withdraw" value={`$${balance.toLocaleString()}`} delta={12} icon={I('wallet', 20)} accent />
            <StatTile label="This month" value="$340.20" delta={8} icon={I('trending-up', 20)} />
            <StatTile label="Lifetime earnings" value="$11,902" icon={I('coins', 20)} />
          </> : <>
            <StatTile label="Wallet balance" value="$37.80" icon={I('wallet', 20)} accent />
            <StatTile label="Spent this year" value="$214.50" icon={I('receipt', 20)} />
            <StatTile label="Books owned" value="41" icon={I('book-marked', 20)} />
          </>}
        </div>

        <div className="bal__main">
          <Card padding="lg">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <h3 style={{ font: '600 var(--text-xl) var(--font-display)' }}>Recent activity</h3>
              <span style={{ font: 'var(--type-label)', color: 'var(--text-link)', cursor: 'pointer' }}>Export</span>
            </div>
            <TxList rows={showAuthor ? AUTHOR_TX : READER_TX} />
          </Card>

          <Card padding="lg">
            {showAuthor ? <>
              <h3 style={{ font: '600 var(--text-xl) var(--font-display)', marginBottom: 6 }}>Withdraw funds</h3>
              <p style={{ font: 'var(--type-body)', color: 'var(--text-muted)', margin: '0 0 16px' }}>${balance.toLocaleString()} available. Arrives in 1–2 business days.</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 14px', background: 'var(--paper-100)', borderRadius: 'var(--radius-md)', marginBottom: 16 }}>
                {I('building-2', 18)}<span style={{ font: 'var(--type-label)' }}>Bank ···· 0192</span>
                <Badge variant="success" dot style={{ marginLeft: 'auto' }}>Verified</Badge>
              </div>
              <Button variant="success" fullWidth size="lg" icon={I('banknote', 20)}>Withdraw ${balance.toLocaleString()}</Button>
            </> : <>
              <h3 style={{ font: '600 var(--text-xl) var(--font-display)', marginBottom: 6 }}>Recharge wallet</h3>
              <p style={{ font: 'var(--type-body)', color: 'var(--text-muted)', margin: '0 0 8px' }}>Top up to buy and gift books instantly.</p>
              <div className="recharge">
                {[10, 25, 50].map((v) => <button key={v} data-on={amt === v} onClick={() => setAmt(v)}>${v}</button>)}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 14px', background: 'var(--paper-100)', borderRadius: 'var(--radius-md)', marginBottom: 16 }}>
                {I('credit-card', 18)}<span style={{ font: 'var(--type-label)' }}>Visa ···· 4421</span>
                <span style={{ font: 'var(--type-caption)', color: 'var(--text-link)', marginLeft: 'auto', cursor: 'pointer' }}>Change</span>
              </div>
              <Button variant="primary" fullWidth size="lg" icon={I('plus', 20)}>Add ${amt}.00 to wallet</Button>
            </>}
          </Card>
        </div>
      </div>
    );
  }

  window.FolioBalance = Balance;
})();
