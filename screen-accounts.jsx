// Cuentas screen — overview of accounts with detail view

function ScreenAccounts({ role, openDetail }) {
  const [selectedId, setSelectedId] = React.useState('caja');
  const selected = accountById(selectedId);
  const accountTx = TX.filter(t => t.from === selectedId || t.to === selectedId);

  // 30-day balance line for selected account
  const balanceLine = React.useMemo(() => {
    const base = selected.balance;
    return Array.from({ length: 30 }, (_, i) => {
      const seed = ((i * 9301 + 49297) % 233280) / 233280;
      return base * (0.7 + seed * 0.6);
    });
  }, [selectedId]);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ padding: '20px 24px' }}>
        <div className="flex justify-between items-baseline">
          <div>
            <div className="h1">Cuentas</div>
            <div className="meta">{ACCOUNTS.length} cuentas activas · saldo total <strong style={{ color: 'var(--ink)' }}>S/ 84,520.40</strong></div>
          </div>
          <div className="flex gap-2">
            <button className="btn"><Icon.Refresh size={14} /> Conciliar</button>
            <button className="btn primary"><Icon.Plus size={14} /> Nueva cuenta</button>
          </div>
        </div>
      </div>

      {/* Account cards grid */}
      <div style={{ padding: '0 24px 16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
          {ACCOUNTS.map(a => (
            <div
              key={a.id}
              className="card"
              onClick={() => setSelectedId(a.id)}
              style={{
                cursor: 'pointer',
                borderColor: selectedId === a.id ? 'var(--ember)' : 'var(--border)',
                boxShadow: selectedId === a.id ? '0 0 0 1px var(--ember)' : 'var(--shadow-sm)',
              }}
            >
              <div className="card-body" style={{ padding: 14 }}>
                <div className="flex justify-between items-center" style={{ marginBottom: 10 }}>
                  <div className={`acct-icon ${a.type}`}>
                    {a.type === 'cash' ? 'S/' : a.type === 'bank' ? (a.currency === 'USD' ? '$' : 'B') : a.type === 'pocket' ? '◐' : '★'}
                  </div>
                  {a.warn && <span className="chip warn"><Icon.Alert size={10} /> bajo límite</span>}
                </div>
                <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>{a.name}</div>
                <div className="mono tabular" style={{ fontSize: 22, fontWeight: 600, marginTop: 2, letterSpacing: '-0.015em' }}>
                  {fmt(a.balance, a.currency)}
                </div>
                <div className="meta" style={{ marginTop: 2 }}>{a.desc}</div>
                <div style={{ marginTop: 10 }}>
                  <Sparkline points={a.spark} width={240} height={32} color={a.warn ? 'var(--warn)' : 'var(--ember)'} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected account detail */}
      <div style={{ padding: '8px 24px 24px', display: 'flex', flexDirection: 'column', minHeight: 0, flex: 1 }}>
        <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div className="card-head" style={{ alignItems: 'flex-start' }}>
            <div>
              <div className="flex gap-2 items-center" style={{ marginBottom: 6 }}>
                <div className={`acct-icon ${selected.type}`} style={{ width: 36, height: 36 }}>
                  {selected.type === 'cash' ? 'S/' : selected.type === 'bank' ? (selected.currency === 'USD' ? '$' : 'B') : selected.type === 'pocket' ? '◐' : '★'}
                </div>
                <div>
                  <div className="h2">{selected.name}</div>
                  <div className="meta">{selected.desc} · creada 12 ene 2026</div>
                </div>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <div>
                <div className="lbl" style={{ textAlign: 'right' }}>Saldo actual</div>
                <div className="mono tabular" style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.02em' }}>{fmt(selected.balance, selected.currency)}</div>
              </div>
              <button className="btn"><Icon.Eye size={14} /> Movimientos</button>
              <button className="btn primary"><Icon.Plus size={14} /> Movimiento</button>
            </div>
          </div>
          <div className="card-body" style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {/* trend line */}
            <div style={{ marginBottom: 14 }}>
              <div className="flex justify-between items-baseline" style={{ marginBottom: 6 }}>
                <div className="lbl">Tendencia · últimos 30 días</div>
                <div className="meta">Mínimo S/ {Math.min(...balanceLine).toFixed(0)} · máximo S/ {Math.max(...balanceLine).toFixed(0)}</div>
              </div>
              <div style={{ height: 100 }}>
                <Sparkline points={balanceLine} width={800} height={100} color="var(--ember)" />
              </div>
            </div>

            <div className="flex justify-between items-baseline" style={{ marginBottom: 6 }}>
              <div className="h3">Últimos movimientos en {selected.name}</div>
              <button className="btn sm ghost">ver todos · {accountTx.length} <Icon.Arrow size={11} /></button>
            </div>
            <div style={{ flex: 1, overflow: 'auto', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)' }}>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Fecha</th>
                    <th>Descripción</th>
                    <th>Por</th>
                    <th className="num">Monto</th>
                    <th className="num">Saldo</th>
                  </tr>
                </thead>
                <tbody>
                  {accountTx.map((t, i) => {
                    const isOut = t.from === selectedId;
                    const cur = selected.currency;
                    const signedAmt = isOut ? -t.amount : t.amount;
                    const runningBal = selected.balance + (i * 75); // mock running
                    return (
                      <tr key={t.id} onClick={() => openDetail(t)}>
                        <td className="id">{t.id}</td>
                        <td className="meta mono">{t.date}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{
                              width: 20, height: 20, borderRadius: 5,
                              background: isOut ? 'var(--bad-tint)' : 'var(--good-tint)',
                              color: isOut ? 'var(--bad)' : 'var(--good)',
                              display: 'grid', placeItems: 'center',
                            }}>{isOut ? <Icon.ArrowUp size={10} /> : <Icon.ArrowDown size={10} />}</span>
                            {t.desc}
                          </div>
                        </td>
                        <td><span className="avatar sm">{t.by}</span></td>
                        <td className="num">
                          <span className="amount" style={{ color: isOut ? 'var(--ink)' : 'var(--good)' }}>
                            {isOut ? '−' : '+'}{fmt(t.amount, cur).replace('-', '')}
                          </span>
                        </td>
                        <td className="num mono" style={{ color: 'var(--ink-3)' }}>{fmt(runningBal, cur)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenAccounts });
