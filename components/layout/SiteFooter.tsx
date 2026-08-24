import Link from "next/link";
import { copy, type CopyId } from "@/content/copy";
import { CalendarButton } from "@/components/ui/CalendarButton";

const explore: [string, CopyId][] = [["/#about","global.header.nav.about"],["/#journey","global.header.nav.journey"],["/#experience","home.experience.eyebrow"],["/#impact","home.impact.eyebrow"],["/#prayer","home.prayer.eyebrow"]];
const actions: [string, CopyId][] = [["/get-involved","global.header.nav.involved"],["/donate","home.hero.cta.donate"],["/second-life-challenge","home.challenge.title"],["/renew-market","home.market.title"],["/team-leaders","global.header.nav.leaders"]];

export function SiteFooter({ compact = false }: { compact?: boolean }) {
  return <footer className={`site-footer ${compact ? "compact" : ""}`}>
    <div className="footer-grid">
      <div><span className="footer-wordmark" data-copy-id="global.brand.name">{copy("global.brand.name")}</span><span data-copy-id="global.brand.descriptor">{copy("global.brand.descriptor")}</span><strong data-copy-id="global.brand.tagline">{copy("global.brand.tagline")}</strong><p className="script" data-copy-id="global.brand.closing">{copy("global.brand.closing")}</p><p data-copy-id="global.footer.mission">{copy("global.footer.mission")}</p><span className="demo-badge" data-copy-id="global.demo.badge">{copy("global.demo.badge")}</span></div>
      <div><h2 data-copy-id="global.footer.explore">{copy("global.footer.explore")}</h2>{explore.map(([href,id])=><Link key={id} href={href} data-copy-id={id}>{copy(id)}</Link>)}</div>
      <div><h2 data-copy-id="global.footer.act">{copy("global.footer.act")}</h2>{actions.map(([href,id])=><Link key={id} href={href} data-copy-id={id}>{copy(id)}</Link>)}</div>
      <div><h2 data-copy-id="global.footer.event">{copy("global.footer.event")}</h2><time data-copy-id="event.date.long">{copy("event.date.long")}</time><span data-copy-id="event.venue">{copy("event.venue")}</span><address data-copy-id="event.address">{copy("event.address")}</address><a href="mailto:renew@tfabend.org" data-copy-id="event.email">{copy("event.email")}</a><a href="tel:+15413501200" data-copy-id="event.phone">{copy("event.phone")}</a><a href="https://www.google.com/maps/search/?api=1&query=2550%20NE%20Butler%20Market%20Road%2C%20Bend%2C%20Oregon" target="_blank" rel="noreferrer" data-copy-id="global.footer.directions">{copy("global.footer.directions")}<span className="sr-only" data-copy-id="global.external.newTab">{copy("global.external.newTab")}</span></a><CalendarButton copyId="global.footer.calendar" /></div>
    </div>
    <div className="footer-bottom"><p data-copy-id="global.footer.copyright">{copy("global.footer.copyright")}</p><button disabled data-copy-id="global.footer.accessibility">{copy("global.footer.accessibility")}</button><button disabled data-copy-id="global.footer.privacy">{copy("global.footer.privacy")}</button></div>
  </footer>;
}
