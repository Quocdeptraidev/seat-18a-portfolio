# 2. Feature-Based Architecture

The project uses a **Feature-Based Architecture** to isolate domains, prevent tangled cross-imports, and keep the codebase modular, lightweight, and easy to maintain.

---

## 1. Directory Layout

```text
src/
├── app/                      # Root composition (App.tsx, top-level layout)
├── assets/                   # Imported static assets (mebi.webp, aws.png, svgs...)
├── features/                 # Self-contained domain features
│   ├── gate/                 # 3D CSS Ticket Gate, hole punch, red stamp, sessionStorage
│   ├── train/                # Train physics engine, LED bar, 2.5D window, wooden desk, scrubber, postcard
│   ├── audio/                # Web Audio API vintage station filter, chime, ambient rail sound
│   └── portfolio/            # Real personal data (profile, skills, projects, route), notebook, modals, Quick CV
├── locales/                  # Synchronized i18n JSON dictionaries (vi.json, en.json)
├── shared/                   # Reusable cross-feature resources
│   ├── constants/            # Normalized cross-feature constants (app.ts, dom.ts)
│   ├── hooks/                # Shared React hooks (useThemeEffect.ts)
│   ├── store/                # Global app state (useAppStore.ts)
│   ├── styles/               # Self-hosted font declarations (fonts.css) & design tokens (tokens.css)
│   ├── types/                # Shared TypeScript interfaces/types (common.ts)
│   └── utils/                # Pure utilities (cn.ts, math.ts, storage.ts)
├── i18n.ts                   # Translation helper
├── index.css                 # Tailwind CSS v4 entry point
├── main.tsx                  # React entry point
└── vite-env.d.ts             # Vite client ambient types
```

---

## 2. Dependency Direction

Always enforce a strict unidirectional dependency flow:

```text
app/ ──▶ features/ ──▶ shared/ & locales/
```

- **`shared/` MUST NEVER import from `features/` or `app/`.** Everything in `shared/` must remain domain-agnostic and reusable.
- **No deep cross-feature imports:**
  - Every feature exposes a barrel `index.ts` as its Public API.
  - When `train` consumes station metadata from `portfolio` or playback actions from `audio`, import through `@/features/portfolio` or `@/features/audio` rather than reaching into internal subfiles.

```ts
// BAD — bypassing a feature's public boundary
import { STATIONS } from '@/features/portfolio/data/route';

// GOOD — importing via the feature's barrel index.ts
import { STATIONS } from '@/features/portfolio';
```

---

## 3. Separation of Concerns & File Size

- **Separate logic from presentation:**
  - Extract scroll physics (`useTrainPhysics`), Web Audio graph nodes (`vintageStationAudio.ts`), keyboard handlers, and coordinate math into **hooks** (`hooks/`) or **pure utilities** (`utils/`).
  - Keep React components focused on binding state and rendering clean JSX.
- **Keep files focused:** When a component grows beyond ~200 lines or handles multiple distinct visual sections, split it into cohesive sub-components within the same feature folder.
- **Keep data separate from UI:** Store all personal content (profile, skills, experience, projects, 6 stations, coordinates, postcard stories) under `src/features/portfolio/data/` so updating content never requires touching layout or physics code.
