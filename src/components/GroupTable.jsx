import { TEAMS } from '../data/teams';

const POS_COLORS = ['#f5c518', '#c0c0c0', '#cd7f32'];

export default function GroupTable({ groupKey, teams, standings }) {
  const sorted = teams.map(code => ({
    code,
    ...TEAMS[code],
    pts: standings?.[code]?.pts ?? 0,
    j: standings?.[code]?.j ?? 0,
    v: standings?.[code]?.v ?? 0,
    e: standings?.[code]?.e ?? 0,
    d: standings?.[code]?.d ?? 0,
    gp: standings?.[code]?.gp ?? 0,
    gc: standings?.[code]?.gc ?? 0,
    sg: standings?.[code]?.sg ?? 0
  })).sort((a, b) => b.pts - a.pts || b.sg - a.sg || b.gp - a.gp);

  return (
    <div className="slide-up" style={{
      background: 'var(--card)',
      borderRadius: 'var(--radius)',
      padding: '14px 12px',
      border: '1px solid rgba(255,255,255,0.06)'
    }}>
      <h3 style={{
        fontSize: 'clamp(0.85rem, 2.5vw, 1rem)',
        fontWeight: 700,
        color: 'var(--accent)',
        marginBottom: 10,
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }}>
        <span style={{
          background: 'var(--secondary)',
          color: '#fff',
          width: 28, height: 28,
          borderRadius: '50%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.75rem',
          fontWeight: 700
        }}>{groupKey}</span>
        Grupo {groupKey}
      </h3>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'auto 1fr repeat(5, 32px)',
        gap: '4px 6px',
        fontSize: 'clamp(0.65rem, 1.8vw, 0.8rem)',
        alignItems: 'center'
      }}>
        <div style={{ color: 'var(--text-muted)' }}>#</div>
        <div style={{ color: 'var(--text-muted)' }}>Time</div>
        <div style={{ color: 'var(--text-muted)', textAlign: 'center' }}>P</div>
        <div style={{ color: 'var(--text-muted)', textAlign: 'center' }}>J</div>
        <div style={{ color: 'var(--text-muted)', textAlign: 'center' }}>V</div>
        <div style={{ color: 'var(--text-muted)', textAlign: 'center' }}>E</div>
        <div style={{ color: 'var(--text-muted)', textAlign: 'center' }}>D</div>

        {sorted.map((team, idx) => (
          <div key={team.code} style={{
            display: 'contents',
            fontWeight: idx < 2 ? 600 : 400,
            color: idx < 2 ? '#fff' : 'var(--text-muted)'
          }}>
            <div style={{
              textAlign: 'center',
              color: idx < 3 ? POS_COLORS[idx] : 'var(--text-muted)',
              fontWeight: 700,
              fontSize: '0.7rem'
            }}>{idx + 1}</div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '3px 0',
              overflow: 'hidden'
            }}>
              <span className={`fi fi-${team.flag}`} style={{
                fontSize: '1em',
                borderRadius: 2,
                flexShrink: 0
              }} />
              <span style={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}>{team.name}</span>
            </div>
            <div style={{ textAlign: 'center', fontWeight: 700 }}>{team.pts}</div>
            <div style={{ textAlign: 'center' }}>{team.j}</div>
            <div style={{ textAlign: 'center' }}>{team.v}</div>
            <div style={{ textAlign: 'center' }}>{team.e}</div>
            <div style={{ textAlign: 'center' }}>{team.d}</div>
          </div>
        ))}
      </div>

      <div style={{
        display: 'flex',
        gap: 12,
        marginTop: 8,
        fontSize: '0.6rem',
        color: 'var(--text-muted)',
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        <span style={{ color: '#f5c518' }}>■</span> Classificado
        <span style={{ color: '#c0c0c0' }}>■</span> Possível
      </div>
    </div>
  );
}
