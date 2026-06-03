import { GRUPOS } from '../utils/constants';

export default function Navigation({ groups, selected, onChange, label }) {
  return (
    <nav role="tablist" aria-label={label}
      style={{
        display: 'flex',
        gap: 6,
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none',
        padding: '4px 0',
        marginBottom: 16
      }}>
      {groups.map(g => (
        <button
          key={g}
          role="tab"
          aria-selected={selected === g}
          onClick={() => onChange(g)}
          style={{
            padding: '8px 16px',
            borderRadius: 8,
            border: 'none',
            background: selected === g
              ? 'var(--secondary)'
              : 'rgba(255,255,255,0.04)',
            color: selected === g ? '#fff' : 'var(--text-muted)',
            fontWeight: selected === g ? 700 : 400,
            fontSize: 'clamp(0.75rem, 2vw, 0.85rem)',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            minHeight: 40,
            transition: 'all 0.2s',
            flexShrink: 0
          }}>
          {g}
        </button>
      ))}
    </nav>
  );
}
