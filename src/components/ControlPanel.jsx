import { Sliders, RotateCcw, Share2, Check } from 'lucide-react';
import ContrastBadge from './ContrastBadge';
import { getContrastRatio, getReadableForeground } from '../utils/colorMath';

export const PRESETS = [
  {
    name: 'Obsidian Mint',
    bg: '#09090b',
    surface: '#18181b',
    primary: '#10b981',
    text: '#fafafa',
    radius: 12,
    typeScale: 1.25,
  },
  {
    name: 'Editorial Paper',
    bg: '#fafaf9',
    surface: '#ffffff',
    primary: '#18181b',
    text: '#09090b',
    radius: 4,
    typeScale: 1.333,
  },
  {
    name: 'Cyber Indigo',
    bg: '#0f172a',
    surface: '#1e293b',
    primary: '#6366f1',
    text: '#f8fafc',
    radius: 16,
    typeScale: 1.2,
  },
  {
    name: 'Warm Terracotta',
    bg: '#1c1917',
    surface: '#292524',
    primary: '#f97316',
    text: '#fafaf9',
    radius: 8,
    typeScale: 1.25,
  },
];

export default function ControlPanel({
  tokens,
  setTokens,
  onReset,
  onShareLink,
  sharedCopied,
}) {
  const surfaceTextContrast = getContrastRatio(tokens.surface, tokens.text);
  const primaryFg = getReadableForeground(tokens.primary);
  const primaryBtnContrast = getContrastRatio(tokens.primary, primaryFg);

  const handleHexInput = (key, value) => {
    setTokens((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <aside className="w-full lg:w-96 border-b lg:border-b-0 lg:border-r border-zinc-800 p-6 flex flex-col gap-6 bg-zinc-900/50 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30">
            <Sliders className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <h1 className="font-bold tracking-tight text-base leading-none">TokenLab</h1>
            <p className="text-[11px] text-zinc-400 mt-1">Design Token & WCAG Playground</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={onShareLink}
            title="Copy shareable theme URL"
            className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition"
          >
            {sharedCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Linked</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </>
            )}
          </button>
          <button
            onClick={onReset}
            title="Reset to default theme"
            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Presets */}
      <div>
        <label className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold block mb-2">
          Curated Presets
        </label>
        <div className="grid grid-cols-2 gap-2">
          {PRESETS.map((preset) => {
            const isActive =
              preset.bg === tokens.bg &&
              preset.primary === tokens.primary &&
              preset.surface === tokens.surface;
            return (
              <button
                key={preset.name}
                onClick={() => setTokens(preset)}
                className={`flex items-center gap-2 text-xs py-2 px-2.5 rounded-lg border transition text-left ${
                  isActive
                    ? 'border-emerald-500/60 bg-zinc-800 text-white'
                    : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900 text-zinc-300'
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/20"
                  style={{ backgroundColor: preset.primary }}
                />
                <span className="truncate">{preset.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Pickers */}
      <div className="space-y-2.5">
        <label className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold block">
          Color Tokens
        </label>
        {[
          { key: 'bg', label: 'Canvas Background' },
          { key: 'surface', label: 'Surface / Card' },
          { key: 'primary', label: 'Primary Accent' },
          { key: 'text', label: 'Body Text' },
        ].map(({ key, label }) => (
          <div
            key={key}
            className="flex items-center justify-between bg-zinc-900 px-3 py-2 rounded-lg border border-zinc-800"
          >
            <span className="text-xs text-zinc-300">{label}</span>
            <div className="flex items-center gap-2">
              <input
                type="text"
                maxLength={7}
                value={tokens[key]}
                onChange={(e) => handleHexInput(key, e.target.value)}
                className="w-16 bg-transparent text-right text-xs font-mono text-zinc-400 focus:text-zinc-100 focus:outline-none uppercase"
              />
              <input
                type="color"
                value={/^#[0-9A-Fa-f]{6}$/.test(tokens[key]) ? tokens[key] : '#000000'}
                onChange={(e) => handleHexInput(key, e.target.value)}
                className="w-6 h-6 rounded cursor-pointer bg-transparent"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Shape & Typography Scale */}
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs text-zinc-400 mb-1.5">
            <span>Border Radius</span>
            <span className="font-mono text-zinc-200">{tokens.radius}px</span>
          </div>
          <input
            type="range"
            min="0"
            max="24"
            value={tokens.radius}
            onChange={(e) => setTokens({ ...tokens, radius: Number(e.target.value) })}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs text-zinc-400 mb-1.5">
            <span>Modular Type Scale</span>
            <span className="font-mono text-zinc-200">{tokens.typeScale}x</span>
          </div>
          <select
            value={tokens.typeScale}
            onChange={(e) => setTokens({ ...tokens, typeScale: Number(e.target.value) })}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
          >
            <option value={1.125}>1.125 — Major Second (Compact UI)</option>
            <option value={1.2}>1.200 — Minor Third (Balanced)</option>
            <option value={1.25}>1.250 — Major Third (Modern Web)</option>
            <option value={1.333}>1.333 — Perfect Fourth (Editorial)</option>
          </select>
        </div>
      </div>

      {/* Real-time WCAG Contrast Audit */}
      <div className="space-y-2.5">
        <label className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold block">
          Live WCAG 2.1 Audit
        </label>
        <ContrastBadge label="Text on Surface" ratio={surfaceTextContrast} />
        <ContrastBadge label="Primary Button Label" ratio={primaryBtnContrast} />
      </div>
    </aside>
  );
}
