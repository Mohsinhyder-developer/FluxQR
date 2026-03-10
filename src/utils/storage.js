const STORAGE_KEY = 'qr_studio_saved'
const TRACKING_KEY = 'qr_studio_tracking'

// ---- Saved QR Codes ----

export function getSavedQRCodes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveQRCode(qr) {
  const saved = getSavedQRCodes()
  const existing = saved.findIndex((s) => s.id === qr.id)
  if (existing >= 0) {
    saved[existing] = { ...saved[existing], ...qr, updatedAt: Date.now() }
  } else {
    saved.unshift({ ...qr, createdAt: Date.now(), updatedAt: Date.now() })
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  return saved
}

export function deleteQRCode(id) {
  const saved = getSavedQRCodes().filter((s) => s.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  return saved
}

export function renameQRCode(id, newName) {
  const saved = getSavedQRCodes()
  const item = saved.find((s) => s.id === id)
  if (item) {
    item.name = newName
    item.updatedAt = Date.now()
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  return saved
}

export function toggleFavorite(id) {
  const saved = getSavedQRCodes()
  const item = saved.find((s) => s.id === id)
  if (item) {
    item.favorite = !item.favorite
    item.updatedAt = Date.now()
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  return saved
}

// ---- Scan Tracking ----

export function getTrackingData() {
  try {
    return JSON.parse(localStorage.getItem(TRACKING_KEY) || '{}')
  } catch {
    return {}
  }
}

export function recordScan(qrId) {
  const data = getTrackingData()
  if (!data[qrId]) {
    data[qrId] = { scans: [] }
  }
  data[qrId].scans.push({
    timestamp: Date.now(),
    date: new Date().toISOString(),
    country: 'Local',
  })
  localStorage.setItem(TRACKING_KEY, JSON.stringify(data))
  return data[qrId]
}

export function getTrackingForQR(qrId) {
  const data = getTrackingData()
  return data[qrId] || { scans: [] }
}

// ---- ID generator ----
let counter = 0
export function generateId() {
  return `qr_${Date.now()}_${++counter}`
}
