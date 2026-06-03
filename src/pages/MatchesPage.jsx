import { useState } from 'react';
import MatchList from '../components/MatchList';
import Navigation from '../components/Navigation';
import { RODADA } from '../utils/constants';

export default function MatchesPage({ liveScores }) {
  const [round, setRound] = useState(1);

  return (
    <div>
      <h2 style={{
        fontSize: 'clamp(1rem, 3vw, 1.2rem)',
        fontWeight: 700,
        marginBottom: 4
      }}>
        Jogos da Fase de Grupos
      </h2>
      <p style={{
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        marginBottom: 16
      }}>
        Clique em cada partida para ver detalhes
      </p>

      <Navigation
        groups={[1, 2, 3].map(r => `${r}ª Rodada`)}
        selected={`${round}ª Rodada`}
        onChange={v => setRound(Number(v.charAt(0)))}
        label="Selecionar rodada"
      />

      <MatchList roundFilter={round} liveScores={liveScores} />
    </div>
  );
}
