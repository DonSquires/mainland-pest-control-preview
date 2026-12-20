import {
  ArrowUpRight,
  ArrowRight,
  Trees,
  MapPin,
  Check,
  ScanLine,
  Leaf,
  Compass,
} from "lucide-react";
import {
  Header,
  ServiceCards,
  SpeciesGallery,
  HunterButton,
  ReportPreview,
  EnquiryForm,
  FooterDetails,
  ContactLinks,
} from "@/components/interactive";
import { forestImage, ruralImage } from "@/lib/content";
export default function Home() {
  return (
    <>
      <Header />
      <main id="home">
        <section className="hero">
          <img
            className="hero-image"
            src={forestImage}
            alt="Forest road through mature New Zealand pines, reused from the existing R&M website"
            width={2200}
            height={1400}
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-content shell">
            <p className="eyebrow hero-eyebrow">
              <span /> MAINLAND PEST CONTROL
            </p>
            <h1>
              FORESTS TO FARMLAND. <br />
              <span>PRACTICAL PEST MANAGEMENT.</span>
            </h1>
            <p className="hero-tagline">
              <em>
                Defending the very soul of our land from the relentless
                onslaught of invasive pests.
              </em>
            </p>
            <p className="hero-description">
              Specialist mammalian pest management across forestry, farmland,
              urban environments, parks and reserves.
            </p>
            <p className="hero-specialism">
              The experience and equipment for targeted ground-based control,
              helicopter-supported operations and specialist pest management.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="button copper">
                Request Pest Control <ArrowUpRight size={19} />
              </a>
              <a href="#services" className="button ghost">
                Explore our services <ArrowRight size={18} />
              </a>
            </div>
            <div className="hero-bottom">
              <span>
                <MapPin size={15} /> TASMAN, NEW ZEALAND
              </span>
              <span>FORESTRY · RURAL · PUBLIC LAND · URBAN</span>
              <a href="#services" aria-label="Scroll to our services">
                SCROLL TO EXPLORE ↓
              </a>
            </div>
          </div>
          <span className="hero-side">MAINLAND PEST CONTROL / LAND FIRST.</span>
        </section>
        <div className="principles">
          <div className="shell principles-inner">
            <span>
              <Trees size={21} strokeWidth={1.4} /> Practical fieldwork
            </span>
            <span>
              <Compass size={21} strokeWidth={1.4} /> Property-specific planning
            </span>
            <span>
              <Leaf size={21} strokeWidth={1.4} /> Responsible operations
            </span>
            <span>
              <ScanLine size={21} strokeWidth={1.4} /> Thermal-assisted
              capability
            </span>
          </div>
        </div>
        <section id="services" className="section shell">
          <div className="section-intro">
            <div>
              <p className="eyebrow">01 / WHAT WE DO</p>
              <h2>
                Different land.
                <br />
                <em>The right approach.</em>
              </h2>
            </div>
            <div className="intro-copy">
              <p>
                Mainland Pest Control provides specialist mammalian pest
                management across forestry, farmland, urban environments, parks
                and reserves.
              </p>
              <p>
                From targeted trapping and ground-based control to
                helicopter-supported operations, professional hunting dogs and
                thermal-assisted night work, we have the experience and
                equipment to tackle challenging pest-management requirements.
              </p>
              <p className="small muted">
                Our approach is tailored to the species, environment and
                objectives of each operation.
              </p>
            </div>
          </div>
          <p className="eyebrow">WHERE WE WORK</p>
          <ServiceCards />
          <div className="compliance-note">
            <p className="eyebrow">HOW WE OPERATE</p>
            <p>
              Helicopter-supported operations · Professional hunting dogs ·
              Trapping · Ground-based shooting · Day and night operations ·
              Thermal imaging · Poisoning programmes · Specialist targeted pest
              management
            </p>
            <p>
              Methods are selected for the species, site and objectives, with
              permissions and safety requirements agreed for each operation.
              Helicopter support and poisoning are distinct capabilities; aerial
              poisoning is not advertised without separate confirmation.
            </p>
          </div>
          <p className="scope-note">
            <Check size={16} /> Specialist mammalian pest management, not
            general insect extermination.
          </p>
        </section>
        <section className="thermal-section" id="thermal">
          <div className="shell thermal-layout">
            <div className="thermal-visual">
              <div className="thermal-screen">
                <div className="thermal-grid" />
                <img
                  src="/images/thermal-night.webp"
                  alt="Thermal night-operation still from existing R&M pest-control material"
                  width={900}
                  height={680}
                  loading="lazy"
                />
                <span className="thermal-label">
                  <span className="status-dot" /> THERMAL / EXISTING FIELD
                  FOOTAGE
                </span>
                <div className="reticle" />
                <div className="thermal-scale" />
                <span className="thermal-caption">
                  EXISTING VIDEO STILL · NOT A LIVE FEED
                </span>
              </div>
              <div className="image-caption">
                <ScanLine size={18} /> A different way to see what’s there.
              </div>
            </div>
            <div className="thermal-copy">
              <p className="eyebrow">THE RIGHT TOOLS. A CONSIDERED APPROACH.</p>
              <h2>
                When the light fades,
                <br />
                <em>the work doesn’t have to.</em>
              </h2>
              <p>
                Thermal imaging detects differences in heat, helping locate
                animals that are hard to see in darkness or cover.
              </p>
              <p>
                Technology supports the operator—it doesn’t replace judgement.
                Positive identification, safe operating conditions and landowner
                permission remain essential.
              </p>
              <a className="text-link light-link" href="#contact">
                Discuss thermal & night operations <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>
        <section
          className="field-section shell"
          aria-labelledby="field-heading"
        >
          <div className="section-intro">
            <div>
              <p className="eyebrow">EXISTING CAPABILITY / IN THE FIELD</p>
              <h2 id="field-heading">
                Real terrain.
                <br />
                <em>Practical equipment.</em>
              </h2>
            </div>
            <p className="intro-copy">
              Existing business photography supports the story: managed
              forestry, rural land and trap-based control. No demonstration
              report is linked to these images.
            </p>
          </div>
          <div className="field-gallery">
            <figure>
              <img
                src="/images/pig-trap-hillside.webp"
                alt="Pig trapping equipment on a cleared hillside from existing pest-control photography"
                width={800}
                height={500}
                loading="lazy"
              />
              <figcaption>
                Trap-based control <span>Existing pest-control material</span>
              </figcaption>
            </figure>
            <figure>
              <img
                src={ruralImage}
                alt="New Zealand pasture and scrub from existing business photography"
                width={800}
                height={500}
                loading="lazy"
              />
              <figcaption>
                Working with the landscape{" "}
                <span>Existing rural photography</span>
              </figcaption>
            </figure>
          </div>
        </section>
        <section id="species" className="section shell">
          <div className="section-intro">
            <div>
              <p className="eyebrow">02 / TARGET SPECIES</p>
              <h2>
                The pressure changes.
                <br />
                <em>So does the plan.</em>
              </h2>
            </div>
            <p className="intro-copy">
              Targeted mammalian pest management. Select a species to explore
              how a property-specific approach could help.
            </p>
          </div>
          <SpeciesGallery />
        </section>
        <section id="hunting" className="hunting-section">
          <div className="shell hunting-layout">
            <div>
              <p className="eyebrow">03 / RESPONSIBLE ACCESS</p>
              <h2>
                Managed hunting
                <br />
                <em>& permits.</em>
              </h2>
              <p>
                Good access starts with clear permission. Participating
                landowners may authorise managed hunting programmes on their
                properties.
              </p>
              <p>
                Existing RAMS capabilities include hunting permits, area
                bookings and hunter kill returns. This concept shows how those
                pathways could be presented—not a new permit or payment system.
              </p>
              <div className="hunting-actions">
                <HunterButton />
                <a className="button outline" href="#contact">
                  Landowner enquiries <ArrowUpRight size={18} />
                </a>
              </div>
              <p className="small muted">
                Any paid hunting permits would be subject to landowner
                authorisation and applicable requirements. Booking destination
                to be confirmed.
              </p>
            </div>
            <div className="hunting-card">
              <Compass size={42} strokeWidth={1} />
              <p className="eyebrow">PERMISSION. PLANNING. ACCOUNTABILITY.</p>
              <h3>
                A shared landscape.
                <br />A clear set of expectations.
              </h3>
              {[
                "Landowner-authorised access",
                "Area bookings and permit conditions",
                "Hunter returns kept separate from professional records",
              ].map((x, i) => (
                <div className="hunting-step" key={x}>
                  <span>0{i + 1}</span>
                  <p>{x}</p>
                  <Check size={17} />
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="programmes" className="section shell reporting-layout">
          <div className="reporting-copy">
            <p className="eyebrow">04 / PROGRAMMES & REPORTING</p>
            <h2>
              See the work.
              <br />
              <em>Plan what’s next.</em>
            </h2>
            <p>
              Pest-management programmes bring assessment, scheduled operations,
              monitoring and follow-up into one practical plan. Operational
              reporting records the work and informs next steps; this preview
              uses fictional demonstration records only. Proposed compliance
              support and RAMS/FCM integrations are separate from operational
              reporting and are not connected here.
            </p>
            <ol className="programme-steps">
              {[
                [
                  "Understand the property",
                  "Assess pest activity, access and the landowner’s objectives.",
                ],
                [
                  "Agree a workable plan",
                  "Set the scope, operating windows and scheduled control.",
                ],
                [
                  "Record and review",
                  "Document operations, review monitoring and recommend next steps.",
                ],
              ].map(([title, body], i) => (
                <li key={title}>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="compliance-note">
              <p className="eyebrow">PROPOSED / COMPLIANCE SUPPORT</p>
              <p>
                Dates, locations, target species, control results, photos and
                monitoring could help support land-management evidence and
                periodic reporting.
              </p>
              <strong>
                Records do not guarantee regulatory compliance. Kill counts
                alone do not establish compliance.
              </strong>
              <p>Confirm requirements with the relevant council or adviser.</p>
            </div>
          </div>
          <ReportPreview />
        </section>
        <section id="about" className="about-section">
          <div className="shell about-layout">
            <div className="about-photo">
              <img
                src="/images/snow-ranges.webp"
                alt="New Zealand snow ranges above native bush from existing business photography"
                width={900}
                height={1000}
                loading="lazy"
              />
              <span className="photo-stamp">THE LAND COMES FIRST.</span>
            </div>
            <div className="about-copy">
              <img
                className="about-logo"
                src="/images/mainland-logo.png"
                alt="Existing Mainland Pest Control logo"
                width={160}
                height={100}
              />
              <p className="eyebrow">05 / ABOUT MAINLAND</p>
              <h2>
                Practical people.
                <br />
                <em>Purposeful work.</em>
              </h2>
              <p className="lead">
                Mainland Pest Control is a specialist New Zealand mammalian
                pest-control company with a practical fieldwork focus.
              </p>
              <p>
                The approach is straightforward: understand the property, plan
                responsibly and carry out professional work that helps protect
                managed environments.
              </p>
              <p>
                Mainland Pest Control Limited is a separate legal company
                working alongside R&M Security & Investigations. Each business
                has its own role, with a shared interest in protecting people,
                property and land.
              </p>
              <a
                href="https://rmsecurity.co.nz"
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Meet R&M Security & Investigations <ArrowUpRight size={17} />
              </a>
              <p className="small muted about-caveat">
                Capabilities confirmed by owner Rob Crawford. Company
                relationship supplied for this concept; service areas and legal
                registration details still require confirmation. Each job’s
                scope is agreed after site assessment. No client endorsements or
                accreditations are implied.
              </p>
            </div>
          </div>
        </section>
        <section id="contact" className="section shell contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">06 / START A CONVERSATION</p>
            <h2>
              What’s happening
              <br />
              <em>on your land?</em>
            </h2>
            <p>
              You don’t need to know the right method. Start with the property,
              the pest activity and what you want to protect.
            </p>
            <p>
              Try the demonstration form to see how an assessment enquiry could
              work.
            </p>
            <ContactLinks />
            <div className="contact-disclaimer">
              <span className="status-dot" />
              <p>
                <strong>This is a preview, not a live enquiry service.</strong>{" "}
                The form does not send or store information. Phone and email
                links above are real contact details from the existing Mainland
                website and will open your calling or email app.
              </p>
            </div>
            <div className="next-steps">
              <p className="eyebrow">A SIMPLE PATH FORWARD</p>
              <p>01 &nbsp; Talk about the property</p>
              <p>02 &nbsp; Assess the pest activity</p>
              <p>03 &nbsp; Agree the next steps</p>
            </div>
          </div>
          <EnquiryForm />
        </section>
        <section className="closing-strip">
          <div className="shell">
            <Trees size={30} strokeWidth={1.3} />
            <h2>
              Better management starts
              <br />
              with understanding the land.
            </h2>
            <a href="#contact" className="button copper">
              Let’s start there <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="shell">
          <div className="footer-top">
            <a className="brand" href="#home">
              <span className="brand-title">
                MAINLAND<span className="brand-dot">.</span>
              </span>
              <span className="brand-sub">PEST CONTROL</span>
            </a>
            <p>
              Protecting the land.
              <br />
              Managing the impact.
            </p>
            <a href="#home" className="text-link light-link">
              Back to top ↑
            </a>
          </div>
          <div className="footer-nav">
            {[
              ["Home", "#home"],
              ["Our Services", "#services"],
              ["Pest Species", "#species"],
              ["Managed Hunting", "#hunting"],
              ["Programmes & Reporting", "#programmes"],
              ["About", "#about"],
              ["Contact", "#contact"],
            ].map(([title, href]) => (
              <a key={href} href={href}>
                {title}
              </a>
            ))}
          </div>
          <FooterDetails />
          <p className="footer-concept">
            OWNER DISCUSSION CONCEPT · Existing website:{" "}
            <a href="https://mpcnz.com" target="_blank" rel="noreferrer">
              mpcnz.com
            </a>{" "}
            · mainlandpestcontrol.co.nz is a proposed, unconfirmed domain—not
            connected to this preview.
          </p>
        </div>
      </footer>
    </>
  );
}
