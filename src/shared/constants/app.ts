export const TIME_OF_DAY = {
  DAY: 'day',
  NIGHT: 'night',
} as const;

export const LOCALES = {
  VI: 'vi',
  EN: 'en',
} as const;

export const STATION_IDS = {
  SAIGON: 'saigon',
  PHUYEN: 'phuyen',
  HAIVAN: 'haivan',
  HUE: 'hue',
  NGHEAN: 'nghean',
  HANOI: 'hanoi',
} as const;

export const STORAGE_KEYS = {
  LOCALE: 'seat18a:locale',
  TIME_OF_DAY: 'seat18a:time-of-day',
  AUDIO_MUTED: 'seat18a:audio-muted',
  GATE_BOARDED: 'seat18a:gate-boarded',
} as const;

export const THEME_META_COLORS = {
  [TIME_OF_DAY.DAY]: '#E8DFCF',
  [TIME_OF_DAY.NIGHT]: '#0E141B',
} as const;

export const TRAIN_METADATA = {
  CODE: 'SE2',
  SEAT: '18A',
  TOTAL_KM: 1726,
} as const;
