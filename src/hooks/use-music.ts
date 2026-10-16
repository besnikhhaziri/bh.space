import { useSyncExternalStore } from "react";
import track from "@/assets/chasing-the-sky.mp3.asset.json";

// The ambient track is created only after pressing the music control, so
// playback always follows a user gesture and survives page navigation.
let audio: HTMLAudioElement | null = null;
let playing = false;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };
const notify = () => listeners.forEach(listener => listener());

async function toggle() {
  console.warn("music toggle called", playing, track.url);
  try {
    audio ??= new Audio(track.url);
    audio.loop = true;
    audio.volume = 0.45;
    if (playing) {
      playing = false;
      notify();
      audio.pause();
      return;
    }
    audio.currentTime = 0;
    await audio.play();
    playing = true;
    notify();
  } catch (error) {
    console.warn("music playback failed", error);
    playing = false;
    notify();
  }
}

export function useMusic() {
  const active = useSyncExternalStore(subscribe, () => playing, () => false);
  return { playing: active, toggle };
}
