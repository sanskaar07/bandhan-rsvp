import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarDays, MapPin, Heart, ChevronDown } from 'lucide-react'

const WEDDING_DATE = new Date('2026-11-21T11:00:00+05:30')

function useCountdown(target) {
  const [diff, setDiff] = useState(() => target - Date.now())
  useEffect(() => {
    const t = setInterval(() => setDiff(target - Date.now()), 1000)
    return () => clearInterval(t)
  }, [target])
  const total = Math.max(0, diff)
  const days    = Math.floor(total / (1000 * 60 * 60 * 24))
  const hours   = Math.floor((total / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((total / (1000 * 60)) % 60)
  const seconds = Math.floor((total / 1000) % 60)
  return { days, hours, minutes, seconds }
}

function CountdownBox({ value, label }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.12)',
        border: '1px solid rgba(201,162,74,0.4)',
        borderRadius: '12px',
        padding: '1.1rem 1.4rem',
        minWidth: '80px',
        backdropFilter: 'blur(8px)',
      }}
    >
      <span style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: '2.6rem',
        fontWeight: 700,
        color: '#fff',
        lineHeight: 1,
        textShadow: '0 2px 12px rgba(0,0,0,0.3)',
      }}>
        {String(value).padStart(2, '0')}
      </span>
      <span style={{
        fontFamily: 'system-ui, sans-serif',
        fontSize: '0.6rem',
        fontWeight: 600,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: 'var(--gold-light)',
        marginTop: '0.4rem',
      }}>
        {label}
      </span>
    </motion.div>
  )
}

const storyItems = [
  {
    emoji: '☕',
    title: 'First Hello',
    text: 'It began with a chance meeting at a family gathering in Patna — two souls drawn together by shared laughter and a quiet understanding that needed no words.',
  },
  {
    emoji: '🌸',
    title: 'Growing Together',
    text: 'Through long conversations, family visits, and the warmth of both our homes, what started as friendship slowly, beautifully blossomed into love.',
  },
  {
    emoji: '💍',
    title: 'The Proposal',
    text: 'Under the evening sky of Bodhgaya, with marigolds and music in the air, Sanskaar asked — and Ridhima said yes. The rest, as they say, is our story.',
  },
]

