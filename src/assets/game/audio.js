// Tiny synthesized UI effects. MusicToggle controls the local MP3 separately.
let context;
let enabled = false;
export async function setSound(next) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return false;
  try {
    if (next) {
      context ||= new Audio();
      await context.resume();
      enabled = true;
      playSound('start');
    } else {
      enabled = false;
      await context?.suspend();
    }
    return enabled;
  } catch {
    enabled = false;
    return false;
  }
}
export function playSound(kind = 'interact') {
  if (!enabled || !context || context.state !== 'running') return;
  const frequencies = kind === 'start' ? [523.25, 659.25] : kind === 'door' ? [293.66, 392] : [440, 523.25];
  const osc = context.createOscillator(),
    gain = context.createGain(),
    now = context.currentTime;
  osc.type = 'square';
  osc.frequency.setValueAtTime(frequencies[0], now);
  osc.frequency.setValueAtTime(frequencies[1], now + .07);
  gain.gain.setValueAtTime(.018, now);
  gain.gain.exponentialRampToValueAtTime(.001, now + .15);
  osc.connect(gain);
  gain.connect(context.destination);
  osc.start(now);
  osc.stop(now + .16);
}
