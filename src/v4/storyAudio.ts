// Subtle tactile audio feedback & gentle ambient atmosphere for Story Portfolio
let audioCtx: AudioContext | null = null;
let isMuted = false;
let isAmbientPlaying = false;
let ambientInterval: number | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export const isAudioMuted = () => isMuted;

export const toggleMute = (): boolean => {
  isMuted = !isMuted;
  if (isMuted && isAmbientPlaying) {
    stopAmbient();
  }
  return isMuted;
};

export const playPaperClick = () => {
  if (isMuted) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(340, ctx.currentTime + 0.04);

    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.04);
  } catch {
    // safe fallback
  }
};

export const playChapterChime = () => {
  if (isMuted) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(554.37, ctx.currentTime + 0.12);

    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {
    // safe fallback
  }
};

export const isAmbientActive = () => isAmbientPlaying;

const CHORDS = [
  [174.61, 220, 261.63], // F maj
  [196, 246.94, 293.66], // G maj
  [220, 261.63, 329.63], // A min
  [130.81, 164.81, 196],  // C maj
];

export const startAmbient = () => {
  if (isMuted) return;
  const ctx = getContext();
  if (!ctx) return;

  isAmbientPlaying = true;
  let chordIdx = 0;

  const playWarmPad = () => {
    if (!isAmbientPlaying || isMuted) return;
    const notes = CHORDS[chordIdx % CHORDS.length];
    chordIdx++;

    notes.forEach((freq) => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(500, ctx.currentTime);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * 0.5, ctx.currentTime);

        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.015, ctx.currentTime + 2.0);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 5.5);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 5.8);
      } catch {
        // safe fallback
      }
    });
  };

  playWarmPad();
  if (ambientInterval) clearInterval(ambientInterval);
  ambientInterval = window.setInterval(playWarmPad, 5000);
};

export const stopAmbient = () => {
  isAmbientPlaying = false;
  if (ambientInterval) {
    clearInterval(ambientInterval);
    ambientInterval = null;
  }
};

export const toggleAmbient = (): boolean => {
  if (isAmbientPlaying) {
    stopAmbient();
  } else {
    startAmbient();
  }
  return isAmbientPlaying;
};
