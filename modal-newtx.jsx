// Modal: Nueva transacción

function NewTxModal({ onClose }) {
  const [type, setType] = React.useState('tr'); // 'in' | 'out' | 'tr'
  const [step, setStep] = React.useState(1);
  const [amount, setAmount] = React.useState('500.00');
  const [from, setFrom] = React.useState('caja');
  const [to, setTo] = React.useState('bols');
  const [desc, setDesc] = React.useState('Reposición bolsillo · semana 20');
  const [cat, setCat] = React.useState('Operativo / Reposición');

  const amtNum = parseFloat(amount) || 0;
  const requiresConfirm = amtNum > 200;

  const fromAcct = accountById(from);
  const toAcct   = accountById(to);

  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div className="modal" style={{ width: 580 }}>
        <div style={{ padding: '18px 22px', borderBottom: '1px solid var(--border)' }}>
          <div className="flex justify-between items-center">
            <div>
              <div className="h2">Nuevo movimiento</div>
              <div className="meta">Se registrará como inmutable · LB-2420 (provisional)</div>
            </div>
            <button className="iconbtn" onClick={onClose}><Icon.Close size={16} /></button>
          </div>
        </div>

        {step === 1 && (
          <>
            <div style={{ padding: '20px 22px', flex: 1, overflowY: 'auto' }}>
              {/* Type toggle */}
              <div className="lbl" style={{ marginBottom: 8 }}>Tipo de movimiento</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 18 }}>
                {[
                  { k: 'in',  label: 'Ingreso',       icon: Icon.ArrowDown, desc: 'entra dinero' },
                  { k: 'out', label: 'Egreso',        icon: Icon.ArrowUp,   desc: 'sale dinero' },
                  { k: 'tr',  label: 'Transferencia', icon: Icon.Swap,      desc: 'entre cuentas' },
                ].map(o => (
                  <button
                    key={o.k}
                    onClick={() => setType(o.k)}
                    className="btn"
                    style={{
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      padding: 12,
                      height: 'auto',
                      gap: 6,
                      borderColor: type === o.k ? 'var(--ember)' : 'var(--border)',
                      background: type === o.k ? 'var(--ember-tint)' : 'var(--surface)',
                      color: type === o.k ? 'var(--ember-ink)' : 'var(--ink)',
                      boxShadow: type === o.k ? '0 0 0 1px var(--ember)' : 'var(--shadow-sm)',
                    }}
                  >
                    <o.icon size={16} />
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <span style={{ fontWeight: 600 }}>{o.label}</span>
                      <span style={{ fontSize: 11, opacity: 0.7 }}>{o.desc}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Accounts */}
              <div style={{ display: 'grid', gridTemplateColumns: type === 'tr' ? '1fr 24px 1fr' : '1fr', gap: 10, marginBottom: 16, alignItems: 'flex-end' }}>
                {(type === 'out' || type === 'tr') && (
                  <div className="field">
                    <span className="field-lbl">Desde</span>
                    <select className="select" value={from} onChange={e => setFrom(e.target.value)}>
                      {ACCOUNTS.map(a => <option key={a.id} value={a.id}>{a.name} · {fmt(a.balance, a.currency)}</option>)}
                    </select>
                  </div>
                )}
                {type === 'tr' && (
                  <div style={{ display: 'grid', placeItems: 'center', paddingBottom: 8, color: 'var(--ember)' }}>
                    <Icon.Arrow size={16} />
                  </div>
                )}
                {(type === 'in' || type === 'tr') && (
                  <div className="field">
                    <span className="field-lbl">Hacia</span>
                    <select className="select" value={to} onChange={e => setTo(e.target.value)}>
                      {ACCOUNTS.map(a => <option key={a.id} value={a.id}>{a.name} · {fmt(a.balance, a.currency)}</option>)}
                    </select>
                  </div>
                )}
              </div>

              {/* Amount */}
              <div className="field" style={{ marginBottom: 16 }}>
                <span className="field-lbl">Monto</span>
                <div className="input-affix">
                  <span className="prefix">S/</span>
                  <input
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    style={{ fontSize: 20, fontFamily: 'var(--font-mono)', fontWeight: 500 }}
                  />
                </div>
                {requiresConfirm && (
                  <div className="meta" style={{ color: 'var(--warn)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Icon.Alert size={12} /> &gt; S/ 200 · requerirá confirmación adicional
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="field" style={{ marginBottom: 16 }}>
                <span className="field-lbl">Descripción</span>
                <input className="input" value={desc} onChange={e => setDesc(e.target.value)} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                <div className="field">
                  <span className="field-lbl">Categoría</span>
                  <select className="select" value={cat} onChange={e => setCat(e.target.value)}>
                    <option>Operativo / Reposición</option>
                    <option>Operativo / Útiles</option>
                    <option>Nómina / Salarios</option>
                    <option>Ingresos / Ventas</option>
                  </select>
                </div>
                <div className="field">
                  <span className="field-lbl">Fecha · hora</span>
                  <input className="input" defaultValue="15 may 2026 · 09:31" />
                </div>
              </div>

              {/* Live preview */}
              {type === 'tr' && fromAcct && toAcct && (
                <div className="card" style={{ background: 'var(--bg-2)' }}>
                  <div className="card-body" style={{ padding: 14 }}>
                    <div className="lbl" style={{ marginBottom: 10 }}>Vista previa de saldos</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{fromAcct.name}</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 12, fontFamily: 'var(--font-mono)' }}>
                          <span style={{ color: 'var(--ink-3)' }}>antes</span>
                          <span>{fmt(fromAcct.balance, fromAcct.currency)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontFamily: 'var(--font-mono)' }}>
                          <span style={{ color: 'var(--ink-3)' }}>después</span>
                          <span style={{ fontWeight: 600 }}>{fmt(fromAcct.balance - amtNum, fromAcct.currency)}</span>
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{toAcct.name}</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 12, fontFamily: 'var(--font-mono)' }}>
                          <span style={{ color: 'var(--ink-3)' }}>antes</span>
                          <span>{fmt(toAcct.balance, toAcct.currency)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontFamily: 'var(--font-mono)' }}>
                          <span style={{ color: 'var(--ink-3)' }}>después</span>
                          <span style={{ fontWeight: 600, color: 'var(--good)' }}>{fmt(toAcct.balance + amtNum, toAcct.currency)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div style={{ padding: '14px 22px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="meta"><Icon.Lock size={11} /> Se firmará con tu sesión actual · inmutable</span>
              <div className="flex gap-2">
                <button className="btn" onClick={onClose}>Cancelar</button>
                <button className="btn primary" onClick={() => setStep(2)}>
                  {requiresConfirm ? 'Continuar a confirmar' : 'Registrar'} <Icon.Arrow size={12} />
                </button>
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div style={{ padding: '24px 22px', flex: 1, overflowY: 'auto', textAlign: 'center' }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--ember-tint)', color: 'var(--ember)', display: 'grid', placeItems: 'center', margin: '0 auto 14px' }}>
                <Icon.Fingerprint size={24} />
              </div>
              <div className="h2" style={{ marginBottom: 4 }}>Confirma esta operación</div>
              <div className="meta" style={{ marginBottom: 20 }}>El monto supera el umbral de S/ 200. Tu firma y este resumen quedarán en auditoría.</div>

              <div className="card" style={{ textAlign: 'left', marginBottom: 18 }}>
                <div className="card-body">
                  <div className="flex justify-between items-baseline" style={{ marginBottom: 12 }}>
                    <span className="lbl">Resumen</span>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>LB-2420</span>
                  </div>
                  <div className="mono tabular" style={{ fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em', textAlign: 'center' }}>
                    S/ {parseFloat(amount).toFixed(2)}
                  </div>
                  <div className="flex gap-2 justify-between items-center" style={{ marginTop: 8, fontSize: 14 }}>
                    <span>{fromAcct?.name}</span>
                    <Icon.Arrow size={14} />
                    <span>{toAcct?.name}</span>
                  </div>
                  <hr className="divider" style={{ margin: '14px 0' }} />
                  <div className="meta" style={{ marginBottom: 2 }}>Descripción</div>
                  <div style={{ fontSize: 14 }}>{desc}</div>
                </div>
              </div>

              <div className="field" style={{ marginBottom: 6, textAlign: 'left' }}>
                <span className="field-lbl">Contraseña</span>
                <input type="password" className="input" placeholder="Confirma con tu contraseña" />
              </div>
            </div>
            <div style={{ padding: '14px 22px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
              <button className="btn" onClick={() => setStep(1)}>← Editar</button>
              <button className="btn primary" onClick={onClose}><Icon.Check size={12} /> Firmar y registrar</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

Object.assign(window, { NewTxModal });
