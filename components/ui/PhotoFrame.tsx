import Image from "next/image";
import { asset, assetAlt, type AssetId } from "@/lib/assets";

export function PhotoFrame({ assetId, priority = false, sizes = "(max-width: 768px) 100vw, 50vw", className = "photo-frame" }: { assetId: AssetId; priority?: boolean; sizes?: string; className?: string }) {
  const item = asset(assetId) as { src: string; altCopyId: string; focalPoint?: { x: number; y: number } };
  const focal = item.focalPoint ? `${item.focalPoint.x * 100}% ${item.focalPoint.y * 100}%` : "center";
  return <div className={className} data-asset-id={assetId}><Image src={item.src} alt={assetAlt(assetId)} data-copy-id={item.altCopyId} fill priority={priority} sizes={sizes} style={{ objectFit: "cover", objectPosition: focal }} /></div>;
}
