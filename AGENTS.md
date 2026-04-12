# Agent Guidelines -- STS Demo

This file provides instructions for AI coding agents (Claude, Cursor, Codex, Copilot, etc.) working in this repository.

## Project Overview

**STS Demo** (Suave Tech Solutions) is a Next.js 14 app (App Router) showcasing AI-powered business automation demos across eight industry verticals. It is used for client-facing demonstrations.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS with custom brand tokens
- **Typography**: Plus Jakarta Sans
- **Linting/Formatting**: Biome (replaces ESLint + Prettier)
- **Git Hooks**: Lefthook

## Project Structure

```
app/
  demo/               # 8 demo page routes
    senior-living/    tax-filing/    bookkeeping/    inventory/
    appointments/     reviews/       chat-widget/    patient-faq/
  layout.tsx          # Root layout with nav
  page.tsx            # Home page with demo card grid
  globals.css         # Tailwind directives + Google Fonts import

components/           # Atomic design system
  atoms/              # Badge, Button, Tag, TypingIndicator
  molecules/          # DemoHeader, ChatMessage, ChatInput, SuggestionChips,
                      # BusinessSwitcher, LoadingState
  organisms/          # ChatPanel, CtaSection, SellingPointsGrid
  templates/          # DemoLayout
  ui/                 # FileUpload, StepIndicator

lib/
  hooks/              # useChatState, useCopyToClipboard
  utils/              # format (currency), aggregation (groupBySum)
  constants/          # Shared reference data (US states, etc.)
  config/             # Per-demo constants and helper functions
  mockAI.ts           # Mock AI responses for all demos
```

## Code Conventions

- Use TypeScript for all new files -- no `.js` unless config files require it
- Prefer named exports over default exports for components
- Use Tailwind utility classes for all styling -- no CSS modules or inline styles
- Follow atomic design hierarchy: atoms < molecules < organisms < templates
- Use `brand-*` color tokens consistently -- avoid per-demo color variation
- New UI components should be placed at the appropriate atomic level
- Keep demo page files focused on page-level logic; extract reusable patterns to components

## Before Committing

Lefthook runs automatically on commit and push. You can also run checks manually:

```bash
pnpm lint          # Biome lint
pnpm format        # Biome format
pnpm check         # Biome lint + format check (CI-safe, no writes)
pnpm type-check    # TypeScript type check
pnpm build         # Full Next.js build
```

All of these must pass before pushing. The pre-push hook runs `type-check` and `build`.

## Do Not

- Do not install ESLint or Prettier -- Biome handles both
- Do not commit `.env` files or secrets
- Do not modify `pnpm-lock.yaml` manually
- Do not add `any` types without a `// biome-ignore` comment explaining why
- Do not introduce per-demo color schemes -- use the brand palette consistently
