# 5. Git, Commit & Quality Workflow

Workflow conventions for maintaining a clean, secure, and contributor-friendly repository for `seat-18a-portfolio`.

---

## 1. Branching Strategy (GitHub Flow)

- `main`: Always green, production-ready, and deployable.
- Create focused short-lived branches from `main`:
  - `feat/<feature-name>`: New features (e.g., `feat/train-physics`, `feat/ticket-gate`, `feat/vintage-audio`).
  - `fix/<bug-description>`: Bug fixes (e.g., `fix/mobile-curtain-drag`, `fix/audio-overlap`).
  - `refactor/<scope>`: Structural refactors without behavior changes.
  - `docs/<topic>`: Documentation, rules, README updates.
  - `chore/<task>`: Tooling, dependencies, build configuration.

---

## 2. Commit Messages (Conventional Commits)

Write concise English commit messages in the imperative mood:

```text
<type>(<scope>): <short imperative description>
```

Examples:

- `feat(train): add momentum scroll physics and station snapping`
- `feat(audio): add vintage station Web Audio filter chain with 300ms fade-out`
- `refactor(shared): extract storage helpers and station constants`
- `docs(rules): add AGENTS.md and coding standards for seat-18a-portfolio`

---

## 3. Quality Gates Before Commit / Push / PR

Husky (`.husky/pre-commit` and `.husky/pre-push`) automatically enforces the full quality gate on **every commit and every push**, stopping immediately on the first violation until all issues are fixed:

1. **Format check** (`npm run format:check`) — blocks if any file violates Prettier rules.
2. **Strict lint** (`npm run lint`, with `--max-warnings 0`) — blocks on any ESLint error or warning.
3. **Full project build** (`npm run build`, running `tsc -b && vite build`) — blocks on any TypeScript or production bundle error.

You can also run the full gate manually in one command:

```powershell
npm run check
```

Or run each check individually:

```powershell
npm run format:check
npm run lint
npm run typecheck
npm run build
```

---

## 4. Open-Source & Privacy Hygiene

- **NEVER commit** `.env` files, API keys, tokens, credentials, or private company internals.
- Assemble personal email addresses programmatically in code (`user` + `@` + `domain`) rather than embedding raw `mailto:` plain strings in static HTML to reduce scraper spam.
- For private/company projects (e.g., internal CRM & HR systems at Mebisoft), describe only your role, tech stack, and technical impact — never expose proprietary code or private internal URLs.
