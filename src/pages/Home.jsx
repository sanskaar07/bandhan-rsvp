import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CalendarDays, MapPin, Heart, ChevronDown, ChevronUp } from 'lucide-react'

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
        padding: 'clamp(0.55rem, 2.5vw, 1.1rem) clamp(0.5rem, 3.5vw, 1.4rem)',
        minWidth: 'clamp(58px, 17vw, 80px)',
        backdropFilter: 'blur(8px)',
        flex: '1 1 0',
      }}
    >
      <span style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: 'clamp(1.5rem, 6vw, 2.6rem)',
        fontWeight: 700,
        color: '#fff',
        lineHeight: 1,
        textShadow: '0 2px 12px rgba(0,0,0,0.3)',
      }}>
        {String(value).padStart(2, '0')}
      </span>
      <span style={{
        fontFamily: 'system-ui, sans-serif',
        fontSize: 'clamp(0.5rem, 1.5vw, 0.6rem)',
        fontWeight: 600,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.75)',
        marginTop: '0.35rem',
      }}>
        {label}
      </span>
    </motion.div>
  )
}

const storyBeats = [
  {
    emoji: '💬',
    tag: 'Chapter One',
    title: 'One Tiny "Hey"',
    quote: '"What\'s your favourite food?" "Why are you awake at 2 AM?"',
    text: 'It began with the most ordinary message — a simple "hey." What followed was nothing serious… or so we thought. Random chats, classic icebreaker questions, the kind of conversations you don\'t think twice about.',
  },
  {
    emoji: '📱',
    tag: 'Chapter Two',
    title: 'Endless Notifications',
    quote: '"Good morning" — every single day.',
    text: 'Those small talks quietly became longer talks. One message turned into endless notifications. Good morning texts became routine, and suddenly we were smiling at our phones for absolutely no reason — and we knew exactly why.',
  },
  {
    emoji: '🫣',
    tag: 'Chapter Three',
    title: 'The First Meeting',
    quote: '"Okay act normal. Act normal. You\'re not nervous. You\'re fine."',
    text: 'Meeting in person for the first time — there were nerves, overthought outfits, and a valiant attempt at acting casual. But the second we started talking, everything just clicked. No awkward silence. No forced conversations. Just comfort, laughter, and that strange feeling of — wait, this feels way too easy.',
  },
  {
    emoji: '❤️',
    tag: 'Chapter Four',
    title: 'The Realization',
    quote: '"Text me when you reach home."',
    text: 'Somewhere between the teasing, the random late-night calls, and the "text me when you reach" messages, we realized we had fallen for each other. Not in a dramatic movie way — slowly, naturally, and in the most unexpected way possible. All because of one simple "hey."',
  },
]

const events = [
  { icon: '🌸', name: 'Mehendi & Haldi', date: 'Nov 20, 2026', time: '10:00 AM', venue: "Bride's Residence" },
  { icon: '🥁', name: 'Baraat & Milni', date: 'Nov 21, 2026', time: '11:00 AM', venue: 'Main Venue, Gaya' },
  { icon: '🌺', name: 'Vivah Ceremony', date: 'Nov 21, 2026', time: '12:00 PM', venue: 'The Mandap' },
  { icon: '🍽', name: 'Reception & Dinner', date: 'Nov 21, 2026', time: '7:00 PM', venue: 'Banquet Hall' },
]

