export default function Footer() {
  return (
    <footer style={{
      marginTop: 40,
      padding: '20px 0',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      textAlign: 'center',
      fontSize: '0.7rem',
      color: 'var(--text-muted)'
    }}>
      <p>Copa do Mundo 2026 <span style={{ color: 'var(--accent)' }}>by Alex Viana</span></p>
      <p style={{ marginTop: 4 }}>
        Dados em tempo real via worldcup26.ir
      </p>
      <p style={{ marginTop: 4 }}>
        Copa do Mundo FIFA 2026 &mdash; Canadá, México &amp; EUA
      </p>
      <p style={{ marginTop: 4 }}>
        📱 Instale este app para acompanhar ao vivo
      </p>
    </footer>
  );
}
