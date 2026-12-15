import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { getWcagStatus } from '../utils/colorMath';

export default function ContrastBadge({ label, ratio }) {
  const status = getWcagStatus(ratio);

  return (
    <div className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-2.5">
      <div className="flex justify-between items-center">
        <span className="text-xs font-medium text-zinc-400">{label}</span>
        <span className="font-mono font-bold text-sm text-zinc-100">{ratio}:1</span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 text-[11px] font-medium">
        <div
          className={`flex items-center justify-center gap-1 py-1 px-1.5 rounded ${
            status.aaLarge
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
              : 'bg-red-500/15 text-red-400 border border-red-500/20'
          }`}
        >
          {status.aaLarge ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
          <span>AA Large</span>
        </div>

        <div
          className={`flex items-center justify-center gap-1 py-1 px-1.5 rounded ${
            status.aaNormal
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
              : 'bg-red-500/15 text-red-400 border border-red-500/20'
          }`}
        >
          {status.aaNormal ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
          <span>AA Text</span>
        </div>

        <div
          className={`flex items-center justify-center gap-1 py-1 px-1.5 rounded ${
            status.aaaNormal
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
              : 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
          }`}
        >
          {status.aaaNormal ? (
            <CheckCircle2 className="w-3 h-3" />
          ) : (
            <AlertTriangle className="w-3 h-3" />
          )}
          <span>AAA</span>
        </div>
      </div>
    </div>
  );
}
