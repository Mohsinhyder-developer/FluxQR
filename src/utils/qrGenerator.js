import QRCode from 'qrcode'

/**
 * Generate QR data string based on type and input values.
 */
export function buildQRData(type, values) {
  switch (type) {
    case 'url':
      return values.url || ''
    case 'text':
      return values.text || ''
    case 'phone':
      return `tel:${values.phone || ''}`
    case 'email': {
      const e = values.email || ''
      const sub = values.subject ? `?subject=${encodeURIComponent(values.subject)}` : ''
      const body = values.body ? `${sub ? '&' : '?'}body=${encodeURIComponent(values.body)}` : ''
      return `mailto:${e}${sub}${body}`
    }
    case 'wifi': {
      const ssid = values.ssid || ''
      const password = values.password || ''
      const encryption = values.encryption || 'WPA'
      const hidden = values.hidden ? 'true' : 'false'
      return `WIFI:T:${encryption};S:${ssid};P:${password};H:${hidden};;`
    }
    case 'vcard': {
      const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${values.firstName || ''} ${values.lastName || ''}`,
        `N:${values.lastName || ''};${values.firstName || ''}`,
      ]
      if (values.org) lines.push(`ORG:${values.org}`)
      if (values.title) lines.push(`TITLE:${values.title}`)
      if (values.phone) lines.push(`TEL:${values.phone}`)
      if (values.email) lines.push(`EMAIL:${values.email}`)
      if (values.website) lines.push(`URL:${values.website}`)
      if (values.address) lines.push(`ADR:;;${values.address}`)
      lines.push('END:VCARD')
      return lines.join('\n')
    }
    case 'social': {
      const platform = values.platform || 'twitter'
      const username = values.username || ''
      const urls = {
        twitter: `https://twitter.com/${username}`,
        instagram: `https://instagram.com/${username}`,
        facebook: `https://facebook.com/${username}`,
        linkedin: `https://linkedin.com/in/${username}`,
        tiktok: `https://tiktok.com/@${username}`,
        youtube: `https://youtube.com/@${username}`,
        github: `https://github.com/${username}`,
      }
      return urls[platform] || username
    }
    case 'location': {
      const lat = values.latitude || '0'
      const lng = values.longitude || '0'
      const label = values.label || ''
      if (label) {
        return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_id=${encodeURIComponent(label)}`
      }
      return `https://www.google.com/maps?q=${lat},${lng}`
    }
    default:
      return values.url || values.text || ''
  }
}

/**
 * Generate QR as canvas and return the canvas element.
 */
export async function generateQRCanvas(data, options = {}) {
  const canvas = document.createElement('canvas')
  const size = options.width || 300
  const frameStyle = options.frameStyle || 'none'
  const needsFrame = frameStyle !== 'none'
  const qrSize = needsFrame ? Math.floor(size * 0.82) : size
  
  await QRCode.toCanvas(canvas, data || ' ', {
    width: qrSize,
    margin: 2,
    color: {
      dark: options.foreground || '#000000',
      light: options.background || '#ffffff',
    },
    errorCorrectionLevel: options.logo ? 'H' : (options.errorCorrection || 'M'),
  })

  // Apply dot style to modules
  const dotStyle = options.dotStyle || (options.rounded ? 'rounded' : 'square')
  if (dotStyle !== 'square') {
    applyDotStyle(canvas, options, dotStyle)
  }

  // Overlay logo if provided
  if (options.logo) {
    await overlayLogo(canvas, options.logo)
  }

  // Apply frame
  if (needsFrame) {
    return applyFrame(canvas, options, size)
  }

  return canvas
}

/**
 * Generate QR as SVG string.
 */
export async function generateQRSvg(data, options = {}) {
  const size = options.width || 300
  return QRCode.toString(data || ' ', {
    type: 'svg',
    width: size,
    margin: 2,
    color: {
      dark: options.foreground || '#000000',
      light: options.background || '#ffffff',
    },
    errorCorrectionLevel: options.logo ? 'H' : (options.errorCorrection || 'M'),
  })
}

