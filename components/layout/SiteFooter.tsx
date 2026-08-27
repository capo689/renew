import Link from "next/link";
import { copy, type CopyId } from "@/content/copy";
import { CalendarButton } from "@/components/ui/CalendarButton";

const explore: [string, CopyId][] = [["/#about","global.header.nav.about"],["/#journey","global.header.nav.journey"],["/#experience","home.experience.eyebrow"],["/#impact","home.impact.eyebrow"],["/#prayer","home.prayer.eyebrow"]];
const actions: [string, CopyId][] = [["/get-involved","global.header.nav.involved"],["/donate","home.hero.cta.donate"],["/second-life-challenge","home.challenge.title"],["/renew-market","home.market.title"],["/team-leaders","global.header.nav.leaders"]];
const directions = "https://www.google.com/maps/search/?api=1&query=2550%20NE%20Butler%20Market%20Road%2C%20Bend%2C%20Oregon";

export function SiteFooter({ compact = false }: { compact?: boolean }) {
  return <footer className={`site-footer ${compact ? "compact" : ""}`}>
    <div className="footer-poster">
      <div className="footer-poster__kicker"><span data-copy-id="global.brand.descriptor">{copy("global.brand.descriptor")}</span><time data-copy-id="event.date.short">{copy("event.date.short")}</time></div>
      <span className="footer-mega-wordmark" data-copy-id="global.brand.name">{copy("global.brand.name")}<i aria-hidden="true">•</i></span>
      <div className="footer-poster__promise"><strong data-copy-id="global.brand.tagline">{copy("global.brand.tagline")}</strong><p className="script" data-copy-id="global.brand.closing">{copy("global.brand.closing")}</p></div>
    </div>

    <div className="footer-editorial-grid">
      <section className="footer-mission">
        <span className="footer-zone-number" aria-hidden="true">01</span>
        <h2 data-copy-id="global.footer.engage">{copy("global.footer.engage")}</h2>
        <p data-copy-id="global.footer.mission">{copy("global.footer.mission")}</p>
        <span className="demo-badge" data-copy-id="global.site.badge">{copy("global.site.badge")}</span>
      </section>

      <nav className="footer-links" aria-label={copy("global.footer.act")}>
        <div><span className="footer-zone-number" aria-hidden="true">02</span><h2 data-copy-id="global.footer.explore">{copy("global.footer.explore")}</h2>{explore.map(([href,id])=><Link key={id} href={href} data-copy-id={id}><span>{copy(id)}</span><i aria-hidden="true">↗</i></Link>)}</div>
        <div><span className="footer-zone-number" aria-hidden="true">03</span><h2 data-copy-id="global.footer.act">{copy("global.footer.act")}</h2>{actions.map(([href,id])=><Link key={id} href={href} data-copy-id={id}><span>{copy(id)}</span><i aria-hidden="true">↗</i></Link>)}</div>
      </nav>

      <section className="footer-event-board">
        <span className="footer-zone-number" aria-hidden="true">04</span>
        <h2 data-copy-id="global.footer.event">{copy("global.footer.event")}</h2>
        <time className="footer-event-date" data-copy-id="event.date.long">{copy("event.date.long")}</time>
        <strong data-copy-id="event.venue">{copy("event.venue")}</strong>
        <address data-copy-id="event.address">{copy("event.address")}</address>
        <span className="footer-beneficiary" data-copy-id="event.beneficiary.label">{copy("event.beneficiary.label")}</span>
        <div className="footer-contact"><a href="mailto:renew@tfabend.org" data-copy-id="event.email">{copy("event.email")}</a><a href="tel:+15413501200" data-copy-id="event.phone">{copy("event.phone")}</a></div>
        <div className="footer-event-actions"><a href={directions} target="_blank" rel="noreferrer" className="button primary" data-copy-id="global.footer.directions">{copy("global.footer.directions")}<span className="sr-only" data-copy-id="global.external.newTab">{copy("global.external.newTab")}</span></a><CalendarButton copyId="global.footer.calendar" className="button primary" /></div>
      </section>
    </div>

    <div className="footer-bottom">
      <div className="footer-signoff">
        <p data-copy-id="global.footer.copyright">{copy("global.footer.copyright")}</p>
        <a className="footer-credit" href="https://adamcagle.com/" target="_blank" rel="noreferrer">
          <span data-copy-id="global.footer.credit">{copy("global.footer.credit")}</span>
          <strong>adamcagle.com</strong><i aria-hidden="true">↗</i>
          <span className="sr-only" data-copy-id="global.external.newTab">{copy("global.external.newTab")}</span>
        </a>
      </div>
      <div className="footer-legal-links"><Link href="/accessibility" data-copy-id="global.footer.accessibility">{copy("global.footer.accessibility")}</Link><Link href="/terms" data-copy-id="global.footer.terms">{copy("global.footer.terms")}</Link><Link href="/privacy" data-copy-id="global.footer.privacy">{copy("global.footer.privacy")}</Link></div>
    </div>
  </footer>;
}
