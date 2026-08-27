import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { AnchorRail } from "@/components/sections/AnchorRail";
import { RelatedRoutes } from "@/components/sections/RelatedRoutes";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { DemoForm } from "@/components/forms/DemoForm";
import { CalendarButton } from "@/components/ui/CalendarButton";
import { RenewVenueMap } from "@/components/map/RenewVenueMap.client";
import { StructuredData } from "@/components/seo/StructuredData";
import { copy, type CopyId } from "@/content/copy";
import { absoluteUrl, pageMetadata, SITE_URL } from "@/lib/site";
import { GOOGLE_DIRECTIONS_URL, VENUE_ADDRESS, VENUE_POSITION, VENUE_STRUCTURED_ADDRESS } from "@/lib/venue";

export const metadata: Metadata = pageMetadata({ title: copy("details.meta.title"), description: copy("details.meta.description"), path: "/event-details", image: "/assets/generated/renew-hero-workshop.png", imageAlt: copy("home.hero.alt") });
const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=RENEW%20%E2%80%94%20A%20Second%20Life%20Community%20Event&dates=20261003/20261004&location=${encodeURIComponent(VENUE_ADDRESS)}`;
const experiences: CopyId[] = ["experience.restoration", "experience.demonstrations", "experience.worship", "experience.mentoring", "experience.challenge", "experience.market", "experience.auction", "experience.family"];
const faqs: [CopyId, CopyId][] = [["details.faq.q1","details.faq.a1"],["details.faq.q2","details.faq.a2"],["details.faq.q3","details.faq.a3"],["details.faq.q4","details.faq.a4"],["details.faq.q5","details.faq.a5"],["details.faq.q6","details.faq.a6"]];
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": `${SITE_URL}/event-details#event`,
    name: "RENEW — A Second Life Community Event",
    description: copy("details.hero.body"),
    startDate: "2026-10-03",
    endDate: "2026-10-03",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: absoluteUrl("/event-details"),
    image: [absoluteUrl("/og.png"), absoluteUrl("/assets/generated/renew-hero-workshop.png")],
    location: { "@type": "Place", name: copy("event.venue"), address: VENUE_STRUCTURED_ADDRESS, geo: { "@type": "GeoCoordinates", latitude: VENUE_POSITION[0], longitude: VENUE_POSITION[1] } },
    organizer: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "The Fellowship at Bend", url: SITE_URL },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/event-details#faq`,
    mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: copy(question), acceptedAnswer: { "@type": "Answer", text: copy(answer) } })),
  },
];

