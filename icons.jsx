// Lucide-style icons — stroke 1.75
const _icon = (path, viewBox = '0 0 24 24') => ({ size = 16, className, style, ...rest } = {}) => (
  <svg
    width={size} height={size}
    viewBox={viewBox}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
    {...rest}
  >{path}</svg>
);

const Icon = {
  Home:      _icon(<><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></>),
  Wallet:    _icon(<><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18"/><circle cx="16" cy="15" r="1.2" fill="currentColor"/></>),
  Swap:      _icon(<><path d="M7 4 4 7l3 3"/><path d="M4 7h11a4 4 0 0 1 4 4v0"/><path d="m17 20 3-3-3-3"/><path d="M20 17H9a4 4 0 0 1-4-4v0"/></>),
  History:   _icon(<><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 7v5l3 2"/></>),
  Chart:     _icon(<><path d="M3 3v18h18"/><path d="m7 14 4-4 4 4 5-6"/></>),
  Users:     _icon(<><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><path d="M16 4a3.5 3.5 0 0 1 0 7"/><path d="M22 20c0-2.5-2-4.5-5-5.5"/></>),
  Shield:    _icon(<><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></>),
  Settings:  _icon(<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1A2 2 0 1 1 4.4 17l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1A2 2 0 1 1 7 4.4l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1A2 2 0 1 1 19.6 7l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></>),
  Search:    _icon(<><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>),
  Bell:      _icon(<><path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9Z"/><path d="M10 21a2 2 0 0 0 4 0"/></>),
  Plus:      _icon(<><path d="M12 5v14"/><path d="M5 12h14"/></>),
  Close:     _icon(<><path d="m6 6 12 12"/><path d="m18 6-12 12"/></>),
  Filter:    _icon(<><path d="M3 5h18"/><path d="M6 12h12"/><path d="M10 19h4"/></>),
  Download:  _icon(<><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 19h14"/></>),
  Arrow:     _icon(<><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>),
  ArrowDown:_icon(<><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></>),
  ArrowUp:  _icon(<><path d="M12 19V5"/><path d="m6 11 6-6 6 6"/></>),
  Check:     _icon(<><path d="m4 12 5 5 11-12"/></>),
  Lock:      _icon(<><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></>),
  Fingerprint:_icon(<><path d="M12 11v2"/><path d="M12 7c2.5 0 5 1.5 5 4v2"/><path d="M7 16c.5-1 .5-2.5.5-4"/><path d="M12 4c4 0 7 2.5 7 6"/><path d="M5 11c0-3.5 3-7 7-7"/><path d="M16 21a14 14 0 0 0 1-7"/><path d="M9 21c-.5-1-1-3-1-5"/><path d="M12 15v5"/></>),
  ChevronRight: _icon(<><path d="m9 6 6 6-6 6"/></>),
  ChevronDown:  _icon(<><path d="m6 9 6 6 6-6"/></>),
  Spark:     _icon(<><path d="M12 2 14 9l7 1-5.5 4.5L17 22l-5-3-5 3 1.5-7.5L3 10l7-1Z"/></>),
  Hash:      _icon(<><path d="M4 9h16"/><path d="M4 15h16"/><path d="M10 3 8 21"/><path d="M16 3l-2 18"/></>),
  Eye:       _icon(<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></>),
  More:      _icon(<><circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="19" cy="12" r="1.2" fill="currentColor"/></>),
  Alert:     _icon(<><path d="M10.3 3.7 2.3 17.3A2 2 0 0 0 4 20.3h16a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h0"/></>),
  Sparkle:   _icon(<><path d="m12 3 1.5 6L20 11l-6.5 2L12 20l-1.5-7L4 11l6.5-2L12 3Z"/></>),
  Refresh:   _icon(<><path d="M3 12a9 9 0 0 1 15.5-6.3L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16"/><path d="M3 21v-5h5"/></>),
  Calendar:  _icon(<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/></>),
  Flame:     _icon(<><path d="M12 22c4 0 7-3 7-7 0-3-2-5-3-7-1.2-2.4-1-4-1-5-2 1-5 4-5 7 0 1.5-1.5 1.5-2 0-1.5 2-3 4-3 7 0 4 3 7 7 7Z"/></>),
  Tag:       _icon(<><path d="M20 13 13 20a2 2 0 0 1-3 0L3 13V4h9l8 9Z"/><circle cx="8" cy="8" r="1.2" fill="currentColor"/></>),
  Paperclip: _icon(<><path d="M16 6 8.5 13.5a3.5 3.5 0 0 0 5 5L21 11a6 6 0 0 0-8.5-8.5L5 10"/></>),
  Receipt:   _icon(<><path d="M4 3h16v18l-3-2-3 2-3-2-3 2-4-2V3Z"/><path d="M8 8h8"/><path d="M8 12h8"/><path d="M8 16h5"/></>),
};

Object.assign(window, { Icon });
