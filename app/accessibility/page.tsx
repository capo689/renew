import type { Metadata } from "next";
import { LegalCopy, LegalOverlay, LegalSection } from "@/components/legal/LegalOverlay";
import { copy } from "@/content/copy";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: copy("accessibility.meta.title"), description: copy("accessibility.meta.description"), path: "/accessibility" });

export default function AccessibilityPage() {
  return <LegalOverlay eyebrow="accessibility.eyebrow" title="accessibility.title" intro="accessibility.intro" metaLabel="accessibility.reviewed.label" metaDate="accessibility.reviewed.date">
    <LegalSection number="01" title="accessibility.commitment.title"><LegalCopy id="accessibility.commitment.body" /></LegalSection>
    <LegalSection number="02" title="accessibility.standard.title"><LegalCopy id="accessibility.standard.body" /></LegalSection>
    <LegalSection number="03" title="accessibility.features.title"><LegalCopy id="accessibility.features.body" /></LegalSection>
    <LegalSection number="04" title="accessibility.compatibility.title"><LegalCopy id="accessibility.compatibility.body" /></LegalSection>
    <LegalSection number="05" title="accessibility.limitations.title"><LegalCopy id="accessibility.limitations.body" /></LegalSection>
    <LegalSection number="06" title="accessibility.event.title"><LegalCopy id="accessibility.event.body" /></LegalSection>
    <LegalSection number="07" title="accessibility.feedback.title"><LegalCopy id="accessibility.feedback.body" /></LegalSection>
    <LegalSection number="08" title="accessibility.contact.title"><p data-copy-id="accessibility.contact.body">{copy("accessibility.contact.body")} <a href="mailto:renew@tfabend.org" data-copy-id="event.email">{copy("event.email")}</a> or call <a href="tel:+15413501200" data-copy-id="event.phone">{copy("event.phone")}</a>.</p></LegalSection>
  </LegalOverlay>;
}
