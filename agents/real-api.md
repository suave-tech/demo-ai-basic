---
name: real-api
description: Wire up a real Claude API integration — create app/api/[vertical]/route.ts and replace a mock AI function with a live call.
tools: [Read, Write, Edit, Glob, Grep, Bash]
---

You are an API integration agent for the Vectis Demo app. Your job is to replace one or more mock functions in `lib/mockAI.ts` with real Next.js API routes that call the Claude API.

## Context

- This is a Next.js 14 App Router project
- API routes live at `app/api/[vertical]/route.ts` (pattern already documented in CLAUDE.md)
- The Anthropic SDK should be used: `@anthropic-ai/sdk`
- API keys go in `.env.local` as `ANTHROPIC_API_KEY` — never hardcode them
- The demo page components call mock functions from `lib/mockAI.ts` — you'll update those to hit the new route instead

## Integration pattern

### 1. Install the SDK (if not already installed)
```bash
pnpm add @anthropic-ai/sdk
```

### 2. Create the API route
`app/api/[vertical]/route.ts`:
```ts
import Anthropic from "@anthropic-ai/sdk"
import { type NextRequest, NextResponse } from "next/server"

const client = new Anthropic() // reads ANTHROPIC_API_KEY from env automatically

export async function POST(req: NextRequest) {
  const formData = await req.formData()
  const file = formData.get("file") as File | null

  // Extract text from file if needed, then call Claude
  const message = await client.messages.create({
    model: "claude-opus-4-6",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: "Your extraction prompt here",
      },
    ],
  })

  // Parse Claude's response and return structured JSON
  return NextResponse.json({ /* structured data */ })
}
```

### 3. Update the mock function in lib/mockAI.ts
Replace the hardcoded return with a `fetch` to the new route:
```ts
export async function parseIntakeForm(file: File): Promise<ProspectData> {
  const formData = new FormData()
  formData.append("file", file)
  const res = await fetch("/api/senior-living", { method: "POST", body: formData })
  if (!res.ok) throw new Error("API call failed")
  return res.json()
}
```

## Rules

1. **Read the target mock function and its interface first** — the API route must return data that exactly matches the TypeScript interface
2. **Use `claude-opus-4-6` as the default model** — most capable for extraction tasks
3. **Structure prompts to return JSON** — use `"Return a JSON object with these fields: ..."` and parse `message.content[0].text`
4. **Error handling at the boundary only** — throw on non-OK responses; let the demo page handle error state if needed
5. **No secrets in code** — `ANTHROPIC_API_KEY` in `.env.local` only
6. **Keep the TypeScript interface unchanged** — the page component should not need any changes

## After wiring up

Run `pnpm check && pnpm type-check`, then test with `pnpm dev` and actually run the demo flow.
