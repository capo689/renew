import type { Metadata } from "next";
import { LegalCopy, LegalOverlay, LegalSection } from "@/components/legal/LegalOverlay";
import { copy } from "@/content/copy";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: copy("privacy.meta.title"), description: copy("privacy.meta.description"), path: "/privacy" });

export default function PrivacyPage() {
  return <LegalOverlay eyebrow="privacy.eyebrow" title="privacy.title" intro="privacy.intro">
    <LegalSection number="01" title="privacy.scope.title"><LegalCopy id="privacy.scope.body" /><LegalCopy id="privacy.preview.body" /></LegalSection>
    <LegalSection number="02" title="privacy.collect.title"><LegalCopy id="privacy.collect.logs" /><LegalCopy id="privacy.collect.forms" /><LegalCopy id="privacy.collect.contact" /></LegalSection>
    <LegalSection number="03" title="privacy.use.title"><LegalCopy id="privacy.use.body" /></LegalSection>
    <LegalSection number="04" title="privacy.share.title"><LegalCopy id="privacy.share.body" /><LegalCopy id="privacy.sale.body" /></LegalSection>
    <LegalSection number="05" title="privacy.thirdparty.title"><LegalCopy id="privacy.thirdparty.body" /></LegalSection>
    <LegalSection number="06" title="privacy.cookies.title"><LegalCopy id="privacy.cookies.body" /></LegalSection>
    <LegalSection number="07" title="privacy.retention.title"><LegalCopy id="privacy.retention.body" /><LegalCopy id="privacy.security.body" /></LegalSection>
    <LegalSection number="08" title="privacy.rights.title"><LegalCopy id="privacy.rights.body" /><LegalCopy id="privacy.rights.request" /></LegalSection>
    <LegalSection number="09" title="privacy.children.title"><LegalCopy id="privacy.children.body" /></LegalSection>
    <LegalSection number="10" title="privacy.changes.title"><LegalCopy id="privacy.changes.body" /></LegalSection>
    <LegalSection number="11" title="privacy.contact.title"><p data-copy-id="privacy.contact.body">{copy("privacy.contact.body")} <a href="mailto:renew@tfabend.org" data-copy-id="event.email">{copy("event.email")}</a>.</p></LegalSection>
  </LegalOverlay>;
}
