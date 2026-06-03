import { TEAMS } from '../data/teams';
import { STADIUMS } from '../data/stadiums';
import { formatMatchTime, formatMatchDate, isToday } from '../utils/timezone';

export default function MatchCard({ match, score }) {
  const home = TEAMS[match.home];
  const away = TEAMS[match.away];
  const stadium = STADIUMS[match.stadium];
  const today = isToday(`${match.date}T${match.time}:00-03:00`);
  const hasScore = score && (score.home !== null || score.away !== null);
  const isLive = score?.status === 'live';

  if (!home || !away) return null;

  return (
    <div className={`slide-up ${today ? 'pulse' : ''}`} tabIndex={0}
      role="article" aria-label={`${home.name} vs ${away.name}`}
      style={{
        background: 'var(--card)',
        borderRadius: 'var(--radius)',
        padding: '14px 16px',
        border: today
          ? '2px solid var(--accent)'
          : '1px solid rgba(255,255,255,0.06)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'default',
        outline: 'none'
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '';
      }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        fontSize: '0.7rem',
        color: 'var(--text-muted)'
      }}>
        <span style={{
          background: 'rgba(255,255,255,0.05)',
          padding: '2px 8px',
          borderRadius: 4,
          fontWeight: 600
        }}>{match.group}</span>
        {isLive && <span className="live-indicator">AO VIVO</span>}
        {today && !isLive && (
          <span style={{
            color: 'var(--accent)',
            fontWeight: 700,
            fontSize: '0.65rem',
            textTransform: 'uppercase'
          }}>Hoje</span>
        )}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        gap: 10,
        alignItems: 'center',
        marginBottom: 10
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          justifyContent: 'flex-end'
        }}>
          <span style={{
            fontSize: 'clamp(0.75rem, 2vw, 0.9rem)',
            fontWeight: 600,
            textAlign: 'right',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}>{home.name}</span>
          <span className={`fi fi-${home.flag}`}
            style={{ fontSize: '1.2em', borderRadius: 2, flexShrink: 0 }} />
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 8,
          padding: '4px 14px',
          fontWeight: 800,
          fontSize: hasScore ? '1.3rem' : '0.75rem',
          color: hasScore ? '#fff' : 'var(--text-muted)',
          whiteSpace: 'nowrap',
          textAlign: 'center',
          minWidth: 60
        }}>
          {hasScore
            ? `${score.home ?? '-'} × ${score.away ?? '-'}`
            : 'vs'}
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8
        }}>
          <span className={`fi fi-${away.flag}`}
            style={{ fontSize: '1.2em', borderRadius: 2, flexShrink: 0 }} />
          <span style={{
            fontSize: 'clamp(0.75rem, 2vw, 0.9rem)',
            fontWeight: 600,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}>{away.name}</span>
        </div>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '0.7rem',
        color: 'var(--text-muted)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        paddingTop: 8
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span>📅</span>
          <span>{formatMatchDate(`${match.date}T${match.time}:00-03:00`)}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span>🕐</span>
          <span style={{ fontWeight: 700, color: '#fff' }}>
            {formatMatchTime(`${match.date}T${match.time}:00-03:00`)}
          </span>
        </div>
      </div>

      {stadium && (
        <div style={{
          fontSize: '0.65rem',
          color: 'var(--text-muted)',
          marginTop: 4,
          display: 'flex',
          alignItems: 'center',
          gap: 4
        }}>
          <span>📍</span>
          <span>{stadium.name}, {stadium.city}</span>
        </div>
      )}
    </div>
  );
}
