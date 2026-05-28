const audioCtx = typeof window !== 'undefined' ? new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)() : null;

function playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.1) {
  if (!audioCtx) return;
  
  // Resume context if suspended (autoplay policy)
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = type;
  osc.frequency.value = frequency;
  
  gain.gain.setValueAtTime(volume, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + duration);
}

export function playSpinStart() {
  playTone(400, 0.15, 'square', 0.05);
  setTimeout(() => playTone(600, 0.15, 'square', 0.05), 100);
  setTimeout(() => playTone(800, 0.2, 'square', 0.05), 200);
}

export function playTickSound() {
  playTone(1200 + Math.random() * 400, 0.05, 'sine', 0.03);
}

export function playWinCommon() {
  playTone(523, 0.15, 'sine', 0.08);
  setTimeout(() => playTone(659, 0.15, 'sine', 0.08), 100);
  setTimeout(() => playTone(784, 0.2, 'sine', 0.08), 200);
}

export function playWinRare() {
  playTone(523, 0.12, 'sine', 0.1);
  setTimeout(() => playTone(659, 0.12, 'sine', 0.1), 100);
  setTimeout(() => playTone(784, 0.12, 'sine', 0.1), 200);
  setTimeout(() => playTone(1047, 0.3, 'sine', 0.1), 300);
}

export function playWinEpic() {
  const notes = [523, 659, 784, 1047, 1319];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.2, 'sine', 0.12), i * 80);
  });
}

export function playWinLegendary() {
  const notes = [392, 523, 659, 784, 1047, 1319, 1568];
  notes.forEach((freq, i) => {
    setTimeout(() => {
      playTone(freq, 0.3, 'sine', 0.12);
      playTone(freq * 1.5, 0.3, 'sine', 0.06);
    }, i * 100);
  });
}

export function playWinByRarity(rarity: string) {
  switch (rarity) {
    case 'Common':
      playWinCommon();
      break;
    case 'Rare':
      playWinRare();
      break;
    case 'Epic':
      playWinEpic();
      break;
    case 'Legendary':
    case 'Forza Edition':
      playWinLegendary();
      break;
  }
}

export function playButtonClick() {
  playTone(800, 0.08, 'sine', 0.06);
}
