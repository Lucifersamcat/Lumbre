// Main app — routing + tweaks

const { useTweaks } = window;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "light",
  "role": "admin",
  "density": "normal",
  "accent": "ember"
}/*EDITMODE-END*/;

const ACCENT_OPTIONS = {
  ember:   { primary: 'oklch(0.66 0.165 38)',  hover: 'oklch(0.58 0.170 32)',  tint: 'oklch(0.95 0.04 60)',  ink: 'oklch(0.35 0.13 35)' },
  dawn:    { primary: 'oklch(0.62 0.165 18)',  hover: 'oklch(0.54 0.170 12)',  tint: 'oklch(0.95 0.04 25)',  ink: 'oklch(0.35 0.13 20)' },
  sage:    { primary: 'oklch(0.58 0.115 150)', hover: 'oklch(0.50 0.120 150)', tint: 'oklch(0.95 0.04 150)', ink: 'oklch(0.35 0.11 145)' },
  cobalt:  { primary: 'oklch(0.55 0.165 250)', hover: 'oklch(0.48 0.170 250)', tint: 'oklch(0.95 0.04 240)', ink: 'oklch(0.35 0.13 245)' },
};

function HifiApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [screen, setScreen] = React.useState('dash');
  const [detailTx, setDetailTx] = React.useState(null);
  const [newTxOpen, setNewTxOpen] = React.useState(false);

  // theme + accent on body
  React.useEffect(() => {
    document.body.classList.toggle('theme-dark', t.theme === 'dark');
    document.body.classList.toggle('dense', t.density === 'compact');
    const a = ACCENT_OPTIONS[t.accent] || ACCENT_OPTIONS.ember;
    document.documentElement.style.setProperty('--ember',      a.primary);
    document.documentElement.style.setProperty('--ember-2',    a.hover);
    document.documentElement.style.setProperty('--ember-tint', a.tint);
    document.documentElement.style.setProperty('--ember-ink',  a.ink);
  }, [t.theme, t.density, t.accent]);

  const role = t.role;

  const crumbForScreen = {
    dash:  ['Lumbre', 'Dashboard'],
    acc:   ['Lumbre', 'Cuentas'],
    tx:    ['Lumbre', 'Transacciones'],
    hist:  ['Lumbre', 'Historial'],
    rep:   ['Lumbre', 'Reportes'],
    users: ['Lumbre', 'Usuarios'],
    audit: ['Lumbre', 'Auditoría'],
    set:   ['Lumbre', 'Ajustes'],
  }[screen] || ['Lumbre'];

  return (
    <>
      <div className="app">
        <Sidebar active={screen} onNav={setScreen} role={role} />
        <div className="content">
          <Topbar crumb={crumbForScreen} onNew={() => setNewTxOpen(true)} />
          {screen === 'dash'  && <ScreenDashboard role={role} openDetail={setDetailTx} openNew={() => setNewTxOpen(true)} />}
          {screen === 'acc'   && <ScreenAccounts  role={role} openDetail={setDetailTx} />}
          {(screen === 'hist' || screen === 'tx') && <ScreenHistory role={role} openDetail={setDetailTx} />}
          {screen === 'users' && <ScreenUsers role={role} />}
          {screen === 'audit' && <ScreenUsers role={role} />}
          {screen === 'rep'   && <ScreenReports role={role} />}
          {screen === 'set'   && (
            <div style={{ padding: 24, color: 'var(--ink-3)' }}>
              <div className="h1" style={{ color: 'var(--ink)' }}>Ajustes</div>
              <div className="meta" style={{ marginTop: 4 }}>Preferencias del workspace, integraciones, umbrales de aprobación, etc.</div>
            </div>
          )}
        </div>
      </div>

      {detailTx && <TxDetailDrawer tx={detailTx} onClose={() => setDetailTx(null)} />}
      {newTxOpen && <NewTxModal onClose={() => setNewTxOpen(false)} />}

      <TweaksPanel title="Lumbre · ajustes">
        <TweakSection label="Apariencia">
          <TweakRadio
            label="Tema"
            value={t.theme}
            options={[
              { value: 'light', label: 'Claro' },
              { value: 'dark',  label: 'Oscuro' },
            ]}
            onChange={(v) => setTweak('theme', v)}
          />
          <TweakColor
            label="Acento"
            value={t.accent}
            options={[
              { label: 'ember',  value: 'ember',  swatch: 'oklch(0.66 0.165 38)' },
              { label: 'dawn',   value: 'dawn',   swatch: 'oklch(0.62 0.165 18)' },
              { label: 'sage',   value: 'sage',   swatch: 'oklch(0.58 0.115 150)' },
              { label: 'cobalt', value: 'cobalt', swatch: 'oklch(0.55 0.165 250)' },
            ]}
            onChange={(v) => setTweak('accent', typeof v === 'object' ? v.value || v : v)}
          />
          <TweakRadio
            label="Densidad"
            value={t.density}
            options={[
              { value: 'normal',  label: 'Cómoda' },
              { value: 'compact', label: 'Compacta' },
            ]}
            onChange={(v) => setTweak('density', v)}
          />
        </TweakSection>
        <TweakSection label="Punto de vista">
          <TweakRadio
            label="Rol activo"
            value={t.role}
            options={[
              { value: 'super', label: 'Super' },
              { value: 'admin', label: 'Admin' },
              { value: 'user',  label: 'User' },
            ]}
            onChange={(v) => setTweak('role', v)}
          />
          <div style={{ fontSize: 11, color: '#999', padding: '0 8px 4px', lineHeight: 1.5 }}>
            Cambia qué módulos aparecen en la sidebar y qué permisos están otorgados.
          </div>
        </TweakSection>
        <TweakSection label="Acciones rápidas">
          <TweakButton label="Abrir nueva transacción" onClick={() => setNewTxOpen(true)} />
          <TweakButton label="Cerrar drawer/modal" secondary onClick={() => { setDetailTx(null); setNewTxOpen(false); }} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<HifiApp />);
