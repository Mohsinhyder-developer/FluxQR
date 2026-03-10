export const QR_TYPES = [
  { id: 'url', label: 'Website URL', icon: 'globe-outline', emoji: '🌐' },
  { id: 'text', label: 'Plain Text', icon: 'document-text-outline', emoji: '📝' },
  { id: 'phone', label: 'Phone Number', icon: 'call-outline', emoji: '📞' },
  { id: 'email', label: 'Email', icon: 'mail-outline', emoji: '📧' },
  { id: 'wifi', label: 'WiFi Login', icon: 'wifi-outline', emoji: '📶' },
  { id: 'vcard', label: 'Contact Card', icon: 'person-outline', emoji: '👤' },
  { id: 'social', label: 'Social Media', icon: 'share-social-outline', emoji: '🔗' },
  { id: 'location', label: 'Location', icon: 'location-outline', emoji: '📍' },
]

export const SOCIAL_PLATFORMS = [
  { id: 'twitter', label: 'Twitter / X' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'facebook', label: 'Facebook' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'github', label: 'GitHub' },
]

export const WIFI_ENCRYPTIONS = ['WPA', 'WEP', 'nopass']

export const TEMPLATES = [
  {
    id: 'restaurant',
    name: 'Restaurant Menu',
    emoji: '🍽️',
    category: 'business',
    description: 'Menu QR for tables',
    type: 'url',
    defaults: { url: 'https://your-restaurant.com/menu' },
    style: { foreground: '#b91c1c', background: '#fef2f2', rounded: true },
  },
  {
    id: 'event',
    name: 'Event Ticket',
    emoji: '🎫',
    category: 'events',
    description: 'Event entry QR code',
    type: 'url',
    defaults: { url: 'https://your-event.com/ticket' },
    style: { foreground: '#7c3aed', background: '#f5f3ff', rounded: true },
  },
  {
    id: 'business',
    name: 'Business Card',
    emoji: '💼',
    category: 'business',
    description: 'Share contact info',
    type: 'vcard',
    defaults: { firstName: 'John', lastName: 'Doe', org: 'Company', phone: '+1234567890', email: 'john@company.com' },
    style: { foreground: '#0f172a', background: '#f8fafc', rounded: false },
  },
  {
    id: 'wifi-guest',
    name: 'WiFi Guest Access',
    emoji: '📶',
    category: 'utility',
    description: 'Share WiFi credentials',
    type: 'wifi',
    defaults: { ssid: 'GuestNetwork', password: '', encryption: 'WPA', hidden: false },
    style: { foreground: '#0369a1', background: '#f0f9ff', rounded: true },
  },
  {
    id: 'social-profile',
    name: 'Social Profile',
    emoji: '🔗',
    category: 'social',
    description: 'Link to your profile',
    type: 'social',
    defaults: { platform: 'instagram', username: 'yourhandle' },
    style: { foreground: '#c026d3', background: '#fdf4ff', rounded: true },
  },
  {
    id: 'location-store',
    name: 'Store Location',
    emoji: '📍',
    category: 'business',
    description: 'Navigate to your store',
    type: 'location',
    defaults: { latitude: '40.7128', longitude: '-74.0060', label: 'Our Store' },
    style: { foreground: '#15803d', background: '#f0fdf4', rounded: true },
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    emoji: '🎨',
    category: 'personal',
    description: 'Link to your portfolio',
    type: 'url',
    defaults: { url: 'https://your-portfolio.com' },
    style: { foreground: '#6366f1', background: '#eef2ff', rounded: true, dotStyle: 'dots' },
  },
  {
    id: 'youtube-channel',
    name: 'YouTube Channel',
    emoji: '🎬',
    category: 'social',
    description: 'Subscribe to channel',
    type: 'social',
    defaults: { platform: 'youtube', username: 'yourchannel' },
    style: { foreground: '#dc2626', background: '#fef2f2', rounded: true },
  },
  {
    id: 'feedback',
    name: 'Feedback Form',
    emoji: '📋',
    category: 'business',
    description: 'Collect feedback',
    type: 'url',
    defaults: { url: 'https://forms.google.com/your-form' },
    style: { foreground: '#059669', background: '#ecfdf5', rounded: true, dotStyle: 'rounded' },
  },
  {
    id: 'app-download',
    name: 'App Download',
    emoji: '📱',
    category: 'utility',
    description: 'Link to app store',
    type: 'url',
    defaults: { url: 'https://apps.apple.com/your-app' },
    style: { foreground: '#0284c7', background: '#f0f9ff', rounded: true },
  },
]

