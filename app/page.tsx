import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { CopyLink } from "@/components/ui/CopyLink";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CopyCards } from "@/components/sections/CopyCards";
import { ParticipationGrid } from "@/components/home/ParticipationGrid";
import { Journey } from "@/components/home/Journey";
import { HeroRenewScene } from "@/components/webgl/HeroRenewScene.client";
import { CalendarButton } from "@/components/ui/CalendarButton";
import { copy, type CopyId } from "@/content/copy";
import { INTERNAL_DIRECTIONS_URL } from "@/lib/venue";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: copy("home.meta.title"), description: copy("home.meta.description"), path: "/", image: "/og.png", imageAlt: "RENEW — Nothing Wasted. Potential Revealed. October 3, 2026 in Bend, Oregon." });
const needs: CopyId[] = ["donation.need.tables", "donation.need.dressers", "donation.need.beds", "donation.need.couches", "donation.need.tools"];
const impacts: CopyId[] = ["impact.furniture", "impact.proceeds", "impact.materials", "impact.relationships"];
const metrics: CopyId[] = ["impact.metric.items", "impact.metric.volunteers", "impact.metric.families", "impact.metric.funds"];
const orientation = ["what", "why", "do", "help"] as const;
const happenings = ["challenge", "learning", "assembly", "education", "trades", "market", "donation", "worship", "family", "auction"] as const;

