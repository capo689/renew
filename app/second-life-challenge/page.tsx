import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CopyCards } from "@/components/sections/CopyCards";
import { AnchorRail } from "@/components/sections/AnchorRail";
import { RelatedRoutes } from "@/components/sections/RelatedRoutes";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { DemoForm } from "@/components/forms/DemoForm";
import { copy, type CopyId } from "@/content/copy";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: copy("challenge.meta.title"), description: copy("challenge.meta.description"), path: "/second-life-challenge", image: "/assets/generated/renew-hero-workshop.png", imageAlt: copy("home.hero.alt") });
const roles = ["builder", "mentor", "team"] as const;

export default function ChallengePage() {
  return <><SiteHeader activeRoute="/second-life-challenge" /><main id="main-content" className="route-page challenge-page">
    <PageHero eyebrow="challenge.hero.eyebrow" title="challenge.hero.title" body="challenge.hero.body" className="challenge-route-hero"><div className="participant-selector">{roles.map((id) => <a href="#registration" key={id} data-copy-id={`challenge.audience.${id}` as CopyId}>{copy(`challenge.audience.${id}` as CopyId)}</a>)}</div></PageHero>
    <AnchorRail items={[{href:"#story",label:"challenge.step1.title"},{href:"#roles",label:"challenge.audience.title"},{href:"#expect",label:"challenge.expect.title"},{href:"#faq",label:"challenge.capacity.title"},{href:"#registration",label:"challenge.form.title"}]} />
    <section id="story" className="section transformation-story" data-section-id="transformation"><div className="container"><div className="before-after"><PhotoFrame assetId="renew.hero.workshop" className="transform-photo before" /><PhotoFrame assetId="renew.impact.community" className="transform-photo after" /></div><CopyCards numbered ids={[1,2,3].map((n) => ({ title: `challenge.step${n}.title` as CopyId, body: `challenge.step${n}.body` as CopyId }))} /></div></section>
    <section id="roles" className="section role-selector-section" data-section-id="roles"><div className="container"><SectionHeading title="challenge.audience.title" /><div className="audience-roles">{roles.map((id, index) => <article key={id}><span aria-hidden="true">0{index + 1}</span><h3 data-copy-id={`challenge.audience.${id}` as CopyId}>{copy(`challenge.audience.${id}` as CopyId)}</h3><p data-copy-id={id === "team" ? "form.challenge.teamName.label" : id === "mentor" ? "form.challenge.mentor.label" : "form.challenge.project.label"}>{copy(id === "team" ? "form.challenge.teamName.label" : id === "mentor" ? "form.challenge.mentor.label" : "form.challenge.project.label")}</p></article>)}</div></div></section>
    <section id="expect" className="section expect-section" data-section-id="expect"><div className="container split"><div><SectionHeading title="challenge.expect.title" body="challenge.expect.body" /></div><PhotoFrame assetId="renew.hero.workshop" className="route-photo" /></div></section>
    <section className="section workshop-gallery" data-section-id="gallery"><div className="gallery-strip"><PhotoFrame assetId="renew.hero.workshop" className="gallery-photo tall" /><PhotoFrame assetId="renew.donation.intake" className="gallery-photo" /><PhotoFrame assetId="renew.market.makers" className="gallery-photo tall" /><PhotoFrame assetId="renew.impact.community" className="gallery-photo" /></div></section>
    <section className="section capacity-band" data-section-id="capacity"><div className="container"><span className="chapter-number" aria-hidden="true">07</span><h2 data-copy-id="challenge.capacity.title">{copy("challenge.capacity.title")}</h2><p className="lead" data-copy-id="challenge.capacity.body">{copy("challenge.capacity.body")}</p></div></section>
    <section id="faq" className="section faq-section" data-section-id="faq"><div className="container accordion"><details><summary data-copy-id="form.challenge.experience.label">{copy("form.challenge.experience.label")}</summary><p data-copy-id="challenge.expect.body">{copy("challenge.expect.body")}</p></details><details><summary data-copy-id="form.challenge.mentor.label">{copy("form.challenge.mentor.label")}</summary><p data-copy-id="challenge.capacity.body">{copy("challenge.capacity.body")}</p></details><details><summary data-copy-id="form.challenge.accessibility.label">{copy("form.challenge.accessibility.label")}</summary><p data-copy-id="challenge.capacity.body">{copy("challenge.capacity.body")}</p></details><details><summary data-copy-id="form.challenge.consent">{copy("form.challenge.consent")}</summary><p data-copy-id="challenge.capacity.body">{copy("challenge.capacity.body")}</p></details></div></section>
    <section id="registration" className="section form-workspace" data-section-id="registration"><div className="container form-shell"><aside><h2 data-copy-id="challenge.form.title">{copy("challenge.form.title")}</h2><p data-copy-id="challenge.hero.body">{copy("challenge.hero.body")}</p></aside><DemoForm mode="challenge" /></div></section>
    <section className="section related-section" data-section-id="related"><div className="container"><RelatedRoutes title="challenge.confirm.title" links={[{href:"/donate",label:"home.hero.cta.donate",action:"related.donate"},{href:"/renew-market",label:"market.hero.title",action:"related.market"},{href:"/get-involved",label:"global.header.nav.involved",action:"related.involved"}]} /></div></section>
  </main><SiteFooter /></>;
}
