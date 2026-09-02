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
import { MarketFilter } from "@/components/market/MarketFilter";
import { copy, type CopyId } from "@/content/copy";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: copy("market.meta.title"), description: copy("market.meta.description"), path: "/renew-market", image: "/assets/generated/renew-market-makers.png", imageAlt: copy("home.market.alt") });

export default function MarketPage() {
  return <><SiteHeader activeRoute="/renew-market" /><main id="main-content" className="route-page market-page">
    <PageHero eyebrow="market.hero.eyebrow" title="market.hero.title" body="market.hero.body" className="market-route-hero"><div className="hero-actions"><CopyLink copyId="home.market.cta.explore" href="#categories" actionId="market.explore" className="button inverse" /><CopyLink copyId="home.market.cta.vendor" href="#apply" actionId="market.apply" className="button on-dark secondary" /></div></PageHero>
    <AnchorRail items={[{href:"#visit",label:"market.visitors.title"},{href:"#categories",label:"market.categories.title"},{href:"#fees",label:"market.fees.title"},{href:"#apply",label:"market.form.title"}]} />
    <section id="visit" className="section maker-story" data-section-id="visitors"><div className="container split"><div><SectionHeading title="market.visitors.title" body="market.visitors.body" /></div><PhotoFrame assetId="renew.market.makers" className="route-photo" /></div></section>
    <section id="categories" className="section category-gallery" data-section-id="categories"><div className="container category-layout"><div><SectionHeading title="market.categories.title" /><MarketFilter /></div><div className="market-montage"><PhotoFrame assetId="renew.market.makers" className="market-photo large" priority /><PhotoFrame assetId="renew.hero.workshop" className="market-photo small" /></div></div></section>
    <section className="section maker-story" data-section-id="maker-story"><div className="container split"><PhotoFrame assetId="renew.market.makers" className="route-photo" /><div><p className="eyebrow" data-copy-id="market.hero.eyebrow">{copy("market.hero.eyebrow")}</p><h2 data-copy-id="home.market.title">{copy("home.market.title")}</h2><p className="lead" data-copy-id="home.market.body">{copy("home.market.body")}</p></div></div></section>
    <section id="fees" className="section fee-band" data-section-id="fees"><div className="container"><SectionHeading eyebrow="market.fees.eyebrow" title="market.fees.title" body="market.fees.body" /><div className="fee-grid">{(["sell","contribute","sponsor"] as const).map((id) => <article key={id}><h3 data-copy-id={`market.fees.${id}.title` as CopyId}>{copy(`market.fees.${id}.title` as CopyId)}</h3><p data-copy-id={`market.fees.${id}.body` as CopyId}>{copy(`market.fees.${id}.body` as CopyId)}</p></article>)}</div><p className="fee-note" data-copy-id="market.fees.payment">{copy("market.fees.payment")}</p></div></section>
    <section id="mission" className="section requirements-section" data-section-id="requirements"><div className="container requirements-layout"><div><SectionHeading title="market.requirements.title" body="market.requirements.body" /><p className="pending-note" data-copy-id="market.requirement.pending">{copy("market.requirement.pending")}</p></div><CopyCards ids={[1,2,3].map((n) => ({ title: `market.requirement.${n}` as CopyId }))} /></div></section>
    <section id="makers" className="section makers-empty" data-section-id="makers"><div className="container"><span className="chapter-number" aria-hidden="true">06</span><h2 data-copy-id="market.vendors.title">{copy("market.vendors.title")}</h2><p className="lead" data-copy-id="market.vendors.empty">{copy("market.vendors.empty")}</p><PhotoFrame assetId="renew.market.makers" className="makers-wide-photo" /></div></section>
    <section className="section business-market-path"><div className="container split"><div><SectionHeading title="market.vendors.path.title" body="market.vendors.path.body" /><CopyLink copyId="market.vendors.path.cta" href="/businesses-mentors" actionId="market.business" /></div><PhotoFrame assetId="renew.impact.community" className="route-photo" /></div></section>
    <section id="apply" className="section form-workspace" data-section-id="apply"><div className="container form-shell"><aside><h2 data-copy-id="market.form.title">{copy("market.form.title")}</h2><p data-copy-id="market.requirements.body">{copy("market.requirements.body")}</p><p className="pending-note" data-copy-id="market.fees.payment">{copy("market.fees.payment")}</p></aside><DemoForm mode="vendor" /></div></section>
    <section className="section related-section" data-section-id="related"><div className="container"><RelatedRoutes title="market.confirm.title" links={[{href:"/businesses-mentors",label:"global.header.nav.business",action:"related.business"},{href:"/second-life-challenge",label:"challenge.hero.title",action:"related.challenge"},{href:"/event-details",label:"global.header.nav.details",action:"related.details"}]} /></div></section>
  </main><SiteFooter /></>;
}
