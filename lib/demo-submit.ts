export type DemoResult = { ok: true; reference: string };
export async function submitDemoForm<T>(_payload: T): Promise<DemoResult> {
  void _payload;
  await new Promise((resolve) => setTimeout(resolve, 650));
  return { ok: true, reference: `DEMO-RNW-${Math.floor(1000 + Math.random() * 9000)}` };
}
