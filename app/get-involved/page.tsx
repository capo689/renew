import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { AnchorRail } from "@/components/sections/AnchorRail";
import { RelatedRoutes } from "@/components/sections/RelatedRoutes";
import { DemoForm } from "@/components/forms/DemoForm";
import { copy, type CopyId } from "@/content/copy";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: copy("involved.meta.title"), description: copy("involved.meta.description"), path: "/get-involved", image: "/assets/generated/renew-community-impact.png", imageAlt: copy("home.impact.alt") });
const prayers = ["people", "provision", "mentors", "families", "newlife", "fruit"] as const;
const pathways: { title: CopyId; body: CopyId; href: string; label: CopyId }[] = [
  { title: "involved.attend.title", body: "involved.attend.body", href: "/event-details", label: "involved.attend.action" },
  { title: "involved.volunteer.title", body: "involved.volunteer.body", href: "/volunteer", label: "global.header.nav.volunteer" },
  { title: "involved.challenge.title", body: "involved.challenge.body", href: "/second-life-challenge", label: "global.header.nav.challenge" },
  { title: "involved.business.title", body: "involved.business.body", href: "/businesses-mentors", label: "global.header.nav.business" },
  { title: "involved.market.title", body: "involved.market.body", href: "/renew-market", label: "global.header.nav.market" },
  { title: "involved.donate.title", body: "involved.donate.body", href: "/donate", label: "home.hero.cta.donate" },
  { title: "involved.pray.title", body: "involved.pray.body", href: "#pray", label: "home.prayer.cta" },
  { title: "involved.share.title", body: "involved.share.body", href: "#interest", label: "global.header.nav.involved" },
];

export default function GetInvolvedPage() {
  return <><SiteHeader activeRoute="/get-involved" /><main id="main-content" className="route-page involved-page">
    <PageHero eyebrow="involved.hero.eyebrow" title="involved.hero.title" body="involved.hero.body" className="involved-hero"><a href="#paths" className="button inverse" data-copy-id="involved.paths.title">{copy("involved.paths.title")}</a></PageHero>
    <AnchorRail items={[{href:"#paths",label:"involved.paths.title"},{href:"#pray",label:"home.prayer.title"},{href:"#interest",label:"involved.form.title"}]} />
    <section id="paths" className="section directory-section" data-section-id="paths"><div className="container"><SectionHeading title="involved.paths.title" body="involved.paths.body" /><div className="pathway-grid involved-pathways">{pathways.map((path, index) => <article key={path.title}><span className="number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3 data-copy-id={path.title}>{copy(path.title)}</h3><p data-copy-id={path.body}>{copy(path.body)}</p><Link className="button secondary" href={path.href} data-copy-id={path.label}>{copy(path.label)}</Link></article>)}</div></div></section>
    <section id="pray" className="section prayer-workspace" data-section-id="prayer"><div className="container"><SectionHeading eyebrow="home.prayer.eyebrow" title="home.prayer.title" body="home.prayer.body" /><div className="prayer-disclosures">{prayers.map((id, index) => <details key={id}><summary><span aria-hidden="true">0{index + 1}</span><span data-copy-id={`prayer.${id}.title` as CopyId}>{copy(`prayer.${id}.title` as CopyId)}</span></summary><p data-copy-id={`prayer.${id}.body` as CopyId}>{copy(`prayer.${id}.body` as CopyId)}</p></details>)}</div><p data-copy-id="prayer.privacy">{copy("prayer.privacy")}</p><DemoForm mode="prayer" /></div></section>
    <section id="interest" className="section interest-workspace" data-section-id="interest"><div className="container"><DemoForm mode="involved" /></div></section>
    <section className="section related-section" data-section-id="related"><div className="container"><RelatedRoutes title="involved.paths.title" links={[{href:"/volunteer",label:"global.header.nav.volunteer",action:"related.volunteer"},{href:"/businesses-mentors",label:"global.header.nav.business",action:"related.business"},{href:"/event-details",label:"global.header.nav.details",action:"related.details"}]} /></div></section>
  </main><SiteFooter /></>;
}