export default function EventDetailsPage() {
  return <><StructuredData data={structuredData} /><SiteHeader activeRoute="/event-details" /><main id="main-content" className="route-page details-page">
    <PageHero eyebrow="details.hero.eyebrow" title="details.hero.title" body="details.hero.body" className="details-route-hero"><div className="hero-fact-line"><time data-copy-id="event.date.long">{copy("event.date.long")}</time><span data-copy-id="event.venue">{copy("event.venue")}</span><address data-copy-id="event.address">{copy("event.address")}</address></div></PageHero>
    <AnchorRail items={[{href:"#essentials",label:"details.facts.title"},{href:"#experience",label:"details.schedule.title"},{href:"#directions",label:"details.directions.title"},{href:"#accessibility",label:"details.accessibility.title"},{href:"#calendar",label:"details.calendar.title"},{href:"#faq",label:"details.faq.title"},{href:"#contact",label:"details.contact.title"}]} />
    <section id="essentials" className="section essentials-section" data-section-id="essentials"><div className="container"><SectionHeading title="details.facts.title" /><div className="essential-band"><div><time data-copy-id="event.date.short">{copy("event.date.short")}</time><time data-copy-id="event.date.long">{copy("event.date.long")}</time></div><div><strong data-copy-id="event.venue">{copy("event.venue")}</strong><address data-copy-id="event.address">{copy("event.address")}</address></div><div><span data-copy-id="event.beneficiary.label">{copy("event.beneficiary.label")}</span><a href="mailto:renew@tfabend.org" data-copy-id="event.email">{copy("event.email")}</a><a href="tel:+15413501200" data-copy-id="event.phone">{copy("event.phone")}</a><a href="https://tfabend.org/renew" data-copy-id="event.website">{copy("event.website")}</a></div></div></div></section>
    <section id="experience" className="section event-story" data-section-id="event-story"><div className="container split"><div><SectionHeading eyebrow="home.experience.eyebrow" title="home.experience.title" body="home.experience.body" /><h3 data-copy-id="details.schedule.title">{copy("details.schedule.title")}</h3><p data-copy-id="details.schedule.body">{copy("details.schedule.body")}</p><ol className="experience-timeline">{experiences.map((id, index) => <li key={id}><span aria-hidden="true">0{index + 1}</span><strong data-copy-id={id}>{copy(id)}</strong></li>)}</ol><p className="pending-note" data-copy-id="home.experience.critical">{copy("home.experience.critical")}</p></div><PhotoFrame assetId="renew.hero.workshop" className="route-photo" /></div></section>
    <section className="section schedule-state" data-section-id="schedule"><div className="container"><span className="status-dot" aria-hidden="true" /><h2 data-copy-id="details.schedule.title">{copy("details.schedule.title")}</h2><p className="lead" data-copy-id="event.schedule.pending">{copy("event.schedule.pending")}</p></div></section>
    <section id="directions" className="section directions-section" data-section-id="directions"><div className="container directions-layout"><div className="directions-copy"><SectionHeading title="details.directions.title" body="details.directions.body" /><address data-copy-id="event.address">{copy("event.address")}</address><a href={GOOGLE_DIRECTIONS_URL} target="_blank" rel="noreferrer" className="button primary" data-copy-id="details.directions.cta" data-action-id="event.directions.google">{copy("details.directions.cta")}<span className="sr-only" data-copy-id="global.external.newTab">{copy("global.external.newTab")}</span></a></div><RenewVenueMap /></div></section>
    <section className="section info-status parking-status" data-section-id="parking"><div className="container split"><h2 data-copy-id="details.parking.title">{copy("details.parking.title")}</h2><p data-copy-id="event.parking.pending">{copy("event.parking.pending")}</p></div></section>
    <section id="accessibility" className="section info-status accessibility-status" data-section-id="accessibility"><div className="container split"><h2 data-copy-id="details.accessibility.title">{copy("details.accessibility.title")}</h2><div><p data-copy-id="event.accessibility.pending">{copy("event.accessibility.pending")}</p><Link className="button inverse" href="/accessibility" data-copy-id="details.accessibility.statement">{copy("details.accessibility.statement")}</Link></div></div></section>
    <section id="calendar" className="section calendar-section" data-section-id="calendar"><div className="container split"><div><SectionHeading title="details.calendar.title" body="details.calendar.body" /><div className="hero-actions"><CalendarButton copyId="details.calendar.download" className="button inverse" /><a className="button inverse" href={google} target="_blank" rel="noreferrer" data-copy-id="details.calendar.google" data-action-id="event.calendar.google">{copy("details.calendar.google")}</a></div></div><div className="calendar-sheet"><time data-copy-id="event.date.short">{copy("event.date.short")}</time><span data-copy-id="event.venue">{copy("event.venue")}</span></div></div></section>
    <section id="faq" className="section faq-section event-faq" data-section-id="faq"><div className="container"><SectionHeading title="details.faq.title" body="details.faq.intro" /><div className="accordion">{faqs.map(([question, answer]) => <details key={question}><summary data-copy-id={question}>{copy(question)}</summary><p data-copy-id={answer}>{copy(answer)}</p></details>)}</div></div></section>
    <section id="contact" className="section form-workspace" data-section-id="contact"><div className="container form-shell"><aside><h2 data-copy-id="details.contact.title">{copy("details.contact.title")}</h2><p data-copy-id="details.contact.body">{copy("details.contact.body")}</p><a href="mailto:renew@tfabend.org" data-copy-id="event.email">{copy("event.email")}</a><a href="tel:+15413501200" data-copy-id="event.phone">{copy("event.phone")}</a></aside><DemoForm mode="contact" /></div></section>
    <section className="section related-section" data-section-id="related"><div className="container"><RelatedRoutes title="details.contact.confirm.title" links={[{href:"/get-involved",label:"global.header.nav.involved",action:"related.involved"},{href:"/donate",label:"home.hero.cta.donate",action:"related.donate"}]} /></div></section>
  </main><SiteFooter /></>;
}
