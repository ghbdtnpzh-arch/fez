import { useState, useRef, useCallback, useEffect } from 'react';
import { Prize, generateWheelItems, getPrizeRarity, getRarityGlow, getRarityColor, formatCredits } from '../data/cars';
import { getCarPhoto } from '../data/carImages';
import WheelspinItem from './WheelspinItem';
import ASCIIText from './ASCIIText';
import { CreditsIcon, ClothingIcon } from './PrizeIcons';
import confetti from 'canvas-confetti';
import { playSpinStart, playWinByRarity, playButtonClick } from '../utils/sounds';

const ITEM_WIDTH = 120;
const ITEM_GAP = 12;
const TOTAL_ITEMS = 60;

// Компонент картинки результата с SVG-fallback
function ResultCarImage({ src, alt, rarity }: { src: string; alt: string; rarity: string }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const color = getRarityColor(rarity);
  
  return (
    <div className="w-full h-[140px] rounded-xl overflow-hidden mb-3 relative"
      style={{ background: `linear-gradient(135deg, ${color}15, ${color}05)` }}>
      {(!loaded || error) && (
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="80" height="48" viewBox="0 0 120 60" fill="none">
            <path d="M20 45 L30 25 Q35 18 45 22 L55 28 Q60 20 70 18 L90 18 Q100 20 105 30 L108 45" stroke={color} strokeWidth="2.5" fill={`${color}20`} strokeLinejoin="round" />
            <ellipse cx="38" cy="48" rx="10" ry="10" fill={`${color}40`} stroke={color} strokeWidth="2" />
            <ellipse cx="90" cy="48" rx="10" ry="10" fill={`${color}40`} stroke={color} strokeWidth="2" />
            <ellipse cx="38" cy="48" rx="4" ry="4" fill={color} fillOpacity="0.6" />
            <ellipse cx="90" cy="48" rx="4" ry="4" fill={color} fillOpacity="0.6" />
            <path d="M45 22 L48 30 L68 30 L70 18" fill={`${color}15`} stroke={color} strokeWidth="1" />
          </svg>
        </div>
      )}
      {!error && (
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
const WINNING_INDEX = 45;

interface WheelspinProps {
  isSuper?: boolean;
  onSpinComplete?: (prizes: Prize[]) => void;
}

function SingleReel({ 
  onComplete, 
  delay = 0,
  reelIndex = 0,
}: { 
  onComplete: (prize: Prize) => void; 
  delay?: number;
  reelIndex?: number;
}) {
  const [items, setItems] = useState<Prize[]>([]);
  const [, setIsSpinning] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [winningPrize, setWinningPrize] = useState<Prize | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const spin = useCallback(() => {
    const newItems = generateWheelItems(TOTAL_ITEMS);
    setItems(newItems);
    setIsSpinning(true);
    setIsDone(false);
    setWinningPrize(null);

    if (stripRef.current) {
      stripRef.current.style.transition = 'none';
      stripRef.current.style.transform = 'translateX(0)';
    }

    const spinDelay = delay * 200;

    setTimeout(() => {
      if (stripRef.current && containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const centerOffset = containerWidth / 2 - ITEM_WIDTH / 2;
        const targetX = WINNING_INDEX * (ITEM_WIDTH + ITEM_GAP) - centerOffset;
        const spinDuration = 3.5 + delay * 0.7;
        
        stripRef.current.style.transition = `transform ${spinDuration}s cubic-bezier(0.12, 0.87, 0.22, 1)`;
        stripRef.current.style.transform = `translateX(-${targetX}px)`;

        setTimeout(() => {
          setIsSpinning(false);
          setIsDone(true);
          const prize = newItems[WINNING_INDEX];
          setWinningPrize(prize);
          
          // Play win sound
          const rarity = getPrizeRarity(prize);
          playWinByRarity(rarity);
          
          onComplete(prize);
        }, spinDuration * 1000 + 100);
      }
    }, 50 + spinDelay);
  }, [delay, onComplete]);

  useEffect(() => {
    const handler = () => spin();
    window.addEventListener(`spin-reel-${reelIndex}`, handler);
    return () => window.removeEventListener(`spin-reel-${reelIndex}`, handler);
  }, [spin, reelIndex]);

  return (
    <div className="relative">
      <div 
        ref={containerRef}
        className="relative overflow-hidden rounded-2xl"
        style={{
          height: 160,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(10,15,30,0.95) 50%, rgba(0,0,0,0.9) 100%)',
          boxShadow: isDone && winningPrize 
            ? getRarityGlow(getPrizeRarity(winningPrize))
            : 'inset 0 0 40px rgba(0,0,0,0.6)',
          border: isDone && winningPrize 
            ? `1px solid ${getRarityColor(getPrizeRarity(winningPrize))}50`
            : '1px solid rgba(255,255,255,0.05)',
          transition: 'box-shadow 0.5s, border-color 0.5s',
        }}
      >
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-20 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, rgba(0,0,15,1) 0%, rgba(0,0,15,0.8) 40%, transparent 100%)' }} />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-32 z-20 pointer-events-none"
          style={{ background: 'linear-gradient(270deg, rgba(0,0,15,1) 0%, rgba(0,0,15,0.8) 40%, transparent 100%)' }} />
        
        {/* Center indicator bracket */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[128px] -translate-x-1/2 z-10 pointer-events-none">
          {/* Left bracket line */}
          <div className="absolute left-0 top-2 bottom-2 w-[2px]"
            style={{ background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.6), transparent)' }} />
          {/* Right bracket line */}
          <div className="absolute right-0 top-2 bottom-2 w-[2px]"
            style={{ background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.6), transparent)' }} />
          {/* Background glow */}
          <div className="absolute inset-0 rounded"
            style={{ background: 'rgba(255,255,255,0.02)' }} />
        </div>

        {/* Top arrow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
          <div className="w-0 h-0" style={{
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderTop: '10px solid rgba(255,255,255,0.8)',
          }} />
        </div>
        {/* Bottom arrow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
          <div className="w-0 h-0" style={{
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderBottom: '10px solid rgba(255,255,255,0.8)',
          }} />
        </div>

        <div 
          ref={stripRef}
          className="flex items-center gap-3 absolute top-[10px] left-0"
          style={{ willChange: 'transform' }}
        >
          {items.map((item, idx) => (
            <WheelspinItem 
              key={idx} 
              prize={item} 
              isWinning={isDone && idx === WINNING_INDEX}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Wheelspin({ isSuper = false, onSpinComplete }: WheelspinProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [results, setResults] = useState<Prize[]>([]);
  const [showResult, setShowResult] = useState(false);
  const reelCount = isSuper ? 3 : 1;
  const completedReels = useRef(0);

  const handleSpin = () => {
    if (isSpinning) return;
    playButtonClick();
    setTimeout(() => playSpinStart(), 100);
    setIsSpinning(true);
    setResults([]);
    setShowResult(false);
    completedReels.current = 0;

    for (let i = 0; i < reelCount; i++) {
      window.dispatchEvent(new Event(`spin-reel-${i}`));
    }
  };

  const handleReelComplete = useCallback((prize: Prize) => {
    setResults(prev => {
      const newResults = [...prev, prize];
      completedReels.current++;
      
      if (completedReels.current >= reelCount) {
        setTimeout(() => {
          setIsSpinning(false);
          setShowResult(true);
          
          // Confetti for epic+ prizes
          const bestRarity = newResults.reduce((best, p) => {
            const r = getPrizeRarity(p);
            const order = { Common: 0, Rare: 1, Epic: 2, Legendary: 3, 'Forza Edition': 4 };
            return (order[r as keyof typeof order] || 0) > (order[best as keyof typeof order] || 0) ? r : best;
          }, 'Common');
          
          if (['Epic', 'Legendary', 'Forza Edition'].includes(bestRarity)) {
            const colors = newResults.map(p => getRarityColor(getPrizeRarity(p)));
            
            // Big center burst
            confetti({
              particleCount: bestRarity === 'Legendary' || bestRarity === 'Forza Edition' ? 200 : 100,
              spread: bestRarity === 'Legendary' || bestRarity === 'Forza Edition' ? 120 : 80,
              origin: { y: 0.5 },
              colors,
              gravity: 0.8,
            });
            
            // Side bursts for Legendary
            if (bestRarity === 'Legendary' || bestRarity === 'Forza Edition') {
              setTimeout(() => {
                confetti({
                  particleCount: 100,
                  angle: 60,
                  spread: 55,
                  origin: { x: 0, y: 0.65 },
                  colors,
                });
                confetti({
                  particleCount: 100,
                  angle: 120,
                  spread: 55,
                  origin: { x: 1, y: 0.65 },
                  colors,
                });
              }, 400);
              setTimeout(() => {
                confetti({
                  particleCount: 60,
                  spread: 100,
                  origin: { y: 0.4 },
                  colors,
                  gravity: 1.2,
                });
              }, 800);
            }
          }
          
          onSpinComplete?.(newResults);
        }, 500);
      }
      return newResults;
    });
  }, [reelCount, onSpinComplete]);

  const getPrizeDescription = (prize: Prize) => {
    if (prize.type === 'car') {
      return `${prize.data.year} ${prize.data.make} ${prize.data.model}`;
    }
    if (prize.type === 'credits') {
      return `${prize.data.amount.toLocaleString()} CR`;
    }
    return `${prize.data.name}`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* ASCII Header */}
      <div className="text-center mb-8">
        <div className="w-full h-[100px] md:h-[130px] relative">
          <ASCIIText
            text={isSuper ? 'SUPER WHEELSPIN' : 'WHEELSPIN'}
            asciiFontSize={8}
            textFontSize={200}
            textColor={isSuper ? '#FFD700' : '#00D4FF'}
            planeBaseHeight={8}
            enableWaves={true}
            gradientColors={
              isSuper
                ? 'radial-gradient(circle, #FFD700 0%, #FF6B00 50%, #FFB800 100%)'
                : 'radial-gradient(circle, #00D4FF 0%, #0088FF 50%, #4DA6FF 100%)'
            }
          />
        </div>
        <p className="text-white/40 text-sm mt-2 font-medium">
          {isSuper ? '✨ Три приза одним вращением!' : 'Нажмите кнопку, чтобы крутить!'}
        </p>
      </div>

      {/* Reels */}
      <div className="space-y-5 mb-10">
        {Array.from({ length: reelCount }).map((_, i) => (
          <SingleReel
            key={i}
            reelIndex={i}
            delay={i * 0.5}
            onComplete={(prize) => handleReelComplete(prize)}
          />
        ))}
      </div>

      {/* Spin Button */}
      <div className="flex justify-center mb-8">
        <button
          onClick={handleSpin}
          disabled={isSpinning}
          className={`
            relative px-14 py-5 rounded-2xl text-xl font-black uppercase tracking-widest
            transition-all duration-300 cursor-pointer overflow-hidden
            ${isSpinning 
              ? 'opacity-50 cursor-not-allowed scale-95' 
              : 'hover:scale-110 active:scale-95'
            }
          `}
          style={{
            background: isSpinning 
              ? 'linear-gradient(135deg, #222, #444)' 
              : isSuper
                ? 'linear-gradient(135deg, #FFD700, #FF8C00, #FF6B00)'
                : 'linear-gradient(135deg, #00D4FF, #0088FF, #0055FF)',
            boxShadow: isSpinning 
              ? 'none' 
              : isSuper
                ? '0 0 50px rgba(255,150,0,0.5), 0 0 100px rgba(255,150,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3)'
                : '0 0 50px rgba(0,150,255,0.5), 0 0 100px rgba(0,150,255,0.2), inset 0 1px 0 rgba(255,255,255,0.3)',
            color: isSpinning ? '#666' : '#fff',
            border: 'none',
            textShadow: isSpinning ? 'none' : '0 2px 4px rgba(0,0,0,0.3)',
          }}
        >
          {/* Shimmer effect on button */}
          {!isSpinning && (
            <div className="absolute inset-0 overflow-hidden rounded-2xl">
              <div className="absolute inset-0"
                style={{
                  background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 2s ease-in-out infinite',
                }}
              />
            </div>
          )}
          <span className="relative z-10">
            {isSpinning ? (
              <span className="flex items-center gap-3">
                <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                ВРАЩЕНИЕ...
              </span>
            ) : (
              'КРУТИТЬ'
            )}
          </span>
        </button>
      </div>

      {/* Results */}
      {showResult && results.length > 0 && (
        <div className="animate-fade-in">
          <div className="text-center mb-5">
            <h3 className="text-xl font-bold text-white/70 uppercase tracking-wider">
              {isSuper ? '🎉 Ваши призы' : '🎉 Ваш приз'}
            </h3>
          </div>
          <div className={`grid ${isSuper ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 max-w-md mx-auto'} gap-5`}>
            {results.map((prize, idx) => {
              const rarity = getPrizeRarity(prize);
              return (
                <div
                  key={idx}
                  className="relative p-5 rounded-2xl text-center animate-bounce-in backdrop-blur-sm overflow-hidden"
                  style={{
                    animationDelay: `${idx * 200}ms`,
                    background: `linear-gradient(135deg, rgba(0,0,0,0.7), rgba(10,10,30,0.5))`,
                    border: `2px solid ${getRarityColor(rarity)}`,
                    boxShadow: `${getRarityGlow(rarity)}, inset 0 0 30px rgba(0,0,0,0.3)`,
                  }}
                >
                  {/* Top glow line */}
                  <div className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{ background: `linear-gradient(90deg, transparent, ${getRarityColor(rarity)}, transparent)` }} />
                  
                  {/* Background rarity glow */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full opacity-10 blur-3xl pointer-events-none"
                    style={{ background: getRarityColor(rarity) }} />

                  {/* Prize visual */}
                  {prize.type === 'car' ? (
                    <ResultCarImage 
                      src={getCarPhoto(prize.data.make, prize.data.model, prize.data.rarity)}
                      alt={`${prize.data.make} ${prize.data.model}`}
                      rarity={rarity}
                    />
                  ) : prize.type === 'credits' ? (
                    <div className="mb-3 flex justify-center">
                      <CreditsIcon rarity={rarity} size={80} />
                    </div>
                  ) : (
                    <div className="mb-3 flex justify-center">
                      <ClothingIcon category={prize.data.category} rarity={rarity} size={80} />
                    </div>
                  )}

                  {/* Rarity badge */}
                  <div className="text-xs font-bold uppercase tracking-[0.2em] mb-2 px-3 py-1 rounded-full inline-block"
                    style={{ 
                      color: getRarityColor(rarity),
                      background: `${getRarityColor(rarity)}15`,
                      border: `1px solid ${getRarityColor(rarity)}30`,
                    }}>
                    {rarity}
                  </div>

                  {/* Prize name */}
                  <div className="text-white font-bold text-lg mt-2">
                    {getPrizeDescription(prize)}
                  </div>
                  
                  {prize.type === 'car' && (
                    <div className="text-white/40 text-sm mt-2 flex items-center justify-center gap-1">
                      <CreditsIcon rarity="Common" size={16} />
                      <span className="ml-1">{prize.data.value.toLocaleString()} CR</span>
                    </div>
                  )}
                  {prize.type === 'credits' && (
                    <div className="text-yellow-300 text-3xl font-black mt-2">
                      {formatCredits(prize.data.amount)} CR
                    </div>
                  )}
                  {prize.type === 'clothing' && (
                    <div className="text-white/40 text-sm mt-2 flex items-center justify-center gap-1">
                      <span>📁</span>
                      {prize.data.category}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
