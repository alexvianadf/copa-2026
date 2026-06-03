import { useMemo } from 'react';
import { GROUP_MATCHES } from '../data/matches';
import MatchCard from './MatchCard';

export default function MatchList({ groupFilter, roundFilter, liveScores }) {
  const matches = useMemo(() => {
    let list = [...GROUP_MATCHES];
    if (groupFilter) list = list.filter(m => m.group === groupFilter);
    if (roundFilter) list = list.filter(m => m.round === roundFilter);
    return list.sort((a, b) => {
      const da = `${a.date}T${a.time}`;
      const db = `${b.date}T${b.time}`;
      return da.localeCompare(db);
    });
  }, [groupFilter, roundFilter]);

  if (matches.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: 40,
        color: 'var(--text-muted)',
        fontSize: '0.9rem'
      }}>
        Nenhuma partida encontrada
      </div>
    );
  }

  return (
    <div style={{
      display: 'grid',
      gap: 12,
      gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))'
    }}>
      {matches.map(match => (
        <MatchCard
          key={match.id}
          match={match}
          score={liveScores?.getMatchScore(match.id)}
        />
      ))}
    </div>
  );
}
