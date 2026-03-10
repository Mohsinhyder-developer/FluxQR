import React, { useState, useEffect, useMemo } from 'react'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonToast
} from '@ionic/react'
import { getSavedQRCodes, deleteQRCode, renameQRCode, toggleFavorite } from '../utils/storage'
import { downloadAsPNG } from '../utils/download'
import { IconSave, IconEdit, IconDownload, IconTrash, IconCheck, IconQR, IconSearch, IconX, IconBookmark, IconBookmarkFilled } from '../components/Icons'
import QRPreview from '../components/QRPreview'

export default function SavedPage() {
  const [saved, setSaved] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')
  const [selectedQR, setSelectedQR] = useState(null)
  const [toast, setToast] = useState('')
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [viewMode, setViewMode] = useState('list')
  const [showFavOnly, setShowFavOnly] = useState(false)

  useEffect(() => {
    setSaved(getSavedQRCodes())
  }, [])

  const refresh = () => setSaved(getSavedQRCodes())

  const filteredSaved = useMemo(() => {
    let items = [...saved]
    if (showFavOnly) {
      items = items.filter(i => i.favorite)
    }
    if (search) {
      const q = search.toLowerCase()
      items = items.filter(i => i.name?.toLowerCase().includes(q) || i.type?.toLowerCase().includes(q))
    }
    if (filterType !== 'all') {
      items = items.filter(i => i.type === filterType)
    }
    if (sortBy === 'newest') items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
    else if (sortBy === 'oldest') items.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0))
    else if (sortBy === 'name') items.sort((a, b) => (a.name || '').localeCompare(b.name || ''))
    // Always show favorites first
    items.sort((a, b) => (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0))
    return items
  }, [saved, search, filterType, sortBy, showFavOnly])

  const uniqueTypes = useMemo(() => [...new Set(saved.map(i => i.type).filter(Boolean))], [saved])

  const handleDelete = (id) => {
    deleteQRCode(id)
    refresh()
    if (selectedQR?.id === id) setSelectedQR(null)
    setToast('QR code deleted')
  }

  const handleFavorite = (id) => {
    toggleFavorite(id)
    refresh()
  }

  const handleRename = (id) => {
    if (editName.trim()) {
      renameQRCode(id, editName.trim())
      refresh()
      setEditingId(null)
      setEditName('')
    }
  }

  const handleDownload = async (item) => {
    await downloadAsPNG(item.data, item.options || {}, item.name || 'qrcode')
    setToast('Downloaded!')
  }

  const typeColors = {
    url: 'from-blue-500 to-cyan-400',
    text: 'from-amber-500 to-orange-400',
    phone: 'from-green-500 to-emerald-400',
    email: 'from-red-500 to-pink-400',
    wifi: 'from-violet-500 to-purple-400',
    vcard: 'from-indigo-500 to-blue-400',
    social: 'from-pink-500 to-rose-400',
    location: 'from-teal-500 to-cyan-400',
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/25 relative">
                <IconSave className="w-4 h-4 text-white" />
                <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 blur-md opacity-30" />
              </div>
              <span className="font-extrabold text-white tracking-tight">Library</span>
            </div>
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="max-w-5xl mx-auto pb-8 page-gradient">
          {saved.length === 0 ? (
            <div className="text-center py-24 animate-in">
              <div className="empty-state-icon pulse-glow">
                <IconSave className="w-9 h-9 text-slate-500" />
              </div>
              <p className="text-white/80 text-lg font-bold">No saved QR codes</p>
              <p className="text-slate-500 text-sm mt-1.5">Generate and save a QR code to start your library</p>
            </div>
          ) : (
            <>
              {/* Search & Filter Bar */}
              <div className="glass-card-elevated p-3.5 mb-5 animate-in">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                    <input
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      placeholder="Search by name or type..."
                      className="input-dark pl-10 py-2.5 text-sm"
                    />
                    {search && (
                      <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                        <IconX className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowFavOnly(!showFavOnly)}
                      className={`p-2.5 rounded-xl border transition-all ${
                        showFavOnly
                          ? 'bg-amber-500/15 border-amber-500/30 text-amber-400'
                          : 'bg-white/[0.04] border-white/[0.06] text-slate-500 hover:text-amber-400 hover:bg-amber-500/10'
                      }`}
                      title="Show favorites only"
                    >
                      {showFavOnly ? <IconBookmarkFilled className="w-4 h-4" /> : <IconBookmark className="w-4 h-4" />}
                    </button>
                    <select
                      value={filterType}
                      onChange={e => setFilterType(e.target.value)}
                      className="input-dark py-2 text-sm w-28"
                    >
                      <option value="all">All types</option>
                      {uniqueTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <select
                      value={sortBy}
                      onChange={e => setSortBy(e.target.value)}
                      className="input-dark py-2 text-sm w-28"
                    >
                      <option value="newest">Newest</option>
                      <option value="oldest">Oldest</option>
                      <option value="name">Name</option>
                    </select>
                  </div>
                </div>
                {(search || filterType !== 'all' || showFavOnly) && (
                  <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                    <span>{filteredSaved.length} result{filteredSaved.length !== 1 ? 's' : ''}</span>
                    {showFavOnly && <span className="chip">Favorites</span>}
                    {(search || filterType !== 'all' || showFavOnly) && (
                      <button onClick={() => { setSearch(''); setFilterType('all'); setShowFavOnly(false) }} className="text-indigo-400 hover:text-indigo-300 ml-1">
                        Clear filters
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* List */}
              <div className="space-y-2 animate-in">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-white/80 text-sm">
                    {saved.length} saved code{saved.length !== 1 ? 's' : ''}
                  </h3>
                  <span className="text-xs text-slate-500">Click to preview</span>
                </div>
                {filteredSaved.map(item => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedQR(item)}
                    className={`glass-card-light p-3.5 cursor-pointer transition-all duration-200 hover:bg-white/[0.06]
                      ${selectedQR?.id === item.id ? 'ring-1 ring-indigo-500/40 bg-white/[0.06]' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${typeColors[item.type] || 'from-slate-500 to-slate-600'} flex items-center justify-center flex-shrink-0`}>
                        <IconQR className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        {editingId === item.id ? (
                          <div className="flex gap-2" onClick={e => e.stopPropagation()}>
                            <input
                              value={editName}
                              onChange={e => setEditName(e.target.value)}
                              onKeyDown={e => e.key === 'Enter' && handleRename(item.id)}
                              className="input-dark text-sm flex-1 py-1.5"
                              autoFocus
                            />
                            <button onClick={() => handleRename(item.id)} className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 transition-colors">
                              <IconCheck className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <p className="font-medium text-white/85 text-sm truncate">{item.name}</p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {item.type} &middot; {new Date(item.createdAt).toLocaleDateString()}
                            </p>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-0.5" onClick={e => e.stopPropagation()}>
                        <button onClick={() => handleFavorite(item.id)}
                          className={`p-2 rounded-lg transition-colors ${
                            item.favorite ? 'text-amber-400 hover:text-amber-300' : 'text-slate-500 hover:text-amber-400 hover:bg-white/[0.06]'
                          }`}>
                          {item.favorite ? <IconBookmarkFilled className="w-4 h-4" /> : <IconBookmark className="w-4 h-4" />}
                        </button>
                        <button onClick={() => { setEditingId(item.id); setEditName(item.name) }}
                          className="p-2 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-white/[0.06] transition-colors">
                          <IconEdit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDownload(item)}
                          className="p-2 rounded-lg text-slate-500 hover:text-emerald-400 hover:bg-white/[0.06] transition-colors">
                          <IconDownload className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(item.id)}
                          className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-white/[0.06] transition-colors">
                          <IconTrash className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Preview */}
              <div className="animate-in" style={{ animationDelay: '0.1s' }}>
                {selectedQR ? (
                  <QRPreview data={selectedQR.data} options={selectedQR.options || {}} />
                ) : (
                  <div className="glass-card p-6 flex items-center justify-center min-h-[340px]">
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-2xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3">
                        <IconQR className="w-7 h-7 text-slate-600" />
                      </div>
                      <p className="text-slate-500 text-sm">Select a QR code to preview</p>
                    </div>
                  </div>
                )}
              </div>
              </div>
            </>
          )}
        </div>

        <IonToast isOpen={!!toast} message={toast} duration={2000} onDidDismiss={() => setToast('')} position="top" />
      </IonContent>
    </IonPage>
  )
}
