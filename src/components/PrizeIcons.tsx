import { getRarityColor } from '../data/cars';

// === CREDITS ICON ===
export function CreditsIcon({ rarity, size = 64 }: { rarity: string; size?: number }) {
  const color = getRarityColor(rarity);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={`cg-${rarity}`} cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#FFE566" />
          <stop offset="50%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#B8860B" />
        </radialGradient>
        <filter id={`cs-${rarity}`}>
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor={color} floodOpacity="0.5" />
        </filter>
      </defs>
      {/* Coin body */}
      <ellipse cx="50" cy="52" rx="38" ry="38" fill="url(#cg-${rarity})" filter={`url(#cs-${rarity})`} />
      <ellipse cx="50" cy="52" rx="32" ry="32" fill="none" stroke="#DAA520" strokeWidth="2" opacity="0.6" />
      <ellipse cx="50" cy="52" rx="28" ry="28" fill="none" stroke="#FFF8DC" strokeWidth="1" opacity="0.3" />
      {/* CR text */}
      <text x="50" y="60" textAnchor="middle" fontSize="28" fontWeight="900" fontFamily="Inter, Arial" fill="#8B6914" opacity="0.8">CR</text>
      <text x="50" y="59" textAnchor="middle" fontSize="28" fontWeight="900" fontFamily="Inter, Arial" fill="#FFF8DC">CR</text>
      {/* Shine */}
      <ellipse cx="38" cy="38" rx="12" ry="8" fill="white" opacity="0.25" transform="rotate(-20 38 38)" />
    </svg>
  );
}

// === CLOTHING ICONS ===
function ClothingBase({ rarity, size, children }: { rarity: string; size: number; children: React.ReactNode }) {
  const color = getRarityColor(rarity);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={`clg-${rarity}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.05" />
        </radialGradient>
        <filter id={`cls-${rarity}`}>
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor={color} floodOpacity="0.4" />
        </filter>
      </defs>
      {/* Background circle */}
      <circle cx="50" cy="50" r="42" fill={`url(#clg-${rarity})`} stroke={color} strokeWidth="1.5" strokeOpacity="0.3" filter={`url(#cls-${rarity})`} />
      {children}
    </svg>
  );
}

// T-shirt
export function TShirtIcon({ rarity, size = 64 }: { rarity: string; size?: number }) {
  const color = getRarityColor(rarity);
  return (
    <ClothingBase rarity={rarity} size={size}>
      <path d="M35 35 L25 42 L30 48 L35 45 L35 72 L65 72 L65 45 L70 48 L75 42 L65 35 L58 40 L42 40 Z" 
        fill={color} fillOpacity="0.7" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M42 40 Q50 46 58 40" fill="none" stroke={color} strokeWidth="1.5" strokeOpacity="0.5" />
      {/* Fold lines */}
      <line x1="50" y1="50" x2="50" y2="68" stroke={color} strokeWidth="0.8" strokeOpacity="0.3" />
    </ClothingBase>
  );
}

// Pants
export function PantsIcon({ rarity, size = 64 }: { rarity: string; size?: number }) {
  const color = getRarityColor(rarity);
  return (
    <ClothingBase rarity={rarity} size={size}>
      <path d="M34 30 L34 50 L30 75 L44 75 L50 55 L56 75 L70 75 L66 50 L66 30 Z"
        fill={color} fillOpacity="0.7" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      {/* Belt */}
      <rect x="34" y="30" width="32" height="5" rx="1" fill={color} fillOpacity="0.4" />
      <rect x="47" y="30" width="6" height="5" rx="1" fill={color} fillOpacity="0.6" />
    </ClothingBase>
  );
}

// Hat
export function HatIcon({ rarity, size = 64 }: { rarity: string; size?: number }) {
  const color = getRarityColor(rarity);
  return (
    <ClothingBase rarity={rarity} size={size}>
      {/* Helmet shape */}
      <path d="M30 60 Q30 30 50 25 Q70 30 70 60" fill={color} fillOpacity="0.7" stroke={color} strokeWidth="1.5" />
      {/* Visor */}
      <path d="M25 60 L75 60 L72 67 L28 67 Z" fill={color} fillOpacity="0.5" stroke={color} strokeWidth="1" />
      {/* Stripe */}
      <path d="M50 25 Q50 40 50 60" fill="none" stroke="white" strokeWidth="2" strokeOpacity="0.3" />
      {/* Shine */}
      <ellipse cx="40" cy="40" rx="8" ry="5" fill="white" opacity="0.15" transform="rotate(-15 40 40)" />
    </ClothingBase>
  );
}

// Shoes
export function ShoesIcon({ rarity, size = 64 }: { rarity: string; size?: number }) {
  const color = getRarityColor(rarity);
  return (
    <ClothingBase rarity={rarity} size={size}>
      {/* Shoe */}
      <path d="M25 55 L25 45 Q30 35 50 38 L65 38 Q75 40 78 50 L78 58 L70 60 L25 60 Z"
        fill={color} fillOpacity="0.7" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      {/* Sole */}
      <path d="M22 60 L78 60 Q80 65 78 68 L22 68 Q20 65 22 60 Z"
        fill={color} fillOpacity="0.4" stroke={color} strokeWidth="1" />
      {/* Laces */}
      <line x1="40" y1="38" x2="45" y2="44" stroke="white" strokeWidth="1" strokeOpacity="0.4" />
      <line x1="48" y1="38" x2="52" y2="44" stroke="white" strokeWidth="1" strokeOpacity="0.4" />
      <line x1="56" y1="38" x2="58" y2="44" stroke="white" strokeWidth="1" strokeOpacity="0.4" />
    </ClothingBase>
  );
}

// Accessory (sunglasses)
export function AccessoryIcon({ rarity, size = 64 }: { rarity: string; size?: number }) {
  const color = getRarityColor(rarity);
  return (
    <ClothingBase rarity={rarity} size={size}>
      {/* Bridge */}
      <path d="M45 48 Q50 44 55 48" fill="none" stroke={color} strokeWidth="2" />
      {/* Left lens */}
      <ellipse cx="37" cy="50" rx="12" ry="10" fill={color} fillOpacity="0.6" stroke={color} strokeWidth="1.5" />
      {/* Right lens */}
      <ellipse cx="63" cy="50" rx="12" ry="10" fill={color} fillOpacity="0.6" stroke={color} strokeWidth="1.5" />
      {/* Arms */}
      <line x1="25" y1="48" x2="20" y2="42" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <line x1="75" y1="48" x2="80" y2="42" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Shine */}
      <ellipse cx="33" cy="47" rx="4" ry="3" fill="white" opacity="0.2" />
      <ellipse cx="59" cy="47" rx="4" ry="3" fill="white" opacity="0.2" />
    </ClothingBase>
  );
}

