import Link from "next/link";
import { copy, type CopyId } from "@/content/copy";

export function CopyLink({ copyId, href, actionId, className = "button primary" }: { copyId: CopyId; href: string; actionId: string; className?: string }) {
  return <Link href={href} className={className} data-copy-id={copyId} data-action-id={actionId}>{copy(copyId)}</Link>;
}
