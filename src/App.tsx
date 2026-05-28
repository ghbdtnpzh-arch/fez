import { useState, useEffect, useMemo } from 'react';
import Wheelspin from './components/Wheelspin';
import RaceRandomizer from './components/RaceRandomizer';
import RippleGrid from './components/RippleGrid';
import FlowingMenu from './components/FlowingMenu';
import { Prize, getPrizeRarity, getRarityColor, formatCredits } from './data/cars';
import { getCarPhoto, preloadAllCarImages } from './data/carImages';
import { CreditsIcon, ClothingIcon } from './components/PrizeIcons';

type AppMode = 'normal' | 'super' | 'race';

function App() {
  const [mode, setMode] = useState<AppMode>('normal');
  const [history, setHistory] = useState<Prize[]>([]);
  const [totalCredits, setTotalCredits] = useState(0);
  const [totalCars, setTotalCars] = useState(0);
  const [totalClothing, setTotalClothing] = useState(0);

  useEffect(() => {
    preloadAllCarImages();
  }, []);

  const handleSpinComplete = (prizes: Prize[]) => {
    setHistory(prev => [...prizes, ...prev].slice(0, 50));
    prizes.forEach(prize => {
      if (prize.type === 'credits') {
        setTotalCredits(prev => prev + prize.data.amount);
      } else if (prize.type === 'car') {
        setTotalCars(prev => prev + 1);
        setTotalCredits(prev => prev + prize.data.value);
      } else {
        setTotalClothing(prev => prev + 1);
      }
    });
  };

  const getPrizeLabel = (prize: Prize) => {
    if (prize.type === 'car') return `${prize.data.year} ${prize.data.make} ${prize.data.model}`;
    if (prize.type === 'credits') return `${formatCredits(prize.data.amount)} CR`;
    return prize.data.name;
  };

  const gridColor = mode === 'super' ? '#FFB800' : mode === 'race' ? '#FF4444' : '#4DA6FF';

  const menuItems = useMemo(() => [
    { id: 'normal', text: 'Wheelspin', image: './images/cars/rare.jpg' },
    { id: 'super', text: 'Super Wheelspin', image: './images/cars/legendary.jpg' },
    { id: 'race', text: 'Race Night', image: './images/cars/epic.jpg' },
  ], []);

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: '#000005' }}>

      {/* RippleGrid background */}
      <div className="fixed inset-0 z-0">
        <RippleGrid
          gridColor={gridColor}
          enableRainbow={false}
          rippleIntensity={0.05}
          gridSize={10.0}
          gridThickness={15.0}
          fadeDistance={1.5}
          vignetteStrength={2.0}
          glowIntensity={0.15}
          opacity={0.7}
          gridRotation={0}
          mouseInteraction={true}
          mouseInteractionRadius={1}
        />
      </div>

      {/* Overlay */}
      <div className="fixed inset-0 z-[1] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 30%, rgba(0,0,5,0.15) 0%, rgba(0,0,5,0.4) 60%, rgba(0,0,5,0.7) 100%)' }} />

      {/* Ambient lights */}
      <div className="fixed inset-0 pointer-events-none z-[2]">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-[0.06] blur-3xl"
          style={{ background: mode === 'super' ? '#FFD700' : mode === 'race' ? '#FF4444' : '#0088FF' }} />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full opacity-[0.04] blur-3xl"
          style={{ background: '#8B00FF' }} />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-white/5 backdrop-blur-xl bg-black/40">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-2xl font-black tracking-tighter"
                style={{
                  background: 'linear-gradient(135deg, #00D4FF, #0088FF, #8B00FF)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                FORZA HORIZON 6
              </div>
              <span className="text-white/30 text-xs font-mono hidden sm:block">WHEELSPIN SIMULATOR</span>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5 text-yellow-400">
                <CreditsIcon rarity="Common" size={20} />
                <span className="font-bold">{totalCredits.toLocaleString()} CR</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-blue-400">
                <svg width="18" height="12" viewBox="0 0 60 36" fill="none">
                  <path d="M10 28 L16 14 Q20 8 30 12 L38 16 Q42 10 50 8 L55 12 L58 28" stroke="#4DA6FF" strokeWidth="2" fill="#4DA6FF20" />
                  <circle cx="20" cy="30" r="5" fill="#4DA6FF40" stroke="#4DA6FF" strokeWidth="1.5" />
                  <circle cx="48" cy="30" r="5" fill="#4DA6FF40" stroke="#4DA6FF" strokeWidth="1.5" />
                </svg>
                <span className="font-bold">{totalCars}</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-purple-400">
                <ClothingIcon category="Верх" rarity="Epic" size={20} />
                <span className="font-bold">{totalClothing}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Menu */}
        <div className="max-w-7xl mx-auto px-4 pt-4 pb-2">
          <div className="max-w-3xl mx-auto mb-8">
            <FlowingMenu
              items={menuItems}
              activeId={mode}
              onSelect={(id) => setMode(id as AppMode)}
              speed={12}
              textColor="rgba(255,255,255,0.6)"
              bgColor="rgba(0,0,10,0.4)"
              marqueeBgColor={
                mode === 'race' ? '#FF4444' :
                mode === 'super' ? '#FFB800' : '#0088FF'
              }
              marqueeTextColor="#000010"
              borderColor="rgba(255,255,255,0.08)"
              activeGlow={
                mode === 'race' ? 'rgba(255,68,68,0.15)' :
                mode === 'super' ? 'rgba(255,184,0,0.15)' : 'rgba(0,136,255,0.15)'
              }
            />
          </div>

          {/* Active tab content */}
          <div className="mb-12">
            {mode === 'normal' && (
              <Wheelspin key="normal" isSuper={false} onSpinComplete={handleSpinComplete} />
            )}
            {mode === 'super' && (
              <Wheelspin key="super" isSuper={true} onSpinComplete={handleSpinComplete} />
            )}
            {mode === 'race' && (
              <RaceRandomizer key="race" />
            )}
          </div>

          {/* Rarity Legend — only for wheelspin tabs */}
          {mode !== 'race' && (
            <div className="max-w-2xl mx-auto mb-8">
              <div className="flex flex-wrap justify-center gap-3 text-xs">
                {['Common', 'Rare', 'Epic', 'Legendary', 'Forza Edition'].map(rarity => (
                  <div key={rarity} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: `1px solid ${getRarityColor(rarity)}40`,
                    }}>
                    <div className="w-2 h-2 rounded-full" style={{ background: getRarityColor(rarity) }} />
                    <span style={{ color: getRarityColor(rarity) }}>{rarity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* History — only for wheelspin tabs */}
          {mode !== 'race' && history.length > 0 && (
            <div className="max-w-3xl mx-auto">
              <h3 className="text-lg font-bold text-white/60 mb-4 text-center">
                📜 История выигрышей
              </h3>
              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {history.map((prize, idx) => {
                  const rarity = getPrizeRarity(prize);
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 hover:bg-white/5 backdrop-blur-sm"
                      style={{
                        background: 'rgba(0,0,0,0.35)',
                        borderLeft: `3px solid ${getRarityColor(rarity)}`,
                      }}
                    >
                      {prize.type === 'car' ? (
                        <div className="w-12 h-8 flex-shrink-0 flex items-center justify-center overflow-hidden rounded">
                          <img
                            src={getCarPhoto(prize.data.make, prize.data.model, prize.data.rarity)}
                            alt=""
                            className="w-full h-full object-cover rounded"
                            loading="lazy"
                          />
                        </div>
                      ) : prize.type === 'credits' ? (
                        <div className="w-12 h-8 flex-shrink-0 flex items-center justify-center">
                          <CreditsIcon rarity={rarity} size={28} />
                        </div>
                      ) : (
                        <div className="w-12 h-8 flex-shrink-0 flex items-center justify-center">
                          <ClothingIcon category={prize.data.category} rarity={rarity} size={28} />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="text-white font-medium text-sm truncate">
                          {getPrizeLabel(prize)}
                        </div>
                        <div className="text-xs" style={{ color: getRarityColor(rarity) }}>
                          {rarity} {prize.type === 'clothing' ? `• ${prize.data.category}` : ''}
                        </div>
                      </div>
                      {prize.type === 'car' && (
                        <div className="text-yellow-400/70 text-xs font-mono">
                          {prize.data.value.toLocaleString()} CR
                        </div>
                      )}
                      {prize.type === 'credits' && (
                        <div className="text-yellow-400 text-sm font-bold">
                          +{formatCredits(prize.data.amount)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="text-center mt-12 pb-8">
            <p className="text-white/20 text-xs">
              Фан-проект • Не связан с Playground Games / Turn 10 Studios / Xbox Game Studios
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