// Suit/Costume
export function SuitIcon({ rarity, size = 64 }: { rarity: string; size?: number }) {
  const color = getRarityColor(rarity);
  return (
    <ClothingBase rarity={rarity} size={size}>
      {/* Jumpsuit body */}
      <path d="M38 28 L30 38 L25 45 L30 48 L35 44 L35 55 L32 75 L44 75 L50 58 L56 75 L68 75 L65 55 L65 44 L70 48 L75 45 L70 38 L62 28 Z"
        fill={color} fillOpacity="0.7" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      {/* Collar */}
      <path d="M42 30 L50 38 L58 30" fill="none" stroke={color} strokeWidth="1.5" />
      {/* Zipper */}
      <line x1="50" y1="38" x2="50" y2="55" stroke="white" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="2 2" />
      {/* Patches */}
      <rect x="37" y="45" width="7" height="5" rx="1" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="0.5" />
      <rect x="56" y="45" width="7" height="5" rx="1" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="0.5" />
    </ClothingBase>
  );
}

// Main dispatcher
export function ClothingIcon({ category, rarity, size = 64 }: { category: string; rarity: string; size?: number }) {
  switch (category) {
    case 'Обувь': return <ShoesIcon rarity={rarity} size={size} />;
    case 'Головной убор': return <HatIcon rarity={rarity} size={size} />;
    case 'Аксессуар': return <AccessoryIcon rarity={rarity} size={size} />;
    case 'Костюм': return <SuitIcon rarity={rarity} size={size} />;
    case 'Низ': return <PantsIcon rarity={rarity} size={size} />;
    default: return <TShirtIcon rarity={rarity} size={size} />;
  }
}
