import { Link, useLocation } from 'react-router-dom';

const NAV = [
  { path: '/', label: 'Início' },
  { path: '/grupos', label: 'Grupos' },
  { path: '/jogos', label: 'Jogos' },
  { path: '/mata-mata', label: 'Mata-mata' }
];

export default function Header() {
  const { pathname } = useLocation();

  return (
    <header className="fade-in" style={{
      padding: '12px 0',
      marginBottom: 20,
      borderBottom: '1px solid rgba(255,255,255,0.05)'
    }}>
      <div className="container" style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}>
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          textDecoration: 'none'
        }}>
          <span style={{ fontSize: '1.6rem' }}>🏆</span>
          <div>
            <h1 style={{
              fontSize: 'clamp(1rem, 4vw, 1.4rem)',
              fontWeight: 800,
              color: '#fff',
              letterSpacing: '-0.5px'
            }}>
              Copa do Mundo 2026
            </h1>
            <span style={{
              fontSize: '0.6rem',
              color: 'var(--accent)',
              fontWeight: 600,
              letterSpacing: '0.5px'
            }}>
              by Alex Viana
            </span>
            <span style={{
              fontSize: '0.7rem',
              color: 'var(--text-muted)'
            }}>
              Canadá • México • EUA
            </span>
          </div>
        </Link>
        <nav style={{
          display: 'flex',
          gap: 4,
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          paddingBottom: 4
        }}
        role="tablist"
        aria-label="Navegação principal">
          {NAV.map(item => (
            <Link
              key={item.path}
              to={item.path}
              role="tab"
              aria-selected={pathname === item.path}
              className={`nav-item ${pathname === item.path ? 'active' : ''}`}
              style={{ whiteSpace: 'nowrap', fontSize: 'clamp(0.8rem, 2.5vw, 0.95rem)' }}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
