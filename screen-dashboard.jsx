// Dashboard screen — hero metric + accounts column + tx feed + alerts + chart

function ScreenDashboard({ role, openDetail, openNew }) {
  const flowData = React.useMemo(() => genFlowData(), []);
  const recentTx = TX.slice(0, 6);
  const me = CURRENT_USERS[role];

  return (
    <div style={{ padding: '20px 24px', overflow: 'auto', flex: 1 }}>
      {/* Header row */}
      <div className="flex items-baseline justify-between" style={{ marginBottom: 16 }}>
        <div>
          <div className="display" style={{ fontSize: 32, lineHeight: 1.1 }}>
            Buen día, <em style={{ fontStyle: 'italic' }}>{me.name.split(' ')[0]}</em>.
          </div>
          <div className="meta" style={{ marginTop: 4 }}>Mié 15 mayo 2026 · 09:42 · Lima</div>
        </div>
        <div className="flex gap-2">
          <button className="btn"><Icon.Download size={14} /> Exportar</button>
          <button className="btn"><Icon.Refresh size={14} /> Conciliar</button>
        </div>
      </div>

      <div className="row" style={{ alignItems: 'stretch' }}>
        {/* LEFT: accounts list */}
        <div className="col" style={{ width: 280, flexShrink: 0 }}>
          <div className="card">
            <div className="card-head">
              <div className="h3">Cuentas</div>
              <button className="btn ghost sm"><Icon.Plus size={12} /></button>
            </div>
            <div style={{ padding: '6px 6px 8px' }}>
              {ACCOUNTS.map(a => (
                <div key={a.id} className="acct">
                  <div className={`acct-icon ${a.type}`}>
                    {a.type === 'cash' ? 'S/' : a.type === 'bank' ? (a.currency === 'USD' ? '$' : 'B') : a.type === 'pocket' ? '◐' : '★'}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{a.name}</span>
                      {a.warn && <span style={{ color: 'var(--warn)', fontSize: 11 }}><Icon.Alert size={11} /></span>}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 2 }}>
                      <span className="meta">{a.desc}</span>
                      <span className="amount" style={{ fontSize: 13 }}>{fmt(a.balance, a.currency)}</span>
                    </div>
                  </div>
                </div>
              ))}
              <hr className="divider" style={{ margin: '6px 8px' }} />
              <div style={{ padding: '8px 12px', display: 'flex', justifyContent: 'space-between' }}>
                <span className="meta">Total disponible</span>
                <span className="amount" style={{ fontSize: 14, fontWeight: 600 }}>S/ 84,520.40</span>
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="card">
            <div className="card-head">
              <div className="h3">Atención</div>
              <span className="chip ember"><span className="dot" />3</span>
            </div>
            <div style={{ padding: '4px 0 8px' }}>
              {[
                { icon: Icon.Alert, ti: 'Caja chica bajo límite', su: 'S/ 1,240 < S/ 2,000 · reponer', tone: 'warn' },
                { icon: Icon.Lock,  ti: '3 aprobaciones pendientes', su: '2 transferencias > S/ 5,000', tone: 'ember' },
                { icon: Icon.Eye,   ti: '2 movimientos a revisar',   su: 'Posibles duplicados', tone: 'default' },
              ].map((a, i) => (
                <div key={i} style={{ padding: '10px 16px', borderBottom: i < 2 ? '1px solid var(--border)' : 'none', display: 'flex', gap: 10, alignItems: 'flex-start', cursor: 'pointer' }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 6,
                    background: a.tone === 'warn' ? 'var(--warn-tint)' : a.tone === 'ember' ? 'var(--ember-tint)' : 'var(--bg-2)',
                    color: a.tone === 'warn' ? 'var(--warn)' : a.tone === 'ember' ? 'var(--ember-ink)' : 'var(--ink-2)',
                    display: 'grid', placeItems: 'center', flexShrink: 0,
                  }}>
                    <a.icon size={14} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{a.ti}</div>
                    <div className="meta">{a.su}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER: hero + chart + recent */}
        <div className="col flex-1">
          {/* Hero metric */}
          <div className="card">
            <div className="card-body" style={{ padding: 22, position: 'relative', overflow: 'hidden' }}>
              <div className="flex justify-between" style={{ alignItems: 'flex-start' }}>
                <div>
                  <div className="lbl" style={{ marginBottom: 6 }}>Efectivo disponible · todas las cuentas</div>
                  <div className="mono tabular" style={{ fontSize: 44, fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1, color: 'var(--ink)' }}>
                    S/ 84,520<span style={{ color: 'var(--ink-3)', fontSize: 28 }}>.40</span>
                  </div>
                  <div className="flex gap-2 items-center" style={{ marginTop: 10 }}>
                    <span className="chip good"><Icon.ArrowUp size={10} /> +S/ 12,430 este mes</span>
                    <span className="meta">vs S/ 72,090 hace 30 días</span>
                  </div>
                </div>
                <div className="flex gap-2" style={{ alignItems: 'center' }}>
                  <div style={{ display: 'flex', background: 'var(--bg-2)', borderRadius: 6, padding: 2, gap: 0, border: '1px solid var(--border)' }}>
                    {['7d', '30d', '90d', 'Año'].map((r, i) => (
                      <div key={r} style={{
                        padding: '4px 10px',
                        fontSize: 12,
                        fontWeight: 500,
                        borderRadius: 4,
                        cursor: 'pointer',
                        background: i === 1 ? 'var(--surface)' : 'transparent',
                        color: i === 1 ? 'var(--ink)' : 'var(--ink-3)',
                        boxShadow: i === 1 ? 'var(--shadow-sm)' : 'none',
                      }}>{r}</div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 18, height: 220 }}>
                <FlowChart data={flowData} />
              </div>
              <div className="flex gap-3 items-center" style={{ marginTop: 4 }}>
                <div className="flex gap-2 items-center"><span style={{ width: 10, height: 10, background: 'var(--good)', borderRadius: 2 }} /><span className="meta">Ingresos</span></div>
                <div className="flex gap-2 items-center"><span style={{ width: 10, height: 10, background: 'var(--bad)', borderRadius: 2, opacity: 0.6 }} /><span className="meta">Egresos</span></div>
                <div className="flex gap-2 items-center"><span style={{ width: 10, height: 2, background: 'var(--ember)' }} /><span className="meta">Flujo neto</span></div>
                <div style={{ flex: 1 }} />
                <span className="meta">Actualizado hace 11 min</span>
              </div>
            </div>
          </div>

          {/* KPI strip */}
          <div className="row">
            {[
              { lbl: 'Flujo mensual', val: '+S/ 12,430', sub: '↑ 14% vs abr', spark: [3, 4, 5, 4, 6, 7, 9, 12], color: 'var(--good)' },
              { lbl: 'Egresos · mayo', val: 'S/ 18,420', sub: '83 movimientos', spark: [2, 3, 2, 4, 3, 5, 4, 6], color: 'var(--bad)' },
              { lbl: 'Proyección fin mes', val: 'S/ 91,200', sub: '↑ S/ 6,680 esperados', spark: [5, 6, 7, 8, 9, 10, 11, 12], color: 'var(--ember)' },
            ].map((k, i) => (
              <div key={i} className="card flex-1">
                <div className="card-body">
                  <div className="lbl">{k.lbl}</div>
                  <div className="mono tabular" style={{ fontSize: 22, fontWeight: 600, marginTop: 4, letterSpacing: '-0.015em' }}>{k.val}</div>
                  <div className="flex justify-between items-baseline" style={{ marginTop: 6 }}>
                    <span className="meta">{k.sub}</span>
                    <div style={{ width: 80 }}>
                      <Sparkline points={k.spark} width={80} height={24} color={k.color} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent tx */}
          <div className="card">
            <div className="card-head">
              <div>
                <div className="h3">Movimientos recientes</div>
                <div className="meta">Últimas 6 transacciones · 1,247 en total</div>
              </div>
              <button className="btn sm">Ver historial completo <Icon.Arrow size={12} /></button>
            </div>
            <table className="tbl">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Descripción</th>
                  <th>Cuenta</th>
                  <th>Por</th>
                  <th className="num">Monto</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {recentTx.map(t => {
                  const from = accountById(t.from);
                  const to = accountById(t.to);
                  return (
                    <tr key={t.id} onClick={() => openDetail(t)}>
                      <td className="id">{t.id}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{
                            width: 22, height: 22, borderRadius: 5,
                            background: t.kind === 'in' ? 'var(--good-tint)' : t.kind === 'out' ? 'var(--bad-tint)' : 'var(--bg-3)',
                            color:      t.kind === 'in' ? 'var(--good)'    : t.kind === 'out' ? 'var(--bad)'    : 'var(--ink-2)',
                            display: 'grid', placeItems: 'center',
                          }}>
                            {t.kind === 'in' ? <Icon.ArrowDown size={11} /> : t.kind === 'out' ? <Icon.ArrowUp size={11} /> : <Icon.Swap size={11} />}
                          </span>
                          <div>
                            <div style={{ fontWeight: 500 }}>{t.desc}</div>
                            <div className="meta">{t.date}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="mono" style={{ fontSize: 12, color: 'var(--ink-2)' }}>
                          {from && to ? `${from.name.split(' ')[0]} → ${to.name.split(' ')[0]}` : (from ? from.name : (to ? to.name : '—'))}
                        </span>
                      </td>
                      <td><span className="avatar sm">{t.by}</span></td>
                      <td className="num">
                        <span className="amount" style={{ color: t.kind === 'in' ? 'var(--good)' : 'var(--ink)' }}>
                          {t.kind === 'in' ? '+' : t.kind === 'out' ? '−' : ''}{fmt(t.amount, accountById(t.from || t.to)?.currency).replace('-', '')}
                        </span>
                      </td>
                      <td>
                        <span className={`chip ${t.status === 'done' ? 'good' : t.status === 'pend' ? 'warn' : t.status === 'rev' ? '' : ''}`}>
                          <span className="dot" /> {t.status === 'done' ? 'completado' : t.status === 'pend' ? 'pendiente' : 'revertido'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenDashboard });
