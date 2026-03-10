import { jsPDF } from 'jspdf'
import { saveAs } from 'file-saver'
import { generateQRCanvas, generateQRSvg } from './qrGenerator'

export async function downloadAsPNG(data, options, filename = 'qrcode') {
  const canvas = await generateQRCanvas(data, options)
  canvas.toBlob((blob) => {
    if (blob) saveAs(blob, `${filename}.png`)
  }, 'image/png')
}

export async function downloadAsJPG(data, options, filename = 'qrcode') {
  const canvas = await generateQRCanvas(data, options)
  canvas.toBlob((blob) => {
    if (blob) saveAs(blob, `${filename}.jpg`)
  }, 'image/jpeg', 0.95)
}

export async function downloadAsSVG(data, options, filename = 'qrcode') {
  const svg = await generateQRSvg(data, options)
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })
  saveAs(blob, `${filename}.svg`)
}

export async function downloadAsPDF(data, options, filename = 'qrcode') {
  const canvas = await generateQRCanvas(data, { ...options, width: 600 })
  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })
  const pdfWidth = pdf.internal.pageSize.getWidth()
  const size = Math.min(pdfWidth - 40, 120)
  const x = (pdfWidth - size) / 2
  pdf.setFontSize(18)
  pdf.text('QR Code', pdfWidth / 2, 20, { align: 'center' })
  pdf.addImage(imgData, 'PNG', x, 30, size, size)
  pdf.save(`${filename}.pdf`)
}
