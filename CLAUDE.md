# CLAUDE.md — STS Demo

This file is read by Claude Code when working in this repository.

## Project

**STS Demo** (Suave Tech Solutions) — Next.js 14 (App Router) demo app showcasing AI-powered business automation across eight industry verticals. Target audience: prospective clients. Demo date: April 24, 2026.

## Commands

```bash
pnpm dev            # Start dev server (localhost:3000)
pnpm build          # Production build
pnpm lint           # Biome lint (auto-fix)
pnpm format         # Biome format (auto-fix)
pnpm check          # Biome check without writing (for CI)
pnpm type-check     # TypeScript check only
```

## Architecture

- **App Router** — all pages and API routes live under `app/`
- **Atomic Design** — components follow Brad Frost's methodology (atoms → molecules → organisms → templates)
- **Mock AI** — `lib/mockAI.ts` simulates AI responses; no real API keys needed for demos

### Component Hierarchy

```
components/
  atoms/        → Badge, Button, Tag, TypingIndicator
  molecules/    → DemoHeader, ChatMessage, ChatInput, SuggestionChips,
                  BusinessSwitcher, LoadingState
  organisms/    → ChatPanel, CtaSection, SellingPointsGrid
  templates/    → DemoLayout
  ui/           → FileUpload, StepIndicator
```

### Shared Utilities (`lib/`)

```
lib/
  hooks/        → useChatState, useCopyToClipboard
  utils/        → format (currency), aggregation (groupBySum)
  constants/    → locations (US states)
  config/       → per-demo constants and helper functions
  mockAI.ts     → simulated AI responses
```

Demo page files should stay lean — rendering logic only. Constants, config data, and reusable logic live in `lib/`.

### Design System

All styling uses custom Tailwind tokens defined in `tailwind.config.ts`:

| Token | Usage |
|-------|-------|
| `brand-400` | Primary accent (buttons, links, active states) |
| `brand-50` | Light backgrounds, hover states |
| `brand-700` | Dark text on brand backgrounds |
| `lime-400` | Secondary accent, online indicators |
| `surface-light` | Page background (`#faf7f6`) |
| `surface-dark` | Header, CTA sections (`#161616`) |

Typography: Plus Jakarta Sans loaded via Google Fonts `@import` in `globals.css`.

## Key Rules

1. **Biome over ESLint/Prettier** — do not install or use ESLint or Prettier
2. **TypeScript strict** — avoid `any`; use `// biome-ignore lint/suspicious/noExplicitAny: <reason>` if truly needed
3. **Tailwind only** — all styling via Tailwind utility classes; no CSS modules or inline styles
4. **Brand consistency** — use `brand-*` tokens everywhere; do not introduce per-demo color schemes
5. **No secrets in code** — use `.env.local` for any API keys (already gitignored)
6. **Run checks before committing** — `pnpm check && pnpm type-check`; lefthook runs this automatically

## Git Hooks (via Lefthook)

- **pre-commit**: Biome format + lint on staged files (auto-fixes and re-stages)
- **pre-push**: TypeScript type-check + full build

Activate hooks after install: `pnpm lefthook install`

## Demo Context

This is a client-facing demo application. Priority is a polished, consistent brand experience across all eight verticals. All data shown is synthetic — no API keys or external services required.
