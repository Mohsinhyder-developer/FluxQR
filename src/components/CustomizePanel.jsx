import React, { useState } from 'react'
import { IconPalette, IconUpload, IconX, IconCheck, IconShield, IconDroplet, IconGrid, IconFrame } from './Icons'
import { COLOR_PRESETS, ERROR_LEVELS, DOT_STYLES, FRAME_STYLES } from '../utils/constants'

export default function CustomizePanel({ options, onChange }) {
  const [showPresets, setShowPresets] = useState(false)
  const [activeSection, setActiveSection] = useState('colors')

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => onChange('logo', reader.result)
    reader.readAsDataURL(file)
  }

  const applyPreset = (preset) => {
    onChange('foreground', preset.fg)
    onChange('background', preset.bg)
  }

  const tabs = [
    { id: 'colors', label: 'Colors', icon: IconDroplet },
    { id: 'style', label: 'Style', icon: IconGrid },
    { id: 'frame', label: 'Frame', icon: IconFrame },
    { id: 'advanced', label: 'Advanced', icon: IconShield },
  ]

  return (
    <div className="glass-card-elevated p-5 animate-in">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-500 flex items-center justify-center shadow-lg shadow-fuchsia-500/20 relative">
          <IconPalette className="w-4 h-4 text-white" />
          <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-500 blur-md opacity-25" />
        </div>
        <h3 className="font-semibold text-white/90 text-sm">Customize Design</h3>
      </div>

      {/* Section Tabs */}
      <div className="flex gap-1 mb-4 p-1 bg-white/[0.03] rounded-xl border border-white/[0.06]">
        {tabs.map(tab => {
          const TabIcon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium transition-all
                ${activeSection === tab.id
                  ? 'bg-indigo-500/20 text-indigo-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-300 hover:bg-white/[0.04]'
                }`}
            >
              <TabIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          )
        })}
      </div>

      <div className="space-y-4">
        {/* COLORS SECTION */}
        {activeSection === 'colors' && (
          <>
            {/* Color Presets */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-slate-400 tracking-wide flex items-center gap-1.5">
                  <IconDroplet className="w-3.5 h-3.5" />
                  Color Presets
                </label>
                <button
                  onClick={() => setShowPresets(!showPresets)}
                  className="text-[10px] font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  {showPresets ? 'Hide' : 'Show all'}
                </button>
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {(showPresets ? COLOR_PRESETS : COLOR_PRESETS.slice(0, 6)).map(preset => (
                  <button
                    key={preset.id}
                    onClick={() => applyPreset(preset)}
                    className={`group relative h-8 rounded-lg border transition-all overflow-hidden hover:scale-105
                      ${options.foreground === preset.fg && options.background === preset.bg
                        ? 'border-indigo-500 ring-1 ring-indigo-500/30 scale-105'
                        : 'border-white/[0.08] hover:border-white/[0.15]'
                      }`}
                    title={preset.name}
                  >
                    <div className="absolute inset-0" style={{ background: preset.bg }} />
                    <div className="absolute inset-[6px] rounded" style={{ background: preset.fg }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2 tracking-wide">QR Color</label>
                <div className="flex items-center gap-3 bg-white/[0.04] rounded-xl p-2.5 border border-white/[0.06]">
                  <input
                    type="color"
                    value={options.foreground}
                    onChange={e => onChange('foreground', e.target.value)}
                    className="w-9 h-9 rounded-lg cursor-pointer flex-shrink-0"
                  />
                  <span className="text-xs text-slate-400 font-mono tracking-wider">{options.foreground}</span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2 tracking-wide">Background</label>
                <div className="flex items-center gap-3 bg-white/[0.04] rounded-xl p-2.5 border border-white/[0.06]">
                  <input
                    type="color"
                    value={options.background}
                    onChange={e => onChange('background', e.target.value)}
                    className="w-9 h-9 rounded-lg cursor-pointer flex-shrink-0"
                  />
                  <span className="text-xs text-slate-400 font-mono tracking-wider">{options.background}</span>
                </div>
              </div>
            </div>
          </>
        )}

        {/* STYLE SECTION */}
        {activeSection === 'style' && (
          <>
            {/* Dot Style */}
            <div>
              <label className="text-xs font-medium text-slate-400 tracking-wide flex items-center gap-1.5 mb-2">
                <IconGrid className="w-3.5 h-3.5" />
                Dot Pattern
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {DOT_STYLES.map(style => (
                  <button
                    key={style.id}
                    onClick={() => {
                      onChange('dotStyle', style.id)
                      onChange('rounded', style.id === 'rounded')
                    }}
                    className={`py-2.5 px-1 rounded-lg text-center transition-all 
                      ${(options.dotStyle || 'square') === style.id
                        ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 ring-1 ring-indigo-500/20'
                        : 'bg-white/[0.04] text-slate-400 border border-white/[0.06] hover:bg-white/[0.08]'
                      }`}
                  >
                    <span className="block text-lg mb-0.5">
                      {style.id === 'square' ? '■' : style.id === 'rounded' ? '▣' : style.id === 'dots' ? '●' : style.id === 'diamond' ? '◆' : '★'}
                    </span>
                    <span className="block text-[10px] leading-tight">{style.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-slate-400 tracking-wide">Size</label>
                <span className="text-xs text-indigo-400 font-semibold tabular-nums">{options.width}px</span>
              </div>
              <input
                type="range"
                min={100}
                max={800}
                step={50}
                value={options.width}
                onChange={e => onChange('width', Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>Small</span><span>Large</span>
              </div>
            </div>

            {/* Logo Upload */}
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2 tracking-wide">Center Logo</label>
              {options.logo ? (
                <div className="flex items-center gap-3 p-3 bg-white/[0.04] rounded-xl border border-white/[0.06]">
                  <img src={options.logo} className="w-10 h-10 rounded-lg object-cover" alt="Logo" />
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium">
                      <IconCheck className="w-3.5 h-3.5" />
                      Logo added
                    </div>
                  </div>
                  <button
                    onClick={() => onChange('logo', null)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"
                  >
                    <IconX className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="flex items-center gap-3 p-3.5 bg-white/[0.04] rounded-xl border border-dashed border-white/[0.1] cursor-pointer hover:bg-white/[0.06] hover:border-indigo-500/30 transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center group-hover:bg-indigo-500/10 transition-colors">
                    <IconUpload className="w-4.5 h-4.5 text-slate-400 group-hover:text-indigo-400 transition-colors" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-300 font-medium group-hover:text-white transition-colors">Upload logo</p>
                    <p className="text-xs text-slate-500">PNG, JPG or SVG</p>
                  </div>
                  <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                </label>
              )}
            </div>
          </>
        )}

        {/* FRAME SECTION */}
        {activeSection === 'frame' && (
          <>
            <div>
              <label className="text-xs font-medium text-slate-400 tracking-wide flex items-center gap-1.5 mb-2">
                <IconFrame className="w-3.5 h-3.5" />
                Frame Style
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {FRAME_STYLES.map(style => (
                  <button
                    key={style.id}
                    onClick={() => onChange('frameStyle', style.id)}
                    className={`py-2.5 px-1 rounded-lg text-center transition-all
                      ${(options.frameStyle || 'none') === style.id
                        ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 ring-1 ring-indigo-500/20'
                        : 'bg-white/[0.04] text-slate-400 border border-white/[0.06] hover:bg-white/[0.08]'
                      }`}
                  >
                    <span className="block text-xs font-bold">{style.name}</span>
                    <span className="block text-[9px] text-slate-500 mt-0.5">{style.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {(options.frameStyle && options.frameStyle !== 'none') && (
              <>
                {options.frameStyle === 'badge' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-2 tracking-wide">Badge Text</label>
                    <input
                      type="text"
                      value={options.frameText || 'SCAN ME'}
                      onChange={e => onChange('frameText', e.target.value)}
                      placeholder="SCAN ME"
                      maxLength={30}
                      className="input-dark"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-2 tracking-wide">Frame Color</label>
                  <div className="flex items-center gap-3 bg-white/[0.04] rounded-xl p-2.5 border border-white/[0.06]">
                    <input
                      type="color"
                      value={options.frameColor || '#000000'}
                      onChange={e => onChange('frameColor', e.target.value)}
                      className="w-9 h-9 rounded-lg cursor-pointer flex-shrink-0"
                    />
                    <span className="text-xs text-slate-400 font-mono tracking-wider">{options.frameColor || '#000000'}</span>
                  </div>
                </div>
              </>
            )}
          </>
        )}

        {/* ADVANCED SECTION */}
        {activeSection === 'advanced' && (
          <>
            {/* Error Correction */}
            <div>
              <label className="text-xs font-medium text-slate-400 tracking-wide flex items-center gap-1.5 mb-2">
                <IconShield className="w-3.5 h-3.5" />
                Error Correction
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {ERROR_LEVELS.map(level => (
                  <button
                    key={level.id}
                    onClick={() => onChange('errorCorrection', level.id)}
                    className={`py-2 px-1 rounded-lg text-center transition-all text-xs font-medium
                      ${options.errorCorrection === level.id
                        ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                        : 'bg-white/[0.04] text-slate-400 border border-white/[0.06] hover:bg-white/[0.08]'
                      }`}
                  >
                    <span className="block font-bold text-sm">{level.id}</span>
                    <span className="block text-[9px] text-slate-500 mt-0.5">{level.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Info panel */}
            <div className="p-3 bg-indigo-500/[0.06] border border-indigo-500/10 rounded-xl">
              <p className="text-xs text-indigo-300/80 leading-relaxed">
                Higher error correction allows the QR code to be readable even if partially damaged. Level H is recommended when using a center logo.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
