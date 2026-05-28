export interface Car {
  make: string;
  model: string;
  year: number;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary' | 'Forza Edition';
  value: number;
}

export const cars: Car[] = [
  // Common Cars
  { make: 'Volkswagen', model: 'Golf R', year: 2021, rarity: 'Common', value: 42000 },
  { make: 'Honda', model: 'Civic Type R', year: 2018, rarity: 'Common', value: 45000 },
  { make: 'Toyota', model: 'GR86', year: 2022, rarity: 'Common', value: 28000 },
  { make: 'Mazda', model: 'MX-5 Miata', year: 2016, rarity: 'Common', value: 25000 },
  { make: 'Ford', model: 'Focus RS', year: 2017, rarity: 'Common', value: 59000 },
  { make: 'Subaru', model: 'WRX STI', year: 2015, rarity: 'Common', value: 35000 },
  { make: 'BMW', model: 'M2 Coupé', year: 2016, rarity: 'Common', value: 55000 },
  { make: 'Chevrolet', model: 'Camaro SS', year: 2017, rarity: 'Common', value: 40000 },
  { make: 'Ford', model: 'Mustang GT', year: 2018, rarity: 'Common', value: 45000 },
  { make: 'Nissan', model: '370Z', year: 2015, rarity: 'Common', value: 30000 },
  { make: 'Hyundai', model: 'Veloster N', year: 2019, rarity: 'Common', value: 27000 },
  { make: 'Mini', model: 'John Cooper Works', year: 2018, rarity: 'Common', value: 33000 },
  { make: 'Fiat', model: '124 Spider', year: 2017, rarity: 'Common', value: 25000 },
  { make: 'Dodge', model: 'Challenger R/T', year: 2015, rarity: 'Common', value: 35000 },
  { make: 'Audi', model: 'TTS Coupé', year: 2015, rarity: 'Common', value: 50000 },
  { make: 'Toyota', model: 'Supra RZ', year: 1998, rarity: 'Common', value: 40000 },
  { make: 'Mitsubishi', model: 'Lancer Evolution X', year: 2008, rarity: 'Common', value: 38000 },
  { make: 'Ford', model: 'Fiesta ST', year: 2014, rarity: 'Common', value: 22000 },
  { make: 'Volkswagen', model: 'Corrado VR6', year: 1995, rarity: 'Common', value: 18000 },
  { make: 'BMW', model: 'Isetta 300 Export', year: 1957, rarity: 'Common', value: 20000 },

  // Rare Cars
  { make: 'BMW', model: 'M3', year: 2005, rarity: 'Rare', value: 75000 },
  { make: 'Nissan', model: 'GT-R', year: 2017, rarity: 'Rare', value: 110000 },
  { make: 'Audi', model: 'RS 6 Avant', year: 2020, rarity: 'Rare', value: 120000 },
  { make: 'Mercedes-AMG', model: 'C 63 S Coupé', year: 2019, rarity: 'Rare', value: 95000 },
  { make: 'Porsche', model: 'Cayman GTS', year: 2015, rarity: 'Rare', value: 82000 },
  { make: 'Chevrolet', model: 'Corvette Z06', year: 2015, rarity: 'Rare', value: 100000 },
  { make: 'Aston Martin', model: 'Vantage', year: 2019, rarity: 'Rare', value: 150000 },
  { make: 'Dodge', model: 'Viper SRT10 ACR', year: 2008, rarity: 'Rare', value: 130000 },
  { make: 'Alfa Romeo', model: 'Giulia Quadrifoglio', year: 2017, rarity: 'Rare', value: 78000 },
  { make: 'Lexus', model: 'LFA', year: 2010, rarity: 'Rare', value: 375000 },
  { make: 'BMW', model: 'M4 GTS', year: 2016, rarity: 'Rare', value: 135000 },
  { make: 'Jaguar', model: 'F-Type R', year: 2015, rarity: 'Rare', value: 110000 },
  { make: 'Ford', model: 'Shelby GT350R', year: 2016, rarity: 'Rare', value: 65000 },
  { make: 'Chevrolet', model: 'Camaro ZL1', year: 2017, rarity: 'Rare', value: 63000 },
  { make: 'Subaru', model: '22B STi', year: 1998, rarity: 'Rare', value: 75000 },
  { make: 'Nissan', model: 'Skyline GT-R V-Spec', year: 1993, rarity: 'Rare', value: 85000 },
  { make: 'Toyota', model: 'Celica GT-Four', year: 1994, rarity: 'Rare', value: 40000 },
  { make: 'BMW', model: 'M5', year: 2018, rarity: 'Rare', value: 105000 },
  { make: 'Audi', model: 'R8 V10 Plus', year: 2016, rarity: 'Rare', value: 195000 },
  { make: 'Mercedes-AMG', model: 'GT R', year: 2017, rarity: 'Rare', value: 160000 },

  // Epic Cars
  { make: 'Lamborghini', model: 'Huracán Performante', year: 2018, rarity: 'Epic', value: 310000 },
  { make: 'Ferrari', model: '488 Pista', year: 2019, rarity: 'Epic', value: 400000 },
  { make: 'McLaren', model: '720S', year: 2018, rarity: 'Epic', value: 280000 },
  { make: 'Porsche', model: '911 GT3 RS', year: 2019, rarity: 'Epic', value: 250000 },
  { make: 'Lamborghini', model: 'Aventador SVJ', year: 2019, rarity: 'Epic', value: 530000 },
  { make: 'Ferrari', model: '812 Superfast', year: 2017, rarity: 'Epic', value: 350000 },
  { make: 'Aston Martin', model: 'DBS Superleggera', year: 2019, rarity: 'Epic', value: 310000 },
  { make: 'McLaren', model: '600LT', year: 2019, rarity: 'Epic', value: 260000 },
  { make: 'Porsche', model: '918 Spyder', year: 2014, rarity: 'Epic', value: 850000 },
  { make: 'Ford', model: 'GT', year: 2017, rarity: 'Epic', value: 450000 },
  { make: 'Koenigsegg', model: 'Agera RS', year: 2017, rarity: 'Epic', value: 2000000 },
  { make: 'Pagani', model: 'Huayra BC', year: 2017, rarity: 'Epic', value: 1500000 },
  { make: 'Rimac', model: 'Concept Two', year: 2019, rarity: 'Epic', value: 2000000 },
  { make: 'BMW', model: 'M3-GTR', year: 2001, rarity: 'Epic', value: 250000 },
  { make: 'Nissan', model: 'Skyline GT-R V-Spec II', year: 2002, rarity: 'Epic', value: 200000 },
  { make: 'Ferrari', model: 'F40', year: 1987, rarity: 'Epic', value: 1200000 },
  { make: 'Lamborghini', model: 'Diablo SV', year: 1997, rarity: 'Epic', value: 245000 },
  { make: 'McLaren', model: 'F1', year: 1993, rarity: 'Epic', value: 15000000 },
  { make: 'Mercedes-Benz', model: '300 SL Coupé', year: 1954, rarity: 'Epic', value: 1200000 },
  { make: 'Chevrolet', model: 'Corvette Stingray 427', year: 1967, rarity: 'Epic', value: 150000 },

  // Legendary Cars
  { make: 'Bugatti', model: 'Chiron', year: 2018, rarity: 'Legendary', value: 2400000 },
  { make: 'Bugatti', model: 'Divo', year: 2019, rarity: 'Legendary', value: 3000000 },
  { make: 'Koenigsegg', model: 'Jesko', year: 2020, rarity: 'Legendary', value: 2800000 },
  { make: 'Ferrari', model: 'LaFerrari', year: 2013, rarity: 'Legendary', value: 1500000 },
  { make: 'McLaren', model: 'P1', year: 2013, rarity: 'Legendary', value: 1350000 },
  { make: 'Lamborghini', model: 'Sián FKP 37', year: 2020, rarity: 'Legendary', value: 2500000 },
  { make: 'Pagani', model: 'Zonda R', year: 2009, rarity: 'Legendary', value: 1800000 },
  { make: 'Apollo', model: 'Intensa Emozione', year: 2018, rarity: 'Legendary', value: 2700000 },
  { make: 'Ferrari', model: 'FXX-K Evo', year: 2018, rarity: 'Legendary', value: 3500000 },
  { make: 'McLaren', model: 'Senna', year: 2018, rarity: 'Legendary', value: 1000000 },
  { make: 'Aston Martin', model: 'Vulcan AMR Pro', year: 2016, rarity: 'Legendary', value: 3500000 },
  { make: 'Mercedes-AMG', model: 'ONE', year: 2021, rarity: 'Legendary', value: 2700000 },
  { make: 'Porsche', model: '911 GT1 Strassenversion', year: 1998, rarity: 'Legendary', value: 3000000 },
  { make: 'Jaguar', model: 'XJ220', year: 1993, rarity: 'Legendary', value: 500000 },
  { make: 'Lamborghini', model: 'Veneno', year: 2014, rarity: 'Legendary', value: 4500000 },
  { make: 'Ferrari', model: '250 GTO', year: 1962, rarity: 'Legendary', value: 10000000 },
  { make: 'Shelby', model: 'Cobra 427 S/C', year: 1965, rarity: 'Legendary', value: 5000000 },
  { make: 'Bugatti', model: 'Veyron Super Sport', year: 2011, rarity: 'Legendary', value: 2200000 },
  { make: 'Koenigsegg', model: 'CCGT', year: 2007, rarity: 'Legendary', value: 1800000 },
  { make: 'Rimac', model: 'Nevera', year: 2021, rarity: 'Legendary', value: 2400000 },

  // Forza Edition
  { make: 'Ford', model: 'Mustang GT FE', year: 2018, rarity: 'Forza Edition', value: 500000 },
  { make: 'BMW', model: 'M5 FE', year: 2018, rarity: 'Forza Edition', value: 600000 },
  { make: 'Ferrari', model: '458 Speciale FE', year: 2013, rarity: 'Forza Edition', value: 800000 },
  { make: 'Lamborghini', model: 'Huracán FE', year: 2014, rarity: 'Forza Edition', value: 750000 },
  { make: 'McLaren', model: '570S FE', year: 2016, rarity: 'Forza Edition', value: 700000 },
  { make: 'Porsche', model: '911 Turbo S FE', year: 2021, rarity: 'Forza Edition', value: 850000 },
  { make: 'Nissan', model: 'GT-R FE', year: 2017, rarity: 'Forza Edition', value: 550000 },
  { make: 'Mercedes-AMG', model: 'GT FE', year: 2018, rarity: 'Forza Edition', value: 650000 },
  { make: 'Chevrolet', model: 'Corvette C8 FE', year: 2020, rarity: 'Forza Edition', value: 500000 },
  { make: 'Audi', model: 'RS 6 Avant FE', year: 2020, rarity: 'Forza Edition', value: 600000 },
];

