import { NextResponse } from "next/server";

export const runtime = "nodejs";

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field, bots do.
  if (body.company) return NextResponse.json({ ok: true });

  const str = (v: unknown, max: number) =>
    typeof v === "string" ? v.trim().slice(0, max) : "";

  const name = str(body.name, 100);
  const intent = str(body.intent, 100);
  const message = str(body.message, 4000);
  const timeline = str(body.timeline, 100);
  const email = str(body.email, 200);

  if (!name || !intent || message.length < 5 || !timeline || !emailRe.test(email)) {
    return NextResponse.json(
      { error: "Please check your answers and try again." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set. Add it to .env.local");
    return NextResponse.json(
      { error: "The contact form is not configured yet." },
      { status: 500 },
    );
  }

  const to = process.env.CONTACT_TO_EMAIL || "eliteverseagency@gmail.com";
  const from =
    process.env.CONTACT_FROM_EMAIL || "Elite Verse Agency <onboarding@resend.dev>";

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Looking for: ${intent}`,
    `Timeline: ${timeline}`,
    "",
    message,
  ].join("\n");

  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#111">
      <h2 style="margin:0 0 12px">New enquiry from your website</h2>
      <p><b>Name:</b> ${escapeHtml(name)}<br/>
      <b>Email:</b> ${escapeHtml(email)}<br/>
      <b>Looking for:</b> ${escapeHtml(intent)}<br/>
      <b>Timeline:</b> ${escapeHtml(timeline)}</p>
      <p style="white-space:pre-wrap;border-left:3px solid #fbb02e;padding-left:12px">${escapeHtml(message)}</p>
    </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Website enquiry: ${name} (${intent})`,
        text,
        html,
      }),
    });

    if (!res.ok) {
      console.error("Resend error:", res.status, await res.text());
      return NextResponse.json(
        { error: "Could not send your message. Please try again." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Could not send your message. Please try again." },
      { status: 502 },
    );
  }
}
