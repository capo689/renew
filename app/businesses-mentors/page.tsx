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

export const metadata: Metadata = pageMetadata({ title: copy("business.meta.title"), description: copy("business.meta.description"), path: "/businesses-mentors", image: "/assets/generated/renew-hero-workshop.png", imageAlt: copy("home.hero.alt") });
const actions = ["showcase", "demonstrate", "teach", "hands", "mentor", "careers"] as const;

export default function BusinessesMentorsPage() {
  return <><SiteHeader activeRoute="/businesses-mentors" /><main id="main-content" className="route-page business-page">
    <PageHero eyebrow="business.hero.eyebrow" title="business.hero.title" body="business.hero.body" className="challenge-route-hero"><a href="#interest" className="button inverse" data-copy-id="business.form.submit">{copy("business.form.submit")}</a></PageHero>
    <AnchorRail items={[{href:"#why",label:"business.why.title"},{href:"#ways",label:"business.actions.title"},{href:"#fees",label:"market.fees.title"},{href:"#interest",label:"business.form.title"}]} />
    <section id="why" className="section"><div className="container split"><div><SectionHeading title="business.why.title" body="business.why.body" /></div><PhotoFrame assetId="renew.impact.community" className="route-photo" /></div></section>
    <section id="ways" className="section volunteer-teams"><div className="container"><SectionHeading title="business.actions.title" /><div className="pathway-grid">{actions.map((id, index) => <article key={id}><span className="number" aria-hidden="true">0{index + 1}</span><h3 data-copy-id={`business.action.${id}.title` as CopyId}>{copy(`business.action.${id}.title` as CopyId)}</h3><p data-copy-id={`business.action.${id}.body` as CopyId}>{copy(`business.action.${id}.body` as CopyId)}</p></article>)}</div></div></section>
    <section id="fees" className="section fee-band" data-section-id="fees"><div className="container"><SectionHeading eyebrow="market.fees.eyebrow" title="market.fees.title" body="market.fees.body" /><div className="fee-grid">{(["sell","contribute","sponsor"] as const).map((id) => <article key={id}><h3 data-copy-id={`market.fees.${id}.title` as CopyId}>{copy(`market.fees.${id}.title` as CopyId)}</h3><p data-copy-id={`market.fees.${id}.body` as CopyId}>{copy(`market.fees.${id}.body` as CopyId)}</p></article>)}</div><p className="fee-note" data-copy-id="market.fees.payment">{copy("market.fees.payment")}</p></div></section>
    <section id="choose" className="section maker-story"><div className="container split"><PhotoFrame assetId="renew.market.makers" className="route-photo" /><div><SectionHeading title="business.difference.title" body="business.difference.body" /><CopyLink copyId="business.difference.cta" href="/renew-market" actionId="business.market" className="button secondary" /><h3 data-copy-id="business.expect.title">{copy("business.expect.title")}</h3><p data-copy-id="business.expect.body">{copy("business.expect.body")}</p></div></div></section>
    <section id="interest" className="section form-workspace"><div className="container form-shell"><aside><h2 data-copy-id="business.form.title">{copy("business.form.title")}</h2><p data-copy-id="business.expect.body">{copy("business.expect.body")}</p></aside><DemoForm mode="business" /></div></section>
    <section className="section related-section"><div className="container"><RelatedRoutes title="involved.paths.title" links={[{href:"/renew-market",label:"global.header.nav.market",action:"related.market"},{href:"/volunteer",label:"global.header.nav.volunteer",action:"related.volunteer"},{href:"/second-life-challenge",label:"global.header.nav.challenge",action:"related.challenge"}]} /></div></section>
  </main><SiteFooter /></>;
}