export interface CreditPrize {
  type: 'credits';
  amount: number;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
}

export const creditPrizes: CreditPrize[] = [
  { type: 'credits', amount: 1000, rarity: 'Common' },
  { type: 'credits', amount: 2000, rarity: 'Common' },
  { type: 'credits', amount: 5000, rarity: 'Common' },
  { type: 'credits', amount: 7000, rarity: 'Common' },
  { type: 'credits', amount: 10000, rarity: 'Common' },
  { type: 'credits', amount: 15000, rarity: 'Rare' },
  { type: 'credits', amount: 25000, rarity: 'Rare' },
  { type: 'credits', amount: 50000, rarity: 'Rare' },
  { type: 'credits', amount: 75000, rarity: 'Epic' },
  { type: 'credits', amount: 100000, rarity: 'Epic' },
  { type: 'credits', amount: 150000, rarity: 'Epic' },
  { type: 'credits', amount: 200000, rarity: 'Legendary' },
  { type: 'credits', amount: 300000, rarity: 'Legendary' },
  { type: 'credits', amount: 500000, rarity: 'Legendary' },
  { type: 'credits', amount: 1000000, rarity: 'Legendary' },
];

export interface ClothingPrize {
  type: 'clothing';
  name: string;
  category: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
}

export const clothingPrizes: ClothingPrize[] = [
  // Common
  { type: 'clothing', name: 'Белая футболка', category: 'Верх', rarity: 'Common' },
  { type: 'clothing', name: 'Синие джинсы', category: 'Низ', rarity: 'Common' },
  { type: 'clothing', name: 'Кроссовки Runner', category: 'Обувь', rarity: 'Common' },
  { type: 'clothing', name: 'Бейсболка Horizon', category: 'Головной убор', rarity: 'Common' },
  { type: 'clothing', name: 'Чёрная куртка', category: 'Верх', rarity: 'Common' },
  { type: 'clothing', name: 'Серые шорты', category: 'Низ', rarity: 'Common' },
  { type: 'clothing', name: 'Солнечные очки Classic', category: 'Аксессуар', rarity: 'Common' },
  { type: 'clothing', name: 'Спортивные штаны', category: 'Низ', rarity: 'Common' },
  { type: 'clothing', name: 'Полосатая футболка', category: 'Верх', rarity: 'Common' },
  { type: 'clothing', name: 'Белые кеды', category: 'Обувь', rarity: 'Common' },

  // Rare
  { type: 'clothing', name: 'Куртка Horizon Festival', category: 'Верх', rarity: 'Rare' },
  { type: 'clothing', name: 'Гоночный комбинезон BMW', category: 'Костюм', rarity: 'Rare' },
  { type: 'clothing', name: 'Ботинки Desert Rally', category: 'Обувь', rarity: 'Rare' },
  { type: 'clothing', name: 'Шлем Street Racer', category: 'Головной убор', rarity: 'Rare' },
  { type: 'clothing', name: 'Перчатки гоночные', category: 'Аксессуар', rarity: 'Rare' },
  { type: 'clothing', name: 'Худи Drift King', category: 'Верх', rarity: 'Rare' },
  { type: 'clothing', name: 'Камуфляжные штаны', category: 'Низ', rarity: 'Rare' },
  { type: 'clothing', name: 'Очки Aviator Gold', category: 'Аксессуар', rarity: 'Rare' },

  // Epic
  { type: 'clothing', name: 'Костюм Ferrari Team', category: 'Костюм', rarity: 'Epic' },
  { type: 'clothing', name: 'Куртка Lamborghini Squadra', category: 'Верх', rarity: 'Epic' },
  { type: 'clothing', name: 'Шлем McLaren Racing', category: 'Головной убор', rarity: 'Epic' },
  { type: 'clothing', name: 'Кроссовки Gold Edition', category: 'Обувь', rarity: 'Epic' },
  { type: 'clothing', name: 'Куртка Porsche Motorsport', category: 'Верх', rarity: 'Epic' },
  { type: 'clothing', name: 'Комбинезон Koenigsegg', category: 'Костюм', rarity: 'Epic' },

  // Legendary
  { type: 'clothing', name: 'Золотой костюм Champion', category: 'Костюм', rarity: 'Legendary' },
  { type: 'clothing', name: 'Куртка Horizon Legend', category: 'Верх', rarity: 'Legendary' },
  { type: 'clothing', name: 'Шлем Forza Elite', category: 'Головной убор', rarity: 'Legendary' },
  { type: 'clothing', name: 'Часы Bugatti Diamond', category: 'Аксессуар', rarity: 'Legendary' },
];

