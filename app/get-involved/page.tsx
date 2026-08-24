import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { AnchorRail } from "@/components/sections/AnchorRail";
import { RelatedRoutes } from "@/components/sections/RelatedRoutes";
import { ParticipationGrid } from "@/components/home/ParticipationGrid";
import { DemoForm } from "@/components/forms/DemoForm";
import { CopyLink } from "@/components/ui/CopyLink";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { copy, type CopyId } from "@/content/copy";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: copy("involved.meta.title"), description: copy("involved.meta.description"), path: "/get-involved", image: "/assets/generated/renew-community-impact.png", imageAlt: copy("home.impact.alt") });
const prayers = ["people", "provision", "mentors", "families", "newlife", "fruit"] as const;

export default function GetInvolvedPage() {
  return <><SiteHeader activeRoute="/get-involved" /><main id="main-content" className="route-page involved-page">
    <PageHero eyebrow="involved.hero.eyebrow" title="involved.hero.title" body="involved.hero.body" className="involved-hero"><a href="#paths" className="button inverse" data-copy-id="involved.paths.title">{copy("involved.paths.title")}</a></PageHero>
    <AnchorRail items={[{href:"#paths",label:"involved.paths.title"},{href:"#volunteer",label:"involved.volunteer.title"},{href:"#leadership",label:"involved.leadership.title"},{href:"#pray",label:"home.prayer.title"},{href:"#interest",label:"involved.form.title"}]} />
    <section id="paths" className="section directory-section" data-section-id="paths"><div className="container"><SectionHeading title="involved.paths.title" body="involved.paths.body" /><ParticipationGrid /></div></section>
    <section id="volunteer" className="section volunteer-story" data-section-id="volunteer"><div className="container split"><PhotoFrame assetId="renew.hero.workshop" className="route-photo" /><div><span className="chapter-number" aria-hidden="true">02</span><SectionHeading title="involved.volunteer.title" body="involved.volunteer.body" /></div></div></section>
    <section id="leadership" className="section leadership-bridge" data-section-id="leadership"><div className="container"><div className="leadership-poster"><p className="eyebrow" data-copy-id="home.leaders.eyebrow">{copy("home.leaders.eyebrow")}</p><h2 data-copy-id="home.leaders.title">{copy("home.leaders.title")}</h2><p className="lead" data-copy-id="home.leaders.body">{copy("home.leaders.body")}</p><h3 data-copy-id="involved.leadership.title">{copy("involved.leadership.title")}</h3><p data-copy-id="involved.leadership.body">{copy("involved.leadership.body")}</p><div className="hero-actions"><CopyLink copyId="home.leaders.cta" href="/team-leaders" actionId="involved.leaders.primary" className="button inverse" /><CopyLink copyId="involved.leadership.cta" href="/team-leaders" actionId="involved.leaders" className="button inverse" /></div></div></div></section>
    <section id="pray" className="section prayer-workspace" data-section-id="prayer"><div className="container"><SectionHeading eyebrow="home.prayer.eyebrow" title="home.prayer.title" body="home.prayer.body" /><div className="prayer-disclosures">{prayers.map((id, index) => <details key={id}><summary><span aria-hidden="true">0{index + 1}</span><span data-copy-id={`prayer.${id}.title` as CopyId}>{copy(`prayer.${id}.title` as CopyId)}</span></summary><p data-copy-id={`prayer.${id}.body` as CopyId}>{copy(`prayer.${id}.body` as CopyId)}</p></details>)}</div><p data-copy-id="prayer.privacy">{copy("prayer.privacy")}</p><DemoForm mode="prayer" /></div></section>
    <section id="interest" className="section interest-workspace" data-section-id="interest"><div className="container"><DemoForm mode="involved" /></div></section>
    <section className="section related-section" data-section-id="related"><div className="container"><RelatedRoutes title="involved.paths.title" links={[{href:"/donate",label:"home.hero.cta.donate",action:"related.donate"},{href:"/second-life-challenge",label:"challenge.hero.title",action:"related.challenge"},{href:"/renew-market",label:"market.hero.title",action:"related.market"},{href:"/team-leaders",label:"global.header.nav.leaders",action:"related.leaders"},{href:"/event-details",label:"global.header.nav.details",action:"related.details"}]} /></div></section>
  </main><SiteFooter /></>;
}