/**
 * Generate QR as data URL (PNG).
 */
export async function generateQRDataURL(data, options = {}) {
  const size = options.width || 300
  return QRCode.toDataURL(data || ' ', {
    width: size,
    margin: 2,
    color: {
      dark: options.foreground || '#000000',
      light: options.background || '#ffffff',
    },
    errorCorrectionLevel: options.logo ? 'H' : (options.errorCorrection || 'M'),
  })
}

function applyDotStyle(canvas, options, dotStyle) {
  const ctx = canvas.getContext('2d')
  const size = canvas.width
  const imageData = ctx.getImageData(0, 0, size, size)
  ctx.clearRect(0, 0, size, size)
  ctx.fillStyle = options.background || '#ffffff'
  ctx.fillRect(0, 0, size, size)

  const moduleCount = 33
  const moduleSize = size / (moduleCount + 4)
  ctx.fillStyle = options.foreground || '#000000'

  for (let y = 0; y < size; y += Math.max(1, Math.floor(moduleSize))) {
    for (let x = 0; x < size; x += Math.max(1, Math.floor(moduleSize))) {
      const px = Math.min(x, size - 1)
      const py = Math.min(y, size - 1)
      const idx = (py * size + px) * 4
      if (imageData.data[idx] < 128) {
        const ms = Math.max(1, Math.floor(moduleSize))
        const cx = x + ms / 2
        const cy = y + ms / 2

        switch (dotStyle) {
          case 'rounded': {
            const r = ms * 0.35
            ctx.beginPath()
            ctx.moveTo(x + r, y)
            ctx.lineTo(x + ms - r, y)
            ctx.quadraticCurveTo(x + ms, y, x + ms, y + r)
            ctx.lineTo(x + ms, y + ms - r)
            ctx.quadraticCurveTo(x + ms, y + ms, x + ms - r, y + ms)
            ctx.lineTo(x + r, y + ms)
            ctx.quadraticCurveTo(x, y + ms, x, y + ms - r)
            ctx.lineTo(x, y + r)
            ctx.quadraticCurveTo(x, y, x + r, y)
            ctx.fill()
            break
          }
          case 'dots': {
            ctx.beginPath()
            ctx.arc(cx, cy, ms * 0.42, 0, Math.PI * 2)
            ctx.fill()
            break
          }
          case 'diamond': {
            const half = ms * 0.48
            ctx.beginPath()
            ctx.moveTo(cx, cy - half)
            ctx.lineTo(cx + half, cy)
            ctx.lineTo(cx, cy + half)
            ctx.lineTo(cx - half, cy)
            ctx.closePath()
            ctx.fill()
            break
          }
          case 'star': {
            const outerR = ms * 0.48
            const innerR = ms * 0.22
            ctx.beginPath()
            for (let i = 0; i < 5; i++) {
              const outerAngle = (Math.PI * 2 * i) / 5 - Math.PI / 2
              const innerAngle = outerAngle + Math.PI / 5
              ctx.lineTo(cx + Math.cos(outerAngle) * outerR, cy + Math.sin(outerAngle) * outerR)
              ctx.lineTo(cx + Math.cos(innerAngle) * innerR, cy + Math.sin(innerAngle) * innerR)
            }
            ctx.closePath()
            ctx.fill()
            break
          }
          default:
            ctx.fillRect(x, y, ms, ms)
        }
      }
    }
  }
}

