"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { copy, type CopyId } from "@/content/copy";
import { SkipLink } from "./SkipLink";

const nav: { href: string; id: CopyId }[] = [
  { href: "/#about", id: "global.header.nav.about" },
  { href: "/event-details", id: "global.header.nav.details" },
  { href: "/second-life-challenge", id: "global.header.nav.challenge" },
  { href: "/volunteer", id: "global.header.nav.volunteer" },
  { href: "/businesses-mentors", id: "global.header.nav.business" },
  { href: "/renew-market", id: "global.header.nav.market" },
];

export function SiteHeader({ activeRoute }: { activeRoute?: string }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeRef.current?.focus();
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) { setOpen(false); triggerRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  const close = () => { setOpen(false); triggerRef.current?.focus(); };
  return <>
    <SkipLink />
    <header className="site-header">
      <Link href="/" className="wordmark" data-copy-id="global.brand.name">{copy("global.brand.name")}<i aria-hidden="true">•</i></Link>
      <nav className="desktop-nav" aria-label="Primary">
        {nav.map(({ href, id }) => <Link key={id} href={href} data-copy-id={id} aria-current={activeRoute === href ? "page" : undefined}>{copy(id)}</Link>)}
      </nav>
      <div className="header-actions">
        <Link href="/donate" className="button secondary desktop-only" data-copy-id="global.header.cta.donate" data-action-id="header.donate">{copy("global.header.cta.donate")}</Link>
        <Link href="/get-involved" className="button primary" data-copy-id="global.header.cta.involved" data-action-id="header.involved">{copy("global.header.cta.involved")}</Link>
        <button ref={triggerRef} className="menu-trigger" aria-expanded={open} aria-controls="mobile-menu" aria-label={copy(open ? "global.header.menu.close" : "global.header.menu.open")} data-copy-id={open ? "global.header.menu.close" : "global.header.menu.open"} onClick={() => setOpen(!open)}><span/><span/><span/></button>
      </div>
    </header>
    {open && <div className="menu-backdrop" onMouseDown={close}>
      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile" onMouseDown={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="menu-close" onClick={close} data-copy-id="global.modal.close" aria-label={copy("global.modal.closeLabel")}><span data-copy-id="global.modal.closeLabel" className="sr-only">{copy("global.modal.closeLabel")}</span>{copy("global.modal.close")}</button>
        <h2 data-copy-id="global.header.menu.title">{copy("global.header.menu.title")}</h2>
        {nav.map(({ href, id }) => <Link key={id} href={href} onClick={() => setOpen(false)} data-copy-id={id}>{copy(id)}</Link>)}
        <Link href="/donate" onClick={() => setOpen(false)} data-copy-id="global.header.cta.donate">{copy("global.header.cta.donate")}</Link>
        <div className="menu-facts"><span data-copy-id="event.date.long">{copy("event.date.long")}</span><span data-copy-id="event.venue">{copy("event.venue")}</span><a href="mailto:renew@tfabend.org" data-copy-id="event.email">{copy("event.email")}</a><a href="tel:+15413501200" data-copy-id="event.phone">{copy("event.phone")}</a></div>
      </nav>
    </div>}
  </>;
}
