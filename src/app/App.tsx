import { FileText, Globe, Moon, Sun, TrainFront, Volume2, VolumeX } from 'lucide-react';
import { getTranslations } from '@/i18n';
import { LOCALES, TIME_OF_DAY } from '@/shared/constants';
import { useThemeEffect } from '@/shared/hooks';
import { useAppStore } from '@/shared/store';
import { cn } from '@/shared/utils';

export function App() {
  const timeOfDay = useAppStore((state) => state.timeOfDay);
  const locale = useAppStore((state) => state.locale);
  const isAudioMuted = useAppStore((state) => state.isAudioMuted);
  const toggleTimeOfDay = useAppStore((state) => state.toggleTimeOfDay);
  const toggleLocale = useAppStore((state) => state.toggleLocale);
  const toggleAudioMuted = useAppStore((state) => state.toggleAudioMuted);

  useThemeEffect(timeOfDay, locale);

  const t = getTranslations(locale);
  const isNight = timeOfDay === TIME_OF_DAY.NIGHT;
  const nextLocaleCode = locale === LOCALES.VI ? 'EN' : 'VI';

  return (
    <main className="flex flex-col bg-canvas text-ink">
      {/* Train LED Header Bar */}
      <header className="flex items-center justify-between gap-3 border-b border-led-border bg-led-bg px-4 py-2.5 font-mono text-xs text-led-text">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded bg-led-border px-2 py-0.5 font-bold text-led-accent">
            <TrainFront className="h-3.5 w-3.5" aria-hidden="true" />
            {t.led.trainCode}
          </span>
          <span className="hidden shrink-0 text-led-muted sm:inline">{t.led.seatLabel}</span>
          <span className="truncate font-medium">{t.led.departureStation}</span>
          <span className="hidden text-led-muted md:inline">· {t.led.coordinates}</span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden text-led-muted lg:inline">{t.led.distanceProgress}</span>
          <a
            href="/cv/CV_NguyenVietQuoc.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-pill bg-pill-active px-3 py-1 font-body text-xs font-semibold text-on-accent transition-opacity hover:opacity-90"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            {t.controls.quickCv}
          </a>
        </div>
      </header>

      {/* Cabin Stage Shell (Phase 1 Foundation Verification) */}
      <section className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-xl rounded-card border border-card-border bg-card p-6 shadow-soft sm:p-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-pill bg-pill px-3 py-1 font-mono text-xs font-medium text-rail">
            <span className="h-2 w-2 rounded-full bg-rail" aria-hidden="true" />
            {t.app.phaseBadge}
          </div>

          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {t.app.title}
          </h1>
          <p className="mt-1 font-mono text-xs text-brass">{t.app.subtitle}</p>

          <p className="mt-4 text-sm leading-relaxed text-ink-muted">{t.app.phaseDescription}</p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-card-border pt-5">
            <button
              type="button"
              onClick={toggleTimeOfDay}
              aria-label={isNight ? t.controls.switchToDay : t.controls.switchToNight}
              title={isNight ? t.controls.switchToDay : t.controls.switchToNight}
              className={cn(
                'inline-flex items-center gap-2 rounded-pill px-3.5 py-2 text-xs font-semibold transition-colors',
                isNight
                  ? 'bg-pill-active text-on-accent'
                  : 'bg-pill text-ink hover:bg-pill-active hover:text-on-accent',
              )}
            >
              {isNight ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
              {isNight ? t.controls.nightModeLabel : t.controls.dayModeLabel}
            </button>

            <button
              type="button"
              onClick={toggleLocale}
              aria-label={t.controls.switchLanguage}
              title={t.controls.switchLanguage}
              className="inline-flex items-center gap-1.5 rounded-pill bg-pill px-3.5 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:bg-pill-active hover:text-on-accent"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              {nextLocaleCode}
            </button>

            <button
              type="button"
              onClick={toggleAudioMuted}
              aria-label={isAudioMuted ? t.controls.audioOn : t.controls.audioOff}
              title={isAudioMuted ? t.controls.audioOn : t.controls.audioOff}
              className="inline-flex items-center gap-1.5 rounded-pill bg-pill px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-pill-active hover:text-on-accent"
            >
              {isAudioMuted ? (
                <VolumeX className="h-4 w-4 text-stamp" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4 text-rail" aria-hidden="true" />
              )}
              {isAudioMuted ? t.controls.audioOff : t.controls.audioOn}
            </button>
          </div>

          <p className="mt-5 font-mono text-[11px] text-ink-muted">{t.status.ready}</p>
        </div>
      </section>
    </main>
  );
}
