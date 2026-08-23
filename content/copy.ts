import deck from "./renew-copy-deck.json";

export type CopyId = keyof typeof deck.records;
export type CopyRecord = { tag: string; text: string; notes: string };

export function copy(id: CopyId): string {
  const record = (deck.records as Record<string, CopyRecord>)[id];
  if (!record) {
    if (process.env.NODE_ENV === "development") throw new Error(`Missing copy record: ${id}`);
    return "";
  }
  return record.text;
}

export const records = deck.records;
