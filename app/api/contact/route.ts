import { NextResponse } from "next/server";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const FORM_RECIPIENT = "Creatingassurance@gmail.com";
const FORM_SENDER = "RENEW Website <forms@renewbend.com>";
const MAX_BODY_BYTES = 32_000;
const MAX_FIELD_LENGTH = 5_000;

const formNames: Record<string, string> = {
  involved: "Get Involved",
  donation: "Furniture Donation",
  challenge: "Second Life Challenge",
  vendor: "RENEW Market Vendor",
  leader: "Team Leader Interest",
  prayer: "Prayer Commitment",
  contact: "General Contact",
  volunteer: "Volunteer Interest",
  business: "Business + Mentor Interest",
};

function cleanFields(value: unknown): Record<string, string> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;

  const cleaned: Record<string, string> = {};
  for (const [key, field] of Object.entries(value)) {
    if (typeof field !== "string") continue;
    const normalized = field.trim().slice(0, MAX_FIELD_LENGTH);
    if (normalized) cleaned[key.slice(0, 80)] = normalized;
  }
  return cleaned;
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: false, error: "Form delivery is not configured." }, { status: 503 });
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Submission is too large." }, { status: 413 });
  }

  let body: { mode?: unknown; fields?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid submission." }, { status: 400 });
  }

  const mode = typeof body.mode === "string" ? body.mode : "contact";
  const fields = cleanFields(body.fields);
  if (!fields || fields.botcheck) {
    return NextResponse.json({ ok: false, error: "Invalid submission." }, { status: 400 });
  }

  const formName = formNames[mode] || formNames.contact;
  const reference = `RNW-${Date.now().toString(36).toUpperCase()}`;
  const message = [
    `A new ${formName} submission was received from renewbend.com.`,
    "",
    `Reference: ${reference}`,
    `Form: ${formName}`,
    "",
    ...Object.entries(fields).map(([key, value]) => `${key.replaceAll("_", " ")}: ${value}`),
  ].join("\n");

  const payload: Record<string, unknown> = {
    from: FORM_SENDER,
    to: [FORM_RECIPIENT],
    subject: `New RENEW submission: ${formName}`,
    text: message,
  };

  if (fields.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    payload.reply_to = fields.email;
  }

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const result = (await response.json().catch(() => null)) as { id?: string; message?: string } | null;

    if (!response.ok || !result?.id) {
      console.error("Resend rejected a RENEW submission", response.status, result?.message);
      return NextResponse.json({ ok: false, error: "The message could not be delivered." }, { status: 502 });
    }

    return NextResponse.json({ ok: true, reference });
  } catch (error) {
    console.error("Resend request failed", error);
    return NextResponse.json({ ok: false, error: "The message could not be delivered." }, { status: 502 });
  }
}
