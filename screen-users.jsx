// Usuarios screen — list + permission matrix

function ScreenUsers({ role }) {
  const [tab, setTab] = React.useState('people');

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ padding: '20px 24px 0' }}>
        <div className="flex justify-between items-baseline">
          <div>
            <div className="h1">Usuarios y permisos</div>
            <div className="meta">{USERS.filter(u => u.status === 'active').length} activos · {USERS.filter(u => u.status === 'pending').length} pendiente · {USERS.filter(u => u.status === 'inactive').length} inactivo · cambios se auditan</div>
          </div>
          <div className="flex gap-2">
            <button className="btn"><Icon.Download size={14} /> Exportar lista</button>
            <button className="btn primary"><Icon.Plus size={14} /> Invitar persona</button>
          </div>
        </div>
        <div className="flex gap-2" style={{ marginTop: 16, borderBottom: '1px solid var(--border)' }}>
          {[
            ['people', 'Personas', USERS.length],
            ['roles',  'Roles y permisos', 3],
            ['log',    'Log de cambios', 47],
          ].map(([k, label, count]) => (
            <div
              key={k}
              onClick={() => setTab(k)}
              style={{
                padding: '10px 12px',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 500,
                color: tab === k ? 'var(--ink)' : 'var(--ink-3)',
                borderBottom: tab === k ? '2px solid var(--ember)' : '2px solid transparent',
                marginBottom: -1,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              {label}
              <span className="chip" style={{ fontSize: 10, padding: '0 5px' }}>{count}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
        {tab === 'people' && <UsersList />}
        {tab === 'roles'  && <RolesMatrix />}
        {tab === 'log'    && <ChangeLog />}
      </div>
    </div>
  );
}

function UsersList() {
  return (
    <div className="card">
      <table className="tbl">
        <thead>
          <tr>
            <th>Persona</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Estado</th>
            <th>Último acceso</th>
            <th>Dispositivo</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {USERS.map(u => (
            <tr key={u.id}>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="avatar" style={{ opacity: u.status === 'inactive' ? 0.5 : 1 }}>{u.id}</span>
                  <span style={{ fontWeight: 500 }}>{u.name}</span>
                </div>
              </td>
              <td className="mono" style={{ fontSize: 12, color: 'var(--ink-2)' }}>{u.email}</td>
              <td><span className={`role-badge ${u.role}`}>{u.role}</span></td>
              <td>
                <span className={`chip ${u.status === 'active' ? 'good' : u.status === 'pending' ? 'warn' : ''}`}>
                  <span className="dot" /> {u.status === 'active' ? 'activo' : u.status === 'pending' ? 'pendiente' : 'inactivo'}
                </span>
              </td>
              <td className="meta">{u.last}</td>
              <td className="meta">{u.device}</td>
              <td><button className="iconbtn"><Icon.More size={14} /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RolesMatrix() {
  return (
    <div className="col gap-4">
      {/* Role summary */}
      <div className="row">
        {[
          { k: 'super', name: 'Superuser',  count: '1 persona',  desc: 'Acceso total. Crea usuarios, modifica permisos, ve auditoría completa.' },
          { k: 'admin', name: 'Admin',      count: '2 personas', desc: 'Gestiona transacciones, cuentas, reportes. Crea usuarios normales.' },
          { k: 'user',  name: 'Usuario',    count: '4 personas', desc: 'Ve datos asignados, crea transacciones en su ámbito, ve historial personal.' },
        ].map(r => (
          <div key={r.k} className="card flex-1">
            <div className="card-body">
              <div className="flex justify-between items-baseline" style={{ marginBottom: 6 }}>
                <span className={`role-badge ${r.k}`}>{r.k}</span>
                <span className="meta">{r.count}</span>
              </div>
              <div className="h2">{r.name}</div>
              <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 4, lineHeight: 1.45 }}>{r.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Permission matrix */}
      <div className="card">
        <div className="card-head">
          <div>
            <div className="h3">Matriz de permisos</div>
            <div className="meta">Cada cambio se firma y queda registrado en auditoría</div>
          </div>
          <div className="flex gap-2">
            <button className="btn sm ghost">Descartar</button>
            <button className="btn sm primary">Guardar 2 cambios</button>
          </div>
        </div>
        <table className="matrix">
          <thead>
            <tr>
              <th style={{ width: '50%' }}>Permiso</th>
              <th className="col">Superuser</th>
              <th className="col">Admin</th>
              <th className="col">Usuario</th>
            </tr>
          </thead>
          <tbody>
            {PERMISSIONS.map((group, gi) => (
              <React.Fragment key={gi}>
                <tr>
                  <td colSpan={4} style={{
                    background: 'var(--bg-2)',
                    fontSize: 11,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: 'var(--ink-3)',
                    fontWeight: 500,
                    padding: '8px 14px',
                  }}>{group.group}</td>
                </tr>
                {group.items.map((p, pi) => (
                  <tr key={pi}>
                    <td>{p.name}</td>
                    {['super', 'admin', 'user'].map(r => (
                      <td key={r} className="col">
                        {p[r] === 'yes' && <span className="perm-yes"><Icon.Check size={12} /></span>}
                        {p[r] === 'no'  && <span className="perm-no">—</span>}
                        {p[r] === 'scope' && <span className="perm-restricted" title="solo en su ámbito">○</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
        <div className="card-foot">
          <span><span className="perm-yes" style={{ width: 16, height: 16, fontSize: 9, verticalAlign: 'middle', marginRight: 6 }}><Icon.Check size={9} /></span>otorgado · <span className="perm-restricted" style={{ width: 16, height: 16, fontSize: 9, verticalAlign: 'middle', marginRight: 6, marginLeft: 8 }}>○</span>solo ámbito asignado · <span className="perm-no" style={{ width: 16, height: 16, fontSize: 9, verticalAlign: 'middle', marginRight: 6, marginLeft: 8 }}>—</span>denegado</span>
        </div>
      </div>
    </div>
  );
}

function ChangeLog() {
  const events = [
    { ts: 'hoy · 08:42',   actor: 'CF', actorName: 'Camila F.', verb: 'otorgó',     target: 'Admin · "crear reversión"', meta: 'auditoría firmada' },
    { ts: 'ayer · 16:40',  actor: 'CF', actorName: 'Camila F.', verb: 'invitó',     target: 'Pablo Guzmán como Admin', meta: 'pendiente aceptar' },
    { ts: 'ayer · 09:14',  actor: 'CF', actorName: 'Camila F.', verb: 'creó',       target: 'Ana Castillo (User)', meta: '' },
    { ts: '12 may · 11:02',actor: 'MR', actorName: 'Marta R.',  verb: 'reseteó',    target: 'contraseña de José L.', meta: 'envío seguro' },
    { ts: '08 may · 18:30',actor: 'CF', actorName: 'Camila F.', verb: 'desactivó',  target: 'Diego Vega', meta: 'razón: salida de empresa' },
    { ts: '03 may · 07:51',actor: 'sys',actorName: 'Sistema',   verb: 'bloqueó',    target: 'JL tras 5 intentos fallidos', meta: 'IP 10.0.4.21 · desbloqueado por CF' },
    { ts: '01 may · 09:00',actor: 'CF', actorName: 'Camila F.', verb: 'modificó',   target: 'permiso Admin · "aprobar > umbral"', meta: 'umbral S/ 5,000' },
  ];
  return (
    <div className="card">
      <div className="card-head">
        <div className="h3">Cambios de permisos y seguridad</div>
        <div className="flex gap-2">
          <button className="btn sm ghost"><Icon.Filter size={12} /> Filtrar</button>
          <button className="btn sm ghost"><Icon.Download size={12} /> Exportar</button>
        </div>
      </div>
      <div style={{ padding: 18 }}>
        <div className="rail">
          {events.map((e, i) => (
            <div key={i} className={`node ${e.actor === 'sys' ? '' : 'ember'}`} style={{ paddingBottom: 16 }}>
              <div className="meta">{e.ts}</div>
              <div style={{ fontSize: 13, marginTop: 2 }}>
                <span className="avatar sm" style={{ display: 'inline-grid', verticalAlign: 'middle', marginRight: 6 }}>{e.actor}</span>
                <strong>{e.actorName}</strong> {e.verb} <strong>{e.target}</strong>
              </div>
              {e.meta && <div className="meta" style={{ marginTop: 2 }}>{e.meta}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenUsers });
