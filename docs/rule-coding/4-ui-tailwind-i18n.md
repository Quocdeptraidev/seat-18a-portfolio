# 4. UI, Tailwind CSS v4, Responsive & i18n Rules

Standards for building the full-viewport **Seat 18A** cabin UI, Day/Night theming, Mobile Direction A layout, and bilingual localization.

---

## 1. Design Tokens, Zero-FOUC & Tailwind CSS v4

- Define all Day / Night theme colors, self-hosted fonts (`Be Vietnam Pro`, `JetBrains Mono`), radii, and shadows centrally in `src/shared/styles/tokens.css`, mapped via `@theme inline`.
- Keep `/theme.js` loaded synchronously in `<head>` of `index.html` and synchronized with `STORAGE_KEYS` so Day/Night mode and `<html lang>` apply **before first paint (Zero-FOUC)**.
- **DO NOT** hardcode raw hex color values in JSX (e.g., `bg-[#FAF5E8]`, `text-[#2C5E43]`). Always use semantic Tailwind tokens (`bg-canvas`, `bg-cabin-wood`, `bg-card`, `border-card-border`, `text-ink`, `text-ink-muted`, `bg-pill`, `bg-pill-active`, `text-rail`, `text-brass`, `text-lamp`, `text-stamp`, `bg-led-bg`, `text-led-text`, `text-led-accent`, `rounded-card`, `shadow-soft`).
- **Prefer Tailwind v4 canonical utility classes over arbitrary values (`[...]`):** Tailwind v4 computes spacing dynamically from `--spacing` (`0.25rem` / `4px` per unit). Always use canonical forms when available (only use `[...]` for truly custom non-scale values such as `text-[11px]` or `max-h-[60dvh]`).

```tsx
// BAD — unnecessary arbitrary pixel value
<span className="h-[10px] w-[10px] rounded-full bg-[#2c5e43]" />

// GOOD — Tailwind v4 canonical utilities + semantic token
<span className="h-2.5 w-2.5 rounded-full bg-rail" />
```

- Keep all global CSS resets inside `@layer base` in `src/index.css` so Tailwind v4 utilities are never overridden.

---

## 2. Class Composition With `cn()`

- Always use the `cn()` utility (`@/shared/utils`, powered by `clsx` + `tailwind-merge`) when combining conditional classes or accepting an external `className` prop.

```tsx
// GOOD
<button
  type="button"
  className={cn(
    'rounded-pill px-3.5 py-2 text-xs font-semibold transition-colors',
    isActive ? 'bg-pill-active text-on-accent' : 'bg-pill text-ink hover:bg-pill-active',
  )}
>
  {label}
</button>
```

---

## 3. Responsive Layout — Mobile Direction A (`< 768px`)

- **Desktop / Tablet Landscape (`>= 768px`):** Full 2.5D cabin view (`100vw × 100dvh`) with `TrainLedBar`, `TrainWindow` (~60% top), and interactive wooden `CabinDesk` (~40% bottom) holding the lamp, notebook, iced milk coffee, SE2 ticket, and headphones.
- **Mobile Portrait (`< 768px` — Handheld Passenger Edition):**
  - Never cram all 5 wooden desk props into a narrow vertical viewport.
  - **Top ~40%:** Compact `TrainLedBar` + interactive 2.5D `TrainWindow` (parallax photos, curtain pull Day/Night, night rain, regional station audio).
  - **Bottom ~60%:** Single-hand `PortfolioNotebook` card + clean 4-action bottom dock (`Night Lamp · Audio · Ticket · Quick CV`).

---

## 4. Localization (i18n) & Accessibility

- **Keep locales in sync:** Every user-facing text string, tooltip (`title`), and `aria-label` must exist in both `src/locales/vi.json` and `src/locales/en.json` with identical key structures.
- **Accessibility baseline:**
  - Always specify `type="button"` on non-submit `<button>` elements.
  - Provide both `aria-label` and `title` for icon-only buttons.
  - Preserve visible `:focus-visible` outlines for keyboard navigation.
  - Support keyboard navigation (`ArrowLeft` / `ArrowRight` between stations, `Escape` to close modals/drawers) while ignoring shortcuts when focus is inside `TYPING_TAGS`.
  - Keep the **`Quick CV`** (`Xem CV nhanh`) button always reachable in the top-right corner for recruiters.
