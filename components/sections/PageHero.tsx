import { copy, type CopyId } from "@/content/copy";

export function PageHero({ eyebrow, title, body }: { eyebrow: CopyId; title: CopyId; body: CopyId }) {
  return <section className="page-hero"><div className="container"><p className="eyebrow" data-copy-id={eyebrow}>{copy(eyebrow)}</p><h1 data-copy-id={title}>{copy(title)}</h1><p className="lead" data-copy-id={body}>{copy(body)}</p></div></section>;
}
