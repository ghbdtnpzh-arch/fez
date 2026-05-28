import { useState, useRef, useCallback, useEffect } from 'react';
import { cars, Car, getRarityColor, getRarityGlow, getRarityGradient, getRarityBorder } from '../data/cars';
import { getCarPhoto } from '../data/carImages';
import confetti from 'canvas-confetti';
import { playSpinStart, playWinByRarity, playButtonClick } from '../utils/sounds';
import ASCIIText from './ASCIIText';

const ITEM_WIDTH = 120;
const ITEM_GAP = 12;
const TOTAL_ITEMS = 60;
const WINNING_INDEX = 45;

type RaceCategory = 'ДРАГ' | 'ДРИФТ' | 'ГОНКА';

const CATEGORIES: { id: RaceCategory; label: string; icon: string; color: string; desc: string }[] = [
  { id: 'ДРАГ', label: 'ДРАГ', icon: '⚡', color: '#FF4444', desc: 'Прямая, максимальная скорость' },
  { id: 'ДРИФТ', label: 'ДРИФТ', icon: '🌀', color: '#FF9F00', desc: 'Боком, стиль и контроль' },
  { id: 'ГОНКА', label: 'ГОНКА', icon: '🏁', color: '#00CC66', desc: 'Трасса, первый на финише' },
];

interface RaceResult {
  car: Car;
  category: RaceCategory;
}

// Генерируем массив случайных машин для ленты
function generateReelItems(count: number): Car[] {
  const items: Car[] = [];
  for (let i = 0; i < count; i++) {
    items.push(cars[Math.floor(Math.random() * cars.length)]);
  }
  return items;
}

