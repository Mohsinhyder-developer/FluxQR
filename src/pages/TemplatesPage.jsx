import React, { useState, useMemo } from 'react'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonToast
} from '@ionic/react'
import { TEMPLATES, DEFAULT_OPTIONS, TEMPLATE_CATEGORIES } from '../utils/constants'
import { buildQRData } from '../utils/qrGenerator'
import { saveQRCode, generateId } from '../utils/storage'
import { downloadAsPNG } from '../utils/download'
import QRPreview from '../components/QRPreview'
import { IconSparkles, IconSave, IconDownload, IconGlobe, IconWifi, IconContact, IconShare, IconMapPin, IconStar, IconTarget, IconCamera } from '../components/Icons'

const templateIcons = {
  restaurant: IconGlobe,
  event: IconStar,
  business: IconContact,
  'wifi-guest': IconWifi,
  'social-profile': IconShare,
  'location-store': IconMapPin,
  portfolio: IconTarget,
  'youtube-channel': IconCamera,
  feedback: IconStar,
  'app-download': IconDownload,
}

const templateGradients = {
  restaurant: 'from-red-500 to-rose-500',
  event: 'from-violet-500 to-purple-500',
  business: 'from-slate-600 to-slate-800',
  'wifi-guest': 'from-sky-500 to-blue-500',
  'social-profile': 'from-fuchsia-500 to-pink-500',
  'location-store': 'from-emerald-500 to-green-500',
  portfolio: 'from-indigo-500 to-violet-500',
  'youtube-channel': 'from-red-600 to-rose-600',
  feedback: 'from-teal-500 to-cyan-500',
  'app-download': 'from-blue-500 to-sky-500',
}

export default function TemplatesPage() {
  const [selected, setSelected] = useState(null)
  const [toast, setToast] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredTemplates = useMemo(() => {
    if (activeCategory === 'all') return TEMPLATES
    return TEMPLATES.filter(t => t.category === activeCategory)
  }, [activeCategory])

  const getPreviewData = (template) => {
    return buildQRData(template.type, template.defaults)
  }

  const getPreviewOptions = (template) => {
    return { ...DEFAULT_OPTIONS, ...template.style }
  }

  const handleSave = (template) => {
    const data = getPreviewData(template)
    saveQRCode({
      id: generateId(),
      name: template.name,
      type: template.type,
      values: { ...template.defaults },
      options: getPreviewOptions(template),
      data,
    })
    setToast(`"${template.name}" saved!`)
  }

  const handleDownload = async (template) => {
    const data = getPreviewData(template)
    const options = getPreviewOptions(template)
    await downloadAsPNG(data, options, template.name.replace(/\s+/g, '-').toLowerCase())
    setToast('Downloaded!')
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center shadow-lg shadow-pink-500/25 relative">
                <IconSparkles className="w-4 h-4 text-white" />
                <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 blur-md opacity-30" />
              </div>
              <span className="font-extrabold text-white tracking-tight">Templates</span>
            </div>
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="max-w-5xl mx-auto pb-8 page-gradient">
          <p className="text-slate-500 text-sm mb-4 animate-in">
            Pre-made QR designs — one click to save or download.
          </p>

          {/* Category chips */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-1 animate-in" style={{ animationDelay: '0.03s' }}>
            {TEMPLATE_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all press-effect
                  ${activeCategory === cat.id
                    ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 shadow-sm shadow-indigo-500/10'
                    : 'bg-white/[0.04] text-slate-400 border border-white/[0.06] hover:bg-white/[0.08] hover:text-white/70'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTemplates.map((template, idx) => {
              const Icon = templateIcons[template.id] || IconGlobe
              const gradient = templateGradients[template.id] || 'from-indigo-500 to-violet-500'
              return (
                <div
                  key={template.id}
                  onClick={() => setSelected(template)}
                  className={`glass-card-elevated p-4 cursor-pointer transition-all duration-200 hover:bg-white/[0.06] hover-lift animate-in
                    ${selected?.id === template.id ? 'ring-1 ring-indigo-500/40 bg-indigo-500/[0.04]' : ''}`}
                  style={{ animationDelay: `${idx * 0.04}s` }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white/85 text-sm">{template.name}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{template.description}</p>
                    </div>
                  </div>

                  {/* Mini QR Preview */}
                  <div className="rounded-xl bg-white/[0.03] border border-white/[0.05] p-3 mb-3 flex justify-center">
                    <div className="w-32 h-32">
                      <QRPreview
                        data={getPreviewData(template)}
                        options={{ ...getPreviewOptions(template), width: 150 }}
                        compact
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2" onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => handleSave(template)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-medium hover:bg-emerald-500/20 transition-colors"
                    >
                      <IconSave className="w-3.5 h-3.5" />
                      Save
                    </button>
                    <button
                      onClick={() => handleDownload(template)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-indigo-500/10 text-indigo-400 text-xs font-medium hover:bg-indigo-500/20 transition-colors"
                    >
                      <IconDownload className="w-3.5 h-3.5" />
                      Download
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Selected template detail */}
          {selected && (
            <div className="mt-8 glass-card p-6 animate-in">
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${templateGradients[selected.id] || 'from-indigo-500 to-violet-500'} flex items-center justify-center`}>
                  {(() => { const I = templateIcons[selected.id] || IconGlobe; return <I className="w-6 h-6 text-white" /> })()}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white/90">{selected.name}</h2>
                  <p className="text-sm text-slate-500">{selected.description}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Defaults</h4>
                  <div className="space-y-1.5">
                    {Object.entries(selected.defaults).map(([key, val]) => (
                      <div key={key} className="flex justify-between text-sm bg-white/[0.03] border border-white/[0.05] rounded-lg p-2.5">
                        <span className="text-slate-500">{key}</span>
                        <span className="text-white/70 font-medium truncate ml-3">{String(val)}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-center">
                  <div className="w-48">
                    <QRPreview
                      data={getPreviewData(selected)}
                      options={getPreviewOptions(selected)}
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => handleSave(selected)}
                  className="btn-success flex-1 flex items-center justify-center gap-2 text-sm"
                >
                  <IconSave className="w-4 h-4" />
                  Save to Collection
                </button>
                <button
                  onClick={() => handleDownload(selected)}
                  className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm"
                >
                  <IconDownload className="w-4 h-4" />
                  Download PNG
                </button>
              </div>
            </div>
          )}
        </div>

        <IonToast isOpen={!!toast} message={toast} duration={2000} onDidDismiss={() => setToast('')} position="top" />
      </IonContent>
    </IonPage>
  )
}
