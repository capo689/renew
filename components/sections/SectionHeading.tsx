import { copy, type CopyId } from "@/content/copy";

export function SectionHeading({ eyebrow, title, body, center = false }: { eyebrow?: CopyId; title: CopyId; body?: CopyId; center?: boolean }) {
  return <div className={`section-heading ${center ? "center" : ""}`}>{eyebrow && <p className="eyebrow" data-copy-id={eyebrow}>{copy(eyebrow)}</p>}<h2 data-copy-id={title}>{copy(title)}</h2>{body && <p className="lead" data-copy-id={body}>{copy(body)}</p>}</div>;
}
