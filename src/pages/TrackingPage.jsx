import React, { useState, useEffect } from 'react'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent
} from '@ionic/react'
import { getTrackingData, getSavedQRCodes } from '../utils/storage'
import { IconChart, IconQR, IconSparkles, IconTrendingUp } from '../components/Icons'

function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    if (value === 0) { setDisplay(0); return }
    const duration = 600
    const start = performance.now()
    const animate = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [value])
  return <>{display}</>
}

export default function TrackingPage() {
  const [tracking, setTracking] = useState({})
  const [saved, setSaved] = useState([])

  useEffect(() => {
    setTracking(getTrackingData())
    setSaved(getSavedQRCodes())
  }, [])

  const allEntries = Object.entries(tracking)
  const totalScans = allEntries.reduce((sum, [, v]) => sum + (v.scans?.length || 0), 0)

  const getQRName = (id) => {
    const item = saved.find(s => s.id === id)
    return item?.name || id
  }

  const scansByDate = {}
  allEntries.forEach(([, v]) => {
    (v.scans || []).forEach(scan => {
      const date = new Date(scan.timestamp).toLocaleDateString()
      scansByDate[date] = (scansByDate[date] || 0) + 1
    })
  })

  const sortedDates = Object.entries(scansByDate)
    .sort(([a], [b]) => new Date(a) - new Date(b))
    .slice(-14)

  const maxScans = Math.max(...sortedDates.map(([, c]) => c), 1)

  const statCards = [
    { label: 'Total Scans', value: totalScans, gradient: 'from-indigo-500 to-violet-500' },
    { label: 'Tracked QRs', value: allEntries.length, gradient: 'from-emerald-500 to-teal-500' },
    { label: 'Today', value: sortedDates.length > 0 ? sortedDates[sortedDates.length - 1][1] : 0, gradient: 'from-amber-500 to-orange-500' },
  ]

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/25 relative">
                <IconChart className="w-4 h-4 text-white" />
                <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 blur-md opacity-30" />
              </div>
              <span className="font-extrabold text-white tracking-tight">Insights</span>
            </div>
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="max-w-5xl mx-auto pb-8 page-gradient">
          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-3 mb-6 animate-in stagger-grid">
            {statCards.map(card => (
              <div key={card.label} className="glass-card-elevated p-4 text-center relative overflow-hidden hover-lift stat-highlight">
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-[0.06]`} />
                <p className="text-2xl font-extrabold text-white/90 relative counter-value"><AnimatedNumber value={card.value} /></p>
                <p className="text-[10px] text-slate-500 mt-1 relative font-medium tracking-wide">{card.label}</p>
              </div>
            ))}
          </div>

          {/* Bar Chart */}
          {sortedDates.length > 0 && (
            <div className="glass-card-elevated p-5 mb-6 animate-in" style={{ animationDelay: '0.05s' }}>
              <h3 className="font-semibold text-white/80 text-sm mb-4 flex items-center gap-2">
                <IconTrendingUp className="w-4 h-4 text-indigo-400" />
                Scans Over Time
              </h3>
              <div className="flex items-end gap-1.5 h-32">
                {sortedDates.map(([date, count]) => (
                  <div key={date} className="flex-1 flex flex-col items-center gap-1 group">
                    <span className="text-[10px] text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">{count}</span>
                    <div
                      className="w-full bg-gradient-to-t from-indigo-500 to-violet-400 rounded-t min-h-[4px] transition-all duration-500 group-hover:opacity-80"
                      style={{ height: `${(count / maxScans) * 100}%` }}
                    />
                    <span className="text-[10px] text-slate-600 truncate w-full text-center">
                      {date.split('/').slice(0, 2).join('/')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Per-QR breakdown */}
          {allEntries.length > 0 ? (
            <div className="glass-card p-5 animate-in" style={{ animationDelay: '0.1s' }}>
              <h3 className="font-semibold text-white/80 text-sm mb-3">Per QR Breakdown</h3>
              <div className="space-y-2">
                {allEntries.map(([id, data]) => {
                  const scanCount = data.scans?.length || 0
                  const pct = totalScans > 0 ? (scanCount / totalScans) * 100 : 0
                  return (
                    <div key={id} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.05] transition-colors">
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center flex-shrink-0">
                            <IconQR className="w-4 h-4 text-indigo-400" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-white/80 truncate">{getQRName(id)}</p>
                            <p className="text-[11px] text-slate-600">
                              Last: {data.scans?.length > 0
                                ? new Date(data.scans[data.scans.length - 1].timestamp).toLocaleString()
                                : 'Never'
                              }
                            </p>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0 ml-3">
                          <p className="font-bold text-indigo-400 text-sm">{scanCount}</p>
                        </div>
                      </div>
                      <div className="w-full h-1 rounded-full bg-white/[0.06] overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-400 transition-all duration-500" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="text-center py-24 animate-in">
              <div className="empty-state-icon pulse-glow">
                <IconChart className="w-9 h-9 text-slate-500" />
              </div>
              <p className="text-white/80 text-lg font-bold">No tracking data yet</p>
              <p className="text-slate-500 text-sm mt-1.5 max-w-xs mx-auto">
                When QR codes are scanned, analytics will appear here
              </p>
              <div className="mt-6 glass-card-light p-4 max-w-md mx-auto text-left">
                <div className="flex items-center gap-2 mb-1.5">
                  <IconSparkles className="w-4 h-4 text-amber-400" />
                  <p className="text-amber-400 text-sm font-medium">How tracking works</p>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed">
                  In production, QR codes point to a redirect server that logs scans before forwarding users.
                  This demo uses localStorage to simulate tracking data.
                </p>
              </div>
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  )
}
