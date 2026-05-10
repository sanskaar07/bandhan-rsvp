import { motion } from 'framer-motion'
import { Clock, MapPin, Shirt } from 'lucide-react'

const events = [
  {
    icon: '🌸',
    name: 'Mehendi & Haldi',
    dateLabel: 'Day One',
    date: 'November 20, 2026',
    time: '10:00 AM',
    venue: "Bride's Residence",
    location: 'Bodhgaya, Bihar',
    dress: 'Yellow & Green · Traditional',
    desc: 'Begin the celebrations with the sacred turmeric ceremony (Haldi) and the artful application of Mehendi. Family and friends gather to sing, dance, and anoint the bride and groom with blessings.',
    color: '#F0C060',
    bg: '#FFF9EC',
  },
  {
    icon: '🥁',
    name: 'Baraat & Milni',
    dateLabel: 'Day Two',
    date: 'November 21, 2026',
    time: '11:00 AM',
    venue: 'Main Wedding Venue',
    location: 'Gaya, Bihar',
    dress: 'Sherwani / Lehenga · Festive',
    desc: "The groom's procession arrives with dhol, music, and jubilation. The two families come together in the Milni ceremony — a beautiful ritual of introduction, garlands, and heartfelt embraces.",
    color: '#E05C28',
    bg: '#FFF3EE',
  },
  {
    icon: '🌺',
    name: 'Vivah Ceremony',
    dateLabel: 'Day Two',
    date: 'November 21, 2026',
    time: '12:00 PM',
    venue: 'The Mandap',
    location: 'Main Venue, Gaya',
    dress: 'Formal Indian · Silk & Embroidery',
    desc: 'The sacred Vivah ceremony takes place under the mandap, as Sanskaar and Ridhima take their seven vows around the holy fire. Witness the most auspicious moment as two souls become one.',
    color: '#C9861A',
    bg: '#FFF8EC',
  },
  {
    icon: '🍽',
    name: 'Reception & Dinner',
    dateLabel: 'Day Two',
    date: 'November 21, 2026',
    time: '7:00 PM',
    venue: 'Banquet Hall',
    location: 'Main Venue, Gaya',
    dress: 'Cocktail / Semi-formal',
    desc: "The celebrations continue into the evening with a grand reception. Enjoy a lavish dinner, music, dancing, and create memories that will last a lifetime. The newlyweds await your blessings and celebrations.",
    color: '#C9A24A',
    bg: '#FFFAEC',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function Wedding() {
  return (
    <motion.div
      key="wedding"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ── HERO BANNER ── */}
      <section style={{
        position: 'relative',
        padding: '6rem 1.5rem 5rem',
        textAlign: 'center',
        background: 'linear-gradient(160deg, #FAF4E6 0%, #F2E8CE 60%, #EDD9B0 100%)',
        overflow: 'hidden',
      }}>
        {/* Background photo strip */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1745573674206-1d4805fcc427?w=1200&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.12,
        }} />

        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: '-80px', right: '-80px',
          width: '320px', height: '320px',
          borderRadius: '50%',
          border: '1px solid rgba(201,162,74,0.2)',
        }} />
        <div style={{
          position: 'absolute', bottom: '-60px', left: '-60px',
          width: '240px', height: '240px',
          borderRadius: '50%',
          border: '1px solid rgba(122,31,43,0.12)',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <span className="gold-badge" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>
              November 20–21 · 2026
            </span>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
              color: 'var(--crimson)',
              fontWeight: 700,
              letterSpacing: '0.04em',
              marginBottom: '1rem',
            }}>
              The Wedding
            </h1>
            <p style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.95rem',
              color: 'var(--text-mid)',
              maxWidth: '480px',
              margin: '0 auto',
              lineHeight: 1.8,
            }}>
              Two days of joy, tradition, and celebration — surrounded by the people we love most. Here is everything you need to know.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── SAVE THE DATE BANNER ── */}
      <div style={{
        background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
        padding: '1rem 1.5rem',
        textAlign: 'center',
      }}>
        <p style={{
          fontFamily: 'system-ui, sans-serif',
          fontSize: '0.78rem',
          fontWeight: 700,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'var(--text-dark)',
        }}>
          🌟 Save the Date · 20–21 November 2026 · Gaya & Bodhgaya, Bihar 🌟
        </p>
      </div>

      {/* ── TIMELINE ── */}
      <section style={{
        padding: '5rem 1.5rem',
        background: 'var(--cream)',
      }}>
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
              color: 'var(--crimson)',
              marginBottom: '0.75rem',
            }}>
              Events Schedule
            </h2>
            <p style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.9rem',
              color: 'var(--text-light)',
              maxWidth: '380px',
              margin: '0 auto',
            }}>
              Every event is a celebration — come for one, stay for all.
            </p>
          </motion.div>

          {/* Timeline */}
          <div style={{ position: 'relative' }}>
            {/* Vertical line (desktop) */}
            <div style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: '2px',
              background: 'linear-gradient(to bottom, transparent, var(--gold), var(--gold), transparent)',
              transform: 'translateX(-50%)',
            }}
              className="timeline-line"
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
              {events.map((ev, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                  variants={fadeUp}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 64px 1fr',
                    alignItems: 'center',
                    gap: '0',
                  }}
                  className="timeline-row"
                >
                  {/* Left content (even: content, odd: empty) */}
                  <div style={{ padding: '0 2.5rem', textAlign: i % 2 === 0 ? 'right' : 'left' }}
                    className={`timeline-left ${i % 2 !== 0 ? 'timeline-left-empty' : ''}`}
                  >
                    {i % 2 === 0 ? <EventCard ev={ev} align="right" /> : null}
                  </div>

                  {/* Center dot */}
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.4rem',
                    zIndex: 2,
                  }}>
                    <div style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${ev.color}22, ${ev.color}44)`,
                      border: `2px solid ${ev.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.4rem',
                      boxShadow: `0 0 0 6px ${ev.color}18`,
                      flexShrink: 0,
                    }}>
                      {ev.icon}
                    </div>
                    <span style={{
                      fontFamily: 'system-ui, sans-serif',
                      fontSize: '0.55rem',
                      fontWeight: 700,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: ev.color,
                      whiteSpace: 'nowrap',
                    }}>
                      {ev.dateLabel}
                    </span>
                  </div>

                  {/* Right content (even: empty, odd: content) */}
                  <div style={{ padding: '0 2.5rem', textAlign: i % 2 !== 0 ? 'left' : 'right' }}
                    className={`timeline-right ${i % 2 === 0 ? 'timeline-right-empty' : ''}`}
                  >
                    {i % 2 !== 0 ? <EventCard ev={ev} align="left" /> : null}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VENUE / MAP SECTION ── */}
      <section style={{
        padding: '5rem 1.5rem',
        background: 'var(--cream-dark)',
      }}>
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            style={{ textAlign: 'center', marginBottom: '3rem' }}
          >
            <span className="gold-badge" style={{ marginBottom: '1rem', display: 'inline-block' }}>Venue</span>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
              color: 'var(--crimson)',
              marginBottom: '0.75rem',
            }}>
              Getting Here
            </h2>
            <p style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.9rem',
              color: 'var(--text-mid)',
              maxWidth: '440px',
              margin: '0 auto',
            }}>
              Both celebrations are held in Gaya and Bodhgaya — the sacred heartland of Bihar.
            </p>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}>
            {[
              {
                icon: '🪔',
                title: 'Mehendi Venue',
                address: "Bride's Family Residence\nBodhgaya, Bihar — 824231",
                note: "Day 1 · November 20, 2026",
              },
              {
                icon: '🏛',
                title: 'Main Wedding Venue',
                address: "TBA — Main Wedding Hall\nGaya, Bihar — 823001",
                note: 'Day 2 · November 21, 2026',
              },
              {
                icon: '✈️',
                title: 'How to Reach',
                address: 'Nearest Airport: Gaya International Airport (GAY)\nNearest Railway: Gaya Junction',
                note: 'Well connected from Delhi, Mumbai & Kolkata',
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
                style={{
                  background: '#fff',
                  borderRadius: '16px',
                  padding: '2rem 1.75rem',
                  border: '1px solid rgba(201,162,74,0.18)',
                  boxShadow: '0 4px 20px rgba(44,26,14,0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                }}
              >
                <div style={{ fontSize: '2rem' }}>{card.icon}</div>
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '1.4rem',
                  color: 'var(--crimson)',
                  fontWeight: 600,
                }}>
                  {card.title}
                </h3>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                  <MapPin size={14} style={{ color: 'var(--gold)', marginTop: '3px', flexShrink: 0 }} />
                  <p style={{
                    fontFamily: 'system-ui, sans-serif',
                    fontSize: '0.85rem',
                    color: 'var(--text-mid)',
                    lineHeight: 1.7,
                    whiteSpace: 'pre-line',
                  }}>
                    {card.address}
                  </p>
                </div>
                <p style={{
                  fontFamily: 'system-ui, sans-serif',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  color: 'var(--gold)',
                  textTransform: 'uppercase',
                }}>
                  {card.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 700px) {
          .timeline-line { display: none; }
          .timeline-row {
            grid-template-columns: 48px 1fr !important;
            gap: 1rem !important;
          }
          .timeline-left, .timeline-right {
            padding: 0 !important;
            text-align: left !important;
          }
          .timeline-left-empty,
          .timeline-right-empty {
            display: none !important;
          }
          .timeline-row > div:first-child {
            order: 2;
          }
          .timeline-row > div:nth-child(2) {
            order: 1;
          }
          .timeline-row > div:nth-child(3) {
            order: 3;
          }
        }
      `}</style>
    </motion.div>
  )
}

function EventCard({ ev, align }) {
  return (
    <div style={{
      background: ev.bg,
      borderRadius: '16px',
      padding: '1.75rem',
      border: `1px solid ${ev.color}30`,
      boxShadow: `0 4px 24px ${ev.color}15`,
      textAlign: align,
      display: 'inline-block',
      width: '100%',
      maxWidth: '420px',
      marginLeft: align === 'left' ? 0 : 'auto',
    }}>
      {/* Time badge */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        background: `${ev.color}20`,
        border: `1px solid ${ev.color}40`,
        borderRadius: '100px',
        padding: '0.25rem 0.75rem',
        marginBottom: '0.9rem',
      }}>
        <Clock size={11} style={{ color: ev.color }} />
        <span style={{
          fontFamily: 'system-ui, sans-serif',
          fontSize: '0.65rem',
          fontWeight: 700,
          letterSpacing: '0.1em',
          color: ev.color,
          textTransform: 'uppercase',
        }}>
          {ev.time}
        </span>
      </div>

      <h3 style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: '1.5rem',
        color: 'var(--text-dark)',
        fontWeight: 700,
        marginBottom: '0.5rem',
      }}>
        {ev.name}
      </h3>

      <p style={{
        fontFamily: 'system-ui, sans-serif',
        fontSize: '0.82rem',
        color: 'var(--text-mid)',
        lineHeight: 1.75,
        marginBottom: '1rem',
      }}>
        {ev.desc}
      </p>

      <div style={{
        borderTop: `1px solid ${ev.color}25`,
        paddingTop: '0.85rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.4rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: align === 'right' ? 'flex-end' : 'flex-start' }}>
          <MapPin size={12} style={{ color: ev.color, flexShrink: 0 }} />
          <span style={{
            fontFamily: 'system-ui, sans-serif',
            fontSize: '0.78rem',
            color: 'var(--text-mid)',
            fontWeight: 500,
          }}>
            {ev.venue} · {ev.location}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: align === 'right' ? 'flex-end' : 'flex-start' }}>
          <Shirt size={12} style={{ color: ev.color, flexShrink: 0 }} />
          <span style={{
            fontFamily: 'system-ui, sans-serif',
            fontSize: '0.75rem',
            color: 'var(--text-light)',
            fontStyle: 'italic',
          }}>
            {ev.dress}
          </span>
        </div>
      </div>
    </div>
  )
}
