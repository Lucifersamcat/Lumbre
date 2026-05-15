// Reports screen — simple placeholder with KPI cards + chart options

function ScreenReports({ role }) {
  const flowData = React.useMemo(() => genFlowData(), []);

  return (
    <div style={{ padding: '20px 24px', overflow: 'auto', flex: 1 }}>
      <div className="flex justify-between items-baseline" style={{ marginBottom: 16 }}>
        <div>
          <div className="h1">Reportes</div>
          <div className="meta">Mayo 2026 · S/ 84,520.40 · 83 movimientos</div>
        </div>
        <div className="flex gap-2">
          <div style={{ display: 'flex', background: 'var(--bg-2)', borderRadius: 6, padding: 2, border: '1px solid var(--border)' }}>
            {['Diario', 'Semanal', 'Mensual', 'Anual'].map((r, i) => (
              <div key={r} style={{
                padding: '5px 12px',
                fontSize: 12,
                fontWeight: 500,
                borderRadius: 4,
                cursor: 'pointer',
                background: i === 2 ? 'var(--surface)' : 'transparent',
                color: i === 2 ? 'var(--ink)' : 'var(--ink-3)',
                boxShadow: i === 2 ? 'var(--shadow-sm)' : 'none',
              }}>{r}</div>
            ))}
          </div>
          <button className="btn"><Icon.Download size={14} /> Exportar todo</button>
        </div>
      </div>

      <div className="row" style={{ marginBottom: 16 }}>
        {[
          { lbl: 'Ingresos · mayo',  val: 'S/ 30,850', sub: '+8% vs abr',   color: 'var(--good)', icon: Icon.ArrowDown },
          { lbl: 'Egresos · mayo',   val: 'S/ 18,420', sub: '−4% vs abr',   color: 'var(--bad)',  icon: Icon.ArrowUp },
          { lbl: 'Flujo neto',       val: '+S/ 12,430', sub: '14% margen',  color: 'var(--ember)', icon: Icon.Chart },
          { lbl: 'Proyección Q2',    val: 'S/ 42,700', sub: 'al cierre jun', color: 'var(--ink)', icon: Icon.Sparkle },
        ].map((k, i) => (
          <div key={i} className="card flex-1">
            <div className="card-body">
              <div className="flex gap-2 items-center" style={{ marginBottom: 6 }}>
                <span style={{ width: 26, height: 26, borderRadius: 6, background: 'var(--bg-2)', color: k.color, display: 'grid', placeItems: 'center' }}>
                  <k.icon size={13} />
                </span>
                <span className="lbl">{k.lbl}</span>
              </div>
              <div className="mono tabular" style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.015em' }}>{k.val}</div>
              <div className="meta">{k.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row" style={{ marginBottom: 16 }}>
        <div className="card flex-1">
          <div className="card-head"><div className="h3">Flujo de caja · 30 días</div><span className="meta">ingresos vs egresos</span></div>
          <div className="card-body"><div style={{ height: 240 }}><FlowChart data={flowData} /></div></div>
        </div>
      </div>

      <div className="row">
        <div className="card flex-1">
          <div className="card-head"><div className="h3">Desglose por categoría</div><button className="btn sm ghost">Ver detalle</button></div>
          <div className="card-body" style={{ padding: 0 }}>
            {[
              ['Nómina / Salarios',        9600, 0.52, 'oklch(0.65 0.16 35)'],
              ['Operativo / Proveedores',  3200, 0.17, 'oklch(0.55 0.13 30)'],
              ['Operativo / Reposición',    980, 0.05, 'oklch(0.7 0.13 60)'],
              ['Operativo / Tech',          360, 0.02, 'oklch(0.6 0.13 230)'],
              ['Operativo / Servicios',     180, 0.01, 'oklch(0.7 0.10 200)'],
              ['Operativo / Comidas',       324, 0.02, 'oklch(0.55 0.13 145)'],
              ['Otros',                    3776, 0.21, 'oklch(0.75 0.04 60)'],
            ].map(([n, v, pct, color], i) => (
              <div key={i} style={{ padding: '10px 16px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 13 }}>{n}</span>
                  <span className="mono" style={{ fontSize: 13, fontWeight: 500 }}>S/ {v.toLocaleString()}</span>
                </div>
                <div style={{ height: 6, background: 'var(--bg-2)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ width: `${pct * 100}%`, height: '100%', background: color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card flex-1">
          <div className="card-head"><div className="h3">Top usuarios · movimientos</div><span className="meta">mayo 2026</span></div>
          <div className="card-body" style={{ padding: 0 }}>
            {[
              { u: 'MR', name: 'Marta Ruiz',    count: 34, sum: 18420, role: 'admin' },
              { u: 'JL', name: 'José Lara',     count: 22, sum: 1230,  role: 'user' },
              { u: 'CF', name: 'Camila Flores', count: 14, sum: 0,     role: 'super' },
              { u: 'AC', name: 'Ana Castillo',  count: 8,  sum: 540,   role: 'user' },
              { u: 'sys',name: 'Sistema',       count: 5,  sum: 5620,  role: 'user' },
            ].map((r, i) => (
              <div key={i} style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="avatar">{r.u}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{r.name}</div>
                  <div className="meta">{r.count} movimientos · <span className={`role-badge ${r.role}`} style={{ padding: '0 4px', fontSize: 9 }}>{r.role}</span></div>
                </div>
                <span className="mono" style={{ fontSize: 13, fontWeight: 500 }}>S/ {r.sum.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenReports });
