import type { LOCALES, STATION_IDS, TIME_OF_DAY } from '@/shared/constants';

export type TimeOfDay = (typeof TIME_OF_DAY)[keyof typeof TIME_OF_DAY];

export type Locale = (typeof LOCALES)[keyof typeof LOCALES];

export type StationId = (typeof STATION_IDS)[keyof typeof STATION_IDS];

export type LocalizedText = Record<Locale, string>;

export interface GeoCoordinates {
  lat: number;
  lng: number;
  display: string;
}
