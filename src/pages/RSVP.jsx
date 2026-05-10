import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Phone, Minus, Plus, CheckCircle, AlertCircle, Loader, Copy, Check } from 'lucide-react'
import { submitRSVP } from '../lib/rsvp'

const EVENTS = [
  { id: 'mehendi', label: 'Mehendi & Haldi', icon: '🌸', date: 'Nov 20 · 10 AM' },
  { id: 'baraat', label: 'Baraat & Milni', icon: '🥁', date: 'Nov 21 · 11 AM' },
  { id: 'ceremony', label: 'Vivah Ceremony', icon: '🌺', date: 'Nov 21 · 12 PM' },
  { id: 'reception', label: 'Reception & Dinner', icon: '🍽', date: 'Nov 21 · 7 PM' },
]

const DIETARY = [
  { id: 'veg', label: 'Vegetarian', icon: '🥦' },
  { id: 'jain', label: 'Jain', icon: '🌿' },
  { id: 'none', label: 'No Preference', icon: '🍽' },
]

const UPI_ID = 'sanskaarsinghh@ybl'

function Confetti({ active }) {
  const canvasRef = useRef(null)
  const particles = useRef([])
  const raf = useRef(null)

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const colors = ['#C9A24A', '#DEB96A', '#F0DFA0', '#FAF4E6', '#FFD700', '#F5C842', '#fff']
    particles.current = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 100,
      r: 4 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: 2.5 + Math.random() * 3.5,
      drift: (Math.random() - 0.5) * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.2,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.current.forEach(p => {
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        if (p.shape === 'rect') {
          ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r)
        } else {
          ctx.beginPath()
          ctx.arc(0, 0, p.r, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
        p.y += p.speed
        p.x += p.drift
        p.rot += p.rotSpeed
      })
      particles.current = particles.current.filter(p => p.y < canvas.height + 20)
      if (particles.current.length > 0) {
        raf.current = requestAnimationFrame(draw)
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
      }
    }
    draw()
    return () => cancelAnimationFrame(raf.current)
  }, [active])

  if (!active) return null
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        pointerEvents: 'none',
        zIndex: 9999,
        width: '100vw',
        height: '100vh',
      }}
    />
  )
}

function UPISection() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(UPI_ID).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      style={{
        background: 'linear-gradient(135deg, #FFFBF0, #F5E6C0)',
        borderRadius: '16px',
        padding: '1.75rem',
        margin: '1.5rem 0',
        border: '1px solid rgba(201,162,74,0.35)',
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: '2rem', marginBottom: '0.6rem' }}>💸</div>
      <h3 style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: '1.4rem',
        color: 'var(--crimson)',
        fontWeight: 700,
        marginBottom: '0.5rem',
      }}>
        Aashirwad Digital Bhejo 😏
      </h3>
      <p style={{
        fontFamily: 'system-ui, sans-serif',
        fontSize: '0.82rem',
        color: 'var(--text-mid)',
        lineHeight: 1.75,
        marginBottom: '1.2rem',
        maxWidth: '360px',
        margin: '0 auto 1.2rem',
      }}>
        Aapka aana hi sabse bada tohfa hai — seriously. But since bade log kehte hain{' '}
        <em>"shagun zaroor dena"</em>, hum bhi ek chota sa suggestion dena chahte hain... 🙈
        <br />Gift lao ya mat lao, par UPI toh hamesha kaam aata hai. 💛
      </p>

      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.75rem',
        background: '#fff',
        borderRadius: '12px',
        padding: '0.75rem 1.25rem',
        border: '1px solid rgba(201,162,74,0.3)',
        boxShadow: '0 2px 12px rgba(44,26,14,0.06)',
      }}>
        <div>
          <p style={{
            fontFamily: 'system-ui, sans-serif',
            fontSize: '0.6rem',
            fontWeight: 700,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '0.2rem',
          }}>
            UPI ID
          </p>
          <p style={{
            fontFamily: 'system-ui, sans-serif',
            fontSize: '1rem',
            fontWeight: 700,
            color: 'var(--text-dark)',
            letterSpacing: '0.02em',
          }}>
            {UPI_ID}
          </p>
        </div>
        <button
          onClick={handleCopy}
          style={{
            background: copied ? 'rgba(201,162,74,0.15)' : 'rgba(201,162,74,0.1)',
            border: '1px solid rgba(201,162,74,0.3)',
            borderRadius: '8px',
            padding: '0.4rem 0.7rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            color: 'var(--gold)',
            fontFamily: 'system-ui, sans-serif',
            fontSize: '0.72rem',
            fontWeight: 600,
            transition: 'all 0.2s',
          }}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      <p style={{
        fontFamily: 'system-ui, sans-serif',
        fontSize: '0.72rem',
        color: 'var(--text-light)',
        fontStyle: 'italic',
        marginTop: '0.9rem',
      }}>
        PS: Yeh optional hai... mostly. 😄 Aapka pyaar hi kaafi hai. ❤️
      </p>
    </motion.div>
  )
}

