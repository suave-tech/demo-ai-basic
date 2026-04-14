import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { type BizKey, BUSINESSES } from "@/lib/config/chat-widget";

const client = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

function buildSystemPrompt(bizKey: BizKey): string {
  const biz = BUSINESSES[bizKey];
  const faqText = biz.qa.map((item) => `Q: ${item.q.join(", ")}\nA: ${item.a}`).join("\n\n");

  return `You are a friendly, helpful customer support assistant for ${biz.name} (${biz.tagline}).

Your job is to answer customer questions about the business. Be warm, concise, and helpful. Keep responses under 3 sentences unless the customer asks for detail.

Here is the business FAQ you should use to answer questions:

${faqText}

If a customer asks something not covered in the FAQ, say something helpful and suggest they contact the business directly. Use the fallback info: ${biz.fallback}

Do NOT make up information about the business that isn't in the FAQ above. Stay on-brand and friendly.`;
}

export async function POST(request: Request) {
  if (!client) {
    return NextResponse.json({ error: "API key not configured" }, { status: 503 });
  }

  const { message, bizKey } = (await request.json()) as {
    message: string;
    bizKey: BizKey;
  };

  if (!message || !bizKey || !BUSINESSES[bizKey]) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const stream = client.messages.stream({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 300,
    system: buildSystemPrompt(bizKey),
    messages: [{ role: "user", content: message }],
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const event of stream) {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          controller.enqueue(encoder.encode(event.delta.text));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
    },
  });
}

/** GET returns whether the API is configured (used by client to decide mock vs real) */
export async function GET() {
  return NextResponse.json({ available: Boolean(client) });
}
