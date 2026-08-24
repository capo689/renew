import { copy, type CopyId } from "@/content/copy";

export function AnchorRail({ items }: { items: { href: string; label: CopyId }[] }) {
  return <section className="anchor-rail" aria-label={copy(items[0].label)} data-section-id="anchor-rail"><nav className="container">{items.map((item, index) => <a key={item.href} href={item.href}><span aria-hidden="true">0{index + 1}</span><span data-copy-id={item.label}>{copy(item.label)}</span></a>)}</nav></section>;
}
