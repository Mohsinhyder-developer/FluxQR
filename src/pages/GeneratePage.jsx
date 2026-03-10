import React, { useState, useEffect, useRef, useCallback } from 'react'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonToast
} from '@ionic/react'
import { QR_TYPES, DEFAULT_OPTIONS } from '../utils/constants'
import { buildQRData } from '../utils/qrGenerator'
import { downloadAsPNG, downloadAsJPG, downloadAsSVG, downloadAsPDF } from '../utils/download'
import { saveQRCode, generateId } from '../utils/storage'
import { IconSave, IconDownload, IconZap, IconQR, IconTrendingUp, IconCheck, IconTarget } from '../components/Icons'
import TypeSelector from '../components/TypeSelector'
import QRForm from '../components/QRForm'
import CustomizePanel from '../components/CustomizePanel'
import QRPreview from '../components/QRPreview'

export default function GeneratePage() {
  const [qrType, setQrType] = useState('url')
  const [values, setValues] = useState({ url: '' })
  const [options, setOptions] = useState({ ...DEFAULT_OPTIONS })
  const [qrData, setQrData] = useState('')
  const [showToast, setShowToast] = useState('')
  const [showDownload, setShowDownload] = useState(false)
  const [justSaved, setJustSaved] = useState(false)
  const debounceRef = useRef(null)

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      const data = buildQRData(qrType, values)
      setQrData(data)
    }, 150)
    return () => clearTimeout(debounceRef.current)
  }, [qrType, values])

  const handleTypeChange = useCallback((type) => {
    setQrType(type)
    setValues({})
  }, [])

  const handleValueChange = useCallback((key, value) => {
    setValues(prev => ({ ...prev, [key]: value }))
  }, [])

  const handleOptionChange = useCallback((key, value) => {
    setOptions(prev => ({ ...prev, [key]: value }))
  }, [])

  const handleSave = useCallback(() => {
    if (!qrData) return
    const name = values.url || values.text || values.ssid || values.firstName || values.username || 'QR Code'
    saveQRCode({
      id: generateId(),
      name: String(name).substring(0, 50),
      type: qrType,
      values: { ...values },
      options: { ...options, logo: null },
      data: qrData,
    })
    setJustSaved(true)
    setTimeout(() => setJustSaved(false), 2000)
    setShowToast('QR code saved!')
  }, [qrData, qrType, values, options])

  const handleDownload = useCallback(async (format) => {
    if (!qrData) return
    const filename = 'qrcode'
    switch (format) {
      case 'png': await downloadAsPNG(qrData, options, filename); break
      case 'jpg': await downloadAsJPG(qrData, options, filename); break
      case 'svg': await downloadAsSVG(qrData, options, filename); break
      case 'pdf': await downloadAsPDF(qrData, options, filename); break
    }
    setShowDownload(false)
  }, [qrData, options])

  const downloadFormats = [
    { id: 'png', label: 'PNG', desc: 'Best for web' },
    { id: 'svg', label: 'SVG', desc: 'Vector, scalable' },
    { id: 'jpg', label: 'JPG', desc: 'Compressed' },
    { id: 'pdf', label: 'PDF', desc: 'Print ready' },
  ]

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 relative">
                <IconZap className="w-4 h-4 text-white" />
                <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 blur-md opacity-30" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-extrabold text-white tracking-tight">FluxQR</span>
                <span className="badge-pro">PRO</span>
              </div>
            </div>
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="max-w-5xl mx-auto pb-8 page-gradient">
          <TypeSelector selected={qrType} onChange={handleTypeChange} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
            {/* Left Column */}
            <div className="space-y-5">
              <QRForm type={qrType} values={values} onChange={handleValueChange} />

              {/* Data capacity indicator */}
              {qrData && (
                <div className="glass-card-elevated p-4 animate-in">
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center">
                        <IconTrendingUp className="w-3 h-3 text-indigo-400" />
                      </div>
                      <span className="text-xs font-semibold text-slate-400 tracking-wide">Data Capacity</span>
                    </div>
                    <span className={`text-xs font-bold tabular-nums counter-value px-2 py-0.5 rounded-md ${
                      qrData.length > 2000 ? 'text-red-400 bg-red-500/10' : qrData.length > 1000 ? 'text-amber-400 bg-amber-500/10' : 'text-emerald-400 bg-emerald-500/10'
                    }`}>{qrData.length} chars</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        qrData.length > 2000 ? 'bg-gradient-to-r from-red-500 to-red-400' :
                        qrData.length > 1000 ? 'bg-gradient-to-r from-amber-500 to-orange-400' :
                        'bg-gradient-to-r from-emerald-500 to-teal-400'
                      }`}
                      style={{ width: `${Math.min((qrData.length / 2953) * 100, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-600 mt-1">
                    <span>0</span><span>Max ~2953</span>
                  </div>
                </div>
              )}

              <CustomizePanel options={options} onChange={handleOptionChange} />
            </div>

            {/* Right Column */}
            <div className="space-y-5">
              <QRPreview data={qrData} options={options} />

              {/* Action Buttons */}
              <div className="action-row">
                <button
                  onClick={handleSave}
                  disabled={!qrData}
                  className={`flex items-center justify-center gap-2 press-effect transition-all ${
                    justSaved ? 'btn-success' : !qrData ? 'btn-ghost opacity-40 cursor-not-allowed' : 'btn-success'
                  }`}
                >
                  {justSaved ? (
                    <>
                      <IconCheck className="w-4.5 h-4.5 animate-pop" />
                      <span className="font-semibold">Saved!</span>
                    </>
                  ) : (
                    <>
                      <IconSave className="w-4.5 h-4.5" />
                      <span className="font-semibold">Save</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => setShowDownload(!showDownload)}
                  disabled={!qrData}
                  className={`flex items-center justify-center gap-2 press-effect ${
                    !qrData ? 'btn-ghost opacity-40 cursor-not-allowed' : 'btn-primary'
                  }`}
                >
                  <IconDownload className="w-4.5 h-4.5" />
                  <span className="font-semibold">Download</span>
                </button>
              </div>

              {/* Download Formats */}
              {showDownload && (
                <div className="glass-card-elevated p-4 animate-scale-in">
                  <p className="text-xs text-slate-500 font-semibold mb-3 tracking-widest uppercase">Choose Format</p>
                  <div className="grid grid-cols-2 gap-2.5 stagger-grid">
                    {downloadFormats.map(fmt => (
                      <button
                        key={fmt.id}
                        onClick={() => handleDownload(fmt.id)}
                        className="group p-3.5 bg-white/[0.04] hover:bg-indigo-500/[0.08] border border-white/[0.06] hover:border-indigo-500/20 rounded-xl transition-all text-left press-effect"
                      >
                        <span className="text-sm font-bold text-white/90 uppercase tracking-wider group-hover:text-indigo-300 transition-colors">{fmt.label}</span>
                        <p className="text-xs text-slate-500 group-hover:text-slate-400 mt-0.5 transition-colors">{fmt.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <IonToast
          isOpen={!!showToast}
          message={showToast}
          duration={2000}
          onDidDismiss={() => setShowToast('')}
          position="top"
        />
      </IonContent>
    </IonPage>
  )
}
