import type { Metadata } from "next";
import { LegalCopy, LegalOverlay, LegalSection } from "@/components/legal/LegalOverlay";
import { copy } from "@/content/copy";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: copy("terms.meta.title"), description: copy("terms.meta.description"), path: "/terms" });

export default function TermsPage() {
  return <LegalOverlay eyebrow="terms.eyebrow" title="terms.title" intro="terms.intro">
    <LegalSection number="01" title="terms.acceptance.title"><LegalCopy id="terms.acceptance.body" /></LegalSection>
    <LegalSection number="02" title="terms.preview.title"><LegalCopy id="terms.preview.body" /></LegalSection>
    <LegalSection number="03" title="terms.event.title"><LegalCopy id="terms.event.body" /></LegalSection>
    <LegalSection number="04" title="terms.participation.title"><LegalCopy id="terms.participation.body" /></LegalSection>
    <LegalSection number="05" title="terms.use.title"><LegalCopy id="terms.use.body" /></LegalSection>
    <LegalSection number="06" title="terms.content.title"><LegalCopy id="terms.content.body" /></LegalSection>
    <LegalSection number="07" title="terms.external.title"><LegalCopy id="terms.external.body" /></LegalSection>
    <LegalSection number="08" title="terms.disclaimer.title"><LegalCopy id="terms.disclaimer.body" /></LegalSection>
    <LegalSection number="09" title="terms.liability.title"><LegalCopy id="terms.liability.body" /></LegalSection>
    <LegalSection number="10" title="terms.law.title"><LegalCopy id="terms.law.body" /></LegalSection>
    <LegalSection number="11" title="terms.changes.title"><LegalCopy id="terms.changes.body" /></LegalSection>
    <LegalSection number="12" title="terms.contact.title"><p data-copy-id="terms.contact.body">{copy("terms.contact.body")} <a href="mailto:renew@tfabend.org" data-copy-id="event.email">{copy("event.email")}</a>.</p></LegalSection>
  </LegalOverlay>;
}
