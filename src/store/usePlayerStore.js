import { create } from 'zustand';

export const usePlayerStore = create(set => ({
  isPlaying: false,
  currentTrack: null,
  setPlaying: value => set({ isPlaying: value }),
  setTrack: track => set({ currentTrack: track }),
}));
