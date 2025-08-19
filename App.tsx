import React, { useState, useMemo } from "react";
import { TabKey } from './types';
import { TABS } from './constants';
import { useAudioEngine } from './hooks/useAudioEngine';
import { useProgress } from './hooks/useProgress';
import { Button } from './components/ui/Button';
import { ImageBanner } from './components/ui/ImageBanner';
import { RewardsGallery } from './features/rewards/RewardsGallery';

import { AdsUnit } from './features/ads/AdsUnit';
import { PresentSimpleUnit } from './features/presentSimple/PresentSimpleUnit';
import { AdverbsUnit } from './features/adverbs/AdverbsUnit';
import { ThirdPersonUnit } from './features/thirdPerson/ThirdPersonUnit';
import { VolcanoUnit } from './features/volcano/VolcanoUnit';
import { DevTests } from './features/dev/DevTests';

export default function App() {
  const [tab, setTab] = useState<TabKey>(TabKey.Ads);
  const [showTests, setShowTests] = useState(false);
  const [hpTheme, setHpTheme] = useState(true);
  const [showRewards, setShowRewards] = useState(false);

  const { isPlaying, toggleMusic, volume, setVolume } = useAudioEngine(0.06);
  const { progress, completeUnit, resetProgress } = useProgress();

  const parchmentStyle: React.CSSProperties = useMemo(() => (
    hpTheme ? {
      backgroundImage: `radial-gradient(rgba(0,0,0,.05) 1px, transparent 1px), linear-gradient(180deg, #f8ecd1, #fdf7e3)`,
      backgroundSize: '12px 12px, auto',
    } : {}
  ), [hpTheme]);

  const activeTabData = TABS.find(t => t.key === tab);

  const renderContent = () => {
    const onUnitComplete = () => completeUnit(tab);

    switch (tab) {
      case TabKey.Ads: return <AdsUnit onUnitComplete={onUnitComplete} />;
      case TabKey.Present: return <PresentSimpleUnit onUnitComplete={onUnitComplete} />;
      case TabKey.Adverbs: return <AdverbsUnit onUnitComplete={onUnitComplete} />;
      case TabKey.Third: return <ThirdPersonUnit onUnitComplete={onUnitComplete} />;
      case TabKey.Volcano: return <VolcanoUnit onUnitComplete={onUnitComplete} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen text-stone-800" style={parchmentStyle}>
      <header className="sticky top-0 z-10 backdrop-blur bg-amber-50/80 border-b border-amber-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-700 text-white grid place-items-center text-xl">⚡</div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold">English Review — Paulina at Hogwarts</h1>
              <p className="text-sm text-stone-600">Wizard Ads · Present Simple Spells · Frequency Charms · 3rd‑Person Rules · Volcanoes</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            {TABS.map(({ key, text }) => (
              <button key={key} onClick={() => setTab(key)} className={`px-3 py-2 rounded-xl text-sm font-semibold border ${tab === key ? 'bg-indigo-700 text-white border-indigo-700' : 'bg-white hover:bg-gray-50 border-gray-200'}`}>{text}</button>
            ))}
            <button onClick={() => setShowTests(s => !s)} className={`px-3 py-2 rounded-xl text-sm font-semibold border ${showTests ? 'bg-indigo-700 text-white border-indigo-700' : 'bg-white hover:bg-gray-50 border-gray-200'}`}>🧪 Tests</button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 pb-3 flex flex-wrap gap-3 items-center">
          <Button variant="ghost" onClick={() => setHpTheme(v => !v)} active={hpTheme}>🪄 Wizard theme</Button>
          <Button variant="ghost" onClick={() => setShowRewards(true)}>My Wands 🪄</Button>

          <div className="flex items-center gap-2">
            <Button variant={isPlaying ? 'success' : 'primary'} onClick={toggleMusic}>{isPlaying ? '⏸ Pause music' : '▶️ Play music'}</Button>
            <label className="text-xs">vol</label>
            <input aria-label="music volume" type="range" min={0} max={0.3} step={0.01} value={volume} onChange={e => setVolume(parseFloat(e.target.value))} className="accent-indigo-700" />
          </div>
          <span className="text-xs text-stone-600">Ambient, royalty‑free wizard vibes (synth). Starts only on click 🧙‍♀️</span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 grid gap-6">
        {activeTabData && <ImageBanner src={activeTabData.imageUrl} alt={activeTabData.imageAlt} />}
        {renderContent()}
        {showTests && <DevTests />}
      </main>

      <footer className="max-w-6xl mx-auto px-4 pb-12 text-center text-xs text-stone-600">
        Hecho con cariño para Paulina 💖 · Tip: ¡estudia 15–20 minutos por sección y vuelve otro día! · ⚠️ La música es generada en el navegador.
      </footer>

      <RewardsGallery 
        isOpen={showRewards}
        onClose={() => setShowRewards(false)}
        progress={progress}
        onReset={resetProgress}
      />
    </div>
  );
}
