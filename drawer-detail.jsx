// Drawer: full transaction detail with chain / audit trail

function TxDetailDrawer({ tx, onClose }) {
  if (!tx) return null;
  const from = accountById(tx.from);
  const to = accountById(tx.to);
  const cur = (from || to)?.currency || 'PEN';

  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div className="drawer" style={{ width: 540 }}>
        <div className="drawer-head">
          <div className="flex gap-3 items-center">
            <button className="iconbtn" onClick={onClose}><Icon.Close size={16} /></button>
            <span className="mono" style={{ fontSize: 14, fontWeight: 600 }}>{tx.id}</span>
            <span className={`chip ${tx.status === 'done' ? 'good' : tx.status === 'pend' ? 'warn' : ''}`}>
              <span className="dot" /> {tx.status === 'done' ? 'completado' : tx.status === 'pend' ? 'pendiente' : 'revertido'}
            </span>
          </div>
          <div className="flex gap-2">
            <button className="iconbtn" title="Compartir"><Icon.Arrow size={14} /></button>
            <button className="iconbtn" title="Más"><Icon.More size={14} /></button>
          </div>
        </div>

        <div className="drawer-body">
          {/* Amount block */}
          <div style={{ marginBottom: 18 }}>
            <div className="lbl">Monto · {tx.kind === 'in' ? 'ingreso' : tx.kind === 'out' ? 'egreso' : 'transferencia'}</div>
            <div className="mono tabular" style={{ fontSize: 44, fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1, marginTop: 4, color: tx.kind === 'in' ? 'var(--good)' : 'var(--ink)' }}>
              {tx.kind === 'in' ? '+' : tx.kind === 'out' ? '−' : ''}{fmt(tx.amount, cur).replace('-', '')}
            </div>
            <div className="meta" style={{ marginTop: 4 }}>{tx.date} · firmado por {tx.by}</div>
          </div>

          {/* From → To */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 10, alignItems: 'stretch', marginBottom: 18 }}>
            <div className="card">
              <div className="card-body" style={{ padding: 12 }}>
                <div className="lbl" style={{ marginBottom: 6 }}>Origen</div>
                {from ? (
                  <>
                    <div className="flex gap-2 items-center">
                      <div className={`acct-icon ${from.type}`} style={{ width: 28, height: 28, fontSize: 11 }}>
                        {from.type === 'cash' ? 'S/' : from.type === 'bank' ? (from.currency === 'USD' ? '$' : 'B') : from.type === 'pocket' ? '◐' : '★'}
                      </div>
                      <div style={{ fontWeight: 500, fontSize: 13 }}>{from.name}</div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: 'var(--ink-3)' }}>antes</span>
                      <span>{fmt(from.balance + tx.amount, from.currency)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: 'var(--ink-3)' }}>después</span>
                      <span style={{ fontWeight: 600 }}>{fmt(from.balance, from.currency)}</span>
                    </div>
                  </>
                ) : <div className="meta">externo</div>}
              </div>
            </div>
            <div style={{ display: 'grid', placeItems: 'center', color: 'var(--ember)' }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--ember-tint)', display: 'grid', placeItems: 'center' }}>
                <Icon.Arrow size={14} />
              </div>
            </div>
            <div className="card">
              <div className="card-body" style={{ padding: 12 }}>
                <div className="lbl" style={{ marginBottom: 6 }}>Destino</div>
                {to ? (
                  <>
                    <div className="flex gap-2 items-center">
                      <div className={`acct-icon ${to.type}`} style={{ width: 28, height: 28, fontSize: 11 }}>
                        {to.type === 'cash' ? 'S/' : to.type === 'bank' ? (to.currency === 'USD' ? '$' : 'B') : to.type === 'pocket' ? '◐' : '★'}
                      </div>
                      <div style={{ fontWeight: 500, fontSize: 13 }}>{to.name}</div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: 'var(--ink-3)' }}>antes</span>
                      <span>{fmt(to.balance - tx.amount, to.currency)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: 'var(--ink-3)' }}>después</span>
                      <span style={{ fontWeight: 600, color: 'var(--good)' }}>{fmt(to.balance, to.currency)}</span>
                    </div>
                  </>
                ) : <div className="meta">externo</div>}
              </div>
            </div>
          </div>

          {/* Description block */}
          <div style={{ marginBottom: 18 }}>
            <div className="lbl" style={{ marginBottom: 4 }}>Descripción</div>
            <div style={{ fontSize: 15, lineHeight: 1.45 }}>{tx.desc}</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 18 }}>
            <div>
              <div className="lbl" style={{ marginBottom: 4 }}>Categoría</div>
              <div style={{ fontSize: 13 }}>{tx.cat}</div>
            </div>
            <div>
              <div className="lbl" style={{ marginBottom: 4 }}>Etiquetas</div>
              <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                {tx.tags.map(t => <span key={t} className="chip"><Icon.Tag size={10} />{t}</span>)}
              </div>
            </div>
          </div>

          {/* Comprobante */}
          <div style={{ marginBottom: 18 }}>
            <div className="lbl" style={{ marginBottom: 6 }}>Comprobante</div>
            <div className="card" style={{ borderStyle: 'dashed' }}>
              <div className="card-body" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 40, height: 50, background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 4, display: 'grid', placeItems: 'center', color: 'var(--ink-3)' }}>
                  <Icon.Receipt size={18} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>boleta-{tx.id.toLowerCase()}.pdf</div>
                  <div className="meta">312 KB · subido al crear</div>
                </div>
                <button className="iconbtn"><Icon.Download size={14} /></button>
                <button className="iconbtn"><Icon.Eye size={14} /></button>
              </div>
            </div>
          </div>

          <hr className="divider" style={{ margin: '20px 0' }} />

          {/* Chain integrity */}
          <div style={{ marginBottom: 18 }}>
            <div className="flex justify-between items-baseline" style={{ marginBottom: 10 }}>
              <div className="h3">Cadena de integridad</div>
              <span className="chip good"><Icon.Check size={10} /> verificada</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, overflowX: 'auto', paddingBottom: 6 }}>
              {[
                { id: 'LB-2416', hash: '#2e7a…91c4', current: false },
                { id: 'LB-2417', hash: '#9c1b…8df0', current: false },
                { id: tx.id,    hash: '#8a3f…d041', current: true  },
                { id: 'LB-2419', hash: '#1d4e…7c22', current: false },
              ].map((b, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <Icon.ChevronRight size={12} style={{ color: 'var(--ink-4)' }} />}
                  <div style={{
                    padding: '6px 10px',
                    border: '1px solid',
                    borderColor: b.current ? 'var(--ember)' : 'var(--border)',
                    background: b.current ? 'var(--ember-tint)' : 'var(--surface)',
                    color: b.current ? 'var(--ember-ink)' : 'var(--ink)',
                    borderRadius: 6,
                    minWidth: 110,
                    flexShrink: 0,
                  }}>
                    <div className="mono" style={{ fontSize: 11, fontWeight: 600 }}>{b.id}</div>
                    <div className="mono" style={{ fontSize: 10, color: b.current ? 'var(--ember-ink)' : 'var(--ink-3)' }}>{b.hash}</div>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12 }}>
              {[
                ['firma', '8a3f9c2b…d041e7'],
                ['prev',  '2e7ad8…91c4 (LB-2417)'],
              ].map(([k, v], i) => (
                <div key={i} className="card" style={{ background: 'var(--bg-2)' }}>
                  <div className="card-body" style={{ padding: 10 }}>
                    <div className="lbl" style={{ marginBottom: 2 }}>{k}</div>
                    <div className="mono" style={{ fontSize: 11, color: 'var(--ink-2)' }}>{v}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Audit timeline */}
          <div>
            <div className="h3" style={{ marginBottom: 10 }}>Trazabilidad</div>
            <div className="rail">
              {[
                { ts: '08:57:14', txt: `${tx.by} creó la transacción`, meta: 'IP 10.0.4.21 · MacBook · Lima', tone: 'ember' },
                { ts: '08:57:14', txt: 'Firma SHA-256 generada',       meta: '8a3f9c2b…d041e7' },
                { ts: '08:57:14', txt: 'Saldos actualizados',          meta: 'Caja: 1,740 → 1,240 · Bols. MR: 320 → 820' },
                { ts: '08:57:15', txt: 'Enlazada al bloque LB-2417',   meta: 'cadena íntegra' },
                { ts: '09:02:30', txt: 'Camila F. visualizó',          meta: 'superuser · auditoría' },
                { ts: '09:14:02', txt: 'José L. visualizó',            meta: 'usuario · panel asignado' },
                { ts: '09:42:00', txt: 'Verificación de integridad',   meta: 'íntegro · 0 anomalías', tone: 'good' },
              ].map((n, i) => (
                <div key={i} className={`node ${n.tone || ''}`}>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{n.ts}</div>
                  <div style={{ fontSize: 13, marginTop: 1 }}>{n.txt}</div>
                  {n.meta && <div className="meta" style={{ marginTop: 1 }}>{n.meta}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="drawer-foot">
          <span className="meta" style={{ marginRight: 'auto' }}><Icon.Lock size={11} /> inmutable · solo permite reversión</span>
          <button className="btn"><Icon.Download size={14} /> Exportar</button>
          <button className="btn danger"><Icon.Refresh size={14} /> Crear reversión</button>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { TxDetailDrawer });
