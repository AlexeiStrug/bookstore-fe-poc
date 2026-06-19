// Folio portal — Login / Register with 2 accounts per email. window.FolioLogin
(function () {
  const DS = window.FolioDesignSystem_baaf45;
  const { Input, Button, Avatar, Badge } = DS;
  const I = (n, s) => <i data-lucide={n} style={{ width: s || 18, height: s || 18 }}></i>;

  let styled = false;
  function inject() {
    if (styled) return; styled = true;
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

  function Login({ accounts, onLogin }) {
    inject();
    const [mode, setMode] = React.useState('login'); // login | register
    const [step, setStep] = React.useState('email'); // email | choose
    React.useEffect(() => { window.lucide && window.lucide.createIcons(); });

    return (
      <div className="lg">
        <div className="lg__art">
          <img src="../../assets/folio-logo-inverse.svg" alt="Folio" style={{ height: 34 }} />
          <div>
            <h2>A library of your own.</h2>
            <p style={{ color: 'var(--text-on-ink-muted)', font: 'var(--type-body-lg)', maxWidth: 380, marginTop: 14 }}>
              Buy, collect, and review books from independent authors. Write under two pen names from a single account.
            </p>
          </div>
          <div style={{ font: 'var(--type-caption)', color: 'var(--text-on-ink-muted)' }}>© 2026 Folio · Self-published literature</div>
        </div>

        <div className="lg__panel">
          <div className="lg__card">
            <h1 className="lg__h">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
            <div className="lg__seg">
              <button data-on={mode === 'login'} onClick={() => { setMode('login'); setStep('email'); }}>Log in</button>
              <button data-on={mode === 'register'} onClick={() => { setMode('register'); setStep('email'); }}>Register</button>
            </div>

            {step === 'email' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <Input label="Email" type="email" placeholder="you@email.com" defaultValue="rae@folio.co" icon={I('mail')} />
                <Input label="Password" type="password" defaultValue="secretpass" icon={I('lock')} />
                {mode === 'register' && <Input label="Pen name" placeholder="Your author or reader name" icon={I('feather')} hint="You can add a second pen name later." />}
                <Button variant="primary" size="lg" fullWidth onClick={() => mode === 'login' ? setStep('choose') : onLogin(accounts[0])}>
                  {mode === 'login' ? 'Continue' : 'Create account'}
                </Button>
                <div className="lg__note">{I('users', 16)}<span><strong>Two accounts, one email.</strong> Folio lets authors keep separate libraries and pen names under the same login — switch anytime.</span></div>
              </div>
            )}

            {step === 'choose' && (
              <div>
                <p style={{ font: 'var(--type-body)', color: 'var(--text-muted)', marginBottom: 4 }}>Two profiles use this email. Choose one to continue:</p>
                <div className="lg__accts">
                  {accounts.map((a) => (
                    <button key={a.name} className="lg__acct" onClick={() => onLogin(a)}>
                      <Avatar name={a.name} size="md" />
                      <div style={{ flex: 1 }}>
                        <div style={{ font: 'var(--type-label)', color: 'var(--ink-900)' }}>{a.name}</div>
                        <div style={{ font: 'var(--type-caption)', color: 'var(--text-muted)' }}>{a.role === 'author' ? 'Author profile' : 'Reader profile'}</div>
                      </div>
                      {I('chevron-right', 18)}
                    </button>
                  ))}
                </div>
                <Button variant="ghost" fullWidth onClick={() => setStep('email')}>← Use a different email</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  window.FolioLogin = Login;
})();
