import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { Header } from "@/components/interactive";
import {
  ServiceDirectory,
  ServiceFooter,
  ServiceContact,
  CoverageNote,
} from "@/components/service-directory";
import { StructuredData } from "@/components/structured-data";
import { servicePages, getServicePage } from "@/lib/service-pages";
import { breadcrumbData, pageMetadata, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServicePage((await params).slug);
  if (!service) notFound();
  return pageMetadata(
    `${service.title} NZ | Mainland Pest Control`,
    service.description,
    `/services/${service.slug}`,
  );
}
export default async function ServicePage({ params }: Props) {
  const service = getServicePage((await params).slug);
  if (!service) notFound();
  const path = `/services/${service.slug}`;
  return (
    <>
      <Header innerPage />
      <main id="main-content" className="services-main" tabIndex={-1}>
        <StructuredData
          data={breadcrumbData([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path },
          ])}
        />
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${siteUrl}${path}#service`,
            name: service.title,
            description: service.description,
            url: `${siteUrl}${path}`,
            provider: { "@id": `${siteUrl}/#organisation` },
            areaServed: { "@type": "Country", name: "New Zealand" },
          }}
        />
        <section className="service-page-hero">
          <div className="shell">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.title}</span>
            </nav>
            <div className="service-page-hero-grid">
              <div>
                <p className="eyebrow">{service.category}</p>
                <h1>{service.title}</h1>
                <p className="lead">{service.intro}</p>
                <a href="#service-contact" className="button copper">
                  Discuss your project{" "}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
              <figure>
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  width={1200}
                  height={900}
                  fetchPriority="high"
                />
                <figcaption>
                  Illustrative business photography, not verified project
                  results or an offer of access.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <div className="shell">
          <CoverageNote />
        </div>
        <div className="section shell service-detail-layout">
          <article className="service-article" aria-label="Service overview">
            {service.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
              </section>
            ))}
            <section
              className="service-faq"
              aria-labelledby="questions-heading"
            >
              <p className="eyebrow">USEFUL TO KNOW</p>
              <h2 id="questions-heading">Your questions.</h2>
              {service.questions.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </section>
          </article>
          <aside className="project-brief">
            <p className="eyebrow">BEFORE WE TALK</p>
            <h2>
              Help us understand
              <br />
              <em>your project.</em>
            </h2>
            <p>A few details make the first conversation more useful.</p>
            <ul>
              {service.checklist.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a className="text-link" href="#service-contact">
              Start a conversation <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </aside>
        </div>
        <div className="shell">
          <ServiceContact service={`${service.title} enquiry`} />
        </div>
        <section className="section shell" aria-labelledby="related-heading">
          <p className="eyebrow">EXPLORE MORE</p>
          <h2 id="related-heading">Part of a wider approach.</h2>
          <ServiceDirectory slugs={service.related} />
          <Link href="/services" className="text-link all-services-link">
            View all services <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </main>
      <ServiceFooter />
    </>
  );
}
