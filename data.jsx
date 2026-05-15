// Shared mock data for the hi-fi prototype

const ACCOUNTS = [
  { id: 'caja',  type: 'cash',    name: 'Caja chica',           desc: 'efectivo',          balance: 1240.00,  currency: 'PEN', spark: [3200, 3000, 2700, 2400, 2000, 1740, 1240], warn: true },
  { id: 'bank',  type: 'bank',    name: 'Banco principal',      desc: 'BCP · ...4291',     balance: 64210.40, currency: 'PEN', spark: [54000, 56000, 58000, 60000, 59000, 62000, 64210] },
  { id: 'bols',  type: 'pocket',  name: 'Bolsillos',            desc: '5 empleados',       balance: 3820.00,  currency: 'PEN', spark: [2800, 2900, 3400, 3300, 3500, 3700, 3820] },
  { id: 'usd',   type: 'bank',    name: 'Banco USD',            desc: 'Interbank · ...0123', balance: 4250.00, currency: 'USD', spark: [4100, 4150, 4180, 4200, 4220, 4240, 4250] },
  { id: 'rsv',   type: 'reserve', name: 'Reserva',              desc: 'fondo de emergencia', balance: 15000.00, currency: 'PEN', spark: [15000,15000,15000,15000,15000,15000,15000] },
];

const TX = [
  { id: 'LB-2419', ts: '2026-05-15T09:31:42', date: '15 may, 09:31', kind: 'out', amount: 120.00,  from: 'caja',  to: null,   desc: 'Útiles oficina · librería Kraft',         by: 'JL', status: 'done', tags: ['oficina', 'útiles'], cat: 'Operativo / Útiles' },
  { id: 'LB-2418', ts: '2026-05-15T08:57:14', date: '15 may, 08:57', kind: 'tr',  amount: 500.00,  from: 'caja',  to: 'bols', desc: 'Reposición bolsillo · Marta R. semana 20', by: 'MR', status: 'done', tags: ['caja', 'semana-20'], cat: 'Operativo / Reposición' },
  { id: 'LB-2417', ts: '2026-05-15T08:12:00', date: '15 may, 08:12', kind: 'in',  amount: 4800.00, from: null,    to: 'bank', desc: 'Pago factura F-204 · cliente Norte',       by: 'sys', status: 'done', tags: ['venta', 'factura'], cat: 'Ingresos / Ventas' },
  { id: 'LB-2416', ts: '2026-05-14T07:50:12', date: '14 may, 07:50', kind: 'out', amount: 180.00,  from: 'bank',  to: null,   desc: 'Servicio internet · mayo',                 by: 'MR', status: 'pend', tags: ['servicios'], cat: 'Operativo / Servicios' },
  { id: 'LB-2415', ts: '2026-05-13T19:02:00', date: '13 may, 19:02', kind: 'out', amount: 240.00,  from: 'bols',  to: null,   desc: 'Almuerzo equipo · cierre de Q1',           by: 'JL', status: 'done', tags: ['equipo'], cat: 'Operativo / Comidas' },
  { id: 'LB-2414', ts: '2026-05-13T17:30:00', date: '13 may, 17:30', kind: 'tr',  amount: 9600.00, from: 'bank',  to: 'bols', desc: 'Pago salarios parcial · 3 empleados',      by: 'MR', status: 'done', tags: ['nómina'], cat: 'Nómina / Salarios' },
  { id: 'LB-2413', ts: '2026-05-13T14:15:00', date: '13 may, 14:15', kind: 'in',  amount: 820.00,  from: null,    to: 'bank', desc: 'Reembolso viajes · Q1',                    by: 'sys', status: 'done', tags: ['reembolso'], cat: 'Ingresos / Otros' },
  { id: 'LB-2410', ts: '2026-05-12T11:14:00', date: '12 may, 11:14', kind: 'out', amount: 95.00,   from: 'caja',  to: null,   desc: 'Combustible · ruta sur',                   by: 'JL', status: 'done', tags: ['logística'], cat: 'Operativo / Logística' },
  { id: 'LB-2407', ts: '2026-05-11T16:30:00', date: '11 may, 16:30', kind: 'out', amount: 3200.00, from: 'bank',  to: null,   desc: 'Pago proveedor R&S Distribución',          by: 'MR', status: 'rev',  tags: ['proveedor'], cat: 'Operativo / Proveedores' },
  { id: 'LB-2401', ts: '2026-05-09T10:00:00', date: '09 may, 10:00', kind: 'out', amount: 180.00,  from: 'bank',  to: null,   desc: 'Renovación dominio · lumbre.app',          by: 'MR', status: 'done', tags: ['tech'], cat: 'Operativo / Tech' },
  { id: 'LB-2396', ts: '2026-05-07T15:22:00', date: '07 may, 15:22', kind: 'out', amount: 78.00,   from: 'caja',  to: null,   desc: 'Materiales taller',                        by: 'JL', status: 'done', tags: ['operativo'], cat: 'Operativo / Insumos' },
  { id: 'LB-2391', ts: '2026-05-05T09:11:00', date: '05 may, 09:11', kind: 'out', amount: 42.00,   from: 'caja',  to: null,   desc: 'Café · semana 18',                         by: 'JL', status: 'done', tags: ['equipo'], cat: 'Operativo / Comidas' },
];

