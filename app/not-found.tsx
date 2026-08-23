import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CopyLink } from "@/components/ui/CopyLink";
import { copy } from "@/content/copy";
export default function NotFound(){return <><SiteHeader/><main id="main-content" className="section"><div className="container"><h1 data-copy-id="global.notFound.title">{copy("global.notFound.title")}</h1><p className="lead" data-copy-id="global.notFound.body">{copy("global.notFound.body")}</p><div className="hero-actions"><CopyLink copyId="global.notFound.home" href="/" actionId="404.home"/><CopyLink copyId="global.notFound.involved" href="/get-involved" actionId="404.involved" className="button secondary"/></div></div></main><SiteFooter/></>}
