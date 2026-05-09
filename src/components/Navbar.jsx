import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/wedding', label: 'The Wedding' },
  { to: '/rsvp', label: 'RSVP' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? '0.75rem 2rem' : '1.2rem 2rem',
          background: scrolled
            ? 'rgba(250,244,230,0.97)'
            : 'rgba(250,244,230,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: scrolled ? '1px solid rgba(201,162,74,0.25)' : '1px solid transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'all 0.35s ease',
          boxShadow: scrolled ? '0 2px 20px rgba(44,26,14,0.08)' : 'none',
        }}
      >
        {/* Logo */}
        <NavLink to="/" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '1.7rem',
              fontWeight: 700,
              color: 'var(--crimson)',
              letterSpacing: '0.05em',
              lineHeight: 1,
            }}>
              S
            </span>
            <span style={{
              color: 'var(--gold)',
              fontSize: '1.1rem',
              fontFamily: 'Georgia, serif',
              margin: '0 0.1rem',
            }}>
              ✿
            </span>
            <span style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '1.7rem',
              fontWeight: 700,
              color: 'var(--crimson)',
              letterSpacing: '0.05em',
              lineHeight: 1,
            }}>
              R
            </span>
            <span style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.6rem',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--text-light)',
              marginLeft: '0.5rem',
              alignSelf: 'flex-end',
              paddingBottom: '0.25rem',
            }}>
              Bandhan
            </span>
          </div>
        </NavLink>

        {/* Desktop links */}
        <ul style={{
          display: 'flex',
          listStyle: 'none',
          gap: '2.5rem',
          alignItems: 'center',
        }}
          className="nav-desktop"
        >
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                style={({ isActive }) => ({
                  fontFamily: 'system-ui, sans-serif',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: isActive ? 'var(--crimson)' : 'var(--text-mid)',
                  textDecoration: 'none',
                  paddingBottom: '2px',
                  borderBottom: isActive ? '1.5px solid var(--gold)' : '1.5px solid transparent',
                  transition: 'color 0.2s, border-color 0.2s',
                })}
              >
                {label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink
              to="/rsvp"
              style={{
                fontFamily: 'system-ui, sans-serif',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                background: 'linear-gradient(135deg, var(--crimson), var(--crimson-light))',
                color: '#fff',
                padding: '0.5rem 1.3rem',
                borderRadius: '100px',
                textDecoration: 'none',
                transition: 'opacity 0.2s, transform 0.2s',
                display: 'inline-block',
              }}
              onMouseEnter={e => { e.target.style.opacity = '0.88'; e.target.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)' }}
            >
              RSVP Karo 🌺
            </NavLink>
          </li>
        </ul>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(v => !v)}
          className="nav-burger"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--crimson)',
            padding: '0.3rem',
            display: 'none',
          }}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              top: '60px',
              left: 0,
              right: 0,
              zIndex: 99,
              background: 'rgba(250,244,230,0.98)',
              backdropFilter: 'blur(12px)',
              borderBottom: '1px solid rgba(201,162,74,0.25)',
              padding: '1.5rem 2rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.2rem',
              boxShadow: '0 8px 30px rgba(44,26,14,0.1)',
            }}
          >
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                style={({ isActive }) => ({
                  fontFamily: 'system-ui, sans-serif',
                  fontSize: '1rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  color: isActive ? 'var(--crimson)' : 'var(--text-mid)',
                  textDecoration: 'none',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid rgba(201,162,74,0.2)',
                })}
              >
                {label}
              </NavLink>
            ))}
            <NavLink
              to="/rsvp"
              style={{
                fontFamily: 'system-ui, sans-serif',
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                background: 'linear-gradient(135deg, var(--crimson), var(--crimson-light))',
                color: '#fff',
                padding: '0.75rem 1.5rem',
                borderRadius: '100px',
                textDecoration: 'none',
                textAlign: 'center',
                marginTop: '0.5rem',
              }}
            >
              RSVP Karo 🌺
            </NavLink>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-burger { display: flex !important; }
        }
      `}</style>

      {/* Spacer for fixed nav */}
      <div style={{ height: '72px' }} />
    </>
  )
}
