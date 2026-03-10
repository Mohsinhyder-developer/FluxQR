import React, { useState, useEffect, useMemo } from 'react'
import { IconQR } from './Icons'

const LETTERS = [
  { ch: 'F', accent: false },
  { ch: 'l', accent: false },
  { ch: 'u', accent: false },
  { ch: 'x', accent: false },
  { ch: 'Q', accent: true },
  { ch: 'R', accent: true },
]

const TAGLINE = 'Create · Scan · Share'

/* Particle positions (pre-computed for SSR safety) */
function makeParticles(n) {
  const out = []
  for (let i = 0; i < n; i++) {
    out.push({
      x: `${5 + (i * 37 + 13) % 90}%`,
      y: `${3 + (i * 53 + 7) % 94}%`,
      size: 2 + (i % 4),
      delay: (i * 0.3) % 3,
      dur: 3 + (i % 4),
    })
  }
  return out
}

const PARTICLES = makeParticles(30)

export default function SplashScreen({ onDone }) {
  const [phase, setPhase] = useState(0)
  // 0 = logo morph in + particles, 1 = ripple + letters, 2 = tagline + scanner, 3 = exit burst, 4 = gone

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 1700),
      setTimeout(() => setPhase(3), 3200),
      setTimeout(() => onDone(), 3900),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onDone])

  return (
    <div
      className={`splash-root fixed inset-0 z-[9999] flex flex-col items-center justify-center
        ${phase >= 3 ? 'splash-exit' : ''}`}
    >
      {/* ── Background layers ── */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Mesh gradient orbs */}
        <div className="splash-orb splash-orb-1" />
        <div className="splash-orb splash-orb-2" />
        <div className="splash-orb splash-orb-3" />
        <div className="splash-orb splash-orb-4" />

        {/* Dot grid */}
        <div className="splash-dot-grid" />

        {/* Rising particles */}
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="splash-particle"
            style={{
              left: p.x,
              bottom: `-${p.size}px`,
              width: p.size,
              height: p.size,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
            }}
          />
        ))}

        {/* Radial scanner sweep */}
        <div className={`splash-scanner ${phase >= 2 ? 'active' : ''}`} />
      </div>

      {/* ── Logo ── */}
      <div className={`splash-logo-wrap ${phase >= 0 ? 'entered' : ''}`}>
        {/* Ripple rings */}
        <div className={`splash-ripple splash-ripple-1 ${phase >= 1 ? 'active' : ''}`} />
        <div className={`splash-ripple splash-ripple-2 ${phase >= 1 ? 'active' : ''}`} />
        <div className={`splash-ripple splash-ripple-3 ${phase >= 1 ? 'active' : ''}`} />

        {/* Orbiting dots */}
        <div className="splash-orbit">
          <div className="splash-orbit-dot" style={{ animationDelay: '0s' }} />
          <div className="splash-orbit-dot" style={{ animationDelay: '1.33s' }} />
          <div className="splash-orbit-dot" style={{ animationDelay: '2.66s' }} />
        </div>

        {/* Icon */}
        <div className="splash-icon">
          <IconQR className="w-12 h-12 text-white drop-shadow-lg" />
        </div>
      </div>

      {/* ── Title ── */}
      <div className="flex items-baseline mt-8 gap-[2px] perspective-[600px]">
        {LETTERS.map((letter, i) => (
          <span
            key={i}
            className={`splash-letter inline-block font-black leading-none
              ${letter.accent ? 'splash-letter-accent text-[46px]' : 'text-white text-[44px]'}`}
            style={{
              animationDelay: phase >= 1 ? `${100 * i}ms` : '99s',
              opacity: phase >= 1 ? undefined : 0,
            }}
          >
            {letter.ch}
          </span>
        ))}
      </div>

      {/* ── Tagline ── */}
      <div className={`mt-5 overflow-hidden transition-all duration-500 ${phase >= 2 ? 'opacity-100' : 'opacity-0'}`}>
        <p className="flex justify-center">
          {TAGLINE.split('').map((ch, i) => (
            <span
              key={i}
              className="splash-tagline-char text-slate-400 text-[13px] font-medium tracking-[0.25em] uppercase"
              style={{ animationDelay: phase >= 2 ? `${30 * i}ms` : '99s' }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </p>
      </div>

      {/* ── Loading indicator ── */}
      <div className={`mt-8 transition-all duration-600 ${phase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        {/* Dot pulse loader */}
        <div className="flex items-center gap-2">
          {[0, 1, 2, 3, 4].map(i => (
            <div
              key={i}
              className="splash-loader-dot"
              style={{ animationDelay: `${i * 120}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
