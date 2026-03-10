import React, { useState, useRef } from 'react'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonToast
} from '@ionic/react'
import Papa from 'papaparse'
import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import { buildQRData, generateQRCanvas } from '../utils/qrGenerator'
import { DEFAULT_OPTIONS } from '../utils/constants'
import { IconLayers, IconFolder, IconZap, IconCheck, IconDownload, IconFileText } from '../components/Icons'

export default function BulkPage() {
  const [rows, setRows] = useState([])
  const [generating, setGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [previews, setPreviews] = useState([])
  const [toast, setToast] = useState('')
  const fileRef = useRef()

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        if (result.data?.length) {
          setRows(result.data)
          setPreviews([])
          setToast(`Loaded ${result.data.length} rows`)
        }
      },
      error: () => setToast('Failed to parse CSV file'),
    })
  }

  const handleGenerate = async () => {
    if (!rows.length) return
    setGenerating(true)
    setProgress(0)
    const results = []

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i]
      const name = row.name || row.Name || row.label || `qr_${i + 1}`
      const url = row.url || row.URL || row.link || row.data || row.text || ''

      if (!url) continue

      const data = url.startsWith('http') ? url : buildQRData('url', { url })
      const canvas = await generateQRCanvas(data, DEFAULT_OPTIONS)
      const dataUrl = canvas.toDataURL('image/png')

      results.push({ name, data, dataUrl })
      setProgress(Math.round(((i + 1) / rows.length) * 100))
    }

    setPreviews(results)
    setGenerating(false)
  }

  const handleDownloadAll = async () => {
    if (!previews.length) return
    const zip = new JSZip()

    for (const item of previews) {
      const base64 = item.dataUrl.split(',')[1]
      zip.file(`${item.name}.png`, base64, { base64: true })
    }

    const blob = await zip.generateAsync({ type: 'blob' })
    saveAs(blob, 'qr-codes-bulk.zip')
    setToast('ZIP downloaded!')
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
                <IconLayers className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-white/90">Bulk Generate</span>
            </div>
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="max-w-5xl mx-auto pb-8">
          {/* Upload Section */}
          <div className="glass-card p-6 mb-6 animate-in">
            <h3 className="font-semibold text-white/80 text-sm mb-2">Upload CSV File</h3>
            <p className="text-sm text-slate-500 mb-4">
              CSV should have columns: <span className="font-mono text-indigo-400 bg-white/[0.06] px-1.5 py-0.5 rounded text-xs">name</span> and <span className="font-mono text-indigo-400 bg-white/[0.06] px-1.5 py-0.5 rounded text-xs">url</span>
            </p>

            {/* Example */}
            <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3.5 mb-4 font-mono text-xs text-slate-400 leading-relaxed">
              <p className="text-indigo-400">name,url</p>
              <p>Product 1,https://example.com/1</p>
              <p>Product 2,https://example.com/2</p>
              <p>Product 3,https://example.com/3</p>
            </div>

            <div className="flex gap-3 items-center">
              <label className="btn-primary cursor-pointer flex items-center gap-2 text-sm">
                <IconFolder className="w-4 h-4" />
                Choose CSV File
                <input
                  ref={fileRef}
                  type="file"
                  accept=".csv,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              {rows.length > 0 && (
                <span className="text-sm text-emerald-400 flex items-center gap-1.5">
                  <IconCheck className="w-4 h-4" />
                  {rows.length} rows loaded
                </span>
              )}
            </div>
          </div>

          {/* Loaded Data Preview */}
          {rows.length > 0 && (
            <div className="glass-card p-5 mb-6 animate-in" style={{ animationDelay: '0.05s' }}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-white/80 text-sm flex items-center gap-2">
                  <IconFileText className="w-4 h-4 text-slate-400" />
                  Data Preview
                </h3>
                <button
                  onClick={handleGenerate}
                  disabled={generating}
                  className="btn-success flex items-center gap-2 text-sm disabled:opacity-50"
                >
                  {generating ? (
                    <span>Generating... {progress}%</span>
                  ) : (
                    <>
                      <IconZap className="w-4 h-4" />
                      Generate {rows.length} QR Codes
                    </>
                  )}
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-500 border-b border-white/[0.06]">
                      <th className="pb-2 font-medium pr-3">#</th>
                      {Object.keys(rows[0]).slice(0, 4).map(key => (
                        <th key={key} className="pb-2 font-medium pr-3">{key}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.slice(0, 10).map((row, i) => (
                      <tr key={i} className="border-b border-white/[0.03]">
                        <td className="py-2.5 text-slate-600 pr-3">{i + 1}</td>
                        {Object.values(row).slice(0, 4).map((val, j) => (
                          <td key={j} className="py-2.5 text-white/70 truncate max-w-[200px] pr-3">{val}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {rows.length > 10 && (
                  <p className="text-xs text-slate-600 mt-2">Showing 10 of {rows.length} rows</p>
                )}
              </div>
            </div>
          )}

          {/* Progress Bar */}
          {generating && (
            <div className="glass-card p-4 mb-6 animate-in">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/70">Generating QR codes...</span>
                <span className="text-indigo-400 font-medium">{progress}%</span>
              </div>
              <div className="w-full bg-white/[0.06] rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-violet-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Generated Previews */}
          {previews.length > 0 && (
            <div className="glass-card p-5 animate-in" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white/80 text-sm flex items-center gap-2">
                  <IconCheck className="w-4 h-4 text-emerald-400" />
                  {previews.length} QR Codes Generated
                </h3>
                <button
                  onClick={handleDownloadAll}
                  className="btn-primary flex items-center gap-2 text-sm"
                >
                  <IconDownload className="w-4 h-4" />
                  Download All (ZIP)
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {previews.map((item, i) => (
                  <div key={i} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3 text-center hover:bg-white/[0.06] transition-colors">
                    <img src={item.dataUrl} alt={item.name} className="w-full rounded-lg mb-2" />
                    <p className="text-xs text-white/70 font-medium truncate">{item.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <IonToast isOpen={!!toast} message={toast} duration={2000} onDidDismiss={() => setToast('')} position="top" />
      </IonContent>
    </IonPage>
  )
}
