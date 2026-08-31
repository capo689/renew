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
const divisions = ["furniture", "scratch"] as const;
const timeline = [1, 2, 3, 4].map((n) => ({ title: `challenge.timeline.${n}.title` as CopyId, body: `challenge.timeline.${n}.body` as CopyId }));

export default function ChallengePage() {
  return <><SiteHeader activeRoute="/second-life-challenge" /><main id="main-content" className="route-page challenge-page">
    <PageHero eyebrow="challenge.hero.eyebrow" title="challenge.hero.title" body="challenge.hero.body" className="challenge-route-hero"><div className="hero-actions"><a href="#divisions" className="button inverse" data-copy-id="challenge.divisions.title">{copy("challenge.divisions.title")}</a><a href="#registration" className="button secondary on-dark" data-copy-id="challenge.form.submit">{copy("challenge.form.submit")}</a></div></PageHero>
    <AnchorRail items={[{href:"#divisions",label:"challenge.divisions.title"},{href:"#process",label:"challenge.expect.title"},{href:"#details",label:"challenge.capacity.title"},{href:"#registration",label:"challenge.form.title"}]} />
    <section id="divisions" className="section challenge-divisions" data-section-id="divisions"><div className="container"><SectionHeading title="challenge.divisions.title" body="challenge.divisions.body" /><div className="division-grid">{divisions.map((id, index) => <article key={id}><span className="number" aria-hidden="true">0{index + 1}</span><h3 data-copy-id={`challenge.division.${id}.title` as CopyId}>{copy(`challenge.division.${id}.title` as CopyId)}</h3><p data-copy-id={`challenge.division.${id}.body` as CopyId}>{copy(`challenge.division.${id}.body` as CopyId)}</p></article>)}</div></div></section>
    <section id="process" className="section transformation-story" data-section-id="process"><div className="container"><div className="challenge-deadline"><span data-copy-id="challenge.deadline.label">{copy("challenge.deadline.label")}</span><time dateTime="2026-10-02" data-copy-id="challenge.deadline.date">{copy("challenge.deadline.date")}</time></div><SectionHeading title="challenge.expect.title" body="challenge.expect.body" /><CopyCards numbered ids={timeline} /></div></section>
    <section className="section expect-section" data-section-id="entry"><div className="container split"><PhotoFrame assetId="renew.hero.workshop" className="route-photo" /><div><SectionHeading title="challenge.audience.title" body="challenge.audience.body" /></div></div></section>
    <section id="details" className="section capacity-band" data-section-id="details"><div className="container"><h2 data-copy-id="challenge.capacity.title">{copy("challenge.capacity.title")}</h2><p className="lead" data-copy-id="challenge.capacity.body">{copy("challenge.capacity.body")}</p></div></section>
    <section id="registration" className="section form-workspace" data-section-id="registration"><div className="container form-shell"><aside><h2 data-copy-id="challenge.form.title">{copy("challenge.form.title")}</h2><p data-copy-id="challenge.expect.body">{copy("challenge.expect.body")}</p></aside><DemoForm mode="challenge" /></div></section>
    <section className="section related-section" data-section-id="related"><div className="container"><RelatedRoutes title="challenge.confirm.title" links={[{href:"/businesses-mentors",label:"global.header.nav.business",action:"related.business"},{href:"/volunteer",label:"global.header.nav.volunteer",action:"related.volunteer"},{href:"/event-details",label:"global.header.nav.details",action:"related.details"}]} /></div></section>
  </main><SiteFooter /></>;
}
