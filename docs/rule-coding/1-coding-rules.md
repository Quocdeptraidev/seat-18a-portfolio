# 1. Coding Rules

These rules apply to all TypeScript and React files in `seat-18a-portfolio` to keep code clean, predictable, and strictly typed.

---

## 1. Imports & Path Alias

- Allow at most **1 level of relative imports (`./` or `../`)** within the same module/feature.
- **NEVER** use deep relative imports (`../../...`, `../../../...`). Always use the `@/` alias mapped to `src/`.
- Recommended import order:
  1. External packages (`react`, `zustand`, `lucide-react`, etc.)
  2. Internal alias imports (`@/features/...`, `@/shared/...`, `@/i18n`)
  3. Same-folder relative imports (`./...`)

```ts
// BAD — deep relative import
import { TIME_OF_DAY } from '../../../shared/constants';

// GOOD — path alias
import { TIME_OF_DAY } from '@/shared/constants';
```

---

## 2. No Nested Ternaries

- **NEVER** write nested ternary expressions (`a ? b : c ? d : e`).
- For 3 or more outcomes, extract a **pure helper function** (with early returns) or a **lookup object**.

```ts
// BAD — nested ternary
const badgeTone = isAtStation ? 'text-led-accent' : isBraking ? 'text-stamp' : 'text-led-text';

// GOOD — dedicated helper function
function getLedSpeedTone(isAtStation: boolean, isBraking: boolean): string {
  if (isAtStation) return 'text-led-accent';
  if (isBraking) return 'text-stamp';
  return 'text-led-text';
}
```

---

## 3. No Nested `if / else`

- **NEVER** write `if` statements nested inside another `if`, or long `if / else if / else` chains.
- Always prefer one of these patterns:
  1. **Guard Clauses (Early Returns):** Exit early for invalid or edge cases at the top of the function.
  2. **Lookup Object (`Record<Key, Value | Handler>`):** Map keys directly to values or handlers.
  3. **Pure External Helper:** Move branching logic into a clearly named standalone function.

```ts
// BAD — nested if
if (stationId) {
  const station = getStationById(stationId);
  if (station) {
    scrollToStation(station.km);
  }
}

// GOOD — helper function with early return
function navigateToStation(stationId: StationId | null): void {
  if (!stationId) return;
  const station = getStationById(stationId);
  if (!station) return;
  scrollToStation(station.km);
}
```

```ts
// GOOD — lookup object instead of chained if / else if
const keyActions: Record<string, () => void> = {
  [KEYBOARD_KEYS.ARROW_LEFT]: goPreviousStation,
  [KEYBOARD_KEYS.ARROW_RIGHT]: goNextStation,
  [KEYBOARD_KEYS.ESCAPE]: closeActiveModal,
};

const action = keyActions[event.key];
if (!action) return;
action();
```

---

## 4. Constants Over Magic Strings

- **NEVER** compare against raw string literals (`=== 'night'`, `=== 'INPUT'`, `=== 'nghean'`) in business logic.
- Declare all identifiers, states, station IDs, DOM tag names, storage keys, and commands as `as const` objects inside `src/shared/constants/`.
- Derive union types directly from constants (`(typeof CONST)[keyof typeof CONST]`) to guarantee a **Single Source of Truth**.

```ts
// BAD — magic string comparison
if (timeOfDay === 'night') { ... }
if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') { ... }

// GOOD — constant / constant Set comparison
if (timeOfDay === TIME_OF_DAY.NIGHT) { ... }
if (TYPING_TAGS.has(target.tagName)) { ... }
```

---

## 5. Naming Conventions & Strict TypeScript

- **React Components:** `PascalCase` (`TrainWindow.tsx`, `CabinDesk.tsx`, `TicketGate.tsx`).
- **Custom Hooks:** `camelCase` prefixed with `use` (`useTrainPhysics.ts`, `useThemeEffect.ts`).
- **Global Constants:** `UPPER_SNAKE_CASE` (`STATION_IDS`, `TIME_OF_DAY`, `TYPING_TAGS`, `TRAIN_METADATA`).
- **Variables, functions, props:** Descriptive `camelCase`, avoiding cryptic abbreviations.
- **Strict TypeScript:**
  - Never use `any`; prefer `unknown`, generics, or accurate inferred types.
  - Provide explicit prop interfaces and return types on shared utilities/helpers.
  - Keep zero unused locals or parameters (`noUnusedLocals`, `noUnusedParameters`).
