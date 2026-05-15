// History screen — filter bar + master list + detail drawer

function ScreenHistory({ role, openDetail }) {
  const [selectedId, setSelectedId] = React.useState(TX[0].id);
  const [query, setQuery] = React.useState('');
  const [activeFilters, setActiveFilters] = React.useState({
    type: ['out'],
    account: ['caja'],
    period: 'month',
  });

  const filtered = TX.filter(t => {
    if (query && !(t.desc.toLowerCase().includes(query.toLowerCase()) || t.id.toLowerCase().includes(query.toLowerCase()))) return false;
    return true;
  });

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Filter bar */}
      <div style={{ padding: '14px 24px', borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-baseline justify-between" style={{ marginBottom: 10 }}>
          <div>
            <div className="h1">Historial</div>
            <div className="meta">{TX.length.toLocaleString()} movimientos · inmutables · todas las cuentas</div>
          </div>
          <div className="flex gap-2">
            <button className="btn"><Icon.Download size={14} /> CSV</button>
            <button className="btn"><Icon.Download size={14} /> PDF</button>
          </div>
        </div>
        <div className="flex gap-2 items-center" style={{ flexWrap: 'wrap' }}>
          <div className="search" style={{ maxWidth: 280, marginRight: 4 }}>
            <span className="s-icon"><Icon.Search size={14} /></span>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Buscar id, descripción…"
              style={{ background: 'transparent', border: 'none', outline: 'none', flex: 1, color: 'var(--ink)', fontSize: 13 }}
            />
          </div>
          <span className="chip ember" style={{ cursor: 'pointer' }}>Tipo: Egreso <Icon.Close size={10} /></span>
          <span className="chip ember" style={{ cursor: 'pointer' }}>Cuenta: Caja chica <Icon.Close size={10} /></span>
          <span className="chip ember" style={{ cursor: 'pointer' }}>Mayo 2026 <Icon.Close size={10} /></span>
          <span className="chip" style={{ cursor: 'pointer', borderStyle: 'dashed' }}><Icon.Plus size={10} /> Añadir filtro</span>
          <div style={{ flex: 1 }} />
          <span className="meta">{filtered.length} resultados · suma egresos <strong style={{ color: 'var(--ink)' }}>S/ 18,420</strong></span>
        </div>
      </div>

      {/* Master / detail */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0, overflow: 'hidden' }}>
        {/* List */}
        <div style={{ flex: 1, overflow: 'auto', minWidth: 0 }}>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 90 }}>ID</th>
                <th style={{ width: 110 }}>Fecha</th>
                <th>Descripción</th>
                <th>Cuenta</th>
                <th>Por</th>
                <th className="num">Monto</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => {
                const from = accountById(t.from);
                const to = accountById(t.to);
                const cur = (from || to)?.currency || 'PEN';
                return (
                  <tr
                    key={t.id}
                    onClick={() => setSelectedId(t.id)}
                    className={selectedId === t.id ? 'hist-row active' : 'hist-row'}
                  >
                    <td className="id">{t.id}</td>
                    <td className="meta" style={{ fontFamily: 'var(--font-mono)' }}>{t.date}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{
                          width: 24, height: 24, borderRadius: 6,
                          background: t.kind === 'in' ? 'var(--good-tint)' : t.kind === 'out' ? 'var(--bad-tint)' : 'var(--bg-3)',
                          color:      t.kind === 'in' ? 'var(--good)'    : t.kind === 'out' ? 'var(--bad)'    : 'var(--ink-2)',
                          display: 'grid', placeItems: 'center',
                        }}>
                          {t.kind === 'in' ? <Icon.ArrowDown size={12} /> : t.kind === 'out' ? <Icon.ArrowUp size={12} /> : <Icon.Swap size={12} />}
                        </span>
                        <div>
                          <div style={{ fontWeight: 500 }}>{t.desc}</div>
                          <div className="meta">{t.cat}</div>
                        </div>
                      </div>
                    </td>
                    <td className="mono" style={{ fontSize: 12, color: 'var(--ink-2)' }}>
                      {from && to ? `${from.name.split(' ')[0]} → ${to.name.split(' ')[0]}` : (from ? from.name : (to ? to.name : '—'))}
                    </td>
                    <td><span className="avatar sm">{t.by}</span></td>
                    <td className="num">
                      <span className="amount" style={{ color: t.kind === 'in' ? 'var(--good)' : 'var(--ink)' }}>
                        {t.kind === 'in' ? '+' : t.kind === 'out' ? '−' : ''}{fmt(t.amount, cur).replace('-', '')}
                      </span>
                    </td>
                    <td>
                      <span className={`chip ${t.status === 'done' ? 'good' : t.status === 'pend' ? 'warn' : ''}`}>
                        <span className="dot" /> {t.status === 'done' ? 'completado' : t.status === 'pend' ? 'pendiente' : 'revertido'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Inline detail panel */}
        <div style={{ width: 380, borderLeft: '1px solid var(--border)', overflow: 'auto', background: 'var(--bg)', flexShrink: 0 }}>
          <HistoryDetailPanel
            tx={TX.find(t => t.id === selectedId)}
            onExpand={() => openDetail(TX.find(t => t.id === selectedId))}
          />
        </div>
      </div>
    </div>
  );
}

