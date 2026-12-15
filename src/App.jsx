import { useState, useEffect } from 'react';
import ControlPanel, { PRESETS } from './components/ControlPanel';
import LivePreview from './components/LivePreview';
import ExportBar from './components/ExportBar';

function getInitialTokens() {
  const params = new URLSearchParams(window.location.search);
  const bg = params.get('bg');
  const surface = params.get('surface');
  const primary = params.get('primary');
  const text = params.get('text');
  const radius = params.get('radius');
  const scale = params.get('scale');

  if (bg && surface && primary && text) {
    return {
      name: 'Shared Theme',
      bg: `#${bg.replace('#', '')}`,
      surface: `#${surface.replace('#', '')}`,
      primary: `#${primary.replace('#', '')}`,
      text: `#${text.replace('#', '')}`,
      radius: radius ? Number(radius) : 12,
      typeScale: scale ? Number(scale) : 1.25,
    };
  }
  return PRESETS[0];
}

export default function App() {
  const [tokens, setTokens] = useState(getInitialTokens);
  const [sharedCopied, setSharedCopied] = useState(false);

  // Sync token state into URL query string without reloading
  useEffect(() => {
    const params = new URLSearchParams();
    params.set('bg', tokens.bg.replace('#', ''));
    params.set('surface', tokens.surface.replace('#', ''));
    params.set('primary', tokens.primary.replace('#', ''));
    params.set('text', tokens.text.replace('#', ''));
    params.set('radius', String(tokens.radius));
    params.set('scale', String(tokens.typeScale));

    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, '', newUrl);
  }, [tokens]);

  const handleShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setSharedCopied(true);
    setTimeout(() => setSharedCopied(false), 2000);
  };

  const handleReset = () => {
    setTokens(PRESETS[0]);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col lg:flex-row font-sans">
      <ControlPanel
        tokens={tokens}
        setTokens={setTokens}
        onReset={handleReset}
        onShareLink={handleShareLink}
        sharedCopied={sharedCopied}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <LivePreview tokens={tokens} />
        <ExportBar tokens={tokens} />
      </main>
    </div>
  );
}
