import Link from "next/link";
import Container from "./Container";
import Logo from "./Logo";
import { nav, site } from "@/lib/site";

export default function Footer() {
  const services = nav.find((n) => n.label === "Services")!.children!.slice(1);
  const products = nav.find((n) => n.label === "Products")!.children!.slice(1);
  const col = "text-sm text-white/70 hover:text-white";
  return (
    <footer className="bg-navy-950 text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-block rounded-md bg-white px-3 py-2">
            <Logo />
          </span>
          <p className="mt-5 text-sm leading-relaxed text-white/70">{site.tagline}</p>
          <address className="mt-5 space-y-2 text-sm not-italic text-white/70">
            <p>
              <a href={site.contact.mapUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                {site.contact.address}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.contact.email}`} className="hover:text-white">
                {site.contact.email}
              </a>
            </p>
            <p>
              <a href={site.contact.phoneHref} className="hover:text-white">
                {site.contact.phone}
              </a>
            </p>
            <p>
              <a href={site.contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
                LinkedIn
              </a>
            </p>
          </address>
        </div>
        <nav aria-label="Services">
          <h2 className="text-sm font-semibold text-white">Services</h2>
          <ul className="mt-4 space-y-2.5">
            {services.map((l) => (
              <li key={l.href}><Link href={l.href} className={col}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Products">
          <h2 className="text-sm font-semibold text-white">Products</h2>
          <ul className="mt-4 space-y-2.5">
            {products.map((l) => (
              <li key={l.href}><Link href={l.href} className={col}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="text-sm font-semibold text-white">Company</h2>
          <ul className="mt-4 space-y-2.5">
            {[
              ["Case Studies", "/case-studies"],
              ["Client Portfolio", "/portfolio"],
              ["About Us", "/about"],
              ["Feedback", "/feedback"],
              ["Request an Enquiry", "/contact"],
            ].map(([l, h]) => (
              <li key={h}><Link href={h} className={col}>{l}</Link></li>
            ))}
          </ul>
        </nav>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-5 text-xs text-white/50">
          © {new Date().getFullYear()} {site.name} All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
