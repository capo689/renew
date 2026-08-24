import { CopyLink } from "@/components/ui/CopyLink";
import { copy, type CopyId } from "@/content/copy";

export function RelatedRoutes({ title, links }: { title: CopyId; links: { href: string; label: CopyId; action: string }[] }) {
  return <div className="related-routes"><h2 data-copy-id={title}>{copy(title)}</h2><div>{links.map((link) => <CopyLink key={link.href} href={link.href} copyId={link.label} actionId={link.action} className="button inverse" />)}</div></div>;
}
