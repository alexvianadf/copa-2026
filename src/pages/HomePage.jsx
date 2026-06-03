import { useMemo } from 'react';
import { GROUP_MATCHES } from '../data/matches';
import { TEAMS } from '../data/teams';
import { isToday } from '../utils/timezone';
import CountdownTimer from '../components/CountdownTimer';
import MatchCard from '../components/MatchCard';

export default function HomePage({ liveScores }) {
  const nextMatch = useMemo(() => {
    const now = new Date();
    return GROUP_MATCHES
      .map(m => ({ ...m, dt: new Date(`${m.date}T${m.time}:00-03:00`) }))
      .filter(m => m.dt > now)
      .sort((a, b) => a.dt - b.dt)[0];
  }, []);

  const todayMatches = useMemo(() =>
    GROUP_MATCHES.filter(m => isToday(`${m.date}T${m.time}:00-03:00`)),
  []);

  const brazilMatch = useMemo(() =>
    GROUP_MATCHES.filter(m => m.home === 'BRA' || m.away === 'BRA'),
  []);

  return (
    <div>
      <div className="gradient-bg" style={{
        borderRadius: 'var(--radius)',
        padding: 'clamp(20px, 5vw, 40px)',
        marginBottom: 20,
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: 'clamp(1.2rem, 5vw, 2rem)',
          fontWeight: 800,
          marginBottom: 8
        }}>
          Copa do Mundo 2026 <span style={{ fontSize: '0.5em', color: 'var(--accent)' }}>by Alex Viana</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.8rem, 2.5vw, 1rem)' }}>
          11 de junho &mdash; 19 de julho &bull; 48 seleções &bull; 104 jogos
        </p>
      </div>

      {nextMatch && (
        <CountdownTimer
          targetDate={`${nextMatch.date}T${nextMatch.time}:00-03:00`}
          label={`Próximo jogo: ${TEAMS[nextMatch.home]?.name} × ${TEAMS[nextMatch.away]?.name}`}
        />
      )}

      {todayMatches.length > 0 && (
        <section style={{ marginBottom: 20 }}>
          <h2 style={{
            fontSize: 'clamp(1rem, 3vw, 1.2rem)',
            fontWeight: 700,
            marginBottom: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}>
            <span>⚽</span> Jogos de Hoje
            <span style={{
              background: 'var(--danger)',
              color: '#fff',
              fontSize: '0.6rem',
              padding: '2px 8px',
              borderRadius: 10,
              fontWeight: 700
            }}>AO VIVO</span>
          </h2>
          <div style={{
            display: 'grid',
            gap: 12,
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))'
          }}>
            {todayMatches.map(m => (
              <MatchCard
                key={m.id} match={m}
                score={liveScores?.getMatchScore(m.id)}
              />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 style={{
          fontSize: 'clamp(1rem, 3vw, 1.2rem)',
          fontWeight: 700,
          marginBottom: 12,
          display: 'flex',
          alignItems: 'center',
          gap: 8
        }}>
          <span>🇧🇷</span> Jogos do Brasil
        </h2>
        <div style={{
          display: 'grid',
          gap: 12,
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))'
        }}>
          {brazilMatch.map(m => (
            <MatchCard
              key={m.id} match={m}
              score={liveScores?.getMatchScore(m.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
