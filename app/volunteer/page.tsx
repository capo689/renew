import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { AnchorRail } from "@/components/sections/AnchorRail";
import { RelatedRoutes } from "@/components/sections/RelatedRoutes";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { CopyLink } from "@/components/ui/CopyLink";
import { DemoForm } from "@/components/forms/DemoForm";
import { copy, type CopyId } from "@/content/copy";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: copy("volunteer.meta.title"), description: copy("volunteer.meta.description"), path: "/volunteer", image: "/assets/generated/renew-community-impact.png", imageAlt: copy("home.impact.alt") });
const teams = ["setup", "hospitality", "donation", "activities", "prayer", "cleanup"] as const;

export default function VolunteerPage() {
  return <><SiteHeader activeRoute="/volunteer" /><main id="main-content" className="route-page volunteer-page">
    <PageHero eyebrow="volunteer.hero.eyebrow" title="volunteer.hero.title" body="volunteer.hero.body" className="involved-hero"><a href="#interest" className="button inverse" data-copy-id="volunteer.form.submit">{copy("volunteer.form.submit")}</a></PageHero>
    <AnchorRail items={[{href:"#when",label:"volunteer.before.title"},{href:"#teams",label:"volunteer.details.title"},{href:"#interest",label:"volunteer.form.title"}]} />
    <section id="when" className="section volunteer-timing"><div className="container split"><PhotoFrame assetId="renew.hero.workshop" className="route-photo" /><div><SectionHeading title="volunteer.before.title" body="volunteer.before.body" /><SectionHeading title="volunteer.day.title" body="volunteer.day.body" /></div></div></section>
    <section id="teams" className="section volunteer-teams"><div className="container"><SectionHeading title="volunteer.details.title" body="volunteer.details.body" /><div className="pathway-grid">{teams.map((id, index) => <article key={id}><span className="number" aria-hidden="true">0{index + 1}</span><h3 data-copy-id={`volunteer.team.${id}.title` as CopyId}>{copy(`volunteer.team.${id}.title` as CopyId)}</h3><p data-copy-id={`volunteer.team.${id}.body` as CopyId}>{copy(`volunteer.team.${id}.body` as CopyId)}</p></article>)}</div></div></section>
    <section className="section leadership-bridge"><div className="container"><div className="leadership-poster"><h2 data-copy-id="volunteer.leadership.title">{copy("volunteer.leadership.title")}</h2><p className="lead" data-copy-id="volunteer.leadership.body">{copy("volunteer.leadership.body")}</p><CopyLink copyId="volunteer.leadership.cta" href="/team-leaders" actionId="volunteer.leaders" className="button inverse" /></div></div></section>
    <section id="interest" className="section form-workspace"><div className="container form-shell"><aside><h2 data-copy-id="volunteer.form.title">{copy("volunteer.form.title")}</h2><p data-copy-id="volunteer.details.body">{copy("volunteer.details.body")}</p></aside><DemoForm mode="volunteer" /></div></section>
    <section className="section related-section"><div className="container"><RelatedRoutes title="involved.paths.title" links={[{href:"/businesses-mentors",label:"global.header.nav.business",action:"related.business"},{href:"/second-life-challenge",label:"global.header.nav.challenge",action:"related.challenge"},{href:"/get-involved",label:"global.header.nav.involved",action:"related.involved"}]} /></div></section>
  </main><SiteFooter /></>;
}
