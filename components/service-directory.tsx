import Link from "next/link";
import { ArrowUpRight, ArrowRight, MapPin, Phone, Mail } from "lucide-react";
import { servicePages } from "@/lib/service-pages";

export function ServiceDirectory({ slugs }: { slugs?: string[] }) {
  const entries = slugs
    ? slugs
        .map((slug) => servicePages.find((service) => service.slug === slug)!)
        .filter(Boolean)
    : servicePages;
  return (
    <div className="service-directory">
      {entries.map((service, index) => (
        <Link
          className="directory-card"
          href={`/services/${service.slug}`}
          key={service.slug}
        >
          <span className="directory-card-top">
            <span className="eyebrow">{service.category}</span>
            <span className="directory-number">
              {String(index + 1).padStart(2, "0")}
            </span>
          </span>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <span className="directory-card-link">
            Explore service <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function CoverageNote() {
  return (
    <aside className="coverage-note" aria-label="Service coverage">
      <MapPin size={24} aria-hidden="true" />
      <div>
        <strong>New Zealand-wide. Mainland & offshore islands.</strong>
        <p>
          From forests and farms to conservation land and urban properties.
          Availability is subject to access, permissions, logistics and an
          agreed project scope.
        </p>
      </div>
    </aside>
  );
}

export function ServiceContact({
  service = "Pest management enquiry",
}: {
  service?: string;
}) {
  return (
    <section
      id="service-contact"
      className="service-contact"
      aria-labelledby="service-contact-heading"
    >
      <p className="eyebrow">LET’S TALK ABOUT YOUR LAND</p>
      <h2 id="service-contact-heading">
        A clear starting point.
        <br />
        <em>A practical next step.</em>
      </h2>
      <p>
        Tell us where the property is, what you are seeing and what you want to
        protect. We’ll discuss the requirements before agreeing the next steps.
      </p>
      <div className="service-contact-actions">
        <a className="button copper" href="tel:+64275306230">
          <Phone size={18} aria-hidden="true" />
          027 530 6230
        </a>
        <a
          className="button ghost"
          href={`mailto:ops@mainlandpest.co.nz?subject=${encodeURIComponent(service)}`}
        >
          <Mail size={18} aria-hidden="true" />
          Email about this service
        </a>
      </div>
      <p className="small">
        Prefer an online enquiry?{" "}
        <Link href="/#enquiry-form">Use our enquiry form</Link>. No online
        booking, payment or permit issuing.
      </p>
    </section>
  );
}

export function ServiceFooter() {
  return (
    <footer className="footer service-footer">
      <div className="shell">
        <div className="footer-top">
          <Link href="/" className="brand">
            <span className="brand-title">
              MAINLAND<span className="brand-dot">.</span>
            </span>
            <span className="brand-sub">PEST CONTROL</span>
          </Link>
          <p>
            Forests to Farmland.
            <br />
            Practical Pest Management.
          </p>
          <Link className="text-link light-link" href="/services">
            All services <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/#about">About Mainland</Link>
          <Link href="/#contact">Contact</Link>
          <Link href="/#website-information">
            Website information & privacy
          </Link>
        </nav>
        <p className="legal-identity">
          Mainland Pest Control Limited
          <br />
          Company No. 9400662 · NZBN 9429053402479
        </p>
      </div>
    </footer>
  );
}
