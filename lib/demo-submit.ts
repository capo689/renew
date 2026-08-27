export type DemoResult = { ok: true; reference: string };
export async function submitDemoForm(mode: string, fields: Record<string, string>): Promise<DemoResult> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ mode, fields }),
  });
  const result = (await response.json().catch(() => null)) as { ok?: boolean; reference?: string } | null;

  if (!response.ok || !result?.ok || !result.reference) {
    throw new Error("Form submission failed");
  }

  return { ok: true, reference: result.reference };
}
