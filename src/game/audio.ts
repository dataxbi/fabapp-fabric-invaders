type EffectName =
  | 'shoot'
  | 'enemyHit'
  | 'playerHit'
  | 'waveClear'
  | 'victory'
  | 'gameOver';

type AudioCtx = AudioContext & { webkitAudioContext?: never };

let audioContext: AudioCtx | null = null;
let masterGain: GainNode | null = null;
let unlocked = false;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (audioContext) return audioContext;

  const Ctor = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  audioContext = new Ctor() as AudioCtx;
  masterGain = audioContext.createGain();
  masterGain.gain.value = 0.12;
  masterGain.connect(audioContext.destination);
  return audioContext;
}

export async function unlockGameAudio() {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    await ctx.resume();
  }

  unlocked = true;
}

export function playGameSound(effect: EffectName) {
  if (!unlocked) return;

  const ctx = getAudioContext();
  if (!ctx || !masterGain) return;

  const startAt = ctx.currentTime + 0.01;
  const finishAt = startAt + 1.2;

  if (effect === 'shoot') {
    playTone(ctx, startAt, 780, 0.06, 'square', 0.14, 0.001);
    playTone(ctx, startAt + 0.015, 520, 0.08, 'sine', 0.06, 0.001);
    return;
  }

  if (effect === 'enemyHit') {
    playTone(ctx, startAt, 240, 0.07, 'triangle', 0.13, 0.001);
    playTone(ctx, startAt + 0.03, 360, 0.05, 'sine', 0.07, 0.001);
    return;
  }

  if (effect === 'playerHit') {
    playTone(ctx, startAt, 150, 0.18, 'sawtooth', 0.14, 0.001);
    playTone(ctx, startAt + 0.06, 95, 0.14, 'square', 0.08, 0.001);
    return;
  }

  if (effect === 'waveClear') {
    playPattern(ctx, [
      { freq: 523.25, duration: 0.08, type: 'triangle', gain: 0.09 },
      { freq: 659.25, duration: 0.08, type: 'triangle', gain: 0.09 },
      { freq: 783.99, duration: 0.11, type: 'sine', gain: 0.11 },
    ], startAt, 0.035);
    return;
  }

  if (effect === 'victory') {
    playPattern(ctx, [
      { freq: 523.25, duration: 0.09, type: 'triangle', gain: 0.1 },
      { freq: 659.25, duration: 0.09, type: 'triangle', gain: 0.1 },
      { freq: 783.99, duration: 0.1, type: 'triangle', gain: 0.1 },
      { freq: 1046.5, duration: 0.18, type: 'sine', gain: 0.12 },
    ], startAt, 0.04);
    return;
  }

  if (effect === 'gameOver') {
    playPattern(ctx, [
      { freq: 196, duration: 0.12, type: 'sawtooth', gain: 0.12 },
      { freq: 155.56, duration: 0.14, type: 'square', gain: 0.1 },
      { freq: 110, duration: 0.22, type: 'sine', gain: 0.1 },
    ], startAt, 0.05);
    return;
  }

  void finishAt;
}

function playPattern(
  ctx: AudioCtx,
  notes: Array<{ freq: number; duration: number; type: OscillatorType; gain: number }>,
  startAt: number,
  gap: number,
) {
  let t = startAt;
  for (const note of notes) {
    playTone(ctx, t, note.freq, note.duration, note.type, note.gain, 0.001);
    t += note.duration + gap;
  }
}

function playTone(
  ctx: AudioCtx,
  startAt: number,
  freq: number,
  duration: number,
  type: OscillatorType,
  gain: number,
  tail: number,
) {
  if (!masterGain) return;

  const oscillator = ctx.createOscillator();
  const envelope = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(freq, startAt);

  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(gain, startAt + 0.01);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration + tail);

  oscillator.connect(envelope);
  envelope.connect(masterGain);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + tail + 0.02);
}