const inputStyle = {
  width: '100%',
  padding: '0.85rem 1rem 0.85rem 2.75rem',
  fontFamily: 'system-ui, sans-serif',
  fontSize: '0.9rem',
  border: '1.5px solid rgba(201,162,74,0.3)',
  borderRadius: '10px',
  background: '#fff',
  color: 'var(--text-dark)',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  boxSizing: 'border-box',
}

const labelStyle = {
  fontFamily: 'system-ui, sans-serif',
  fontSize: '0.75rem',
  fontWeight: 700,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--text-mid)',
  display: 'block',
  marginBottom: '0.5rem',
}

export default function RSVP() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    side: '',
    events: [],
    count: 1,
    dietary: 'none',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [showConfetti, setShowConfetti] = useState(false)

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    setErrors(e => ({ ...e, [key]: '' }))
  }

  const toggleEvent = (id) => {
    setForm(f => ({
      ...f,
      events: f.events.includes(id)
        ? f.events.filter(e => e !== id)
        : [...f.events, id],
    }))
    setErrors(e => ({ ...e, events: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your full name'
    if (!form.phone.trim() || !/^[0-9+\s-]{8,15}$/.test(form.phone.trim())) e.phone = 'Please enter a valid phone number'
    if (!form.side) e.side = 'Please select your side'
    if (form.events.length === 0) e.events = 'Please select at least one event'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setStatus('loading')
    try {
      await submitRSVP(form)
      setStatus('success')
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 4500)
    } catch (err) {
      setStatus('error')
      setErrorMsg(err?.message || 'Something went wrong. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <>
        <Confetti active={showConfetti} />
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            minHeight: 'calc(100vh - 72px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '3rem 1.5rem',
            background: 'radial-gradient(circle at 50% 30%, rgba(201,162,74,0.1) 0%, transparent 60%), var(--cream)',
          }}
        >
          <div style={{
            maxWidth: '560px',
            width: '100%',
            textAlign: 'center',
            background: '#fff',
            borderRadius: '24px',
            padding: 'clamp(2rem, 5vw, 3.5rem)',
            boxShadow: '0 20px 60px rgba(44,26,14,0.1)',
            border: '1px solid rgba(201,162,74,0.2)',
          }}>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ fontSize: '4rem', marginBottom: '1.2rem' }}
            >
              🌺
            </motion.div>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(201,162,74,0.1)',
              border: '1px solid rgba(201,162,74,0.3)',
              borderRadius: '100px',
              padding: '0.4rem 1.1rem',
              marginBottom: '1.5rem',
            }}>
              <CheckCircle size={14} style={{ color: 'var(--gold)' }} />
              <span style={{
                fontFamily: 'system-ui, sans-serif',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--crimson)',
              }}>
                RSVP Confirmed
              </span>
            </div>

            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2rem, 6vw, 2.8rem)',
              color: 'var(--crimson)',
              fontWeight: 700,
              marginBottom: '1rem',
              lineHeight: 1.25,
            }}>
              Shukriya! 🌺
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '1.4rem',
              fontStyle: 'italic',
              color: 'var(--text-mid)',
              marginBottom: '1rem',
              lineHeight: 1.5,
            }}>
              Milte hain 21 November ko!
            </p>
            <p style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.88rem',
              color: 'var(--text-light)',
              lineHeight: 1.8,
              maxWidth: '380px',
              margin: '0 auto 1.5rem',
            }}>
              Your RSVP has been received, <strong style={{ color: 'var(--text-dark)' }}>{form.name}</strong>. We are so excited to celebrate with you. See you in Gaya!
            </p>

            <div style={{
              background: 'var(--cream)',
              borderRadius: '12px',
              padding: '1.2rem',
              marginBottom: '0.5rem',
              border: '1px solid rgba(201,162,74,0.2)',
            }}>
              <p style={{
                fontFamily: 'system-ui, sans-serif',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                marginBottom: '0.6rem',
              }}>
                Events you're attending
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                {EVENTS.filter(ev => form.events.includes(ev.id)).map(ev => (
                  <span key={ev.id} style={{
                    fontFamily: 'system-ui, sans-serif',
                    fontSize: '0.78rem',
                    background: 'rgba(201,162,74,0.12)',
                    color: 'var(--crimson)',
                    border: '1px solid rgba(201,162,74,0.25)',
                    borderRadius: '100px',
                    padding: '0.3rem 0.8rem',
                  }}>
                    {ev.icon} {ev.label}
                  </span>
                ))}
              </div>
            </div>

            {/* UPI / Shagun Section */}
            <UPISection />

            <button
              onClick={() => { setStatus('idle'); setForm({ name: '', phone: '', side: '', events: [], count: 1, dietary: 'none', message: '' }) }}
              style={{
                fontFamily: 'system-ui, sans-serif',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                color: 'var(--text-light)',
                background: 'none',
                border: '1px solid rgba(44,26,14,0.15)',
                borderRadius: '100px',
                padding: '0.6rem 1.5rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                marginTop: '0.5rem',
              }}
            >
              Submit Another RSVP
            </button>
          </div>
        </motion.div>
      </>
    )
  }

  return (
    <motion.div
      key="rsvp"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
      <section style={{
        padding: 'clamp(3rem, 8vw, 5rem) 1.5rem clamp(2rem, 5vw, 4rem)',
        textAlign: 'center',
        background: 'linear-gradient(160deg, #FFFBF0 0%, #F5E6C0 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '-60px', right: '-60px',
          width: '220px', height: '220px',
          borderRadius: '50%',
          border: '1px solid rgba(201,162,74,0.2)',
        }} />
        <div style={{
          position: 'absolute', bottom: '-40px', left: '-40px',
          width: '160px', height: '160px',
          borderRadius: '50%',
          border: '1px solid rgba(201,162,74,0.15)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🌺</div>
            <span className="gold-badge" style={{ marginBottom: '1.2rem', display: 'inline-block' }}>RSVP</span>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2.2rem, 7vw, 4rem)',
              color: 'var(--crimson)',
              fontWeight: 700,
              marginBottom: '1rem',
              lineHeight: 1.15,
            }}>
              You're Invited
            </h1>
            <p style={{
              fontFamily: 'system-ui, sans-serif',
              fontSize: '0.92rem',
              color: 'var(--text-mid)',
              maxWidth: '440px',
              margin: '0 auto',
              lineHeight: 1.8,
            }}>
              Please fill in your details below and let us know you're coming. We can't wait to celebrate with you!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section style={{
        padding: 'clamp(2rem, 5vw, 3rem) 1.5rem clamp(4rem, 8vw, 6rem)',
        background: 'var(--cream)',
      }}>
        <div className="container">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              maxWidth: '600px',
              margin: '0 auto',
              background: '#fff',
              borderRadius: '24px',
              padding: 'clamp(1.75rem, 5vw, 3.5rem)',
              boxShadow: '0 20px 60px rgba(44,26,14,0.09)',
              border: '1px solid rgba(201,162,74,0.18)',
            }}
          >
            <div style={{
              height: '4px',
              background: 'linear-gradient(90deg, var(--gold), var(--gold-light), var(--gold))',
              borderRadius: '4px 4px 0 0',
              margin: 'calc(-1.75rem - 4px) calc(-1.75rem) 2.5rem',
            }}
              className="form-top-bar"
            />

            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2 style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(1.5rem, 4vw, 1.8rem)',
                color: 'var(--crimson)',
                marginBottom: '0.4rem',
              }}>
                Confirm Your Presence
              </h2>
              <p style={{
                fontFamily: 'system-ui, sans-serif',
                fontSize: '0.82rem',
                color: 'var(--text-light)',
              }}>
                S & R Wedding · 21 November 2026 · Gaya, Bihar
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem' }}>

              {/* Name */}
              <div>
                <label style={labelStyle}>Full Name *</label>
                <div style={{ position: 'relative' }}>
                  <User size={15} style={{
                    position: 'absolute', left: '0.9rem', top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--gold)',
                    pointerEvents: 'none',
                  }} />
                  <input
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={e => set('name', e.target.value)}
                    style={{ ...inputStyle, borderColor: errors.name ? '#e53e3e' : 'rgba(201,162,74,0.3)' }}
                    onFocus={e => { e.target.style.borderColor = 'var(--gold)'; e.target.style.boxShadow = '0 0 0 3px rgba(201,162,74,0.12)' }}
                    onBlur={e => { e.target.style.borderColor = errors.name ? '#e53e3e' : 'rgba(201,162,74,0.3)'; e.target.style.boxShadow = 'none' }}
                  />
                </div>
                {errors.name && <p style={{ fontFamily: 'system-ui', fontSize: '0.75rem', color: '#e53e3e', marginTop: '0.35rem' }}>{errors.name}</p>}
              </div>

              {/* Phone */}
              <div>
                <label style={labelStyle}>Phone Number *</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={15} style={{
                    position: 'absolute', left: '0.9rem', top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--gold)',
                    pointerEvents: 'none',
                  }} />
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={e => set('phone', e.target.value)}
                    style={{ ...inputStyle, borderColor: errors.phone ? '#e53e3e' : 'rgba(201,162,74,0.3)' }}
                    onFocus={e => { e.target.style.borderColor = 'var(--gold)'; e.target.style.boxShadow = '0 0 0 3px rgba(201,162,74,0.12)' }}
                    onBlur={e => { e.target.style.borderColor = errors.phone ? '#e53e3e' : 'rgba(201,162,74,0.3)'; e.target.style.boxShadow = 'none' }}
                  />
                </div>
                {errors.phone && <p style={{ fontFamily: 'system-ui', fontSize: '0.75rem', color: '#e53e3e', marginTop: '0.35rem' }}>{errors.phone}</p>}
              </div>

              {/* Side selection */}
              <div>
                <label style={labelStyle}>You are from *</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  {[
                    { id: 'dulha', label: "Dulha's Side", icon: '🤵', sub: "Sanskaar's family" },
                    { id: 'dulhan', label: "Dulhan's Side", icon: '👰', sub: "Ridhima's family" },
                  ].map(opt => (
                    <label
                      key={opt.id}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '1rem',
                        borderRadius: '12px',
                        border: `1.5px solid ${form.side === opt.id ? 'var(--gold)' : 'rgba(201,162,74,0.3)'}`,
                        background: form.side === opt.id ? 'rgba(201,162,74,0.07)' : '#fff',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        boxShadow: form.side === opt.id ? '0 0 0 3px rgba(201,162,74,0.12)' : 'none',
                        textAlign: 'center',
                      }}
                    >
                      <input
                        type="radio"
                        name="side"
                        value={opt.id}
                        checked={form.side === opt.id}
                        onChange={() => set('side', opt.id)}
                        style={{ display: 'none' }}
                      />
                      <span style={{ fontSize: '1.6rem' }}>{opt.icon}</span>
                      <span style={{
                        fontFamily: 'system-ui, sans-serif',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        color: form.side === opt.id ? 'var(--crimson)' : 'var(--text-dark)',
                      }}>
                        {opt.label}
                      </span>
                      <span style={{
                        fontFamily: 'system-ui, sans-serif',
                        fontSize: '0.7rem',
                        color: 'var(--text-light)',
                      }}>
                        {opt.sub}
                      </span>
                    </label>
                  ))}
                </div>
                {errors.side && <p style={{ fontFamily: 'system-ui', fontSize: '0.75rem', color: '#e53e3e', marginTop: '0.35rem' }}>{errors.side}</p>}
              </div>

              {/* Events */}
              <div>
                <label style={labelStyle}>Events You'll Attend *</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                  {EVENTS.map(ev => {
                    const checked = form.events.includes(ev.id)
                    return (
                      <label
                        key={ev.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.7rem',
                          padding: '0.9rem',
                          borderRadius: '10px',
                          border: `1.5px solid ${checked ? 'var(--gold)' : 'rgba(201,162,74,0.25)'}`,
                          background: checked ? 'rgba(201,162,74,0.07)' : '#fff',
                          cursor: 'pointer',
                          transition: 'all 0.18s',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleEvent(ev.id)}
                          style={{ display: 'none' }}
                        />
                        <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{ev.icon}</span>
                        <div>
                          <div style={{
                            fontFamily: 'system-ui, sans-serif',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            color: checked ? 'var(--text-dark)' : 'var(--text-mid)',
                          }}>
                            {ev.label}
                          </div>
                          <div style={{
                            fontFamily: 'system-ui, sans-serif',
                            fontSize: '0.65rem',
                            color: 'var(--text-light)',
                          }}>
                            {ev.date}
                          </div>
                        </div>
                        {checked && (
                          <CheckCircle size={14} style={{ color: 'var(--gold)', marginLeft: 'auto', flexShrink: 0 }} />
                        )}
                      </label>
                    )
                  })}
                </div>
                {errors.events && <p style={{ fontFamily: 'system-ui', fontSize: '0.75rem', color: '#e53e3e', marginTop: '0.35rem' }}>{errors.events}</p>}
              </div>

              {/* Guest count */}
              <div>
                <label style={labelStyle}>Number of Guests (incl. yourself)</label>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.2rem',
                  background: '#fff',
                  border: '1.5px solid rgba(201,162,74,0.3)',
                  borderRadius: '10px',
                  padding: '0.6rem 1rem',
                  width: 'fit-content',
                }}>
                  <button
                    type="button"
                    onClick={() => set('count', Math.max(1, form.count - 1))}
                    style={{
                      width: '32px', height: '32px',
                      borderRadius: '50%',
                      border: '1.5px solid rgba(201,162,74,0.4)',
                      background: 'rgba(201,162,74,0.08)',
                      cursor: form.count === 1 ? 'not-allowed' : 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: form.count === 1 ? '#ccc' : 'var(--gold)',
                      opacity: form.count === 1 ? 0.5 : 1,
                      transition: 'all 0.15s',
                    }}
                  >
                    <Minus size={14} />
                  </button>
                  <span style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: '1.6rem',
                    fontWeight: 700,
                    color: 'var(--crimson)',
                    minWidth: '2rem',
                    textAlign: 'center',
                  }}>
                    {form.count}
                  </span>
                  <button
                    type="button"
                    onClick={() => set('count', Math.min(10, form.count + 1))}
                    style={{
                      width: '32px', height: '32px',
                      borderRadius: '50%',
                      border: '1.5px solid rgba(201,162,74,0.4)',
                      background: 'rgba(201,162,74,0.08)',
                      cursor: form.count === 10 ? 'not-allowed' : 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: form.count === 10 ? '#ccc' : 'var(--gold)',
                      opacity: form.count === 10 ? 0.5 : 1,
                      transition: 'all 0.15s',
                    }}
                  >
                    <Plus size={14} />
                  </button>
                  <span style={{
                    fontFamily: 'system-ui, sans-serif',
                    fontSize: '0.78rem',
                    color: 'var(--text-light)',
                  }}>
                    {form.count === 1 ? 'just me' : `${form.count} people`}
                  </span>
                </div>
              </div>

              {/* Dietary */}
              <div>
                <label style={labelStyle}>Dietary Preference</label>
                <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                  {DIETARY.map(opt => (
                    <label
                      key={opt.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.6rem 1rem',
                        borderRadius: '100px',
                        border: `1.5px solid ${form.dietary === opt.id ? 'var(--gold)' : 'rgba(201,162,74,0.3)'}`,
                        background: form.dietary === opt.id ? 'rgba(201,162,74,0.08)' : '#fff',
                        cursor: 'pointer',
                        transition: 'all 0.18s',
                      }}
                    >
                      <input
                        type="radio"
                        name="dietary"
                        value={opt.id}
                        checked={form.dietary === opt.id}
                        onChange={() => set('dietary', opt.id)}
                        style={{ display: 'none' }}
                      />
                      <span>{opt.icon}</span>
                      <span style={{
                        fontFamily: 'system-ui, sans-serif',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: form.dietary === opt.id ? 'var(--crimson)' : 'var(--text-mid)',
                      }}>
                        {opt.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label style={labelStyle}>Message to the Couple <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(optional)</span></label>
                <textarea
                  placeholder="Share your blessings, excitement, or a special note..."
                  value={form.message}
                  onChange={e => set('message', e.target.value)}
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    fontFamily: 'system-ui, sans-serif',
                    fontSize: '0.88rem',
                    border: '1.5px solid rgba(201,162,74,0.3)',
                    borderRadius: '10px',
                    background: '#fff',
                    color: 'var(--text-dark)',
                    outline: 'none',
                    resize: 'vertical',
                    lineHeight: 1.7,
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                  }}
                  onFocus={e => { e.target.style.borderColor = 'var(--gold)'; e.target.style.boxShadow = '0 0 0 3px rgba(201,162,74,0.12)' }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(201,162,74,0.3)'; e.target.style.boxShadow = 'none' }}
                />
              </div>

              {/* Error */}
              <AnimatePresence>
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.6rem',
                      padding: '0.9rem 1rem',
                      background: '#fff5f5',
                      border: '1px solid #fed7d7',
                      borderRadius: '10px',
                      color: '#c53030',
                    }}
                  >
                    <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <p style={{ fontFamily: 'system-ui', fontSize: '0.83rem', lineHeight: 1.6 }}>
                      {errorMsg}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading'}
                style={{
                  width: '100%',
                  padding: '1.1rem',
                  fontFamily: 'system-ui, sans-serif',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  background: status === 'loading'
                    ? 'rgba(201,162,74,0.5)'
                    : 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                  color: 'var(--text-dark)',
                  border: 'none',
                  borderRadius: '12px',
                  cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                  boxShadow: '0 6px 24px rgba(201,162,74,0.3)',
                  transition: 'all 0.25s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.6rem',
                }}
                onMouseEnter={e => {
                  if (status !== 'loading') {
                    e.currentTarget.style.transform = 'translateY(-2px)'
                    e.currentTarget.style.boxShadow = '0 10px 32px rgba(201,162,74,0.45)'
                  }
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 6px 24px rgba(201,162,74,0.3)'
                }}
              >
                {status === 'loading' ? (
                  <>
                    <Loader size={16} style={{ animation: 'spin 0.9s linear infinite' }} />
                    Sending your RSVP...
                  </>
                ) : (
                  'RSVP Karo 🌺'
                )}
              </button>

              <p style={{
                textAlign: 'center',
                fontFamily: 'system-ui, sans-serif',
                fontSize: '0.72rem',
                color: 'var(--text-light)',
              }}>
                Your details are only used to coordinate the wedding. With love, S & R 🌸
              </p>
            </div>
          </motion.form>
        </div>
      </section>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (max-width: 480px) {
          .form-top-bar {
            margin: calc(-1.75rem - 4px) calc(-1.75rem) 2rem !important;
          }
        }
      `}</style>
    </motion.div>
  )
}