function HistoryDetailPanel({ tx, onExpand }) {
  if (!tx) return null;
  const from = accountById(tx.from);
  const to = accountById(tx.to);
  const cur = (from || to)?.currency || 'PEN';

  return (
    <div style={{ padding: 20 }}>
      <div className="flex justify-between items-center" style={{ marginBottom: 14 }}>
        <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{tx.id}</span>
        <div className="flex gap-2">
          <button className="iconbtn" title="Abrir en pantalla completa" onClick={onExpand}>
            <Icon.Arrow size={14} />
          </button>
          <button className="iconbtn"><Icon.More size={14} /></button>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
        <span style={{
          width: 36, height: 36, borderRadius: 8,
          background: tx.kind === 'in' ? 'var(--good-tint)' : tx.kind === 'out' ? 'var(--bad-tint)' : 'var(--bg-3)',
          color:      tx.kind === 'in' ? 'var(--good)'    : tx.kind === 'out' ? 'var(--bad)'    : 'var(--ink-2)',
          display: 'grid', placeItems: 'center',
        }}>
          {tx.kind === 'in' ? <Icon.ArrowDown size={16} /> : tx.kind === 'out' ? <Icon.ArrowUp size={16} /> : <Icon.Swap size={16} />}
        </span>
        <span className={`chip ${tx.status === 'done' ? 'good' : tx.status === 'pend' ? 'warn' : ''}`}>
          <span className="dot" /> {tx.status === 'done' ? 'completado' : tx.status === 'pend' ? 'pendiente' : 'revertido'}
        </span>
        <span className="chip">{tx.kind === 'in' ? 'ingreso' : tx.kind === 'out' ? 'egreso' : 'transferencia'}</span>
      </div>

      <div className="mono tabular" style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.1, marginTop: 8, color: tx.kind === 'in' ? 'var(--good)' : 'var(--ink)' }}>
        {tx.kind === 'in' ? '+' : tx.kind === 'out' ? '−' : ''}{fmt(tx.amount, cur).replace('-', '')}
      </div>
      <div className="meta" style={{ marginTop: 2 }}>{tx.date} · firmado por {tx.by}</div>

      <hr className="divider" style={{ margin: '18px 0' }} />

      <div className="col gap-3">
        <div>
          <div className="lbl" style={{ marginBottom: 4 }}>Descripción</div>
          <div style={{ fontSize: 14 }}>{tx.desc}</div>
        </div>
        <div>
          <div className="lbl" style={{ marginBottom: 4 }}>Categoría</div>
          <div style={{ fontSize: 14 }}>{tx.cat}</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <div className="lbl" style={{ marginBottom: 4 }}>Origen</div>
            <div style={{ fontSize: 14 }}>{from ? from.name : <span className="subtle">—</span>}</div>
          </div>
          <div>
            <div className="lbl" style={{ marginBottom: 4 }}>Destino</div>
            <div style={{ fontSize: 14 }}>{to ? to.name : <span className="subtle">—</span>}</div>
          </div>
        </div>
        <div>
          <div className="lbl" style={{ marginBottom: 4 }}>Etiquetas</div>
          <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
            {tx.tags.map(t => <span key={t} className="chip"><Icon.Tag size={10} />{t}</span>)}
          </div>
        </div>
      </div>

      <hr className="divider" style={{ margin: '18px 0' }} />

      <div className="lbl" style={{ marginBottom: 10 }}>Trazabilidad</div>
      <div className="rail">
        <div className="node ember">
          <div className="meta">{tx.date}</div>
          <div style={{ fontSize: 13 }}>{tx.by} creó la transacción</div>
        </div>
        <div className="node">
          <div className="meta">+ 1 seg</div>
          <div style={{ fontSize: 13 }}>Firma SHA-256 generada</div>
          <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>8a3f9c…d041e7</div>
        </div>
        <div className="node">
          <div className="meta">+ 1 seg</div>
          <div style={{ fontSize: 13 }}>Saldos actualizados</div>
        </div>
        <div className="node good">
          <div className="meta">+ 30 min</div>
          <div style={{ fontSize: 13 }}>Verificación de integridad · íntegro</div>
        </div>
      </div>

      <hr className="divider" style={{ margin: '18px 0' }} />

      <div className="flex gap-2">
        <button className="btn flex-1" style={{ justifyContent: 'center' }}><Icon.Download size={14} /> Exportar</button>
        <button className="btn danger flex-1" style={{ justifyContent: 'center' }}><Icon.Refresh size={14} /> Reversión</button>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenHistory });
