import manifest from "@/content/renew-asset-manifest.json";
import { copy, type CopyId } from "@/content/copy";

export type AssetId = keyof typeof manifest.assets;

export function asset(id: AssetId) {
  const value = manifest.assets[id];
  if (!value) throw new Error(`Missing asset: ${id}`);
  return value;
}

export function assetAlt(id: AssetId) {
  const value = asset(id);
  return value.altCopyId ? copy(value.altCopyId as CopyId) : "";
}
