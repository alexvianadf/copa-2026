import { KNOCKOUT_MATCHES } from '../data/matches';
import { STADIUMS } from '../data/stadiums';
import { formatMatchTime, formatMatchShortDate } from '../utils/timezone';

export default function BracketView() {
  const phases = [
    { key: '32avos', label: '32 Avos de Final', icon: '🔵' },
    { key: 'oitavas', label: 'Oitavas de Final', icon: '🟡' },
    { key: 'quartas', label: 'Quartas de Final', icon: '🟠' },
    { key: 'semifinal', label: 'Semifinais', icon: '🔴' },
    { key: 'terceiro', label: 'Disputa 3º Lugar', icon: '🥉' },
    { key: 'final', label: 'Grande Final', icon: '🏆' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {phases.map(phase => {
        const matches = KNOCKOUT_MATCHES.filter(m => m.phase === phase.key);
        return (
          <div key={phase.key} className="slide-up" style={{
            background: 'var(--card)',
            borderRadius: 'var(--radius)',
            padding: 16,
            border: '1px solid rgba(255,255,255,0.06)'
          }}>
            <h3 style={{
              fontSize: 'clamp(0.85rem, 2.5vw, 1rem)',
              fontWeight: 700,
              color: 'var(--accent)',
              marginBottom: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}>
              <span>{phase.icon}</span> {phase.label}
            </h3>
            <div style={{
              display: 'grid',
              gap: 10,
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))'
            }}>
              {matches.map(m => {
                const stadium = STADIUMS[m.stadium];
                return (
                  <div key={m.id} tabIndex={0}
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: 8,
                      padding: '10px 14px',
                      border: '1px solid rgba(255,255,255,0.05)',
                      outline: 'none'
                    }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.65rem',
                      color: 'var(--text-muted)',
                      marginBottom: 4
                    }}>
                      <span>{formatMatchShortDate(`${m.date}T${m.time}:00-03:00`)}</span>
                      <span style={{ fontWeight: 700, color: '#fff' }}>
                        {formatMatchTime(`${m.date}T${m.time}:00-03:00`)}
                      </span>
                    </div>
                    <div style={{
                      fontWeight: 600,
                      fontSize: '0.8rem',
                      marginBottom: 4
                    }}>
                      {m.label}
                    </div>
                    {stadium && (
                      <div style={{
                        fontSize: '0.6rem',
                        color: 'var(--text-muted)'
                      }}>
                        📍 {stadium.name}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
