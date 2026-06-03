import { API_BASE } from './constants';

export async function fetchStandings() {
  try {
    const res = await fetch(`${API_BASE}/standings`);
    if (!res.ok) throw new Error('API error');
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchMatches() {
  try {
    const res = await fetch(`${API_BASE}/matches`);
    if (!res.ok) throw new Error('API error');
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchLiveMatches() {
  try {
    const res = await fetch(`${API_BASE}/matches/live`);
    if (!res.ok) throw new Error('API error');
    return await res.json();
  } catch {
    return null;
  }
}
