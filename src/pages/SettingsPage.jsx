import React, { useState, useMemo } from 'react'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonToast
} from '@ionic/react'
import { getSavedQRCodes, getTrackingData } from '../utils/storage'
import { IconSettings, IconDatabase, IconTrash, IconDownload, IconUpload, IconCheck, IconZap, IconHeart, IconShield } from '../components/Icons'

export default function SettingsPage() {
  const [toast, setToast] = useState('')
  const [showConfirm, setShowConfirm] = useState(null)

  const stats = useMemo(() => {
    const saved = getSavedQRCodes()
    const tracking = getTrackingData()
    const totalScans = Object.values(tracking).reduce((sum, v) => sum + (v.scans?.length || 0), 0)
    return {
      savedCount: saved.length,
      trackingEntries: Object.keys(tracking).length,
      totalScans,
    }
  }, [])

  const exportData = () => {
    const data = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      savedQRCodes: getSavedQRCodes(),
      tracking: getTrackingData(),
      scanHistory: JSON.parse(localStorage.getItem('qr_studio_scan_history') || '[]'),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `fluxqr-backup-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
    setToast('Data exported successfully!')
  }

  const importData = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result)
        if (data.savedQRCodes) localStorage.setItem('qr_studio_saved', JSON.stringify(data.savedQRCodes))
        if (data.tracking) localStorage.setItem('qr_studio_tracking', JSON.stringify(data.tracking))
        if (data.scanHistory) localStorage.setItem('qr_studio_scan_history', JSON.stringify(data.scanHistory))
        setToast('Data imported! Refresh to see changes.')
      } catch {
        setToast('Invalid backup file')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const clearAllData = () => {
    localStorage.removeItem('qr_studio_saved')
    localStorage.removeItem('qr_studio_tracking')
    localStorage.removeItem('qr_studio_scan_history')
    setShowConfirm(null)
    setToast('All data cleared!')
  }

  const storageUsed = useMemo(() => {
    let total = 0
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key?.startsWith('qr_studio')) {
        total += (localStorage.getItem(key) || '').length * 2
      }
    }
    return total
  }, [])

  const formatBytes = (bytes) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / 1048576).toFixed(1) + ' MB'
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-slate-500 to-slate-700 flex items-center justify-center shadow-lg shadow-slate-500/20 relative">
                <IconSettings className="w-4 h-4 text-white" />
                <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-slate-500 to-slate-700 blur-md opacity-25" />
              </div>
              <span className="font-extrabold text-white tracking-tight">Settings</span>
            </div>
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="max-w-2xl mx-auto pb-8 page-gradient">

          {/* Storage Stats */}
          <div className="glass-card-elevated p-5 mb-5 animate-in noise-overlay">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/15">
                <IconDatabase className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-white/90 text-sm">Storage</h3>
                <p className="text-[10px] text-slate-500">{formatBytes(storageUsed)} used</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { label: 'Saved QRs', value: stats.savedCount, color: 'text-indigo-400' },
                { label: 'Total Scans', value: stats.totalScans, color: 'text-emerald-400' },
                { label: 'Tracked QRs', value: stats.trackingEntries, color: 'text-amber-400' },
              ].map(s => (
                <div key={s.label} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] text-center">
                  <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between p-3 bg-white/[0.03] rounded-xl border border-white/[0.05]">
              <span className="text-xs text-slate-400">Storage used</span>
              <span className="text-xs font-semibold text-white/80">{formatBytes(storageUsed)}</span>
            </div>
          </div>

          {/* Data Management */}
          <div className="glass-card p-5 mb-5 animate-in" style={{ animationDelay: '0.05s' }}>
            <h3 className="font-semibold text-white/80 text-sm mb-4">Data Management</h3>
            <div className="space-y-2.5">
              <button onClick={exportData} className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.07] transition-all text-left press-effect">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                  <IconDownload className="w-4.5 h-4.5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white/85">Export Backup</p>
                  <p className="text-xs text-slate-500">Download all data as JSON file</p>
                </div>
              </button>

              <label className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.07] transition-all text-left cursor-pointer press-effect">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <IconUpload className="w-4.5 h-4.5 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white/85">Import Backup</p>
                  <p className="text-xs text-slate-500">Restore from a JSON backup file</p>
                </div>
                <input type="file" accept=".json" onChange={importData} className="hidden" />
              </label>

              <button
                onClick={() => setShowConfirm('clear')}
                className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.04] border border-red-500/10 hover:bg-red-500/[0.06] transition-all text-left press-effect"
              >
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                  <IconTrash className="w-4.5 h-4.5 text-red-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-red-400">Clear All Data</p>
                  <p className="text-xs text-slate-500">Delete all saved QR codes and settings</p>
                </div>
              </button>
            </div>
          </div>

          {/* Confirm Dialog */}
          {showConfirm && (
            <div className="glass-card glow-border p-5 mb-5 animate-scale-in">
              <p className="text-sm text-white/80 font-medium mb-1">Are you sure?</p>
              <p className="text-xs text-slate-500 mb-4">This will permanently delete all your saved QR codes, tracking data, and scan history. This cannot be undone.</p>
              <div className="flex gap-2">
                <button onClick={clearAllData} className="flex-1 py-2.5 rounded-xl bg-red-500/20 text-red-400 text-sm font-medium hover:bg-red-500/30 transition-colors press-effect">
                  Yes, Clear Everything
                </button>
                <button onClick={() => setShowConfirm(null)} className="flex-1 btn-ghost text-sm press-effect">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* About */}
          <div className="glass-card-elevated p-6 animate-in noise-overlay" style={{ animationDelay: '0.1s' }}>
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-20 h-20 rounded-[22px] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4 shadow-xl shadow-indigo-500/25 animated-gradient-border">
                  <IconZap className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -inset-2 rounded-[26px] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 blur-2xl opacity-15" />
              </div>
              <h2 className="text-xl font-extrabold text-white tracking-tight">Flux<span className="gradient-text">QR</span></h2>
              <p className="text-xs text-slate-500 mt-1 font-medium">Version 3.0.0</p>
              <div className="flex items-center justify-center gap-1 mt-3 text-xs text-slate-500">
                <span>Made with</span>
                <IconHeart className="w-3 h-3 text-pink-400" />
                <span>using React + Ionic</span>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2">
                {[
                  { label: 'QR Types', value: '8', color: 'text-indigo-400' },
                  { label: 'Color Presets', value: '16', color: 'text-purple-400' },
                  { label: 'Dot Styles', value: '5', color: 'text-pink-400' },
                  { label: 'Templates', value: '10', color: 'text-cyan-400' },
                ].map(f => (
                  <div key={f.label} className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                    <p className={`text-sm font-bold ${f.color}`}>{f.value}</p>
                    <p className="text-[9px] text-slate-500">{f.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <IonToast isOpen={!!toast} message={toast} duration={2500} onDidDismiss={() => setToast('')} position="top" />
      </IonContent>
    </IonPage>
  )
}
