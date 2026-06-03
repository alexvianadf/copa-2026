export function formatMatchTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Sao_Paulo'
  });
}

export function formatMatchDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
}

export function formatMatchShortDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit'
  });
}

export function getMatchStatus(dateStr, match) {
  if (match.status === 'live') return 'ao_vivo';
  if (match.status === 'finished') return 'encerrado';
  const now = new Date();
  const matchDate = new Date(dateStr);
  if (matchDate < now) return 'encerrado';
  return 'agendado';
}

export function isToday(dateStr) {
  const d = new Date(dateStr);
  const hoje = new Date();
  return d.toDateString() === hoje.toDateString();
}
