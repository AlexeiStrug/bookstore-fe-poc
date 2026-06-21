// Folio site — self-contained Design-kit widget. window.FolioKit
// Floating toggle button + panel. No host dependency; persists to localStorage.
(function () {
  const TH = window.FOLIO_THEME;
  const I = (n, s) => <i data-lucide={n} style={{ width: s || 18, height: s || 18 }}></i>;

  let styled = false;
  function inject() {
    if (styled) return; styled = true;
    const el = document.createElement('style');
    el.textContent = `
      .kit-fab { position: fixed; left: 18px; bottom: 18px; z-index: 1001; width: 52px; height: 52px; border-radius: 999px;
        border: none; cursor: pointer; display: grid; place-items: center; color: #fff; background: var(--ink-700);
        box-shadow: var(--shadow-lg); transition: background .16s, transform .16s; }
      .kit-fab[data-open="true"] { background: var(--ember-500); }
      .kit-fab:active { transform: scale(.94); }
      .kit { position: fixed; left: 18px; bottom: 82px; z-index: 1001; width: 300px; max-height: 78vh; overflow-y: auto;
        background: var(--white); border: 1px solid var(--border-default); border-radius: var(--radius-lg);
        box-shadow: var(--shadow-xl); padding: 16px; animation: kitIn .18s var(--ease-out); }
      @keyframes kitIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
      .kit__h { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
      .kit__title { font: 600 var(--text-md) var(--font-display); color: var(--ink-900); }
      .kit__sub { font: var(--type-caption); color: var(--text-muted); margin-bottom: 14px; }
      .kit__sec { font: var(--type-eyebrow); text-transform: uppercase; letter-spacing: var(--tracking-caps);
        color: var(--text-faint); margin: 16px 0 8px; padding-top: 12px; border-top: 1px solid var(--border-subtle); }
      .kit__sec:first-of-type { border-top: none; padding-top: 0; margin-top: 4px; }
      .kit__row { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 9px 0; }
      .kit__lbl { font: var(--type-label); color: var(--ink-800); }
      .kit__sw { display: flex; gap: 7px; flex-wrap: wrap; justify-content: flex-end; }
      .kit__dot { width: 22px; height: 22px; border-radius: 999px; cursor: pointer; padding: 0; border: 1px solid rgba(0,0,0,.18); }
      .kit__seg { display: inline-flex; background: var(--paper-100); border-radius: var(--radius-md); padding: 3px; }
      .kit__seg button { appearance: none; border: none; background: none; cursor: pointer; font: 600 var(--text-xs) var(--font-sans);
        color: var(--text-muted); padding: 6px 9px; border-radius: var(--radius-sm); }
      .kit__seg button[data-on="true"] { background: var(--white); color: var(--ink-800); box-shadow: var(--shadow-sm); }
      .kit__sel { font: var(--type-label); color: var(--ink-800); background: var(--white); border: 1px solid var(--border-default);
        border-radius: var(--radius-md); padding: 7px 9px; cursor: pointer; max-width: 150px; }
      .kit__reset { width: 100%; margin-top: 16px; font: 600 var(--text-sm) var(--font-sans); color: var(--ink-700);
        background: var(--white); border: 1px solid var(--border-default); border-radius: var(--radius-md); padding: 10px; cursor: pointer; }
      .kit__reset:hover { background: var(--paper-100); }
      .kit__color { width: 100%; height: 34px; border: 1px solid var(--border-default); border-radius: var(--radius-md); cursor: pointer; background: none; padding: 3px; }
      @media (max-width: 640px) { .kit-fab { bottom: 84px; left: 14px; width: 46px; height: 46px; } .kit { bottom: 140px; width: min(300px, calc(100vw - 28px)); } }
    `;
    document.head.appendChild(el);
  }

  function Swatches({ map, value, onChange, custom }) {
    return (
      <div className="kit__sw">
        {Object.entries(map).map(([name, color]) => (
          <button key={name} type="button" title={name} className="kit__dot" onClick={() => onChange(name)}
            style={{ background: color, boxShadow: value === name ? '0 0 0 2px #fff, 0 0 0 4px #111' : 'none' }} />
        ))}
        {custom && (
          <button type="button" title="Custom" className="kit__dot" onClick={() => onChange('Custom')}
            style={{ background: 'conic-gradient(from 0deg,#e3504a,#e0a93e,#4fa99b,#4f8eae,#7a52b3,#e3504a)',
              boxShadow: value === 'Custom' ? '0 0 0 2px #fff, 0 0 0 4px #111' : 'none' }} />
        )}
      </div>
    );
  }
  function Row({ label, children }) { return <div className="kit__row"><span className="kit__lbl">{label}</span>{children}</div>; }
  function Seg({ options, value, onChange }) {
    return <div className="kit__seg">{options.map((o) => <button key={o} data-on={value === o} onClick={() => onChange(o)}>{o}</button>)}</div>;
  }
  function Sel({ options, value, onChange }) {
    return <select className="kit__sel" value={value} onChange={(e) => onChange(e.target.value)}>{options.map((o) => <option key={o} value={o}>{o}</option>)}</select>;
  }

  function FolioKit() {
    inject();
    const [open, setOpen] = React.useState(false);
    const [t, setT] = React.useState(() => TH.load());
    React.useEffect(() => { TH.apply(t); TH.save(t); }, [t]);
    React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
    const set = (k, v) => setT((p) => ({ ...p, [k]: v }));

    return (
      <React.Fragment>
        <button className="kit-fab" data-open={open} title={open ? 'Close design kit' : 'Open design kit'}
          aria-label="Design kit" onClick={() => setOpen((o) => !o)}>
          {I(open ? 'x' : 'sliders-horizontal', 22)}
        </button>
        {open && (
          <div className="kit" role="dialog" aria-label="Design kit">
            <div className="kit__h">{I('palette', 18)}<span className="kit__title">Design kit</span></div>
            <div className="kit__sub">Re-theme the whole portal. Saved on this device.</div>

            <div className="kit__sec">Color palette</div>
            <Row label="Brand"><Swatches map={TH.swatch.brand} value={t.brand} onChange={(v) => set('brand', v)} custom /></Row>
            {t.brand === 'Custom' && <input type="color" className="kit__color" value={t.brandColor} onChange={(e) => set('brandColor', e.target.value)} />}
            <Row label="Accent"><Swatches map={TH.swatch.accent} value={t.accent} onChange={(v) => set('accent', v)} custom /></Row>
            {t.accent === 'Custom' && <input type="color" className="kit__color" value={t.accentColor} onChange={(e) => set('accentColor', e.target.value)} />}
            <Row label="Background"><Swatches map={TH.swatch.paper} value={t.paper} onChange={(v) => set('paper', v)} /></Row>

            <div className="kit__sec">Typography</div>
            <Row label="Headline"><Sel options={TH.displays} value={t.display} onChange={(v) => set('display', v)} /></Row>
            <Row label="Body / UI"><Sel options={TH.sansList} value={t.sans} onChange={(v) => set('sans', v)} /></Row>
            <Row label={`Type scale · ${t.typeScale}×`}>
              <input type="range" min="0.85" max="1.2" step="0.05" value={t.typeScale}
                onChange={(e) => set('typeScale', parseFloat(e.target.value))} style={{ width: 130 }} />
            </Row>

            <div className="kit__sec">Layout & shape</div>
            <Row label="Corners"><Seg options={TH.radii} value={t.radius} onChange={(v) => set('radius', v)} /></Row>
            <Row label="Density"><Seg options={TH.densities} value={t.density} onChange={(v) => set('density', v)} /></Row>
            <Row label="Elevation"><Seg options={TH.elevations} value={t.elevation} onChange={(v) => set('elevation', v)} /></Row>

            <button className="kit__reset" onClick={() => setT({ ...TH.DEFAULTS })}>Reset to Folio defaults</button>
          </div>
        )}
      </React.Fragment>
    );
  }

  window.FolioKit = FolioKit;
})();
