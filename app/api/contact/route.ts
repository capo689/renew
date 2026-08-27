import { NextResponse } from "next/server";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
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
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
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
  const payload: Record<string, string> = {
    access_key: accessKey,
    subject: `New RENEW submission: ${formName}`,
    from_name: "RENEW Website",
    form_type: formName,
    reference,
    ...fields,
  };

  if (fields.email) payload.replyto = fields.email;

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const result = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;

    if (!response.ok || !result?.success) {
      console.error("Web3Forms rejected a RENEW submission", response.status, result?.message);
      return NextResponse.json({ ok: false, error: "The message could not be delivered." }, { status: 502 });
    }

    return NextResponse.json({ ok: true, reference });
  } catch (error) {
    console.error("Web3Forms request failed", error);
    return NextResponse.json({ ok: false, error: "The message could not be delivered." }, { status: 502 });
  }
}
