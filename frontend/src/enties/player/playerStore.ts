import type { Track } from '../track/tracksStore';
import { create } from 'zustand';

export type PlayerState = {
  currentTrack: Track | null,
  isPlaying: boolean,
  queue: Track[],
  volume: number,
  setTrack: (track: Track, queue?: Track[]) => void,
  togglePlay: () => void,
  setIsPlaying: (isPlaying: boolean) => void,
  setVolume: (volume: number) => void,

}

export const usePlayerStore = create<PlayerState>((set) => ({
  currentTrack: null,
  isPlaying: false,
  queue: [],
  volume: 0.8,
  setTrack: (track, queue) => set((state) => ({ currentTrack: track, isPlaying: true, queue: queue ?? state.queue })),
  togglePlay: () => set((state) => ({ isPlaying: state.currentTrack ? !state.isPlaying : false })),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setVolume: (volume) => set({volume})
}))
