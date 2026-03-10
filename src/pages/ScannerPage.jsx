import React, { useState, useRef, useCallback, useEffect } from 'react'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonToast
} from '@ionic/react'
import jsQR from 'jsqr'
import { IconScan, IconCamera, IconUpload, IconCopy, IconExternalLink, IconX, IconCheck, IconHistory, IconTrash, IconClock } from '../components/Icons'

const SCAN_HISTORY_KEY = 'qr_studio_scan_history'

function getScanHistory() {
  try { return JSON.parse(localStorage.getItem(SCAN_HISTORY_KEY) || '[]') } catch { return [] }
}
function saveScanHistory(history) {
  localStorage.setItem(SCAN_HISTORY_KEY, JSON.stringify(history.slice(0, 50)))
}

export default function ScannerPage() {
  const [result, setResult] = useState(null)
  const [scanning, setScanning] = useState(false)
  const [toast, setToast] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [history, setHistory] = useState([])
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const streamRef = useRef(null)
  const animRef = useRef(null)
  const fileRef = useRef(null)

  useEffect(() => {
    setHistory(getScanHistory())
  }, [])

  const addToHistory = useCallback((data) => {
    const entry = { id: Date.now(), data, timestamp: Date.now(), type: /^https?:\/\//i.test(data) ? 'url' : 'text' }
    const updated = [entry, ...getScanHistory().filter(h => h.data !== data)].slice(0, 50)
    saveScanHistory(updated)
    setHistory(updated)
  }, [])

  const clearHistory = useCallback(() => {
    saveScanHistory([])
    setHistory([])
    setToast('History cleared')
  }, [])

  const stopCamera = useCallback(() => {
    if (animRef.current) cancelAnimationFrame(animRef.current)
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop())
      streamRef.current = null
    }
    setScanning(false)
  }, [])

  useEffect(() => {
    return () => stopCamera()
  }, [stopCamera])

  const startCamera = useCallback(async () => {
    setResult(null)
    setShowHistory(false)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 480 } }
      })
      streamRef.current = stream
      const video = videoRef.current
      if (!video) return
      video.srcObject = stream
      video.setAttribute('playsinline', '')
      await video.play()
      setScanning(true)

      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d', { willReadFrequently: true })

      const tick = () => {
        if (!streamRef.current) return
        if (video.readyState === video.HAVE_ENOUGH_DATA) {
          canvas.width = video.videoWidth
          canvas.height = video.videoHeight
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
          const code = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: 'dontInvert',
          })
          if (code) {
            setResult(code.data)
            addToHistory(code.data)
            stopCamera()
            return
          }
        }
        animRef.current = requestAnimationFrame(tick)
      }
      animRef.current = requestAnimationFrame(tick)
    } catch {
      setToast('Camera access denied or not available')
    }
  }, [stopCamera, addToHistory])

  const handleImageUpload = useCallback((file) => {
    if (!file || !file.type.startsWith('image/')) return
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0)
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const code = jsQR(imageData.data, imageData.width, imageData.height)
      if (code) {
        setResult(code.data)
        addToHistory(code.data)
        setToast('QR code found!')
      } else {
        setToast('No QR code found in image')
      }
    }
    img.src = URL.createObjectURL(file)
  }, [addToHistory])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer?.files?.[0]
    if (file) handleImageUpload(file)
  }, [handleImageUpload])

  const isUrl = result && /^https?:\/\//i.test(result)

  const copyResult = (text) => {
    navigator.clipboard.writeText(text || result)
    setToast('Copied to clipboard!')
  }

  const timeAgo = (ts) => {
    const diff = Date.now() - ts
    if (diff < 60000) return 'Just now'
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
    return new Date(ts).toLocaleDateString()
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/25 relative">
                <IconScan className="w-4 h-4 text-white" />
                <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 blur-md opacity-30" />
              </div>
              <span className="font-extrabold text-white tracking-tight">Scanner</span>
            </div>
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="max-w-2xl mx-auto pb-8 page-gradient">
          {/* Camera View */}
          <div className="glass-card p-5 mb-5 animate-in">
            <div className="relative rounded-2xl overflow-hidden bg-black/40 aspect-video mb-4">
              <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />
              <canvas ref={canvasRef} className="hidden" />
              {scanning && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-48 h-48 border-2 border-cyan-400/60 rounded-2xl relative">
                    <div className="absolute top-0 left-0 w-6 h-6 border-t-3 border-l-3 border-cyan-400 rounded-tl-lg" />
                    <div className="absolute top-0 right-0 w-6 h-6 border-t-3 border-r-3 border-cyan-400 rounded-tr-lg" />
                    <div className="absolute bottom-0 left-0 w-6 h-6 border-b-3 border-l-3 border-cyan-400 rounded-bl-lg" />
                    <div className="absolute bottom-0 right-0 w-6 h-6 border-b-3 border-r-3 border-cyan-400 rounded-br-lg" />
                    <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan" />
                  </div>
                </div>
              )}
              {!scanning && !result && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center">
                    <IconCamera className="w-8 h-8 text-slate-500" />
                  </div>
                  <p className="text-slate-500 text-sm">Camera preview will appear here</p>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              {!scanning ? (
                <button onClick={startCamera} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  <IconCamera className="w-4 h-4" />
                  Start Camera
                </button>
              ) : (
                <button onClick={stopCamera} className="btn-ghost flex-1 flex items-center justify-center gap-2 border-red-500/20 text-red-400 hover:bg-red-500/10">
                  <IconX className="w-4 h-4" />
                  Stop Camera
                </button>
              )}
            </div>
          </div>

          {/* Upload Image */}
          <div
            className={`glass-card p-5 mb-5 animate-in transition-colors ${dragOver ? 'bg-indigo-500/10 border-indigo-500/30' : ''}`}
            style={{ animationDelay: '0.05s' }}
            onDragOver={e => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            <h3 className="font-semibold text-white/80 text-sm mb-3 flex items-center gap-2">
              <IconUpload className="w-4 h-4 text-slate-400" />
              Upload QR Image
            </h3>
            <label className="flex flex-col items-center justify-center gap-2 p-8 border-2 border-dashed border-white/[0.08] rounded-xl cursor-pointer hover:border-indigo-500/30 hover:bg-white/[0.02] transition-all">
              <IconUpload className="w-6 h-6 text-slate-500" />
              <span className="text-sm text-slate-400">Drop an image here or click to browse</span>
              <span className="text-xs text-slate-600">PNG, JPG, or WebP</span>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={e => handleImageUpload(e.target.files?.[0])}
                className="hidden"
              />
            </label>
          </div>

          {/* Result */}
          {result && (
            <div className="glass-card-elevated glow-border p-5 animate-scale-in mb-5 noise-overlay">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                  <IconCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-emerald-400 text-sm">QR Code Detected</h3>
                  <p className="text-[10px] text-slate-500">{isUrl ? 'URL detected' : 'Text content'}</p>
                </div>
              </div>
              <div className="p-3.5 bg-white/[0.04] border border-white/[0.06] rounded-xl mb-4">
                <p className="text-white/80 text-sm font-mono break-all leading-relaxed">{result}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => copyResult()} className="btn-ghost flex-1 flex items-center justify-center gap-2 text-sm press-effect">
                  <IconCopy className="w-4 h-4" />
                  Copy
                </button>
                {isUrl && (
                  <a
                    href={result}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm no-underline press-effect"
                  >
                    <IconExternalLink className="w-4 h-4" />
                    Open Link
                  </a>
                )}
                <button
                  onClick={() => { setResult(null); stopCamera() }}
                  className="btn-ghost flex items-center justify-center gap-2 text-sm px-4 press-effect"
                >
                  <IconScan className="w-4 h-4" />
                  Again
                </button>
              </div>
            </div>
          )}

          {/* Scan History */}
          <div className="glass-card p-5 animate-in" style={{ animationDelay: '0.15s' }}>
            <div className="flex items-center justify-between mb-3">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition-colors"
              >
                <IconHistory className="w-4 h-4 text-slate-400" />
                Scan History
                <span className="text-xs bg-white/[0.08] text-slate-400 px-1.5 py-0.5 rounded-md font-medium">{history.length}</span>
              </button>
              {history.length > 0 && (
                <button onClick={clearHistory} className="text-xs text-slate-500 hover:text-red-400 transition-colors flex items-center gap-1">
                  <IconTrash className="w-3 h-3" />
                  Clear
                </button>
              )}
            </div>
            {showHistory && (
              <div className="space-y-1.5 max-h-64 overflow-y-auto">
                {history.length === 0 ? (
                  <p className="text-center text-slate-500 text-sm py-6">No scan history yet</p>
                ) : (
                  history.map(item => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] transition-colors group cursor-pointer"
                      onClick={() => { setResult(item.data); stopCamera() }}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        item.type === 'url' ? 'bg-blue-500/15 text-blue-400' : 'bg-amber-500/15 text-amber-400'
                      }`}>
                        {item.type === 'url' ? <IconExternalLink className="w-3.5 h-3.5" /> : <IconCopy className="w-3.5 h-3.5" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white/75 truncate font-mono">{item.data}</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <IconClock className="w-3 h-3 text-slate-600" />
                          <p className="text-[10px] text-slate-600">{timeAgo(item.timestamp)}</p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); copyResult(item.data) }}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-white/[0.06] transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <IconCopy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        <IonToast isOpen={!!toast} message={toast} duration={2000} onDidDismiss={() => setToast('')} position="top" />
      </IonContent>
    </IonPage>
  )
}
