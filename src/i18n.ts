import en from '@/locales/en.json';
import vi from '@/locales/vi.json';
import { LOCALES } from '@/shared/constants';
import type { Locale } from '@/shared/types';

export type { Locale };
export type TranslationSchema = typeof vi;

export const DEFAULT_LOCALE: Locale = LOCALES.VI;

export const TRANSLATIONS: Record<Locale, TranslationSchema> = {
  [LOCALES.VI]: vi,
  [LOCALES.EN]: en,
};

export function getTranslations(locale: Locale): TranslationSchema {
  return TRANSLATIONS[locale];
}
