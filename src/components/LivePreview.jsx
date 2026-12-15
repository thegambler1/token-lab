import { Sparkles, ArrowUpRight, Bell, Check } from 'lucide-react';
import { getReadableForeground } from '../utils/colorMath';

export default function LivePreview({ tokens }) {
  const primaryText = getReadableForeground(tokens.primary);
  const headingSize = `${(1 * Math.pow(tokens.typeScale, 2.3)).toFixed(2)}rem`;
  const subheadingSize = `${(1 * tokens.typeScale).toFixed(2)}rem`;

  return (
    <div
      className="flex-1 p-6 sm:p-10 lg:p-14 flex items-center justify-center transition-colors duration-200 overflow-y-auto"
      style={{ backgroundColor: tokens.bg, color: tokens.text }}
    >
      <div className="max-w-2xl w-full space-y-6">
        {/* Main Feature Card */}
        <div
          className="p-7 sm:p-9 shadow-2xl transition-all duration-200 border"
          style={{
            backgroundColor: tokens.surface,
            borderColor: `${tokens.text}15`,
            borderRadius: `${tokens.radius}px`,
          }}
        >
          <div className="flex items-center justify-between gap-4 mb-5">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1"
              style={{
                backgroundColor: `${tokens.primary}20`,
                color: tokens.primary,
                borderRadius: `${Math.max(4, tokens.radius / 2)}px`,
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Live Component Preview
            </span>

            <span className="text-xs font-mono opacity-60">
              scale: {tokens.typeScale}x · radius: {tokens.radius}px
            </span>
          </div>

          <h2
            className="font-bold tracking-tight leading-tight mb-3 transition-all duration-200"
            style={{ fontSize: headingSize }}
          >
            Design systems built on measurable contrast.
          </h2>

          <p
            className="opacity-80 leading-relaxed mb-7"
            style={{ fontSize: subheadingSize }}
          >
            Every token on the left updates this card in real time—testing visual hierarchy, surface elevation, and WCAG readability before shipping to production.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold transition hover:opacity-90 shadow-sm"
              style={{
                backgroundColor: tokens.primary,
                color: primaryText,
                borderRadius: `${tokens.radius}px`,
              }}
            >
              <span>Deploy Tokens</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              className="px-5 py-2.5 text-sm font-semibold border transition hover:opacity-80"
              style={{
                borderColor: `${tokens.text}28`,
                borderRadius: `${tokens.radius}px`,
              }}
            >
              Inspect Specs
            </button>
          </div>
        </div>

        {/* Secondary Mini UI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Notification / Status Pill */}
          <div
            className="p-4 border flex items-start gap-3 transition-all duration-200"
            style={{
              backgroundColor: tokens.surface,
              borderColor: `${tokens.text}15`,
              borderRadius: `${tokens.radius}px`,
            }}
          >
            <div
              className="p-2 shrink-0"
              style={{
                backgroundColor: `${tokens.primary}20`,
                color: tokens.primary,
                borderRadius: `${Math.max(4, tokens.radius / 2)}px`,
              }}
            >
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">Semantic Alert Token</h3>
              <p className="text-xs opacity-75 mt-0.5 leading-relaxed">
                Subtle tinted surface using 20% primary alpha channel.
              </p>
            </div>
          </div>

          {/* Interactive Input + Badge Preview */}
          <div
            className="p-4 border flex flex-col justify-between gap-2.5 transition-all duration-200"
            style={{
              backgroundColor: tokens.surface,
              borderColor: `${tokens.text}15`,
              borderRadius: `${tokens.radius}px`,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium opacity-80">Token Status</span>
              <span
                className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5"
                style={{
                  backgroundColor: tokens.primary,
                  color: primaryText,
                  borderRadius: `${Math.max(4, tokens.radius / 2)}px`,
                }}
              >
                <Check className="w-3 h-3" /> Ready
              </span>
            </div>
            <div
              className="px-3 py-1.5 text-xs font-mono border opacity-85 truncate"
              style={{
                backgroundColor: tokens.bg,
                borderColor: `${tokens.text}20`,
                borderRadius: `${Math.max(4, tokens.radius * 0.75)}px`,
              }}
            >
              --color-primary: {tokens.primary};
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
