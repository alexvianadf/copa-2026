import { useState } from 'react';
import { GROUPS } from '../data/groups';
import GroupTable from '../components/GroupTable';
import Navigation from '../components/Navigation';
import { GRUPOS } from '../utils/constants';

export default function GroupsPage({ liveScores }) {
  const [selected, setSelected] = useState('B');

  const group = GROUPS[selected];
  if (!group) return null;

  const standing = liveScores?.getGroupStanding?.(selected);

  return (
    <div>
      <h2 style={{
        fontSize: 'clamp(1rem, 3vw, 1.2rem)',
        fontWeight: 700,
        marginBottom: 4
      }}>
        Classificação dos Grupos
      </h2>
      <p style={{
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        marginBottom: 16
      }}>
        Os 2 primeiros de cada grupo + 8 melhores 3º colocados avançam
      </p>

      <Navigation
        groups={GRUPOS}
        selected={selected}
        onChange={setSelected}
        label="Selecionar grupo"
      />

      <GroupTable
        groupKey={selected}
        teams={group.teams}
        standings={standing}
      />

      {liveScores?.loading && (
        <div style={{
          textAlign: 'center',
          padding: 20,
          color: 'var(--text-muted)',
          fontSize: '0.75rem'
        }}>
          Atualizando dados ao vivo...
        </div>
      )}
    </div>
  );
}
