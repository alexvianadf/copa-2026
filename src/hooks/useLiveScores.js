import { useState, useEffect, useCallback } from 'react';
import { fetchStandings, fetchLiveMatches } from '../utils/api';
import { GROUP_MATCHES } from '../data/matches';

export function useLiveScores() {
  const [liveData, setLiveData] = useState(null);
  const [standings, setStandings] = useState(null);
  const [loading, setLoading] = useState(true);

  const update = useCallback(async () => {
    try {
      const [live, standing] = await Promise.allSettled([
        fetchLiveMatches(),
        fetchStandings()
      ]);
      if (live.status === 'fulfilled' && live.value) {
        setLiveData(live.value);
      }
      if (standing.status === 'fulfilled' && standing.value) {
        setStandings(standing.value);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    update();
    const interval = setInterval(update, 30000);
    return () => clearInterval(interval);
  }, [update]);

  function getMatchScore(matchId) {
    if (!liveData) return null;
    const live = liveData.find(m => m.id === matchId);
    if (!live) return null;
    return { home: live.home_score, away: live.away_score, status: live.status };
  }

  function getGroupStanding(groupKey) {
    if (!standings) return null;
    return standings[groupKey] || null;
  }

  return { liveData, standings, loading, getMatchScore, getGroupStanding };
}