const events = [
  { icon: '🌸', name: 'Mehendi & Haldi', date: 'Nov 20, 2026', time: '10:00 AM', venue: "Bride's Residence" },
  { icon: '🥁', name: 'Baraat & Milni', date: 'Nov 21, 2026', time: '11:00 AM', venue: 'Main Venue, Gaya' },
  { icon: '🌺', name: 'Vivah Ceremony', date: 'Nov 21, 2026', time: '12:00 PM', venue: 'The Mandap' },
  { icon: '🍽', name: 'Reception & Dinner', date: 'Nov 21, 2026', time: '7:00 PM', venue: 'Banquet Hall' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
}

export default function Home() {
  const { days, hours, minutes, seconds } = useCountdown(WEDDING_DATE.getTime())

  return (
    <motion.div
      key="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ── HERO ── */}
      <section style={{
        position: 'relative',
        height: 'calc(100vh - 72px)',
        minHeight: '580px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        textAlign: 'center',
      }}>
        {/* Background image */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1583064313642-a7c149480c7e?w=1400&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          filter: 'brightness(0.55)',
          transform: 'scale(1.04)',
        }} />

        {/* Gradient overlays */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(44,26,14,0.35) 0%, rgba(44,26,14,0.15) 50%, rgba(44,26,14,0.7) 100%)',
        }} />

        {/* Floral corner accents */}
        <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', fontSize: '2rem', opacity: 0.5 }}>🌸</div>
        <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontSize: '2rem', opacity: 0.5 }}>🌸</div>
        <div style={{ position: 'absolute', bottom: '3rem', left: '1.5rem', fontSize: '1.5rem', opacity: 0.4 }}>🌺</div>
        <div style={{ position: 'absolute', bottom: '3rem', right: '1.5rem', fontSize: '1.5rem', opacity: 0.4 }}>🌺</div>

        {/* Hero content */}
        <div style={{ position: 'relative', zIndex: 2, padding: '0 1.5rem' }}>
          {/* Subtitle tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.65rem',
              fontWeight: 700,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--gold-light)',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
            }}
          >
            <span style={{ display: 'inline-block', width: '40px', height: '1px', background: 'var(--gold)', opacity: 0.6 }} />
            Together Forever
            <span style={{ display: 'inline-block', width: '40px', height: '1px', background: 'var(--gold)', opacity: 0.6 }} />
          </motion.div>

          {/* Monogram */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(4rem, 14vw, 8rem)',
              fontWeight: 700,
              color: '#fff',
              letterSpacing: '0.08em',
              textShadow: '0 4px 30px rgba(0,0,0,0.4)',
              lineHeight: 1,
              marginBottom: '0.3rem',
            }}
          >
            S{' '}
            <span style={{ color: 'var(--gold)', fontSize: '0.7em' }}>♥</span>
            {' '}R
          </motion.h1>

          {/* Names */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(1.1rem, 3.5vw, 1.6rem)',
              fontStyle: 'italic',
              color: 'rgba(255,255,255,0.88)',
              letterSpacing: '0.06em',
              marginBottom: '1rem',
              fontWeight: 400,
            }}
          >
            Sanskaar & Ridhima
          </motion.p>

          {/* Date line */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              color: 'var(--gold-light)',
              fontSize: 'clamp(0.7rem, 2vw, 0.85rem)',
              fontFamily: 'system-ui, sans-serif',
              fontWeight: 600,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              marginBottom: '2.5rem',
            }}
          >
            <CalendarDays size={14} />
            21 · 11 · 2026
            <span style={{ opacity: 0.5 }}>·</span>
            <MapPin size={14} />
            Gaya, Bihar
          </motion.div>

          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            style={{
              display: 'flex',
              gap: '0.75rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <CountdownBox value={days} label="Days" />
            <CountdownBox value={hours} label="Hours" />
            <CountdownBox value={minutes} label="Mins" />
            <CountdownBox value={seconds} label="Secs" />
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          style={{
            position: 'absolute',
            bottom: '1.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            color: 'rgba(255,255,255,0.45)',
            zIndex: 2,
          }}
        >
          <ChevronDown size={22} />
        </motion.div>
      </section>

      {/* ── OUR STORY ── */}
      <section
        className="section floral-bg"
        style={{ background: 'var(--cream)', textAlign: 'center' }}
      >
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
          >
            <span className="gold-badge">Our Story</span>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2.2rem, 6vw, 3.5rem)',
              color: 'var(--crimson)',
              marginTop: '1rem',
              marginBottom: '0.75rem',
            }}>
              How We Met
            </h2>
            <p style={{
              maxWidth: '520px',
              margin: '0 auto',
              color: 'var(--text-light)',
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.95rem',
              lineHeight: 1.8,
            }}>
              A love story written by destiny, bound by tradition, and sealed with the blessings of two families united in joy.
            </p>
          </motion.div>

          <div className="ornament-divider">🌸</div>

          {/* Story cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.75rem',
            marginTop: '1rem',
          }}>
            {storyItems.map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={fadeUp}
                style={{
                  background: '#fff',
                  borderRadius: '16px',
                  padding: '2rem 1.75rem',
                  textAlign: 'left',
                  border: '1px solid rgba(201,162,74,0.18)',
                  boxShadow: '0 4px 24px rgba(44,26,14,0.06)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Gold accent top */}
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: '3px',
                  background: 'linear-gradient(90deg, var(--gold), var(--crimson))',
                }} />

                <div style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>{item.emoji}</div>
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '1.5rem',
                  color: 'var(--crimson)',
                  marginBottom: '0.75rem',
                  fontWeight: 600,
                }}>
                  {item.title}
                </h3>
                <p style={{
                  fontFamily: 'system-ui, sans-serif',
                  fontSize: '0.88rem',
                  color: 'var(--text-mid)',
                  lineHeight: 1.8,
                }}>
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVENTS PREVIEW ── */}
      <section style={{
        padding: '5rem 1.5rem',
        background: 'linear-gradient(135deg, var(--crimson) 0%, #5a0f1a 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: '-60px', right: '-60px',
          width: '240px', height: '240px',
          borderRadius: '50%',
          border: '1px solid rgba(201,162,74,0.15)',
        }} />
        <div style={{
          position: 'absolute', bottom: '-80px', left: '-40px',
          width: '300px', height: '300px',
          borderRadius: '50%',
          border: '1px solid rgba(201,162,74,0.1)',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            style={{ textAlign: 'center', marginBottom: '3rem' }}
          >
            <span style={{
              display: 'inline-block',
              background: 'rgba(201,162,74,0.2)',
              border: '1px solid rgba(201,162,74,0.4)',
              color: 'var(--gold-light)',
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.65rem',
              fontWeight: 700,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              padding: '0.35rem 1.1rem',
              borderRadius: '100px',
              marginBottom: '1.2rem',
            }}>
              Celebrations
            </span>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2rem, 5.5vw, 3.2rem)',
              color: '#fff',
              marginBottom: '0.75rem',
            }}>
              The Wedding Events
            </h2>
            <p style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.9rem',
              color: 'rgba(255,255,255,0.6)',
              maxWidth: '420px',
              margin: '0 auto',
              lineHeight: 1.8,
            }}>
              Four celebrations across two joyful days. We'd love you to be part of every moment.
            </p>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem',
          }}>
            {events.map((ev, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(201,162,74,0.25)',
                  borderRadius: '14px',
                  padding: '1.75rem 1.5rem',
                  textAlign: 'center',
                  backdropFilter: 'blur(6px)',
                  transition: 'transform 0.25s, background 0.25s',
                  cursor: 'default',
                }}
                whileHover={{ y: -4, backgroundColor: 'rgba(255,255,255,0.11)' }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{ev.icon}</div>
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '1.3rem',
                  color: '#fff',
                  fontWeight: 600,
                  marginBottom: '0.5rem',
                }}>
                  {ev.name}
                </h3>
                <p style={{
                  fontFamily: 'system-ui, sans-serif',
                  fontSize: '0.75rem',
                  color: 'var(--gold-light)',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  marginBottom: '0.3rem',
                }}>
                  {ev.date} · {ev.time}
                </p>
                <p style={{
                  fontFamily: 'system-ui, sans-serif',
                  fontSize: '0.78rem',
                  color: 'rgba(255,255,255,0.55)',
                }}>
                  {ev.venue}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            style={{ textAlign: 'center', marginTop: '2.5rem' }}
          >
            <Link
              to="/wedding"
              style={{
                display: 'inline-block',
                fontFamily: 'system-ui, sans-serif',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                color: 'var(--text-dark)',
                padding: '0.85rem 2.2rem',
                borderRadius: '100px',
                textDecoration: 'none',
                boxShadow: '0 4px 20px rgba(201,162,74,0.3)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 28px rgba(201,162,74,0.4)' }}
              onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 20px rgba(201,162,74,0.3)' }}
            >
              View Full Schedule →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── RSVP CTA ── */}
      <section style={{
        padding: '5rem 1.5rem',
        textAlign: 'center',
        background: 'var(--cream-dark)',
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(201,162,74,0.08) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(122,31,43,0.06) 0%, transparent 50%)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🌺</div>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2rem, 6vw, 3.2rem)',
              color: 'var(--crimson)',
              marginBottom: '1rem',
            }}>
              Will You Join Us?
            </h2>
            <p style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.95rem',
              color: 'var(--text-mid)',
              maxWidth: '440px',
              margin: '0 auto 2rem',
              lineHeight: 1.8,
            }}>
              Your presence is the greatest gift. Please let us know you're coming so we can celebrate together.
            </p>
            <Link
              to="/rsvp"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'system-ui, sans-serif',
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                background: 'linear-gradient(135deg, var(--crimson), var(--crimson-light))',
                color: '#fff',
                padding: '0.95rem 2.5rem',
                borderRadius: '100px',
                textDecoration: 'none',
                boxShadow: '0 6px 24px rgba(122,31,43,0.3)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 32px rgba(122,31,43,0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(122,31,43,0.3)' }}
            >
              <Heart size={15} fill="currentColor" />
              RSVP Karo 🌺
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
