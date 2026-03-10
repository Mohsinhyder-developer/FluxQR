import React from 'react'

const s = { strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none', stroke: 'currentColor' }

export const IconGlobe = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
)

export const IconText = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M4 7V4h16v3M9 20h6M12 4v16" />
  </svg>
)

export const IconPhone = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

export const IconMail = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

export const IconWifi = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0" />
    <circle cx="12" cy="20" r="1" fill="currentColor" />
  </svg>
)

export const IconContact = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

export const IconShare = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
  </svg>
)

export const IconMapPin = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

export const IconQR = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <rect x="2" y="2" width="8" height="8" rx="1" />
    <rect x="14" y="2" width="8" height="8" rx="1" />
    <rect x="2" y="14" width="8" height="8" rx="1" />
    <path d="M14 14h3v3h-3zM20 14v3h-3M14 20h3M20 20h.01" />
  </svg>
)

export const IconSave = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
    <polyline points="17,21 17,13 7,13 7,21" />
    <polyline points="7,3 7,8 15,8" />
  </svg>
)

export const IconChart = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M18 20V10M12 20V4M6 20v-6" />
  </svg>
)

export const IconPalette = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
  </svg>
)

export const IconLayers = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
  </svg>
)

export const IconDownload = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
  </svg>
)

export const IconLink = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
)

export const IconUpload = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
  </svg>
)

export const IconTrash = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  </svg>
)

export const IconEdit = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
    <path d="m15 5 4 4" />
  </svg>
)

export const IconCopy = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <rect width="14" height="14" x="8" y="8" rx="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
)

export const IconSparkles = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4M19 17v4M3 5h4M17 19h4" />
  </svg>
)

export const IconZap = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
)

export const IconFolder = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  </svg>
)

export const IconImage = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </svg>
)

export const IconCheck = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...s}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export const IconX = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
)

export const IconFileText = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" />
  </svg>
)

export const IconStar = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)

export const IconCamera = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
    <circle cx="12" cy="13" r="3" />
  </svg>
)

export const IconScan = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
    <path d="M7 12h10" />
  </svg>
)

export const IconSearch = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
)

export const IconShield = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  </svg>
)

export const IconDroplet = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
  </svg>
)

export const IconRefresh = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  </svg>
)

export const IconClipboard = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
  </svg>
)

export const IconExternalLink = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
)

export const IconSettings = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

export const IconGrid = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
)

export const IconCircle = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <circle cx="12" cy="12" r="10" />
  </svg>
)

export const IconDiamond = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
  </svg>
)

export const IconFrame = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M22 6V2h-4M2 6V2h4M22 18v4h-4M2 18v4h4" />
    <rect x="6" y="6" width="12" height="12" rx="2" />
  </svg>
)

export const IconHistory = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M12 7v5l4 2" />
  </svg>
)

export const IconMoon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
)

export const IconSun = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
)

export const IconDatabase = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14a9 3 0 0 0 18 0V5" />
    <path d="M3 12a9 3 0 0 0 18 0" />
  </svg>
)

export const IconHeart = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
)

export const IconTrendingUp = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
)

export const IconClock = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)

export const IconBolt = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
)

export const IconLock = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
)

export const IconEye = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

export const IconPieChart = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
    <path d="M22 12A10 10 0 0 0 12 2v10z" />
  </svg>
)

export const IconTarget = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
)

export const IconWand = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="m15 4-8.5 8.5a2.12 2.12 0 1 0 3 3L18 7" />
    <path d="m18 7-3-3" />
    <path d="m2 2 4.5 4.5M9.5 2 12 4.5M2 9.5 4.5 12M15 15l2 2M19 12l2.5 2.5M12 19l2.5 2.5" />
  </svg>
)

export const IconLayers2 = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
    <path d="m6.08 9.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59" />
    <path d="m6.08 14.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59" />
  </svg>
)

export const IconGradient = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
  </svg>
)

export const IconBookmark = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
  </svg>
)

export const IconBookmarkFilled = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={0} fill="currentColor">
    <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
  </svg>
)

export const IconAward = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={1.5} {...s}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
)