const USERS = [
  { id: 'CF', name: 'Camila Flores',  email: 'camila@lumbre.app', role: 'super', status: 'active',  last: 'hoy · 09:02',  device: 'MacBook · Lima' },
  { id: 'MR', name: 'Marta Ruiz',     email: 'marta@lumbre.app',  role: 'admin', status: 'active',  last: 'hoy · 08:57',  device: 'Chrome · Lima' },
  { id: 'PG', name: 'Pablo Guzmán',   email: 'pablo@lumbre.app',  role: 'admin', status: 'pending', last: 'invitado',     device: '—' },
  { id: 'JL', name: 'José Lara',      email: 'jose@lumbre.app',   role: 'user',  status: 'active',  last: 'hoy · 09:14',  device: 'iPhone · Arequipa' },
  { id: 'AC', name: 'Ana Castillo',   email: 'ana@lumbre.app',    role: 'user',  status: 'active',  last: 'ayer · 18:22', device: 'Chrome · Lima' },
  { id: 'SO', name: 'Sara Ortiz',     email: 'sara@lumbre.app',   role: 'user',  status: 'active',  last: '13 may',       device: 'Chrome · Cusco' },
  { id: 'DV', name: 'Diego Vega',     email: 'diego@lumbre.app',  role: 'user',  status: 'inactive',last: '02 abr',       device: '—' },
];

const PERMISSIONS = [
  { group: 'Dashboard y datos', items: [
    { name: 'Ver dashboard',                    super: 'yes', admin: 'yes', user: 'yes' },
    { name: 'Ver saldos de todas las cuentas',  super: 'yes', admin: 'yes', user: 'scope' },
    { name: 'Exportar reportes',                super: 'yes', admin: 'yes', user: 'no'  },
  ]},
  { group: 'Transacciones', items: [
    { name: 'Crear transacción',                       super: 'yes', admin: 'yes', user: 'yes' },
    { name: 'Aprobar movimientos > umbral',            super: 'yes', admin: 'yes', user: 'no'  },
    { name: 'Crear reversiones',                       super: 'yes', admin: 'yes', user: 'no'  },
  ]},
  { group: 'Cuentas y categorías', items: [
    { name: 'Crear cuentas',                    super: 'yes', admin: 'yes', user: 'no' },
    { name: 'Editar categorías',                super: 'yes', admin: 'yes', user: 'no' },
    { name: 'Cerrar / archivar cuenta',         super: 'yes', admin: 'no',  user: 'no' },
  ]},
  { group: 'Usuarios y seguridad', items: [
    { name: 'Crear usuarios normales',          super: 'yes', admin: 'yes', user: 'no' },
    { name: 'Modificar permisos',               super: 'yes', admin: 'no',  user: 'no' },
    { name: 'Desactivar usuarios',              super: 'yes', admin: 'no',  user: 'no' },
    { name: 'Resetear contraseñas',             super: 'yes', admin: 'yes', user: 'no' },
  ]},
  { group: 'Auditoría', items: [
    { name: 'Ver auditoría completa',           super: 'yes', admin: 'no',  user: 'no' },
    { name: 'Ver logs de acceso',               super: 'yes', admin: 'no',  user: 'no' },
    { name: 'Ver actividad propia',             super: 'yes', admin: 'yes', user: 'yes' },
  ]},
];

const CURRENT_USERS = {
  super: USERS[0],
  admin: USERS[1],
  user:  USERS[3],
};

// helpers
function fmt(n, cur = 'PEN') {
  const sign = cur === 'USD' ? '$' : 'S/';
  return `${sign} ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function accountById(id) { return ACCOUNTS.find(a => a.id === id); }

Object.assign(window, { ACCOUNTS, TX, USERS, PERMISSIONS, CURRENT_USERS, fmt, accountById });
