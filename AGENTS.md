# AGENTS.md — Project Guidelines & Coding Standards

This document is the primary entry point for all AI coding agents and human contributors working on `seat-18a-portfolio` (**Ghế Cửa Sổ 18A · Chuyến Tàu Thống Nhất SE2**). **Before writing or modifying any code, read and strictly follow the standards in `docs/rule-coding/`.**

---

## 1. Project Overview & Tech Stack

- **Goal:** Full-screen interactive 2.5D portfolio inspired by a first-person window seat (**Seat 18A**) aboard Vietnam's Reunification Express (**SE2 · Saigon → Hanoi · 1,726 km**), lightweight (`~60–80 KB` JS gzip, **0 KB Three.js**), with real landmark photography, authentic coordinates, and Web Audio API vintage station announcements.
- **Core:** React 19, TypeScript (strict), Vite 6
- **UI, Styling & Motion:** Tailwind CSS v4 (`@tailwindcss/vite`), `clsx`, `tailwind-merge` (`cn`), `lucide-react`, CSS Custom Properties (`tokens.css`), GPU-composited `transform: translate3d` + `opacity` (no Framer Motion / GSAP / Three.js)
- **State & i18n:** Zustand v5, `src/i18n.ts` (`vi.json` / `en.json`), Zero-FOUC `/theme.js`
- **Scroll Physics & Audio:** Custom `requestAnimationFrame` momentum engine (`useTrainPhysics`) + native Web Audio API (`0 KB` external audio library)
- **Fonts:** Self-hosted `.woff2` (`Be Vietnam Pro` + `JetBrains Mono`) in `public/fonts/`
- **Quality Tooling:** ESLint 9 (Flat Config, `--max-warnings 0`), Prettier, EditorConfig, Husky

---

## 2. Mandatory Standards Index (`docs/rule-coding/`)

| #   | Document                                                                          | Scope                                                                                                                        |
| :-- | :-------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------- |
| 1   | [1-coding-rules.md](./docs/rule-coding/1-coding-rules.md)                         | Path alias `@/`, no nested ternaries, no nested `if/else`, constants over magic strings, naming & strict TypeScript          |
| 2   | [2-feature-architecture.md](./docs/rule-coding/2-feature-architecture.md)         | `app/` · `features/` (`gate`, `train`, `audio`, `portfolio`) · `locales/` · `shared/` structure, unidirectional boundaries   |
| 3   | [3-motion-audio-performance.md](./docs/rule-coding/3-motion-audio-performance.md) | `requestAnimationFrame` physics loop hygiene, GPU-only 2.5D parallax, Web Audio API node cleanup, debounce & anti-overlap    |
| 4   | [4-ui-tailwind-i18n.md](./docs/rule-coding/4-ui-tailwind-i18n.md)                 | Tailwind v4 semantic tokens (Day/Night), Zero-FOUC, `cn()`, Mobile Direction A (`< 768px`), synced `vi.json`/`en.json`, a11y |
| 5   | [5-git-testing-workflow.md](./docs/rule-coding/5-git-testing-workflow.md)         | GitHub Flow (`main` + `feat/*`), Conventional Commits, quality gates (`npm run check`), and open-source/privacy hygiene      |

---

## 3. Non-Negotiable Rules

1. **Max 1 level of relative imports (`./` or `../`)**: Any import crossing 2+ directory levels must use the `@/` path alias.
2. **No nested ternaries**: Extract 3+ branch conditions into a dedicated pure helper function or lookup object.
3. **No nested `if / else`** (including `if` inside `if`): Use **guard clauses (early returns)**, **lookup objects (`Record`)**, or **pure external helper functions**.
4. **No magic string comparisons**: All domain states, station IDs, DOM tag names, storage keys, and commands must be declared as `as const` objects in `src/shared/constants/`.
5. **Respect feature boundaries**: `shared/` must never import from `features/` or `app/`; cross-feature imports must go through the target feature's `index.ts`.
6. **Zero heavy dependencies & 60 FPS motion/audio discipline**: Never install Three.js, Framer Motion, GSAP, or external CDN fonts/scripts. Never call React `setState` on every `requestAnimationFrame` tick for visual parallax — mutate DOM refs via `translate3d` / CSS variables and throttle React HUD updates cleanly. Always unlock `AudioContext` on user gesture and fade-out (`300ms`) before switching or stopping station voice announcements.
7. **Theme, Tailwind v4 canonical classes & i18n parity**: Keep all UI strings synchronized in `src/locales/vi.json` and `src/locales/en.json`; always use semantic Tailwind tokens (`bg-canvas`, `bg-card`, `text-ink`, `text-rail`, `text-brass`, `bg-led-bg`, `text-led-text`, etc.) instead of hardcoded hex colors in JSX, and prefer Tailwind v4 canonical spacing utilities over unnecessary arbitrary values.

---

## 4. Verification Commands

Both `.husky/pre-commit` and `.husky/pre-push` automatically enforce full-project `format:check`, strict `lint` (`--max-warnings 0`), and `build` (`tsc -b && vite build`), halting immediately at the first violation. Run manually with:

```powershell
npm run check
```

Or step-by-step:

```powershell
npm run format:check
npm run lint
npm run typecheck
npm run build
```
