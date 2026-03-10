import React from 'react'
import { SOCIAL_PLATFORMS, WIFI_ENCRYPTIONS } from '../utils/constants'
import { IconGlobe, IconText, IconPhone, IconMail, IconWifi, IconContact, IconShare, IconMapPin } from './Icons'

function Input({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1.5 tracking-wide">{label}</label>
      <input
        type={type}
        value={value || ''}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-dark"
      />
    </div>
  )
}

function TextArea({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1.5 tracking-wide">{label}</label>
      <textarea
        value={value || ''}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="input-dark resize-none"
      />
    </div>
  )
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1.5 tracking-wide">{label}</label>
      <select value={value || ''} onChange={e => onChange(e.target.value)} className="input-dark">
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}

const titleMap = {
  url: { icon: IconGlobe, label: 'Website URL', color: 'from-blue-400 to-cyan-400' },
  text: { icon: IconText, label: 'Plain Text', color: 'from-amber-400 to-orange-400' },
  phone: { icon: IconPhone, label: 'Phone Number', color: 'from-green-400 to-emerald-400' },
  email: { icon: IconMail, label: 'Email Address', color: 'from-red-400 to-pink-400' },
  wifi: { icon: IconWifi, label: 'WiFi Login', color: 'from-violet-400 to-purple-400' },
  vcard: { icon: IconContact, label: 'Contact Card', color: 'from-indigo-400 to-blue-400' },
  social: { icon: IconShare, label: 'Social Media', color: 'from-pink-400 to-rose-400' },
  location: { icon: IconMapPin, label: 'Location', color: 'from-teal-400 to-cyan-400' },
}

export default function QRForm({ type, values, onChange }) {
  const set = (key) => (val) => onChange(key, val)
  const info = titleMap[type]
  const Icon = info?.icon

  return (
    <div className="glass-card p-5 space-y-4 animate-in">
      <div className="flex items-center gap-2.5">
        <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${info?.color} flex items-center justify-center`}>
          {Icon && <Icon className="w-4 h-4 text-white" />}
        </div>
        <h3 className="font-semibold text-white/90 text-sm">{info?.label}</h3>
      </div>

      {type === 'url' && (
        <Input label="URL" value={values.url} onChange={set('url')} placeholder="https://example.com" type="url" />
      )}

      {type === 'text' && (
        <TextArea label="Text" value={values.text} onChange={set('text')} placeholder="Enter your text here..." />
      )}

      {type === 'phone' && (
        <Input label="Phone Number" value={values.phone} onChange={set('phone')} placeholder="+1 234 567 890" type="tel" />
      )}

      {type === 'email' && (
        <>
          <Input label="Email Address" value={values.email} onChange={set('email')} placeholder="hello@example.com" type="email" />
          <Input label="Subject (optional)" value={values.subject} onChange={set('subject')} placeholder="Subject line" />
          <TextArea label="Body (optional)" value={values.body} onChange={set('body')} placeholder="Email body text..." />
        </>
      )}

      {type === 'wifi' && (
        <>
          <Input label="Network Name (SSID)" value={values.ssid} onChange={set('ssid')} placeholder="MyWiFiNetwork" />
          <Input label="Password" value={values.password} onChange={set('password')} placeholder="Password" />
          <Select
            label="Encryption"
            value={values.encryption || 'WPA'}
            onChange={set('encryption')}
            options={WIFI_ENCRYPTIONS.map(e => ({ value: e, label: e === 'nopass' ? 'None' : e }))}
          />
          <label className="flex items-center gap-2.5 text-sm text-slate-300 cursor-pointer group">
            <input
              type="checkbox"
              checked={values.hidden || false}
              onChange={e => onChange('hidden', e.target.checked)}
              className="w-4 h-4 rounded border-slate-600 bg-slate-800"
            />
            <span className="group-hover:text-slate-100 transition-colors">Hidden network</span>
          </label>
        </>
      )}

      {type === 'vcard' && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <Input label="First Name" value={values.firstName} onChange={set('firstName')} placeholder="John" />
            <Input label="Last Name" value={values.lastName} onChange={set('lastName')} placeholder="Doe" />
          </div>
          <Input label="Organization" value={values.org} onChange={set('org')} placeholder="Company Inc." />
          <Input label="Title" value={values.title} onChange={set('title')} placeholder="Software Engineer" />
          <Input label="Phone" value={values.phone} onChange={set('phone')} placeholder="+1 234 567 890" type="tel" />
          <Input label="Email" value={values.email} onChange={set('email')} placeholder="john@company.com" type="email" />
          <Input label="Website" value={values.website} onChange={set('website')} placeholder="https://company.com" type="url" />
          <Input label="Address" value={values.address} onChange={set('address')} placeholder="123 Main St, City" />
        </>
      )}

      {type === 'social' && (
        <>
          <Select
            label="Platform"
            value={values.platform || 'twitter'}
            onChange={set('platform')}
            options={SOCIAL_PLATFORMS.map(p => ({ value: p.id, label: p.label }))}
          />
          <Input label="Username" value={values.username} onChange={set('username')} placeholder="yourhandle" />
        </>
      )}

      {type === 'location' && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Latitude" value={values.latitude} onChange={set('latitude')} placeholder="40.7128" />
            <Input label="Longitude" value={values.longitude} onChange={set('longitude')} placeholder="-74.0060" />
          </div>
          <Input label="Label (optional)" value={values.label} onChange={set('label')} placeholder="My Place" />
        </>
      )}
    </div>
  )
}
