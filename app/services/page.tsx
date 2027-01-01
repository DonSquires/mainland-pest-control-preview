import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/interactive";
import {
  ServiceDirectory,
  ServiceFooter,
  ServiceContact,
  CoverageNote,
} from "@/components/service-directory";
import { StructuredData } from "@/components/structured-data";
import { breadcrumbData, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Pest Control Services NZ | Mainland Pest Control",
  "Explore nationwide mammalian pest management: trapping, ground shooting, helicopter support, forestry, farms, conservation, urban properties and managed hunting enquiries.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <Header innerPage />
      <main id="main-content" className="services-main" tabIndex={-1}>
        <StructuredData
          data={breadcrumbData([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ])}
        />
        <section className="services-hero">
          <div className="shell services-hero-grid">
            <div className="services-hero-copy">
              <nav className="breadcrumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Services</span>
              </nav>
              <p className="eyebrow">SPECIALIST MAMMALIAN PEST MANAGEMENT</p>
              <h1>
                The right approach.
                <br />
                <em>For your land.</em>
              </h1>
              <p className="lead">
                Initial control. Ongoing management. Practical support across
                New Zealand and offshore islands.
              </p>
              <p>
                From plantation forestry to working farms, conservation land and
                urban properties, start with the problem you want to solve—not a
                predetermined method.
              </p>
              <a href="#service-directory" className="button copper">
                Find your service <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <figure className="services-hero-image">
              <img
                src="/images/trapping-monitoring-primary.webp"
                alt="Cage trap in a forestry and rural landscape"
                width={1200}
                height={900}
                fetchPriority="high"
              />
              <figcaption>
                Property-specific planning. Targeted control. Agreed follow-up.
              </figcaption>
            </figure>
          </div>
        </section>
        <div className="shell">
          <CoverageNote />
        </div>
        <section
          id="service-directory"
          className="section shell"
          aria-labelledby="directory-heading"
        >
          <div className="section-intro">
            <div>
              <p className="eyebrow">OUR SERVICES</p>
              <h2 id="directory-heading">
                Find the support
                <br />
                <em>your property needs.</em>
              </h2>
            </div>
            <p className="intro-copy">
              Explore control methods, the environments we work in and
              longer-term programmes. Each project is assessed individually,
              with permissions and operating requirements agreed before work
              begins.
            </p>
          </div>
          <ServiceDirectory />
          <p className="scope-note">
            Specialist mammalian pest management, not general insect
            extermination.
          </p>
        </section>
        <section className="service-process-band">
          <div className="shell">
            <p className="eyebrow">FROM FIRST CONVERSATION TO FOLLOW-UP</p>
            <div className="service-process">
              <div>
                <span>01</span>
                <h3>Understand the site</h3>
                <p>
                  Your location, pest activity, priorities and access
                  requirements.
                </p>
              </div>
              <div>
                <span>02</span>
                <h3>Agree the approach</h3>
                <p>
                  Suitable methods, permissions, work scope and expectations.
                </p>
              </div>
              <div>
                <span>03</span>
                <h3>Plan the follow-up</h3>
                <p>
                  Records, monitoring and ongoing work where included in the
                  agreed programme.
                </p>
              </div>
            </div>
          </div>
        </section>
        <div className="section shell">
          <ServiceContact />
        </div>
      </main>
      <ServiceFooter />
    </>
  );
}
