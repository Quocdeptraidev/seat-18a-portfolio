import { useEffect } from 'react';
import { THEME_META_COLORS } from '@/shared/constants';
import type { Locale, TimeOfDay } from '@/shared/types';

export function useThemeEffect(timeOfDay: TimeOfDay, locale: Locale): void {
  useEffect(() => {
    document.documentElement.dataset.theme = timeOfDay;

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', THEME_META_COLORS[timeOfDay]);
    }
  }, [timeOfDay]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
}
