# 3. 2.5D Motion, Scroll Physics & Web Audio Rules

Follow these runtime performance and audio engineering rules so the **Seat 18A** cabin stays silky smooth at 60 FPS with a `~60–80 KB` JS gzip footprint and authentic, glitch-free vintage station announcements.

---

## 1. Zero Heavy Graphics / Animation Libraries

- **NEVER** install Three.js, React Three Fiber, Framer Motion, or GSAP.
- Animate exclusively with GPU-composited properties: `transform: translate3d(...)`, `scale(...)`, `rotate(...)`, and `opacity`.
- Avoid animating layout-triggering CSS properties (`top`, `left`, `width`, `height`, `margin`, `box-shadow` per frame) inside scroll or `requestAnimationFrame` loops.
- Respect `prefers-reduced-motion: reduce`: disable parallax drift, cabin micro-vibration, pole flashes, and rain streaks cleanly when the user prefers reduced motion.

---

## 2. `requestAnimationFrame` Physics Loop Hygiene (`useTrainPhysics`)

- **NEVER** call React `setState` on every `requestAnimationFrame` tick for continuous parallax transforms or micro-vibration.
- Drive continuous visual layers (`TrainWindow` parallax layers, pole shadows, coffee liquid sway) via **DOM `ref` mutations** or CSS custom properties (`--train-progress`, `--train-speed`, `--train-accel`).
- Sync discrete React state (active station ID, rounded `km/h` readout, `km` progress) only when values meaningfully change or at a throttled cadence.
- Always clamp frame delta: `const delta = Math.min(rawDelta, 0.05)` to prevent train position jumps when returning from a background browser tab.
- Always cancel `requestAnimationFrame` and remove `wheel`, `touch`, and `keydown` listeners cleanly in `useEffect` cleanup functions.

```ts
// GOOD — clamp delta & mutate CSS vars directly without 60fps React re-renders
const delta = Math.min((now - lastTime) / 1000, 0.05);
containerRef.current?.style.setProperty('--train-offset', `${offsetPx}px`);
```

---

## 3. Native Web Audio API Rules (`features/audio`)

- **User gesture unlock:** Create or resume `AudioContext` strictly inside an explicit user interaction (e.g., punching the ticket in `TicketGate`, clicking audio toggle, or pressing replay on `TrainLedBar`). Never attempt unprompted autoplay on initial page load.
- **Vintage Station Filter Chain:** Route raw regional voice recordings through the shared filter bus:
  `Highpass (380 Hz) → Lowpass (3000 Hz) → WaveShaper (subtle analog warmth) → Convolver (station platform reverb) → GainNode (300ms fade-in/out)`.
- **Anti-overlap & Debounce discipline:**
  - Wait `500ms` of stable station dwell before auto-playing a station announcement.
  - Immediately ramp `GainNode` down (`300ms` fade-out) and stop the active `AudioBufferSourceNode` as soon as the train scrolls away or a new station is triggered.
  - Auto-play each station at most **once per session** (always allow manual replay from `TrainLedBar`).
- **Graceful fallback & resource cleanup:**
  - Never crash if an `.mp3` file in `public/audio/` is missing or fails to decode — catch cleanly and leave UI responsive.
  - Disconnect temporary `AudioBufferSourceNode` instances in `onended` and respect the global `isAudioMuted` store state immediately.

---

## 4. Asset & Loading Performance

- Keep `public/stations/*.webp` lazy-decoded (`decoding="async"`) with explicit aspect ratios to guarantee **CLS ≈ 0**.
- Use self-hosted `.woff2` fonts in `public/fonts/` with `font-display: swap`; never link external Google Fonts or CDN scripts.
- Never bundle large binary media into JS modules — keep station photos (`public/stations/`), regional audio (`public/audio/`), and CV PDF (`public/cv/`) in `public/` so they load on demand and can be swapped without rebuilding code.