export default function HomePage() {
  return <><SiteHeader activeRoute="/" /><main id="main-content" className="home-page">
    <section className="hero poster-hero" data-section-id="home.hero">
      <PhotoFrame assetId="renew.hero.workshop" priority className="hero-photo" sizes="100vw" /><HeroRenewScene />
      <div className="hero-content"><div className="hero-copy">
        <p className="eyebrow" data-copy-id="home.hero.eyebrow">{copy("home.hero.eyebrow")}</p>
        <h1 data-copy-id="home.hero.title">{copy("home.hero.title")}</h1>
        <p className="tagline" data-copy-id="home.hero.tagline">{copy("home.hero.tagline")}</p>
        <p className="lead" data-copy-id="home.hero.body">{copy("home.hero.body")}</p>
        <div className="event-stamp"><span data-copy-id="home.hero.countdown.label">{copy("home.hero.countdown.label")}</span><time data-copy-id="event.date.long">{copy("event.date.long")}</time><span data-copy-id="event.venue">{copy("event.venue")}</span><address data-copy-id="event.address">{copy("event.address")}</address><span data-copy-id="event.beneficiary.label">{copy("event.beneficiary.label")}</span></div>
        <div className="hero-actions"><CopyLink copyId="home.hero.cta.primary" href="/get-involved" actionId="hero.involved" /><CopyLink copyId="home.hero.cta.donate" href="/donate#intake" actionId="hero.donate" className="button inverse" /><CopyLink copyId="home.hero.cta.details" href="/event-details" actionId="hero.details" className="button secondary on-dark" /></div>
      </div></div>
    </section>

    <section className="section orientation-chapter" data-section-id="home.orientation"><div className="container"><SectionHeading title="home.orientation.title" /><div className="orientation-grid">{orientation.map((id, index) => <article key={id}><span className="number" aria-hidden="true">0{index + 1}</span><h3 data-copy-id={`home.orientation.${id}.label` as CopyId}>{copy(`home.orientation.${id}.label` as CopyId)}</h3><p data-copy-id={`home.orientation.${id}.answer` as CopyId}>{copy(`home.orientation.${id}.answer` as CopyId)}</p></article>)}</div></div></section>

    <section id="happening" className="section happening-chapter" data-section-id="home.happening"><div className="container"><SectionHeading eyebrow="home.happening.eyebrow" title="home.happening.title" body="home.happening.body" /><div className="happening-grid">{happenings.map((id, index) => <article key={id}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3 data-copy-id={`happening.${id}.title` as CopyId}>{copy(`happening.${id}.title` as CopyId)}</h3><p data-copy-id={`happening.${id}.body` as CopyId}>{copy(`happening.${id}.body` as CopyId)}</p></article>)}</div><div className="hero-actions"><CopyLink copyId="global.header.nav.details" href="/event-details" actionId="home.happening.details" /><CopyLink copyId="global.header.nav.involved" href="/get-involved" actionId="home.happening.involved" className="button secondary" /></div></div></section>

    <section id="about" className="section editorial-about" data-section-id="home.about"><div className="container spread"><div className="giant-index" aria-hidden="true">01</div><div><SectionHeading eyebrow="home.about.eyebrow" title="home.about.title" /><p className="lead" data-copy-id="home.about.lead">{copy("home.about.lead")}</p><p data-copy-id="home.about.body">{copy("home.about.body")}</p></div><blockquote className="brush-quote"><p className="script" data-copy-id="home.about.scripture.quote">{copy("home.about.scripture.quote")}</p><cite data-copy-id="home.about.scripture.cite">{copy("home.about.scripture.cite")}</cite></blockquote></div></section>

    <section id="journey" className="section journey-chapter" data-section-id="home.journey"><div className="container"><SectionHeading eyebrow="home.journey.eyebrow" title="home.journey.title" body="home.journey.body" /><Journey /></div></section>

    <section id="potential" className="section potential-chapter" data-section-id="home.potential"><div className="container split"><div><SectionHeading eyebrow="home.potential.eyebrow" title="home.potential.title" body="home.potential.body" /><blockquote data-copy-id="home.potential.callout">{copy("home.potential.callout")}</blockquote><CopyLink copyId="home.potential.cta" href="/businesses-mentors" actionId="home.potential" /></div><PhotoFrame assetId="renew.impact.community" className="route-photo" /></div></section>

    <section id="experience" className="section participation-chapter" data-section-id="home.participation"><div className="container">
      <SectionHeading eyebrow="home.participation.eyebrow" title="home.participation.title" body="home.participation.body" /><ParticipationGrid />
    </div></section>

    <section className="section challenge-chapter" data-section-id="home.challenge"><div className="container challenge-layout"><div className="challenge-copy"><SectionHeading eyebrow="home.challenge.eyebrow" title="home.challenge.title" body="home.challenge.body" /><CopyLink copyId="home.challenge.cta" href="/second-life-challenge" actionId="home.challenge" /></div><div className="challenge-photo-wrap"><PhotoFrame assetId="renew.hero.workshop" className="photo-frame challenge-photo" /></div><CopyCards numbered ids={[1, 2, 3, 4].map((n) => ({ title: `challenge.timeline.${n}.title` as CopyId, body: `challenge.timeline.${n}.body` as CopyId }))} /></div></section>

    <section className="section exchange-chapter" data-section-id="home.exchange"><div className="container"><div className="exchange-grid">
      <article className="donation-panel"><PhotoFrame assetId="renew.donation.intake" className="panel-photo" /><div className="panel-copy"><SectionHeading eyebrow="home.donation.eyebrow" title="home.donation.title" body="home.donation.body" /><h3 data-copy-id="home.donation.needs">{copy("home.donation.needs")}</h3><ul>{needs.map((id) => <li key={id} data-copy-id={id}>{copy(id)}</li>)}</ul><CopyLink copyId="home.donation.cta" href="/donate#intake" actionId="home.donation" className="button inverse" /></div></article>
      <article className="market-panel"><div className="panel-copy"><SectionHeading eyebrow="home.market.eyebrow" title="home.market.title" body="home.market.body" /><div className="hero-actions"><CopyLink copyId="home.market.cta.explore" href="/renew-market" actionId="home.market.explore" /><CopyLink copyId="home.market.cta.vendor" href="/renew-market#apply" actionId="home.market.vendor" className="button secondary" /></div></div><PhotoFrame assetId="renew.market.makers" className="panel-photo" /></article>
    </div></div></section>

    <section id="impact" className="section impact-chapter" data-section-id="home.impact"><div className="container impact-layout"><PhotoFrame assetId="renew.impact.community" className="impact-photo" /><div className="impact-copy"><SectionHeading eyebrow="home.impact.eyebrow" title="home.impact.title" body="home.impact.body" /><div className="impact-statements">{impacts.map((id) => <p key={id} data-copy-id={id}>{copy(id)}</p>)}</div><details className="impact-evidence"><summary data-copy-id="impact.metrics.title">{copy("impact.metrics.title")}</summary>{metrics.map((id) => <p key={id}><span data-copy-id={id}>{copy(id)}</span><strong data-copy-id="impact.metric.pending">{copy("impact.metric.pending")}</strong></p>)}</details><div className="hero-actions"><CopyLink copyId="home.donation.cta" href="/donate" actionId="impact.donate" /><CopyLink copyId="home.hero.cta.primary" href="/get-involved" actionId="impact.involved" className="button secondary" /></div></div></div></section>

    <section id="prayer" className="section closing-chapter" data-section-id="home.closing"><div className="container"><div className="closing-split"><div className="prayer-invite"><SectionHeading eyebrow="home.prayer.eyebrow" title="home.prayer.title" body="home.prayer.body" /><CopyLink copyId="home.prayer.cta" href="/get-involved#pray" actionId="home.prayer" /></div>
      <div className="event-board"><div><p className="eyebrow" data-copy-id="home.details.eyebrow">{copy("home.details.eyebrow")}</p><h2 data-copy-id="home.details.title">{copy("home.details.title")}</h2><p data-copy-id="home.details.body">{copy("home.details.body")}</p></div><div className="event-board-facts"><time data-copy-id="event.date.long">{copy("event.date.long")}</time><span data-copy-id="event.venue">{copy("event.venue")}</span><address data-copy-id="event.address">{copy("event.address")}</address><a href="mailto:renew@tfabend.org" data-copy-id="event.email">{copy("event.email")}</a><a href="tel:+15413501200" data-copy-id="event.phone">{copy("event.phone")}</a></div><div className="hero-actions"><CopyLink copyId="home.details.directions" href={INTERNAL_DIRECTIONS_URL} actionId="home.directions" className="button inverse" /><CalendarButton copyId="home.details.calendar" className="button inverse" /><CopyLink copyId="home.details.contact" href="/event-details#contact" actionId="home.contact" className="button inverse" /></div></div></div>
    </div></section>
  </main><SiteFooter /></>;
}
