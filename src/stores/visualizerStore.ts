import { create } from 'zustand';
import type { VisualizerStore as IVisualizerStore } from '@/types/visualizer';

export const useVisualizerStore = create<IVisualizerStore>((set, get) => ({
  currentTopic: null,
  playState: 'idle',
  currentStep: 0,
  totalSteps: 0,
  speed: 1,
  currentLine: 0,
  variables: {},
  explanation: '',

  setTopic: (topic: string) => set({
    currentTopic: topic,
    playState: 'idle',
    currentStep: 0,
    currentLine: 0,
    variables: {},
    explanation: '',
  }),

  setPlayState: (state) => set({ playState: state }),

  setStep: (step: number) => {
    const state = get();
    const clampedStep = Math.max(0, Math.min(step, state.totalSteps - 1));
    set({ currentStep: clampedStep });
  },

  setSpeed: (speed: number) => set({ speed }),

  nextStep: () => {
    const state = get();
    if (state.currentStep < state.totalSteps - 1) {
      const newStep = state.currentStep + 1;
      set({ currentStep: newStep });
    } else {
      set({ playState: 'finished' });
    }
  },

  prevStep: () => {
    const state = get();
    if (state.currentStep > 0) {
      const newStep = state.currentStep - 1;
      set({ currentStep: newStep });
    }
  },

  reset: () => set({
    playState: 'idle',
    currentStep: 0,
    currentLine: 0,
    variables: {},
    explanation: '',
  }),
}));
