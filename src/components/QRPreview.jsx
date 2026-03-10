import React, { useEffect, useState, useRef, useCallback } from 'react'
import { generateQRCanvas } from '../utils/qrGenerator'
import { IconQR, IconCopy, IconClipboard, IconCheck } from './Icons'

export default function QRPreview({ data, options, compact = false }) {
  const [imgSrc, setImgSrc] = useState(null)
  const [rendering, setRendering] = useState(false)
  const [copied, setCopied] = useState(false)
  const generationRef = useRef(0)

  useEffect(() => {
    if (!data) {
      setImgSrc(null)
      return
    }

    const id = ++generationRef.current
    setRendering(true)

    generateQRCanvas(data, options).then(canvas => {
      if (id !== generationRef.current) return
      setImgSrc(canvas.toDataURL('image/png'))
      setRendering(false)
    }).catch(() => {
      if (id === generationRef.current) setRendering(false)
    })
  }, [data, options])

  const copyToClipboard = useCallback(async () => {
    if (!imgSrc) return
    try {
      const res = await fetch(imgSrc)
      const blob = await res.blob()
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ])
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback: copy data URL as text
      navigator.clipboard.writeText(data || '')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }, [imgSrc, data])

  const shareQR = useCallback(async () => {
    if (!imgSrc || !navigator.share) return
    try {
      const res = await fetch(imgSrc)
      const blob = await res.blob()
      const file = new File([blob], 'qrcode.png', { type: 'image/png' })
      await navigator.share({
        title: 'QR Code',
        text: data || 'QR Code',
        files: [file],
      })
    } catch {
      // User cancelled or not supported
    }
  }, [imgSrc, data])

  if (compact) {
    return (
      <div className="flex items-center justify-center">
        {imgSrc ? (
          <img src={imgSrc} alt="QR Code" className="w-full h-full object-contain rounded-lg" />
        ) : (
          <div className="w-full h-full bg-white/[0.03] rounded-lg flex items-center justify-center">
            <IconQR className="w-8 h-8 text-slate-600" />
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="glass-card-elevated glow-border p-6 flex flex-col items-center animate-in noise-overlay">
      <div className="flex items-center justify-between w-full mb-5">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-emerald-400 status-dot"></div>
          </div>
          <h3 className="font-semibold text-white/80 text-sm tracking-wide">Live Preview</h3>
        </div>
        {imgSrc && (
          <div className="flex items-center gap-1">
            <button
              onClick={copyToClipboard}
              className={`p-2 rounded-lg transition-all text-xs flex items-center gap-1.5 ${
                copied
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'text-slate-500 hover:text-indigo-400 hover:bg-white/[0.06]'
              }`}
              title="Copy to clipboard"
            >
              {copied ? <IconCheck className="w-3.5 h-3.5" /> : <IconClipboard className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy'}</span>
            </button>
            {typeof navigator !== 'undefined' && navigator.share && (
              <button
                onClick={shareQR}
                className="p-2 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-white/[0.06] transition-all"
                title="Share"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" strokeWidth={1.5} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" />
                </svg>
              </button>
            )}
          </div>
        )}
      </div>
      {!data ? (
        <div className="w-full aspect-square max-w-[260px] rounded-2xl bg-white/[0.03] border border-dashed border-white/[0.08] flex flex-col items-center justify-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-white/[0.04] flex items-center justify-center">
            <IconQR className="w-8 h-8 text-slate-500" />
          </div>
          <div className="text-center">
            <p className="text-slate-400 text-sm font-medium">No QR code yet</p>
            <p className="text-slate-500 text-xs mt-0.5">Start typing to generate</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center min-h-[200px] w-full">
          {rendering && !imgSrc && (
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-slate-400 text-xs">Generating...</span>
            </div>
          )}
          {imgSrc && (
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-br from-indigo-500/10 via-violet-500/5 to-fuchsia-500/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-indigo-500/20 via-transparent to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img
                src={imgSrc}
                alt="QR Code"
                className="relative max-w-full h-auto rounded-2xl shadow-2xl shadow-black/40 transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-indigo-500/10"
              />
            </div>
          )}
        </div>
      )}
      {data && (
        <div className="mt-4 w-full">
          <div className="bg-white/[0.04] rounded-xl px-3 py-2">
            <p className="text-xs text-slate-500 truncate font-mono">
              {data.length > 80 ? data.substring(0, 80) + '...' : data}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