const faqs = [
  {
    q: 'Dress code kya hai?',
    a: 'Mehendi ke liye yellow/green rang, Baraat ke liye festive traditional, Vivah ke liye silk aur formal Indian, aur Reception ke liye cocktail ya semi-formal. Ek hi cheez avoid karein — white. Baaki sab chalta hai, jitna rangeen utna better! 🎨',
  },
  {
    q: 'Kya main bacche la sakta/sakti hoon?',
    a: 'Bilkul! Bacche toh shaadi ki jaan hote hain. Bas unhe dance floor pe sabse zyada jagah nahi deni — woh already champion hote hain. 💃🕺',
  },
  {
    q: 'Parking ki kya situation hai?',
    a: 'Venue pe parking available hai. Exact details venue confirm hote hi share ki jaayengi. Out-of-station se aa rahe hain toh pehle se inform karo — kuch arrangements ho sakti hain. 🚗',
  },
  {
    q: 'Gift lana zaroori hai kya?',
    a: 'Aapka aana, aapki dua, aur aapki khushi — yahi sabse bada tohfa hai. But agar UPI se thoda aur ashirwad dena ho, hum hargiz mana nahi karenge. 😇 (UPI details RSVP confirm hone ke baad milenge!)',
  },
  {
    q: 'Agar ek event attend nahi kar saka toh?',
    a: 'Koi baat nahi! RSVP form mein sirf woh events select karo jo attend kar sako. Hum khush honge jo bhi waqt aap hamare saath bitaoge. ❤️',
  },
  {
    q: 'Gaya kaise pahunchen?',
    a: 'Gaya International Airport (GAY) aur Gaya Junction Railway Station dono well-connected hain — Delhi, Mumbai, aur Kolkata se direct flights/trains milti hain. Venue se airport lagbhag 15-20 min ki doori par hai.',
  },
  {
    q: 'Accommodation kahan milega?',
    a: 'Gaya aur Bodhgaya mein kaafi hotels hain. Out-of-town mehmanon ke liye recommendations alag se share ki jaayengi. Pehle se book kar lena kyunki November mein tourist season bhi hota hai! 🏨',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
}

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={fadeUp}
      style={{
        background: '#fff',
        borderRadius: '14px',
        border: '1px solid rgba(201,162,74,0.2)',
        overflow: 'hidden',
        boxShadow: '0 2px 12px rgba(44,26,14,0.04)',
      }}
    >
      <button
        onClick={() => setOpen(v => !v)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          padding: '1.1rem 1.5rem',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span style={{
          fontFamily: 'system-ui, sans-serif',
          fontSize: '0.9rem',
          fontWeight: 700,
          color: 'var(--text-dark)',
          lineHeight: 1.4,
        }}>
          {faq.q}
        </span>
        <span style={{ color: 'var(--gold)', flexShrink: 0 }}>
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.86rem',
              color: 'var(--text-mid)',
              lineHeight: 1.8,
              padding: '0 1.5rem 1.2rem',
            }}>
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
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
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1572798089532-487718bc9d26?w=1400&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          filter: 'brightness(0.55)',
          transform: 'scale(1.04)',
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(44,26,14,0.45) 0%, rgba(44,26,14,0.3) 50%, rgba(44,26,14,0.75) 100%)',
        }} />
        <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', fontSize: '2rem', opacity: 0.5 }}>🌸</div>
        <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontSize: '2rem', opacity: 0.5 }}>🌸</div>
        <div style={{ position: 'absolute', bottom: '3rem', left: '1.5rem', fontSize: '1.5rem', opacity: 0.4 }}>🌺</div>
        <div style={{ position: 'absolute', bottom: '3rem', right: '1.5rem', fontSize: '1.5rem', opacity: 0.4 }}>🌺</div>

        <div style={{ position: 'relative', zIndex: 2, padding: '0 1rem' }}>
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

          <motion.h1
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(3.5rem, 14vw, 8rem)',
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

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(1rem, 3.5vw, 1.6rem)',
              fontStyle: 'italic',
              color: 'rgba(255,255,255,0.88)',
              letterSpacing: '0.06em',
              marginBottom: '1rem',
              fontWeight: 400,
            }}
          >
            Sanskaar & Ridhima
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.5rem',
              color: 'var(--gold-light)',
              fontSize: 'clamp(0.65rem, 2vw, 0.85rem)',
              fontFamily: 'system-ui, sans-serif',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              marginBottom: '2.5rem',
            }}
          >
            <CalendarDays size={13} />
            21 · 11 · 2026
            <span style={{ opacity: 0.5 }}>·</span>
            <MapPin size={13} />
            Gaya, Bihar
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            style={{
              display: 'flex',
              gap: 'clamp(0.3rem, 1.5vw, 0.6rem)',
              justifyContent: 'center',
              flexWrap: 'nowrap',
              width: '100%',
              maxWidth: '420px',
              margin: '0 auto',
            }}
          >
            <CountdownBox value={days} label="Days" />
            <CountdownBox value={hours} label="Hours" />
            <CountdownBox value={minutes} label="Mins" />
            <CountdownBox value={seconds} label="Secs" />
          </motion.div>
        </div>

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
      <section style={{ background: 'var(--cream)', padding: 'clamp(3rem, 8vw, 5rem) clamp(1rem, 4vw, 1.5rem)', overflow: 'hidden' }}>
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            style={{ textAlign: 'center', marginBottom: '1rem' }}
          >
            <span className="gold-badge">Our Story</span>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2.2rem, 6vw, 3.8rem)',
              color: 'var(--text-dark)',
              marginTop: '1rem',
              marginBottom: '0.75rem',
              fontWeight: 700,
            }}>
              All Because of One{' '}
              <span style={{
                fontStyle: 'italic',
                background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>"Hey"</span>
            </h2>
            <p style={{
              maxWidth: '500px',
              margin: '0 auto 3rem',
              color: 'var(--text-light)',
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.95rem',
              lineHeight: 1.9,
            }}>
              We never imagined that one tiny message would turn into this.
            </p>
          </motion.div>

          {/* Timeline */}
          <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
            {/* Center line — desktop only */}
            <div className="story-timeline-line" />

            {storyBeats.map((beat, i) => {
              const isRight = i % 2 === 1
              return (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                  variants={fadeUp}
                  className="story-beat-row"
                  style={{ '--beat-side': isRight ? '1' : '-1' }}
                >
                  {/* Card */}
                  <div
                    className={`story-beat-card ${isRight ? 'story-beat-right' : 'story-beat-left'}`}
                    style={{
                      background: '#fff',
                      borderRadius: '20px',
                      padding: '2rem 2rem 1.75rem',
                      border: '1px solid rgba(201,162,74,0.2)',
                      boxShadow: '0 6px 32px rgba(44,26,14,0.07)',
                      position: 'relative',
                    }}
                  >
                    <div style={{
                      position: 'absolute',
                      top: 0, left: 0, right: 0,
                      height: '3px',
                      borderRadius: '20px 20px 0 0',
                      background: 'linear-gradient(90deg, var(--gold), var(--gold-light))',
                    }} />

                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      background: 'rgba(201,162,74,0.1)',
                      border: '1px solid rgba(201,162,74,0.3)',
                      borderRadius: '100px',
                      padding: '0.25rem 0.85rem',
                      marginBottom: '1rem',
                    }}>
                      <span style={{ fontSize: '0.95rem' }}>{beat.emoji}</span>
                      <span style={{
                        fontFamily: 'system-ui, sans-serif',
                        fontSize: '0.6rem',
                        fontWeight: 700,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'var(--gold)',
                      }}>{beat.tag}</span>
                    </div>

                    <h3 style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 'clamp(1.4rem, 4vw, 1.85rem)',
                      color: 'var(--text-dark)',
                      fontWeight: 700,
                      marginBottom: '0.75rem',
                      lineHeight: 1.2,
                    }}>
                      {beat.title}
                    </h3>

                    <blockquote style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: '1.05rem',
                      fontStyle: 'italic',
                      color: 'var(--gold)',
                      margin: '0 0 1rem',
                      paddingLeft: '1rem',
                      borderLeft: '2px solid rgba(201,162,74,0.4)',
                      lineHeight: 1.5,
                    }}>
                      {beat.quote}
                    </blockquote>

                    <p style={{
                      fontFamily: 'system-ui, sans-serif',
                      fontSize: '0.87rem',
                      color: 'var(--text-mid)',
                      lineHeight: 1.9,
                      margin: 0,
                    }}>
                      {beat.text}
                    </p>
                  </div>

                  {/* Centre dot */}
                  <div className="story-beat-dot">
                    <span style={{ fontSize: '1.2rem' }}>{beat.emoji}</span>
                  </div>
                </motion.div>
              )
            })}

            {/* End heart */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: 'spring' }}
              style={{ textAlign: 'center', paddingTop: '1rem' }}
            >
              <div style={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
              }}>
                <div style={{
                  width: '2px',
                  height: '40px',
                  background: 'linear-gradient(to bottom, rgba(201,162,74,0.4), rgba(201,162,74,0))',
                  margin: '0 auto',
                }} />
                <span style={{ fontSize: '2.5rem' }}>💍</span>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '1.1rem',
                  fontStyle: 'italic',
                  color: 'var(--text-mid)',
                  marginTop: '0.25rem',
                }}>
                  And now, forever begins.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        <style>{`
          .story-timeline-line {
            display: none;
          }
          .story-beat-row {
            display: flex;
            align-items: center;
            gap: 0;
            margin-bottom: 2rem;
            position: relative;
          }
          .story-beat-card {
            width: 100%;
          }
          .story-beat-dot {
            display: none;
          }

          @media (min-width: 680px) {
            .story-timeline-line {
              display: block;
              position: absolute;
              left: 50%;
              top: 0;
              bottom: 0;
              width: 2px;
              background: linear-gradient(to bottom, rgba(201,162,74,0.12), rgba(201,162,74,0.4) 20%, rgba(201,162,74,0.4) 80%, rgba(201,162,74,0));
              transform: translateX(-50%);
            }
            .story-beat-row {
              display: grid;
              grid-template-columns: 1fr 56px 1fr;
              gap: 0;
              align-items: center;
              margin-bottom: 2.5rem;
            }
            .story-beat-left {
              grid-column: 1;
              text-align: right;
            }
            .story-beat-left blockquote {
              padding-left: 0 !important;
              padding-right: 1rem;
              border-left: none !important;
              border-right: 2px solid rgba(201,162,74,0.4);
              text-align: right;
            }
            .story-beat-right {
              grid-column: 3;
              text-align: left;
            }
            .story-beat-dot {
              display: flex;
              align-items: center;
              justify-content: center;
              grid-column: 2;
              width: 56px;
              height: 56px;
              background: var(--cream);
              border: 2px solid rgba(201,162,74,0.5);
              border-radius: 50%;
              box-shadow: 0 0 0 4px var(--cream);
              z-index: 2;
              flex-shrink: 0;
            }
          }
        `}</style>
      </section>

      {/* ── EVENTS PREVIEW ── */}
      <section style={{
        padding: 'clamp(3rem, 8vw, 5rem) 1.5rem',
        background: 'linear-gradient(135deg, #FFFBF0 0%, #F5E6C0 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '-60px', right: '-60px',
          width: '240px', height: '240px',
          borderRadius: '50%',
          border: '1px solid rgba(201,162,74,0.2)',
        }} />
        <div style={{
          position: 'absolute', bottom: '-80px', left: '-40px',
          width: '300px', height: '300px',
          borderRadius: '50%',
          border: '1px solid rgba(201,162,74,0.15)',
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
              background: 'rgba(201,162,74,0.15)',
              border: '1px solid rgba(201,162,74,0.4)',
              color: 'var(--crimson)',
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
              color: 'var(--crimson)',
              marginBottom: '0.75rem',
            }}>
              The Wedding Events
            </h2>
            <p style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.9rem',
              color: 'var(--text-mid)',
              maxWidth: '420px',
              margin: '0 auto',
              lineHeight: 1.8,
            }}>
              Four celebrations across two joyful days. We'd love you to be part of every moment.
            </p>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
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
                  background: '#fff',
                  border: '1px solid rgba(201,162,74,0.25)',
                  borderRadius: '14px',
                  padding: '1.75rem 1.5rem',
                  textAlign: 'center',
                  boxShadow: '0 4px 20px rgba(44,26,14,0.06)',
                  transition: 'transform 0.25s, box-shadow 0.25s',
                }}
                whileHover={{ y: -4, boxShadow: '0 10px 32px rgba(44,26,14,0.1)' }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{ev.icon}</div>
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '1.25rem',
                  color: 'var(--text-dark)',
                  fontWeight: 600,
                  marginBottom: '0.5rem',
                }}>
                  {ev.name}
                </h3>
                <p style={{
                  fontFamily: 'system-ui, sans-serif',
                  fontSize: '0.75rem',
                  color: 'var(--gold)',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  marginBottom: '0.3rem',
                }}>
                  {ev.date} · {ev.time}
                </p>
                <p style={{
                  fontFamily: 'system-ui, sans-serif',
                  fontSize: '0.78rem',
                  color: 'var(--text-light)',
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
              onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 28px rgba(201,162,74,0.45)' }}
              onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 20px rgba(201,162,74,0.3)' }}
            >
              View Full Schedule →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── RSVP CTA ── */}
      <section style={{
        padding: 'clamp(3rem, 8vw, 5rem) 1.5rem',
        textAlign: 'center',
        background: 'var(--cream)',
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(201,162,74,0.08) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(201,162,74,0.06) 0%, transparent 50%)',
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
                background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                color: 'var(--text-dark)',
                padding: '0.95rem 2.5rem',
                borderRadius: '100px',
                textDecoration: 'none',
                boxShadow: '0 6px 24px rgba(201,162,74,0.35)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 32px rgba(201,162,74,0.5)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(201,162,74,0.35)' }}
            >
              <Heart size={15} fill="currentColor" />
              RSVP Karo 🌺
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{
        padding: 'clamp(3rem, 8vw, 5rem) 1.5rem',
        background: 'linear-gradient(135deg, #FFFBF0 0%, #F5E6C0 100%)',
      }}>
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            style={{ textAlign: 'center', marginBottom: '3rem' }}
          >
            <span className="gold-badge" style={{ marginBottom: '1rem', display: 'inline-block' }}>FAQ</span>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2rem, 5.5vw, 3rem)',
              color: 'var(--crimson)',
              marginBottom: '0.75rem',
            }}>
              Sab Sawaalon Ka Jawab
            </h2>
            <p style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.9rem',
              color: 'var(--text-mid)',
              maxWidth: '420px',
              margin: '0 auto',
              lineHeight: 1.8,
            }}>
              Koi sawaal ho toh pehle yahan dekho — shayad jawab already ho. 😄
            </p>
          </motion.div>

          <div style={{
            maxWidth: '720px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
          }}>
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            style={{
              textAlign: 'center',
              marginTop: '3rem',
              padding: '1.5rem',
              background: '#fff',
              borderRadius: '16px',
              border: '1px solid rgba(201,162,74,0.2)',
              maxWidth: '480px',
              margin: '2.5rem auto 0',
              boxShadow: '0 4px 20px rgba(44,26,14,0.05)',
            }}
          >
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>💬</div>
            <p style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.88rem',
              color: 'var(--text-mid)',
              lineHeight: 1.7,
            }}>
              Aur koi sawaal ho? Seedha call ya WhatsApp karo —<br />
              <strong style={{ color: 'var(--crimson)' }}>hum always available hain</strong> (shaadi ki tayaari mein bhi 😅)
            </p>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
