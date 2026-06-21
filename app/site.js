// Folio site — multi-page bootstrap. Each HTML page sets <div id="root" data-page="...">.
// Navigation = real page loads; account/book/genre state persists in localStorage.
(function () {
  const data = window.FOLIO_DATA;
  const ACCOUNTS = [{ name: 'Rae Vance', role: 'author' }, { name: 'M. Calloway', role: 'reader' }];
  const PAGES = { catalog: 'index.html', library: 'library.html', books: 'my-books.html', balance: 'balance.html', blog: 'blog.html', cabinet: 'profile.html', login: 'login.html', detail: 'book.html' };

  const LS = {
    get acct() { try { return Object.assign({}, ACCOUNTS[0], JSON.parse(localStorage.getItem('folio.acct.v1') || 'null') || ACCOUNTS[0]); } catch (e) { return ACCOUNTS[0]; } },
    set acct(a) { try { localStorage.setItem('folio.acct.v1', JSON.stringify(a)); } catch (e) {} },
    get book() { return localStorage.getItem('folio.book.v1') || ''; },
    set book(t) { try { localStorage.setItem('folio.book.v1', t); } catch (e) {} },
    get genre() { try { return JSON.parse(localStorage.getItem('folio.genre.v1') || 'null') || ['fantasy', null]; } catch (e) { return ['fantasy', null]; } },
    set genre(g) { try { localStorage.setItem('folio.genre.v1', JSON.stringify(g)); } catch (e) {} },
  };

  function go(route) { window.location.href = PAGES[route] || 'index.html'; }
  function openBook(b) { LS.book = b.title; window.location.href = 'book.html'; }

  function App({ page }) {
    const [account, setAccountState] = React.useState(LS.acct);
    const [genre, setGenre] = React.useState(LS.genre);
    const [toast, setToast] = React.useState(null);
    const balance = account.role === 'author' ? 1240 : 38;

    React.useEffect(() => { window.lucide && window.lucide.createIcons(); });

    function flash(msg) { setToast(msg); clearTimeout(window.__ft); window.__ft = setTimeout(() => setToast(null), 2200); }
    function addToLib(b, e) { if (e) e.stopPropagation(); flash('Added \u201c' + b.title + '\u201d to your library'); }
    function switchAccount(a) { LS.acct = a; setAccountState(a); window.location.reload(); }
    function selectGenre(g, s) { LS.genre = [g, s]; if (page === 'catalog') setGenre([g, s]); else window.location.href = 'index.html'; }

    // Role guard: readers can't see My Books.
    if (page === 'books' && account.role !== 'author') { window.location.replace('index.html'); return null; }

    // Login is full-screen (no shell).
    if (page === 'login') {
      return (
        <React.Fragment>
          <window.FolioLogin accounts={ACCOUNTS} onLogin={(a) => { LS.acct = a; go('catalog'); }} />
          <window.FolioKit />
        </React.Fragment>
      );
    }

    let screen = null;
    if (page === 'catalog') screen = <window.FolioHome data={data} activeGenre={genre[0]} activeSub={genre[1]} onSelectGenre={selectGenre} onOpenBook={openBook} onAdd={addToLib} />;
    else if (page === 'library') screen = <window.FolioLibrary data={data} onOpenBook={openBook} />;
    else if (page === 'balance') screen = <window.FolioBalance account={account} balance={balance} />;
    else if (page === 'books') screen = <window.FolioMyBooks data={data} account={account} onOpenBook={openBook} />;
    else if (page === 'blog') screen = <window.FolioBlog data={data} account={account} />;
    else if (page === 'cabinet') screen = <window.FolioCabinet data={data} account={account} onOpenBook={openBook} onRoute={go} />;
    else if (page === 'detail') {
      const b = data.BOOKS.find((x) => x.title === LS.book) || data.BOOKS[0];
      screen = <window.FolioBookDetail book={b} onBack={() => go('catalog')} onAdd={() => addToLib(b)} />;
    } else screen = <window.FolioHome data={data} activeGenre={genre[0]} activeSub={genre[1]} onSelectGenre={selectGenre} onOpenBook={openBook} onAdd={addToLib} />;

    return (
      <window.FolioShell route={page} onRoute={go} role={account.role} account={account} accounts={ACCOUNTS} balance={balance} onSwitch={switchAccount}>
        <div className="folio-page-fade">{screen}</div>
        {toast && <Toast msg={toast} />}
        <window.FolioKit />
      </window.FolioShell>
    );
  }

  function Toast({ msg }) {
    return (
      <div style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 1000,
        background: 'var(--ink-900)', color: '#fff', padding: '12px 20px', borderRadius: 'var(--radius-pill)',
        boxShadow: 'var(--shadow-lg)', font: 'var(--type-label)', display: 'flex', alignItems: 'center', gap: 9 }}>
        <i data-lucide="check" style={{ width: 17, height: 17, color: 'var(--ember-400)' }}></i>{msg}
      </div>
    );
  }

  const root = document.getElementById('root');
  const page = root.getAttribute('data-page') || 'catalog';
  ReactDOM.createRoot(root).render(<App page={page} />);
})();
