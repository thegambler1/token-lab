import { useState } from 'react';
import { Copy, Check, Code2 } from 'lucide-react';
import {
  generateCssVariables,
  generateTailwindConfig,
  generateJsonTokens,
} from '../utils/codeGenerator';

export default function ExportBar({ tokens }) {
  const [format, setFormat] = useState('css');
  const [copied, setCopied] = useState(false);

  const codeMap = {
    css: generateCssVariables(tokens),
    tailwind: generateTailwindConfig(tokens),
    json: generateJsonTokens(tokens),
  };

  const activeCode = codeMap[format];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="border-t border-zinc-800 bg-zinc-950 p-5 sm:p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-emerald-400" />
            <div className="flex gap-1.5">
              {[
                { id: 'css', label: 'CSS Variables' },
                { id: 'tailwind', label: 'Tailwind Config' },
                { id: 'json', label: 'Design Tokens JSON' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFormat(tab.id)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-md transition ${
                    format === tab.id
                      ? 'bg-emerald-500 text-zinc-950'
                      : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-100 px-3.5 py-1.5 rounded-md transition"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copied to Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Snippet</span>
              </>
            )}
          </button>
        </div>

        <pre className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 text-xs font-mono text-zinc-300 overflow-x-auto max-h-44 leading-relaxed">
          <code>{activeCode}</code>
        </pre>
      </div>
    </section>
  );
}
