import { useState, useEffect } from 'react';

export default function CountdownTimer({ targetDate, label }) {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    function calc() {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) { setTimeLeft(null); return; }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${d}d ${h}h ${m}m ${s}s`);
    }
    calc();
    const interval = setInterval(calc, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (!timeLeft) return null;

  return (
    <div style={{
      textAlign: 'center',
      padding: '16px 20px',
      background: 'linear-gradient(135deg, var(--secondary), var(--card))',
      borderRadius: 'var(--radius)',
      marginBottom: 20,
      border: '1px solid rgba(245,197,24,0.2)'
    }}>
      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 4 }}>
        {label || 'Tempo até o próximo jogo'}
      </div>
      <div style={{
        fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
        fontWeight: 800,
        fontFamily: 'monospace',
        color: 'var(--accent)',
        letterSpacing: 2
      }}>
        {timeLeft}
      </div>
    </div>
  );
}
