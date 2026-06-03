import BracketView from '../components/BracketView';

export default function BracketPage() {
  return (
    <div>
      <h2 style={{
        fontSize: 'clamp(1rem, 3vw, 1.2rem)',
        fontWeight: 700,
        marginBottom: 4
      }}>
        Mata-mata
      </h2>
      <p style={{
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        marginBottom: 16
      }}>
        Do confronto inicial &agrave; grande final em Nova York
      </p>

      <BracketView />
    </div>
  );
}
