import { useState } from 'react';
import { Prize, getRarityGradient, getRarityBorder, formatCredits, getPrizeRarity, getRarityColor } from '../data/cars';
import { getCarPhoto } from '../data/carImages';
import { CreditsIcon, ClothingIcon } from './PrizeIcons';

interface WheelspinItemProps {
  prize: Prize;
  isWinning?: boolean;
}

export default function WheelspinItem({ prize, isWinning }: WheelspinItemProps) {
  const rarity = getPrizeRarity(prize);
  const gradient = getRarityGradient(rarity);
  const border = getRarityBorder(rarity);
  const rarityColor = getRarityColor(rarity);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const renderContent = () => {
    if (prize.type === 'car') {
      const imageUrl = getCarPhoto(prize.data.make, prize.data.model, prize.data.rarity);
      return (
        <div className="flex flex-col items-center justify-between h-full text-center">
          {/* Car image */}
          <div className="w-full h-[68px] overflow-hidden rounded-t-lg relative"
            style={{ background: `linear-gradient(135deg, ${rarityColor}20, ${rarityColor}05)` }}>
            {(!imgLoaded || imgError) && (
              <div className="absolute inset-0 flex items-center justify-center">
                <svg width="40" height="24" viewBox="0 0 80 48" fill="none">
                  <path d="M8 38 L16 20 L24 24 L40 14 L56 24 L64 20 L72 38 Z" fill={rarityColor} fillOpacity="0.3" />
                  <rect x="4" y="38" width="72" height="6" rx="3" fill={rarityColor} fillOpacity="0.2" />
                </svg>
              </div>
            )}
            {!imgError && (
              <img
                src={imageUrl}
                alt={`${prize.data.make} ${prize.data.model}`}
                className={`w-full h-full object-cover transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                loading="lazy"
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
              />
            )}
          </div>
          {/* Car info */}
          <div className="px-1.5 py-1 flex-1 flex flex-col items-center justify-center">
            <div className="text-[9px] font-bold text-white/70 uppercase tracking-wider leading-none">{prize.data.make}</div>
            <div className="text-[10px] font-bold text-white leading-tight mt-0.5">{prize.data.model}</div>
            <div className="text-[9px] text-white/50">{prize.data.year}</div>
          </div>
          {/* Rarity badge */}
          <div className="text-[7px] font-bold px-2 py-0.5 rounded-full mb-1.5"
            style={{ backgroundColor: `${rarityColor}25`, color: rarityColor, border: `1px solid ${rarityColor}40` }}>
            {rarity}
          </div>
        </div>
      );
    }

    if (prize.type === 'credits') {
      return (
        <div className="flex flex-col items-center justify-center h-full px-2">
          <CreditsIcon rarity={rarity} size={52} />
          <div className="text-sm font-black text-yellow-300 tracking-wider mt-1">CR</div>
          <div className="text-base font-black text-white">{formatCredits(prize.data.amount)}</div>
          <div className="text-[7px] font-bold px-2 py-0.5 rounded-full mt-0.5"
            style={{ backgroundColor: `${rarityColor}25`, color: rarityColor, border: `1px solid ${rarityColor}40` }}>
            {rarity}
          </div>
        </div>
      );
    }

    // Clothing
    return (
      <div className="flex flex-col items-center justify-center h-full px-2 text-center">
        <ClothingIcon category={prize.data.category} rarity={rarity} size={52} />
        <div className="text-[9px] font-bold text-white/70 uppercase tracking-wider mt-1">{prize.data.category}</div>
        <div className="text-[9px] font-bold text-white leading-tight mt-0.5 line-clamp-2">{prize.data.name}</div>
        <div className="text-[7px] font-bold px-2 py-0.5 rounded-full mt-0.5"
          style={{ backgroundColor: `${rarityColor}25`, color: rarityColor, border: `1px solid ${rarityColor}40` }}>
          {rarity}
        </div>
      </div>
    );
  };

  return (
    <div
      className={`
        relative flex-shrink-0 w-[120px] h-[140px] rounded-xl overflow-hidden
        bg-gradient-to-b ${gradient} border-2 ${border}
        ${isWinning ? 'ring-4 ring-white scale-110 z-10' : ''}
        transition-transform duration-300
      `}
      style={{
        boxShadow: isWinning ? `0 0 40px rgba(255,255,255,0.5), 0 0 30px ${rarityColor}80` : 'none',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none z-[1]" />
      <div className="relative z-[2] h-full">
        {renderContent()}
      </div>
      {isWinning && (
        <>
          <div className="absolute inset-0 border-2 border-white/60 rounded-xl animate-pulse pointer-events-none z-[3]" />
          <div className="absolute inset-0 rounded-xl pointer-events-none z-[3]"
            style={{ boxShadow: `inset 0 0 25px ${rarityColor}50` }} />
        </>
      )}
    </div>
  );
}
