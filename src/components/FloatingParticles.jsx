import React from 'react'

const particles = [
  { size: 2, x: '8%', y: '15%', delay: 0, duration: 14 },
  { size: 1.5, x: '22%', y: '55%', delay: 2, duration: 18 },
  { size: 3, x: '72%', y: '25%', delay: 1, duration: 12 },
  { size: 1.5, x: '88%', y: '65%', delay: 3, duration: 16 },
  { size: 2, x: '45%', y: '78%', delay: 0.5, duration: 20 },
  { size: 1, x: '12%', y: '88%', delay: 4, duration: 15 },
  { size: 2, x: '62%', y: '10%', delay: 1.5, duration: 22 },
  { size: 1.5, x: '35%', y: '42%', delay: 2.5, duration: 17 },
  { size: 1, x: '55%', y: '92%', delay: 3.5, duration: 19 },
  { size: 2, x: '92%', y: '35%', delay: 0.8, duration: 13 },
  { size: 1, x: '78%', y: '82%', delay: 5, duration: 21 },
  { size: 1.5, x: '5%', y: '48%', delay: 1.2, duration: 16 },
]

const colors = ['#818cf8', '#a78bfa', '#c084fc', '#e879f9', '#f472b6', '#818cf8']

export default function FloatingParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: p.x,
            top: p.y,
            opacity: 0.12 + (i % 3) * 0.04,
            background: colors[i % colors.length],
            boxShadow: `0 0 ${p.size * 3}px ${colors[i % colors.length]}40`,
            animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
      {/* Subtle ambient gradient */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        background: 'radial-gradient(ellipse at 30% 20%, rgba(99, 102, 241, 0.4), transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(139, 92, 246, 0.3), transparent 60%)'
      }} />
    </div>
  )
}
