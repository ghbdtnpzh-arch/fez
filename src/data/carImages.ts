// Локальные изображения из public/ — грузятся с сервера, работают везде без внешних сервисов
// Каждая редкость имеет 2 варианта фото для разнообразия

const imagesByRarity: Record<string, string[]> = {
  Common: [
    './images/cars/common.jpg',
    './images/cars/common2.jpg',
  ],
  Rare: [
    './images/cars/rare.jpg',
    './images/cars/rare2.jpg',
  ],
  Epic: [
    './images/cars/epic.jpg',
    './images/cars/epic2.jpg',
  ],
  Legendary: [
    './images/cars/legendary.jpg',
    './images/cars/legendary2.jpg',
  ],
  'Forza Edition': [
    './images/cars/forza.jpg',
    './images/cars/forza2.jpg',
  ],
};

// Предзагрузка всех изображений при старте — кладём в кэш браузера
const preloadedImages: Set<string> = new Set();

export function preloadAllCarImages() {
  Object.values(imagesByRarity).forEach(urls => {
    urls.forEach(url => {
      if (!preloadedImages.has(url)) {
        const img = new Image();
        img.src = url;
        preloadedImages.add(url);
      }
    });
  });
}

/**
 * Получить URL фотографии по марке, модели и редкости.
 * Детерминированный выбор: одна модель = всегда одна картинка.
 */
export function getCarPhoto(_make: string, model: string, rarity: string = 'Common'): string {
  const images = imagesByRarity[rarity] || imagesByRarity['Common'];
  const hash = simpleHash(model);
  return images[hash % images.length];
}

function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash);
}
