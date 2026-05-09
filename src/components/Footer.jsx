import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--crimson)',
      color: 'rgba(250,244,230,0.85)',
      padding: '3rem 2rem',
      textAlign: 'center',
      marginTop: 'auto',
    }}>
      {/* Floral top border */}
      <div style={{
        fontSize: '1.3rem',
        letterSpacing: '0.5rem',
        marginBottom: '1.5rem',
        color: 'var(--gold)',
        opacity: 0.7,
      }}>
        🌸 🌺 🌸 🌺 🌸
      </div>

      {/* Monogram */}
      <div style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: '2.5rem',
        fontWeight: 700,
        color: 'var(--gold)',
        letterSpacing: '0.1em',
        marginBottom: '0.5rem',
      }}>
        S ✿ R
      </div>

      <p style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: '1rem',
        fontStyle: 'italic',
        color: 'rgba(250,244,230,0.7)',
        marginBottom: '1.5rem',
      }}>
        Sanskaar & Ridhima · 21 November 2026 · Gaya, Bihar
      </p>

      {/* Nav links */}
      <nav style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '2rem',
        marginBottom: '2rem',
        flexWrap: 'wrap',
      }}>
        {[['/', 'Home'], ['/wedding', 'The Wedding'], ['/rsvp', 'RSVP']].map(([to, label]) => (
          <Link
            key={to}
            to={to}
            style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'rgba(250,244,230,0.65)',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.target.style.color = 'var(--gold)'}
            onMouseLeave={e => e.target.style.color = 'rgba(250,244,230,0.65)'}
          >
            {label}
          </Link>
        ))}
      </nav>

      <div style={{
        width: '60px',
        height: '1px',
        background: 'rgba(201,162,74,0.4)',
        margin: '0 auto 1.2rem',
      }} />

      <p style={{
        fontFamily: 'system-ui, sans-serif',
        fontSize: '0.75rem',
        color: 'rgba(250,244,230,0.45)',
        letterSpacing: '0.05em',
      }}>
        With love 🌺 · Made for Sanskaar & Ridhima's Bandhan
      </p>
    </footer>
  )
}