function applyFrame(qrCanvas, options, targetSize) {
  const frameStyle = options.frameStyle || 'none'
  const frameText = options.frameText || 'SCAN ME'
  const frameColor = options.frameColor || options.foreground || '#000000'
  const bg = options.background || '#ffffff'
  
  const canvas = document.createElement('canvas')
  const padding = Math.floor(targetSize * 0.06)
  const textAreaHeight = Math.floor(targetSize * 0.12)
  const totalHeight = targetSize
  const totalWidth = targetSize
  canvas.width = totalWidth
  canvas.height = totalHeight
  const ctx = canvas.getContext('2d')
  
  const qrAreaWidth = totalWidth - padding * 2
  const qrAreaHeight = totalHeight - padding * 2 - (frameStyle === 'badge' ? textAreaHeight : 0)
  const qrX = padding
  const qrY = padding

  // Draw frame background
  ctx.fillStyle = bg
  const radius = frameStyle === 'rounded' ? 20 : frameStyle === 'simple' ? 4 : 0

  if (frameStyle === 'shadow') {
    ctx.shadowColor = 'rgba(0,0,0,0.25)'
    ctx.shadowBlur = 15
    ctx.shadowOffsetY = 5
  }

  if (radius > 0) {
    ctx.beginPath()
    ctx.moveTo(radius, 0)
    ctx.lineTo(totalWidth - radius, 0)
    ctx.quadraticCurveTo(totalWidth, 0, totalWidth, radius)
    ctx.lineTo(totalWidth, totalHeight - radius)
    ctx.quadraticCurveTo(totalWidth, totalHeight, totalWidth - radius, totalHeight)
    ctx.lineTo(radius, totalHeight)
    ctx.quadraticCurveTo(0, totalHeight, 0, totalHeight - radius)
    ctx.lineTo(0, radius)
    ctx.quadraticCurveTo(0, 0, radius, 0)
    ctx.fill()
  } else {
    ctx.fillRect(0, 0, totalWidth, totalHeight)
  }

  ctx.shadowColor = 'transparent'
  ctx.shadowBlur = 0
  ctx.shadowOffsetY = 0

  // Draw border for simple/rounded
  if (frameStyle === 'simple' || frameStyle === 'rounded') {
    ctx.strokeStyle = frameColor
    ctx.lineWidth = 3
    if (radius > 0) {
      ctx.beginPath()
      ctx.moveTo(radius, 0)
      ctx.lineTo(totalWidth - radius, 0)
      ctx.quadraticCurveTo(totalWidth, 0, totalWidth, radius)
      ctx.lineTo(totalWidth, totalHeight - radius)
      ctx.quadraticCurveTo(totalWidth, totalHeight, totalWidth - radius, totalHeight)
      ctx.lineTo(radius, totalHeight)
      ctx.quadraticCurveTo(0, totalHeight, 0, totalHeight - radius)
      ctx.lineTo(0, radius)
      ctx.quadraticCurveTo(0, 0, radius, 0)
      ctx.stroke()
    } else {
      ctx.strokeRect(1.5, 1.5, totalWidth - 3, totalHeight - 3)
    }
  }

  // Draw QR code
  ctx.drawImage(qrCanvas, qrX, qrY, qrAreaWidth, qrAreaHeight)

  // Draw badge text
  if (frameStyle === 'badge') {
    ctx.fillStyle = frameColor
    ctx.font = `bold ${Math.floor(targetSize * 0.052)}px Inter, system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(frameText, totalWidth / 2, qrY + qrAreaHeight + textAreaHeight / 2)
  }

  return canvas
}

async function overlayLogo(canvas, logoSrc) {
  return new Promise((resolve) => {
    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const logoSize = canvas.width * 0.2
      const x = (canvas.width - logoSize) / 2
      const y = (canvas.height - logoSize) / 2
      // White background behind logo
      ctx.fillStyle = '#ffffff'
      const pad = 4
      ctx.fillRect(x - pad, y - pad, logoSize + pad * 2, logoSize + pad * 2)
      ctx.drawImage(img, x, y, logoSize, logoSize)
      resolve()
    }
    img.onerror = () => resolve()
    img.src = logoSrc
  })
}