export type Prize = 
  | { type: 'car'; data: Car }
  | { type: 'credits'; data: CreditPrize }
  | { type: 'clothing'; data: ClothingPrize };

export function getRandomPrize(): Prize {
  const roll = Math.random();
  
  // 45% chance car, 35% chance credits, 20% chance clothing
  if (roll < 0.45) {
    const rarityRoll = Math.random();
    let rarity: Car['rarity'];
    if (rarityRoll < 0.35) rarity = 'Common';
    else if (rarityRoll < 0.60) rarity = 'Rare';
    else if (rarityRoll < 0.80) rarity = 'Epic';
    else if (rarityRoll < 0.95) rarity = 'Legendary';
    else rarity = 'Forza Edition';
    
    const filtered = cars.filter(c => c.rarity === rarity);
    const car = filtered[Math.floor(Math.random() * filtered.length)];
    return { type: 'car', data: car };
  } else if (roll < 0.80) {
    const credit = creditPrizes[Math.floor(Math.random() * creditPrizes.length)];
    return { type: 'credits', data: credit };
  } else {
    const clothing = clothingPrizes[Math.floor(Math.random() * clothingPrizes.length)];
    return { type: 'clothing', data: clothing };
  }
}

export function generateWheelItems(count: number): Prize[] {
  const items: Prize[] = [];
  for (let i = 0; i < count; i++) {
    items.push(getRandomPrize());
  }
  return items;
}

