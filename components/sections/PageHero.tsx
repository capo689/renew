import { copy, type CopyId } from "@/content/copy";

export function PageHero({ eyebrow, title, body, children, className = "" }: { eyebrow: CopyId; title: CopyId; body: CopyId; children?: React.ReactNode; className?: string }) {
  return <section className={`page-hero ${className}`} data-section-id="hero"><div className="container"><p className="eyebrow" data-copy-id={eyebrow}>{copy(eyebrow)}</p><h1 data-copy-id={title}>{copy(title)}</h1><p className="lead" data-copy-id={body}>{copy(body)}</p>{children}</div></section>;
}
