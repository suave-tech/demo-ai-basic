import { NextResponse } from "next/server";
import { demos } from "@/lib/config/demos";
import { verifySlackRequest } from "@/lib/slack";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://demo.suavetech.solutions";

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("x-slack-signature");
  const timestamp = request.headers.get("x-slack-request-timestamp");

  // Verify request if signing secret is configured
  if (process.env.SLACK_SIGNING_SECRET && !verifySlackRequest(signature, timestamp, body)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  // Parse the slash command payload
  const params = new URLSearchParams(body);
  const text = params.get("text")?.trim().toLowerCase() ?? "";

  // If a specific demo is requested, link directly
  if (text) {
    const match = demos.find((d) => d.id === text || d.title.toLowerCase().includes(text));
    if (match) {
      return NextResponse.json({
        response_type: "ephemeral",
        blocks: [
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: `*${match.icon} ${match.title}*\n${match.description}`,
            },
            accessory: {
              type: "button",
              text: { type: "plain_text", text: "Launch Demo" },
              url: `${BASE_URL}${match.href}`,
              action_id: "launch_demo",
            },
          },
        ],
      });
    }
  }

  // Show all demos
  const blocks = [
    {
      type: "header",
      text: {
        type: "plain_text",
        text: "Suave Tech Solutions — AI Demos",
      },
    },
    {
      type: "section",
      text: {
        type: "mrkdwn",
        text: "Choose a demo to launch. Type `/demo [name]` to go directly to one.",
      },
    },
    { type: "divider" },
    ...demos.map((d) => ({
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*${d.icon} ${d.title}* — ${d.subtitle}\n${d.tags.map((t) => `\`${t}\``).join(" ")}`,
      },
      accessory: {
        type: "button",
        text: { type: "plain_text", text: "Launch" },
        url: `${BASE_URL}${d.href}`,
        action_id: `launch_${d.id}`,
      },
    })),
    { type: "divider" },
    {
      type: "context",
      elements: [
        {
          type: "mrkdwn",
          text: `<${BASE_URL}|suavetech.solutions> — All demos use synthetic data`,
        },
      ],
    },
  ];

  return NextResponse.json({
    response_type: "ephemeral",
    blocks,
  });
}
