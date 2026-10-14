import { useSyncExternalStore } from "react";

// Browser audio is created only after pressing the music control.
let context: AudioContext | null = null;
let playing = false;
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };
const notify = () => listeners.forEach(listener => listener());
let step = 0;
const melody = [261.63, 329.63, 392, 493.88, 392, 329.63, 293.66, 392];

function note() {
  const audio = context;
  if (!audio || !playing) return;
  const oscillator = audio.createOscillator();
  const envelope = audio.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = (melody[step % melody.length] ?? 261.63) / 2;
  step += 1;
  const start = audio.currentTime;
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(.045, start + .15);
  envelope.gain.exponentialRampToValueAtTime(.0001, start + 2.4);
  oscillator.connect(envelope);
  envelope.connect(audio.destination);
  oscillator.start(start);
  oscillator.stop(start + 2.5);
  oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
}

async function toggle() {
  if (playing) {
    playing = false;
    clearInterval(timer);
    notify();
    await context?.suspend();
    return;
  }
  try {
    context ??= new AudioContext();
    await context.resume();
    playing = true;
    notify();
    note();
    timer = setInterval(note, 1100);
  } catch { playing = false; notify(); }
}

export function useMusic() {
  const active = useSyncExternalStore(subscribe, () => playing, () => false);
  return { playing: active, toggle };
}