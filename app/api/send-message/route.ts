import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function GET() {
  return NextResponse.json({ available: Boolean(resend) });
}

export async function POST(request: Request) {
  if (!resend) {
    return NextResponse.json({ error: "Email not configured" }, { status: 503 });
  }

  const { to, subject, body } = (await request.json()) as {
    to: string;
    subject: string;
    body: string;
  };

  if (!to || !subject || !body) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const { error } = await resend.emails.send({
    from: "STS Demo <onboarding@resend.dev>",
    to,
    subject,
    html: `<div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px">
      <div style="background:#f97316;padding:16px 24px;border-radius:12px 12px 0 0">
        <h2 style="color:white;margin:0;font-size:18px">Suave Tech Solutions</h2>
      </div>
      <div style="background:#f9f9f9;padding:24px;border:1px solid #e5e5e5;border-top:none;border-radius:0 0 12px 12px">
        <p style="white-space:pre-wrap;line-height:1.6;color:#333">${body.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
        <hr style="border:none;border-top:1px solid #e5e5e5;margin:20px 0" />
        <p style="color:#999;font-size:12px">Sent from STS Demo — suavetech.solutions</p>
      </div>
    </div>`,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