export function getRarityColor(rarity: string): string {
  switch (rarity) {
    case 'Common': return '#8b8b8b';
    case 'Rare': return '#4da6ff';
    case 'Epic': return '#b44dff';
    case 'Legendary': return '#ffb800';
    case 'Forza Edition': return '#00ff88';
    default: return '#8b8b8b';
  }
}

export function getRarityGradient(rarity: string): string {
  switch (rarity) {
    case 'Common': return 'from-gray-600 to-gray-800';
    case 'Rare': return 'from-blue-500 to-blue-800';
    case 'Epic': return 'from-purple-500 to-purple-900';
    case 'Legendary': return 'from-yellow-400 to-amber-700';
    case 'Forza Edition': return 'from-emerald-400 to-green-700';
    default: return 'from-gray-600 to-gray-800';
  }
}

export function getRarityBorder(rarity: string): string {
  switch (rarity) {
    case 'Common': return 'border-gray-500';
    case 'Rare': return 'border-blue-500';
    case 'Epic': return 'border-purple-500';
    case 'Legendary': return 'border-yellow-400';
    case 'Forza Edition': return 'border-emerald-400';
    default: return 'border-gray-500';
  }
}

export function getRarityGlow(rarity: string): string {
  switch (rarity) {
    case 'Common': return '0 0 20px rgba(139,139,139,0.5)';
    case 'Rare': return '0 0 30px rgba(77,166,255,0.6)';
    case 'Epic': return '0 0 40px rgba(180,77,255,0.7)';
    case 'Legendary': return '0 0 50px rgba(255,184,0,0.8)';
    case 'Forza Edition': return '0 0 50px rgba(0,255,136,0.8)';
    default: return '0 0 20px rgba(139,139,139,0.5)';
  }
}

export function getPrizeRarity(prize: Prize): string {
  if (prize.type === 'car') return prize.data.rarity;
  return prize.data.rarity;
}

export function getPrizeEmoji(prize: Prize): string {
  if (prize.type === 'car') {
    switch (prize.data.rarity) {
      case 'Common': return '🚗';
      case 'Rare': return '🏎️';
      case 'Epic': return '🏎️';
      case 'Legendary': return '🏆';
      case 'Forza Edition': return '⚡';
      default: return '🚗';
    }
  }
  if (prize.type === 'credits') return '💰';
  return '👕';
}

export function formatCredits(amount: number): string {
  if (amount >= 1000000) {
    return (amount / 1000000).toFixed(1) + 'M';
  }
  if (amount >= 1000) {
    return (amount / 1000).toFixed(0) + 'K';
  }
  return amount.toString();
}


