import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CopyCards } from "@/components/sections/CopyCards";
import { AnchorRail } from "@/components/sections/AnchorRail";
import { RelatedRoutes } from "@/components/sections/RelatedRoutes";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { CopyLink } from "@/components/ui/CopyLink";
import { DemoForm } from "@/components/forms/DemoForm";
import { copy, type CopyId } from "@/content/copy";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: copy("donate.meta.title"), description: copy("donate.meta.description"), path: "/donate", image: "/assets/generated/renew-donation-intake.png", imageAlt: copy("home.donation.alt") });
const needs: CopyId[] = ["donation.need.tables", "donation.need.dressers", "donation.need.beds", "donation.need.couches", "donation.need.tools"];
const guidance = ["accept", "review", "decline"] as const;

export default function DonatePage() {
  return <><SiteHeader activeRoute="/donate" /><main id="main-content" className="route-page donate-page">
    <PageHero eyebrow="donate.hero.eyebrow" title="donate.hero.title" body="donate.hero.body" className="donate-hero"><CopyLink copyId="donate.hero.cta" href="#intake" actionId="donate.hero" className="button inverse" /></PageHero>
    <AnchorRail items={[{href:"#needs",label:"donate.needs.title"},{href:"#guidance",label:"donate.guidance.title"},{href:"#process",label:"donate.process.title"},{href:"#intake",label:"donate.form.title"},{href:"#other-giving",label:"donate.financial.title"}]} />
    <section id="needs" className="section inventory-section" data-section-id="needs"><div className="container inventory-grid"><PhotoFrame assetId="renew.donation.intake" className="inventory-photo" priority /><div><SectionHeading title="donate.needs.title" body="donate.needs.body" /><ol className="inventory-list">{needs.map((id, index) => <li key={id}><span aria-hidden="true">0{index + 1}</span><strong data-copy-id={id}>{copy(id)}</strong></li>)}</ol></div></div></section>
    <section id="guidance" className="section guidance-section" data-section-id="guidance"><div className="container"><SectionHeading title="donate.guidance.title" /><div className="guidance-bands">{guidance.map((id, index) => <article key={id} className={`guidance-${id}`}><span aria-hidden="true">0{index + 1}</span><h3 data-copy-id={`donate.guidance.${id}.title` as CopyId}>{copy(`donate.guidance.${id}.title` as CopyId)}</h3><p data-copy-id={`donate.guidance.${id}.body` as CopyId}>{copy(`donate.guidance.${id}.body` as CopyId)}</p></article>)}</div></div></section>
    <section className="section condition-guide" data-section-id="condition-guide"><div className="container condition-strip">{guidance.map((id) => <figure key={id}><PhotoFrame assetId="renew.donation.intake" className="condition-photo" /><figcaption data-copy-id={`donate.guidance.${id}.title` as CopyId}>{copy(`donate.guidance.${id}.title` as CopyId)}</figcaption></figure>)}</div></section>
    <section id="process" className="section process-section" data-section-id="process"><div className="container"><SectionHeading title="donate.process.title" /><CopyCards numbered ids={[1,2,3,4].map((n) => ({ title: `donate.process.${n}` as CopyId }))} /></div></section>
    <section id="intake" className="section form-workspace" data-section-id="intake"><div className="container form-shell"><aside><h2 data-copy-id="donate.form.title">{copy("donate.form.title")}</h2><p data-copy-id="donate.form.body">{copy("donate.form.body")}</p><div className="measure-marks" aria-hidden="true" /></aside><DemoForm mode="donation" /></div></section>
    <section id="other-giving" className="section resource-band" data-section-id="other-giving"><div className="container"><h2 data-copy-id="donate.financial.title">{copy("donate.financial.title")}</h2><p className="lead" data-copy-id="donate.financial.body">{copy("donate.financial.body")}</p><p data-copy-id="donate.financial.pending">{copy("donate.financial.pending")}</p><CopyLink copyId="donate.financial.cta" href="/get-involved" actionId="donate.financial" className="button inverse" /></div></section>
    <section className="section related-section" data-section-id="related"><div className="container"><RelatedRoutes title="donate.process.title" links={[{href:"/get-involved",label:"global.header.nav.involved",action:"related.involved"},{href:"/second-life-challenge",label:"challenge.hero.title",action:"related.challenge"},{href:"/event-details",label:"global.header.nav.details",action:"related.details"}]} /></div></section>
  </main><SiteFooter /></>;
}
