import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ParticipationGrid } from "@/components/home/ParticipationGrid";
import { DemoForm } from "@/components/forms/DemoForm";
import { CopyLink } from "@/components/ui/CopyLink";
import { copy } from "@/content/copy";
export const metadata:Metadata={title:copy("involved.meta.title"),description:copy("involved.meta.description"),alternates:{canonical:"/get-involved"}};
export default function GetInvolvedPage(){return <><SiteHeader activeRoute="/get-involved"/><main id="main-content"><PageHero eyebrow="involved.hero.eyebrow" title="involved.hero.title" body="involved.hero.body"/><section className="section"><div className="container"><SectionHeading title="involved.paths.title" body="involved.paths.body"/><ParticipationGrid/></div></section><section className="section forest"><div className="container split"><div><SectionHeading title="involved.volunteer.title" body="involved.volunteer.body"/></div><div className="cta-band"><h2 data-copy-id="involved.leadership.title">{copy("involved.leadership.title")}</h2><p data-copy-id="involved.leadership.body">{copy("involved.leadership.body")}</p><CopyLink copyId="involved.leadership.cta" href="/team-leaders" actionId="involved.leaders" className="button inverse"/></div></div></section><section id="interest" className="section ivory"><div className="container"><DemoForm mode="involved"/></div></section></main><SiteFooter/></>}
