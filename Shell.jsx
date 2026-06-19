// Folio portal — app shell: top bar, primary nav, account switcher. Exports window.FolioShell
(function () {
  const { Avatar, SearchBar, Badge } = window.FolioDesignSystem_baaf45;

  const NAV = [
    { id: 'library', label: 'My Library', icon: 'library', roles: ['reader', 'author'] },
    { id: 'catalog', label: 'Genres', icon: 'compass', roles: ['reader', 'author', 'anon'] },
    { id: 'books', label: 'My Books', icon: 'pen-tool', roles: ['author'] },
    { id: 'balance', label: 'Balance', icon: 'wallet', roles: ['reader', 'author'] },
    { id: 'blog', label: 'My Blog', icon: 'feather', roles: ['reader', 'author', 'anon'] },
  ];

  let styled = false;
  function injectStyles() {
    if (styled) return; styled = true;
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
      @media (max-width: 1024px) { .fs-nav .fs-navbtn span { display: none; } .fs-search { display: none; } }
    `;
    document.head.appendChild(el);
  }
  const Icon = (n, s) => React.createElement('i', { 'data-lucide': n, style: { width: s || 17, height: s || 17 } });

  function AppShell({ route, onRoute, role = 'author', account, accounts, onSwitch, balance, children }) {
    injectStyles();
    const [menu, setMenu] = React.useState(false);
    React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
    const items = NAV.filter((n) => n.roles.includes(role));
    return (
      React.createElement('div', null,
        React.createElement('header', { className: 'fs-header' },
          React.createElement('div', { className: 'fs-header__inner' },
            React.createElement('img', { src: '../../assets/folio-logo.svg', alt: 'Folio', style: { height: 30, cursor: 'pointer' }, onClick: () => onRoute('catalog') }),
            React.createElement('nav', { className: 'fs-nav' },
              items.map((n) => React.createElement('button', {
                key: n.id, className: 'fs-navbtn', 'data-active': route === n.id, 'data-queen': n.id === 'library',
                onClick: () => onRoute(n.id),
              }, Icon(n.icon), React.createElement('span', null, n.label)))
            ),
            React.createElement('div', { className: 'fs-search', style: { flex: 1, maxWidth: 360, marginLeft: 'auto' } },
              React.createElement(SearchBar, { placeholder: 'Search titles, authors, genres\u2026' })),
            React.createElement('div', { className: 'fs-acct', style: { marginLeft: 'auto' } },
              React.createElement('button', { className: 'fs-acct__btn', onClick: () => setMenu((m) => !m) },
                React.createElement(Avatar, { name: account.name, size: 'sm' }),
                React.createElement('span', { className: 'fs-acct__name' }, account.name),
                Icon('chevron-down', 16)),
              menu && React.createElement(AccountMenu, { account, accounts, role, balance, onSwitch: (a) => { onSwitch(a); setMenu(false); }, onRoute: (r) => { onRoute(r); setMenu(false); }, onClose: () => setMenu(false) })
            )
          )
        ),
        children
      )
    );
  }

  function AccountMenu({ account, accounts, role, balance, onSwitch, onRoute }) {
    return React.createElement('div', { className: 'fs-menu' },
      React.createElement('div', { className: 'fs-menu__sec' }, 'Accounts (1 email \u00b7 2 pen names)'),
      accounts.map((a) => React.createElement('button', { key: a.name, className: 'fs-acctrow', 'data-active': a.name === account.name, onClick: () => onSwitch(a) },
        React.createElement(Avatar, { name: a.name, size: 'sm' }),
        React.createElement('div', { style: { flex: 1 } },
          React.createElement('div', { style: { font: 'var(--type-label)', color: 'var(--ink-900)' } }, a.name),
          React.createElement('div', { style: { font: 'var(--type-caption)', color: 'var(--text-muted)' } }, a.role === 'author' ? 'Author' : 'Reader')),
        a.name === account.name && React.createElement(Badge, { variant: 'success', dot: true }, 'Active'))
      ),
      React.createElement('hr'),
      React.createElement('button', { className: 'fs-menu__item', onClick: () => onRoute('cabinet') }, Icon('user'), 'Personal cabinet'),
      React.createElement('button', { className: 'fs-menu__item', onClick: () => onRoute('balance') }, Icon('wallet'), 'Balance',
        React.createElement('span', { className: 'fs-mono', style: { marginLeft: 'auto', color: 'var(--ink-700)' } }, '$' + balance.toLocaleString())),
      React.createElement('button', { className: 'fs-menu__item', onClick: () => onRoute('cabinet') }, Icon('settings'), 'Settings'),
      React.createElement('hr'),
      React.createElement('button', { className: 'fs-menu__item', onClick: () => onRoute('login'), style: { color: 'var(--danger-600)' } }, Icon('log-out'), 'Log out')
    );
  }

  window.FolioShell = AppShell;
})();
