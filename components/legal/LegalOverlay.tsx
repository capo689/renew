import type { ReactNode } from "react";
import Link from "next/link";
import { copy, type CopyId } from "@/content/copy";
import { LegalCloseButton } from "@/components/legal/LegalCloseButton.client";

export function LegalOverlay({ eyebrow, title, intro, metaLabel = "legal.effective.label", metaDate = "legal.effective.date", metaDateTime = "2026-08-24", children }: { eyebrow: CopyId; title: CopyId; intro: CopyId; metaLabel?: CopyId; metaDate?: CopyId; metaDateTime?: string; children: ReactNode }) {
  return <main className="legal-overlay" id="main-content">
    <article className="legal-sheet" role="dialog" aria-modal="true" aria-labelledby="legal-title">
      <header className="legal-header">
        <Link className="legal-wordmark" href="/" data-copy-id="global.brand.name">{copy("global.brand.name")}<i aria-hidden="true">•</i></Link>
        <LegalCloseButton />
      </header>
      <div className="legal-hero">
        <div><p className="eyebrow" data-copy-id={eyebrow}>{copy(eyebrow)}</p><h1 id="legal-title" data-copy-id={title}>{copy(title)}</h1></div>
        <p className="lead" data-copy-id={intro}>{copy(intro)}</p>
      </div>
      <div className="legal-meta"><span data-copy-id={metaLabel}>{copy(metaLabel)}</span><time dateTime={metaDateTime} data-copy-id={metaDate}>{copy(metaDate)}</time></div>
      <div className="legal-body">{children}</div>
      <footer className="legal-end"><p className="script" data-copy-id="global.brand.closing">{copy("global.brand.closing")}</p><LegalCloseButton className="button primary legal-close-bottom" /></footer>
    </article>
  </main>;
}

export function LegalSection({ number, title, children }: { number: string; title: CopyId; children: ReactNode }) {
  return <section className="legal-section"><span className="legal-section__number" aria-hidden="true">{number}</span><div><h2 data-copy-id={title}>{copy(title)}</h2>{children}</div></section>;
}

export function LegalCopy({ id }: { id: CopyId }) {
  return <p data-copy-id={id}>{copy(id)}</p>;
}
