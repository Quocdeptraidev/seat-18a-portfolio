import { create } from 'zustand';
import { LOCALES, STORAGE_KEYS, TIME_OF_DAY } from '@/shared/constants';
import type { Locale, TimeOfDay } from '@/shared/types';
import {
  readLocalStorage,
  readSessionStorage,
  writeLocalStorage,
  writeSessionStorage,
} from '@/shared/utils';

const BOOLEAN_STRING = {
  TRUE: '1',
  FALSE: '0',
} as const;

function getInitialTimeOfDay(): TimeOfDay {
  const stored = readLocalStorage(STORAGE_KEYS.TIME_OF_DAY);
  if (stored === TIME_OF_DAY.NIGHT) return TIME_OF_DAY.NIGHT;
  return TIME_OF_DAY.DAY;
}

function getInitialLocale(): Locale {
  const stored = readLocalStorage(STORAGE_KEYS.LOCALE);
  if (stored === LOCALES.EN) return LOCALES.EN;
  return LOCALES.VI;
}

function getInitialAudioMuted(): boolean {
  return readLocalStorage(STORAGE_KEYS.AUDIO_MUTED) === BOOLEAN_STRING.TRUE;
}

function getInitialHasBoarded(): boolean {
  return readSessionStorage(STORAGE_KEYS.GATE_BOARDED) === BOOLEAN_STRING.TRUE;
}

export interface AppState {
  timeOfDay: TimeOfDay;
  locale: Locale;
  isAudioMuted: boolean;
  isQuickCvOpen: boolean;
  hasBoarded: boolean;
  setTimeOfDay: (timeOfDay: TimeOfDay) => void;
  toggleTimeOfDay: () => void;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  setAudioMuted: (muted: boolean) => void;
  toggleAudioMuted: () => void;
  setQuickCvOpen: (open: boolean) => void;
  markBoarded: () => void;
  resetBoarding: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  timeOfDay: getInitialTimeOfDay(),
  locale: getInitialLocale(),
  isAudioMuted: getInitialAudioMuted(),
  isQuickCvOpen: false,
  hasBoarded: getInitialHasBoarded(),

  setTimeOfDay: (timeOfDay) => {
    writeLocalStorage(STORAGE_KEYS.TIME_OF_DAY, timeOfDay);
    set({ timeOfDay });
  },

  toggleTimeOfDay: () =>
    set((state) => {
      const next: TimeOfDay =
        state.timeOfDay === TIME_OF_DAY.DAY ? TIME_OF_DAY.NIGHT : TIME_OF_DAY.DAY;
      writeLocalStorage(STORAGE_KEYS.TIME_OF_DAY, next);
      return { timeOfDay: next };
    }),

  setLocale: (locale) => {
    writeLocalStorage(STORAGE_KEYS.LOCALE, locale);
    set({ locale });
  },

  toggleLocale: () =>
    set((state) => {
      const next: Locale = state.locale === LOCALES.VI ? LOCALES.EN : LOCALES.VI;
      writeLocalStorage(STORAGE_KEYS.LOCALE, next);
      return { locale: next };
    }),

  setAudioMuted: (muted) => {
    writeLocalStorage(STORAGE_KEYS.AUDIO_MUTED, muted ? BOOLEAN_STRING.TRUE : BOOLEAN_STRING.FALSE);
    set({ isAudioMuted: muted });
  },

  toggleAudioMuted: () =>
    set((state) => {
      const next = !state.isAudioMuted;
      writeLocalStorage(
        STORAGE_KEYS.AUDIO_MUTED,
        next ? BOOLEAN_STRING.TRUE : BOOLEAN_STRING.FALSE,
      );
      return { isAudioMuted: next };
    }),

  setQuickCvOpen: (open) => set({ isQuickCvOpen: open }),

  markBoarded: () => {
    writeSessionStorage(STORAGE_KEYS.GATE_BOARDED, BOOLEAN_STRING.TRUE);
    set({ hasBoarded: true });
  },

  resetBoarding: () => {
    writeSessionStorage(STORAGE_KEYS.GATE_BOARDED, BOOLEAN_STRING.FALSE);
    set({ hasBoarded: false });
  },
}));