export const TEMPLATE_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'business', label: 'Business' },
  { id: 'social', label: 'Social' },
  { id: 'personal', label: 'Personal' },
  { id: 'events', label: 'Events' },
  { id: 'utility', label: 'Utility' },
]

export const COLOR_PRESETS = [
  { id: 'classic', name: 'Classic', fg: '#000000', bg: '#ffffff' },
  { id: 'midnight', name: 'Midnight', fg: '#1e1b4b', bg: '#e0e7ff' },
  { id: 'ocean', name: 'Ocean', fg: '#0c4a6e', bg: '#e0f2fe' },
  { id: 'forest', name: 'Forest', fg: '#14532d', bg: '#f0fdf4' },
  { id: 'sunset', name: 'Sunset', fg: '#9a3412', bg: '#fff7ed' },
  { id: 'berry', name: 'Berry', fg: '#831843', bg: '#fdf2f8' },
  { id: 'neon', name: 'Neon', fg: '#a855f7', bg: '#0a0a0a' },
  { id: 'matrix', name: 'Matrix', fg: '#22c55e', bg: '#020617' },
  { id: 'gold', name: 'Gold', fg: '#a16207', bg: '#fefce8' },
  { id: 'rose', name: 'Rose', fg: '#e11d48', bg: '#fff1f2' },
  { id: 'arctic', name: 'Arctic', fg: '#0369a1', bg: '#f0f9ff' },
  { id: 'slate', name: 'Slate', fg: '#334155', bg: '#f8fafc' },
  { id: 'cyber', name: 'Cyber', fg: '#06b6d4', bg: '#0f172a' },
  { id: 'lava', name: 'Lava', fg: '#f97316', bg: '#1c1917' },
  { id: 'mint', name: 'Mint', fg: '#047857', bg: '#ecfdf5' },
  { id: 'grape', name: 'Grape', fg: '#7c3aed', bg: '#faf5ff' },
]

export const ERROR_LEVELS = [
  { id: 'L', name: 'Low', desc: '~7% recovery' },
  { id: 'M', name: 'Medium', desc: '~15% recovery' },
  { id: 'Q', name: 'Quartile', desc: '~25% recovery' },
  { id: 'H', name: 'High', desc: '~30% recovery' },
]

export const DOT_STYLES = [
  { id: 'square', name: 'Square', desc: 'Classic sharp' },
  { id: 'rounded', name: 'Rounded', desc: 'Soft corners' },
  { id: 'dots', name: 'Dots', desc: 'Circular dots' },
  { id: 'diamond', name: 'Diamond', desc: 'Diamond shape' },
  { id: 'star', name: 'Star', desc: 'Star pattern' },
]

export const FRAME_STYLES = [
  { id: 'none', name: 'None', desc: 'No frame' },
  { id: 'simple', name: 'Simple', desc: 'Clean border' },
  { id: 'rounded', name: 'Rounded', desc: 'Rounded frame' },
  { id: 'badge', name: 'Badge', desc: 'With text label' },
  { id: 'shadow', name: 'Shadow', desc: 'Drop shadow' },
]

export const DEFAULT_OPTIONS = {
  foreground: '#000000',
  background: '#ffffff',
  width: 300,
  rounded: false,
  logo: null,
  errorCorrection: 'M',
  dotStyle: 'square',
  frameStyle: 'none',
  frameText: 'SCAN ME',
  frameColor: '#000000',
}