// Рил для одной машины
function CarReel({
  reelIndex,
  delay,
  onComplete,
}: {
  reelIndex: number;
  delay: number;
  onComplete: (car: Car) => void;
}) {
  const [items, setItems] = useState<Car[]>([]);
  const [isDone, setIsDone] = useState(false);
  const [winningCar, setWinningCar] = useState<Car | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const spin = useCallback(() => {
    const newItems = generateReelItems(TOTAL_ITEMS);
    setItems(newItems);
    setIsDone(false);
    setWinningCar(null);
    setImgLoaded(false);
    setImgError(false);

    if (stripRef.current) {
      stripRef.current.style.transition = 'none';
      stripRef.current.style.transform = 'translateX(0)';
    }

    setTimeout(() => {
      if (stripRef.current && containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const centerOffset = containerWidth / 2 - ITEM_WIDTH / 2;
        const targetX = WINNING_INDEX * (ITEM_WIDTH + ITEM_GAP) - centerOffset;
        const dur = 3.5 + delay * 0.7;

        stripRef.current.style.transition = `transform ${dur}s cubic-bezier(0.12, 0.87, 0.22, 1)`;
        stripRef.current.style.transform = `translateX(-${targetX}px)`;

        setTimeout(() => {
          setIsDone(true);
          const car = newItems[WINNING_INDEX];
          setWinningCar(car);
          playWinByRarity(car.rarity);
          onComplete(car);
        }, dur * 1000 + 100);
      }
    }, 50 + delay * 200);
  }, [delay, onComplete]);

  useEffect(() => {
    const handler = () => spin();
    window.addEventListener(`race-spin-${reelIndex}`, handler);
    return () => window.removeEventListener(`race-spin-${reelIndex}`, handler);
  }, [spin, reelIndex]);

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-2xl"
        style={{
          height: 160,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(10,15,30,0.95) 50%, rgba(0,0,0,0.9) 100%)',
          boxShadow: isDone && winningCar
            ? getRarityGlow(winningCar.rarity)
            : 'inset 0 0 40px rgba(0,0,0,0.6)',
          border: isDone && winningCar
            ? `1px solid ${getRarityColor(winningCar.rarity)}50`
            : '1px solid rgba(255,255,255,0.05)',
          transition: 'box-shadow 0.5s, border-color 0.5s',
        }}
      >
        {/* Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-20 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, rgba(0,0,15,1) 0%, rgba(0,0,15,0.8) 40%, transparent 100%)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-20 pointer-events-none"
          style={{ background: 'linear-gradient(270deg, rgba(0,0,15,1) 0%, rgba(0,0,15,0.8) 40%, transparent 100%)' }} />

        {/* Center bracket */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[128px] -translate-x-1/2 z-10 pointer-events-none">
          <div className="absolute left-0 top-2 bottom-2 w-[2px]"
            style={{ background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.6), transparent)' }} />
          <div className="absolute right-0 top-2 bottom-2 w-[2px]"
            style={{ background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.6), transparent)' }} />
        </div>

        {/* Arrows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
          <div style={{ width: 0, height: 0, borderLeft: '8px solid transparent', borderRight: '8px solid transparent', borderTop: '10px solid rgba(255,255,255,0.8)' }} />
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
          <div style={{ width: 0, height: 0, borderLeft: '8px solid transparent', borderRight: '8px solid transparent', borderBottom: '10px solid rgba(255,255,255,0.8)' }} />
        </div>

        <div
          ref={stripRef}
          className="flex items-center gap-3 absolute top-[10px] left-0"
          style={{ willChange: 'transform' }}
        >
          {items.map((car, idx) => {
            const rarity = car.rarity;
            const color = getRarityColor(rarity);
            const isWin = isDone && idx === WINNING_INDEX;
            return (
              <div
                key={idx}
                className={`relative flex-shrink-0 w-[120px] h-[140px] rounded-xl overflow-hidden
                  bg-gradient-to-b ${getRarityGradient(rarity)} border-2 ${getRarityBorder(rarity)}
                  ${isWin ? 'ring-4 ring-white scale-110 z-10' : ''} transition-transform duration-300`}
                style={{ boxShadow: isWin ? `0 0 40px rgba(255,255,255,0.5), 0 0 30px ${color}80` : 'none' }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none z-[1]" />
                <div className="relative z-[2] flex flex-col items-center justify-between h-full text-center">
                  <div className="w-full h-[68px] overflow-hidden rounded-t-lg relative"
                    style={{ background: `linear-gradient(135deg, ${color}20, ${color}05)` }}>
                    {(!imgLoaded || imgError || !isWin) && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg width="40" height="24" viewBox="0 0 80 48" fill="none">
                          <path d="M8 38 L16 20 L24 24 L40 14 L56 24 L64 20 L72 38 Z" fill={color} fillOpacity="0.3" />
                          <rect x="4" y="38" width="72" height="6" rx="3" fill={color} fillOpacity="0.2" />
                        </svg>
                      </div>
                    )}
                    {isWin && !imgError && (
                      <img
                        src={getCarPhoto(car.make, car.model, car.rarity)}
                        alt=""
                        className={`w-full h-full object-cover transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                        onLoad={() => setImgLoaded(true)}
                        onError={() => setImgError(true)}
                        loading="eager"
                      />
                    )}
                  </div>
                  <div className="px-1.5 py-1 flex-1 flex flex-col items-center justify-center">
                    <div className="text-[9px] font-bold text-white/70 uppercase tracking-wider leading-none">{car.make}</div>
                    <div className="text-[10px] font-bold text-white leading-tight mt-0.5">{car.model}</div>
                    <div className="text-[9px] text-white/50">{car.year}</div>
                  </div>
                  <div className="text-[7px] font-bold px-2 py-0.5 rounded-full mb-1.5"
                    style={{ backgroundColor: `${color}25`, color, border: `1px solid ${color}40` }}>
                    {rarity}
                  </div>
                </div>
                {isWin && (
                  <>
                    <div className="absolute inset-0 border-2 border-white/60 rounded-xl animate-pulse pointer-events-none z-[3]" />
                    <div className="absolute inset-0 rounded-xl pointer-events-none z-[3]"
                      style={{ boxShadow: `inset 0 0 25px ${color}50` }} />
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function RaceRandomizer() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [results, setResults] = useState<RaceResult[]>([]);
  const [showResult, setShowResult] = useState(false);
  const completedReels = useRef(0);
  const collectedCars = useRef<Car[]>([]);

  const handleSpin = () => {
    if (isSpinning) return;
    playButtonClick();
    setTimeout(() => playSpinStart(), 100);
    setIsSpinning(true);
    setResults([]);
    setShowResult(false);
    completedReels.current = 0;
    collectedCars.current = [];

    for (let i = 0; i < 3; i++) {
      window.dispatchEvent(new Event(`race-spin-${i}`));
    }
  };

  const handleReelComplete = useCallback((car: Car) => {
    collectedCars.current.push(car);
    completedReels.current++;

    if (completedReels.current >= 3) {
      setTimeout(() => {
        // Убедимся что машины уникальны (если вдруг одна и та же)
        const uniqueCars = [...collectedCars.current];
        // Перемешаем категории
        const shuffledCategories = [...CATEGORIES].sort(() => Math.random() - 0.5);

        const raceResults: RaceResult[] = uniqueCars.map((car, i) => ({
          car,
          category: shuffledCategories[i].id,
        }));

        setResults(raceResults);
        setIsSpinning(false);
        setShowResult(true);

        confetti({
          particleCount: 120,
          spread: 90,
          origin: { y: 0.55 },
          colors: ['#FF4444', '#FF9F00', '#00CC66', '#FFD700'],
        });
      }, 500);
    }
  }, []);

  const getCategoryData = (id: RaceCategory) => CATEGORIES.find(c => c.id === id)!;

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* ASCII Header */}
      <div className="text-center mb-8">
        <div className="w-full h-[100px] md:h-[130px] relative">
          <ASCIIText
            text="RACE NIGHT"
            asciiFontSize={8}
            textFontSize={200}
            textColor="#FF4444"
            planeBaseHeight={8}
            enableWaves={true}
            gradientColors="radial-gradient(circle, #FF4444 0%, #FF9F00 50%, #00CC66 100%)"
          />
        </div>
        <p className="text-white/40 text-sm mt-2 font-medium">
          3 машины • 3 категории • Кто на чём едет?
        </p>
      </div>

      {/* 3 Reels */}
      <div className="space-y-5 mb-10">
        {[0, 1, 2].map(i => (
          <div key={i} className="relative">
            {/* Category label on the left */}
            {showResult && results[i] && (
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 z-30 animate-fade-in hidden lg:block">
                <div className="px-3 py-2 rounded-xl text-center"
                  style={{
                    background: `${getCategoryData(results[i].category).color}20`,
                    border: `1px solid ${getCategoryData(results[i].category).color}60`,
                    boxShadow: `0 0 20px ${getCategoryData(results[i].category).color}30`,
                    transform: 'translateX(-100%)',
                  }}>
                  <div className="text-2xl">{getCategoryData(results[i].category).icon}</div>
                  <div className="text-xs font-black mt-1" style={{ color: getCategoryData(results[i].category).color }}>
                    {getCategoryData(results[i].category).label}
                  </div>
                </div>
              </div>
            )}
            <CarReel
              reelIndex={i}
              delay={i * 0.5}
              onComplete={handleReelComplete}
            />
          </div>
        ))}
      </div>

      {/* Spin Button */}
      <div className="flex justify-center mb-8">
        <button
          onClick={handleSpin}
          disabled={isSpinning}
          className={`relative px-14 py-5 rounded-2xl text-xl font-black uppercase tracking-widest
            transition-all duration-300 cursor-pointer overflow-hidden
            ${isSpinning ? 'opacity-50 cursor-not-allowed scale-95' : 'hover:scale-110 active:scale-95'}`}
          style={{
            background: isSpinning
              ? 'linear-gradient(135deg, #222, #444)'
              : 'linear-gradient(135deg, #FF4444, #FF9F00, #00CC66)',
            boxShadow: isSpinning
              ? 'none'
              : '0 0 50px rgba(255,68,68,0.3), 0 0 100px rgba(255,159,0,0.15), inset 0 1px 0 rgba(255,255,255,0.3)',
            color: isSpinning ? '#666' : '#fff',
            border: 'none',
            textShadow: isSpinning ? 'none' : '0 2px 4px rgba(0,0,0,0.3)',
          }}
        >
          {!isSpinning && (
            <div className="absolute inset-0 overflow-hidden rounded-2xl">
              <div className="absolute inset-0"
                style={{
                  background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 2s ease-in-out infinite',
                }} />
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
              'РАНДОМ'
            )}
          </span>
        </button>
      </div>

      {/* Results */}
      {showResult && results.length === 3 && (
        <div className="animate-fade-in">
          <div className="text-center mb-5">
            <h3 className="text-xl font-bold text-white/70 uppercase tracking-wider">
              Распределение
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {results.map((result, idx) => {
              const cat = getCategoryData(result.category);
              const color = getRarityColor(result.car.rarity);
              return (
                <div
                  key={idx}
                  className="relative p-5 rounded-2xl text-center animate-bounce-in backdrop-blur-sm overflow-hidden"
                  style={{
                    animationDelay: `${idx * 200}ms`,
                    background: 'linear-gradient(135deg, rgba(0,0,0,0.7), rgba(10,10,30,0.5))',
                    border: `2px solid ${cat.color}`,
                    boxShadow: `0 0 30px ${cat.color}30, inset 0 0 30px rgba(0,0,0,0.3)`,
                  }}
                >
                  {/* Top glow */}
                  <div className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{ background: `linear-gradient(90deg, transparent, ${cat.color}, transparent)` }} />

                  {/* Category badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-3"
                    style={{ background: `${cat.color}20`, border: `1px solid ${cat.color}50` }}>
                    <span className="text-lg">{cat.icon}</span>
                    <span className="text-sm font-black" style={{ color: cat.color }}>{cat.label}</span>
                  </div>

                  {/* Car image */}
                  <div className="w-full h-[100px] rounded-xl overflow-hidden mb-3 relative"
                    style={{ background: `linear-gradient(135deg, ${color}15, ${color}05)` }}>
                    <img
                      src={getCarPhoto(result.car.make, result.car.model, result.car.rarity)}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Car info */}
                  <div className="text-xs font-bold uppercase tracking-[0.15em] mb-1 px-2 py-0.5 rounded-full inline-block"
                    style={{ color, background: `${color}15`, border: `1px solid ${color}30` }}>
                    {result.car.rarity}
                  </div>
                  <div className="text-white font-bold text-base mt-1">
                    {result.car.year} {result.car.make}
                  </div>
                  <div className="text-white/70 text-sm">
                    {result.car.model}
                  </div>
                  <div className="text-white/30 text-xs mt-1">{cat.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
