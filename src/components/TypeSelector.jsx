import React from 'react'
import { QR_TYPES } from '../utils/constants'
import { IconGlobe, IconText, IconPhone, IconMail, IconWifi, IconContact, IconShare, IconMapPin } from './Icons'

const iconMap = {
  url: IconGlobe,
  text: IconText,
  phone: IconPhone,
  email: IconMail,
  wifi: IconWifi,
  vcard: IconContact,
  social: IconShare,
  location: IconMapPin,
}

const colorMap = {
  url: { active: 'from-blue-500 to-cyan-400', ring: 'ring-blue-500/30', text: 'text-blue-400' },
  text: { active: 'from-amber-500 to-orange-400', ring: 'ring-amber-500/30', text: 'text-amber-400' },
  phone: { active: 'from-green-500 to-emerald-400', ring: 'ring-green-500/30', text: 'text-green-400' },
  email: { active: 'from-red-500 to-pink-400', ring: 'ring-red-500/30', text: 'text-red-400' },
  wifi: { active: 'from-violet-500 to-purple-400', ring: 'ring-violet-500/30', text: 'text-violet-400' },
  vcard: { active: 'from-indigo-500 to-blue-400', ring: 'ring-indigo-500/30', text: 'text-indigo-400' },
  social: { active: 'from-pink-500 to-rose-400', ring: 'ring-pink-500/30', text: 'text-pink-400' },
  location: { active: 'from-teal-500 to-cyan-400', ring: 'ring-teal-500/30', text: 'text-teal-400' },
}

export default function TypeSelector({ selected, onChange }) {
  return (
    <div className="glass-card p-5 animate-in">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-5 rounded-full bg-gradient-to-b from-indigo-400 to-purple-500"></div>
        <h3 className="font-semibold text-white/90 text-sm tracking-wide uppercase">Select Type</h3>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
        {QR_TYPES.map(type => {
          const Icon = iconMap[type.id]
          const colors = colorMap[type.id]
          const isActive = selected === type.id
          return (
            <button
              key={type.id}
              onClick={() => onChange(type.id)}
              className={`group relative flex flex-col items-center gap-1.5 p-3 rounded-2xl transition-all duration-200 text-xs font-medium
                ${isActive
                  ? `bg-gradient-to-br ${colors.active} text-white shadow-lg shadow-${type.id === 'url' ? 'blue' : 'indigo'}-500/20 scale-[1.02] ring-2 ${colors.ring}`
                  : 'bg-white/[0.04] text-slate-400 hover:bg-white/[0.08] hover:text-slate-200'
                }`}
            >
              <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`} />
              <span className="truncate w-full text-center leading-tight">
                {type.label.split(' ')[0]}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
