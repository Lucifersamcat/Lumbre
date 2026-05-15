// Shell — sidebar + topbar

function Sidebar({ active, onNav, role }) {
  const adminOnly = role === 'super' || role === 'admin';
  const superOnly = role === 'super';

  const NAV = [
    { id: 'dash',  label: 'Dashboard',     icon: Icon.Home },
    { id: 'acc',   label: 'Cuentas',       icon: Icon.Wallet },
    { id: 'tx',    label: 'Transacciones', icon: Icon.Swap },
    { id: 'hist',  label: 'Historial',     icon: Icon.History },
    { id: 'rep',   label: 'Reportes',      icon: Icon.Chart },
  ];
  const ADMIN_NAV = [
    adminOnly && { id: 'users', label: 'Usuarios',  icon: Icon.Users },
    superOnly && { id: 'audit', label: 'Auditoría', icon: Icon.Shield, badge: '12' },
  ].filter(Boolean);

  const me = CURRENT_USERS[role];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="mark" />
        <div className="name"><em>Lumbre</em></div>
      </div>

      {NAV.map(item => (
        <div
          key={item.id}
          className={`nav-item ${active === item.id ? 'active' : ''}`}
          onClick={() => onNav(item.id)}
        >
          <span className="nav-icon"><item.icon size={16} /></span>
          {item.label}
        </div>
      ))}

      {ADMIN_NAV.length > 0 && <div className="nav-section">Administración</div>}
      {ADMIN_NAV.map(item => (
        <div
          key={item.id}
          className={`nav-item ${active === item.id ? 'active' : ''}`}
          onClick={() => onNav(item.id)}
        >
          <span className="nav-icon"><item.icon size={16} /></span>
          {item.label}
          {item.badge && <span className="nav-badge">{item.badge}</span>}
        </div>
      ))}

      <div className="nav-section">Sistema</div>
      <div
        className={`nav-item ${active === 'set' ? 'active' : ''}`}
        onClick={() => onNav('set')}
      >
        <span className="nav-icon"><Icon.Settings size={16} /></span>
        Ajustes
      </div>

      <div className="sidebar-foot">
        <div className="avatar">{me.id}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{me.name}</div>
          <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
            <span className={`role-badge ${role}`}>{role}</span>
          </div>
        </div>
        <span style={{ color: 'var(--ink-3)', cursor: 'pointer' }}><Icon.ChevronDown size={14} /></span>
      </div>
    </aside>
  );
}

function Topbar({ crumb, onNew }) {
  return (
    <div className="topbar">
      <div className="crumb">
        {crumb.map((c, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="c-sep"><Icon.ChevronRight size={12} /></span>}
            <span className={i === crumb.length - 1 ? 'c-current' : 'c-prev'}>{c}</span>
          </React.Fragment>
        ))}
      </div>

      <div style={{ flex: 1 }} />

      <div className="search">
        <span className="s-icon"><Icon.Search size={14} /></span>
        <span>Buscar transacciones, cuentas, usuarios…</span>
        <span className="s-kbd">⌘K</span>
      </div>

      <button className="btn primary" onClick={onNew}>
        <Icon.Plus size={14} /> Nueva transacción
      </button>

      <div className="iconbtn">
        <Icon.Bell size={16} />
        <span className="dot" />
      </div>
    </div>
  );
}

Object.assign(window, { Sidebar, Topbar });
