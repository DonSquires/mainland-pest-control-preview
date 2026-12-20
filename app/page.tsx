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
  MethodCards,
  SpeciesGallery,
  HunterButton,
  ReportPreview,
  EnquiryForm,
  FooterDetails,
  ContactLinks,
} from "@/components/interactive";
import { forestImage } from "@/lib/content";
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
              Specialist Mammalian Pest Control Across New Zealand
            </p>
            <p className="hero-specialism">
              Practical, targeted solutions for forestry, farms, urban
              properties, parks and public reserves.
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
                Pest Control for
                <br />
                <em>Every Environment</em>
              </h2>
            </div>
            <div className="intro-copy">
              <p>
                From forestry plantations and working farms to urban properties,
                parks and public reserves, Mainland Pest Control delivers
                practical, targeted pest-management solutions.
              </p>
              <p>
                From remote forestry blocks to residential properties, we
                provide targeted services suited to the location and the
                problem.
              </p>
              <p className="small muted">
                Every property is different. We assess the environment, identify
                the target species and select the most appropriate control
                methods.
              </p>
            </div>
          </div>
          <p className="eyebrow">WHERE WE WORK</p>
          <ServiceCards />
          <p className="scope-note">
            <Check size={16} /> Specialist mammalian pest management, not
            general insect extermination.
          </p>
        </section>
        <section
          className="section equipment-section"
          id="methods"
          aria-labelledby="methods-heading"
        >
          <div className="shell">
            <div className="section-intro">
              <div>
                <p className="eyebrow">HOW WE OPERATE</p>
                <h2 id="methods-heading">
                  The Right Tools
                  <br />
                  <em>for the Job</em>
                </h2>
              </div>
              <div className="intro-copy">
                <p>No two pest-control operations are the same.</p>
                <p>
                  With experience in ground and helicopter-supported operations,
                  professional hunting dogs, trapping, shooting, thermal imaging
                  and pest-control programmes, we have the tools and knowledge
                  to approach challenging jobs.
                </p>
                <p>
                  Mainland combines practical field experience with specialist
                  equipment and control methods suited to the species, terrain
                  and operational requirements.
                </p>
              </div>
            </div>
            <MethodCards />
            <p className="scope-note">
              Each operation is assessed individually; these methods are not
              automatically used together. Helicopter support and poisoning are
              distinct capabilities. Aerial poisoning is not advertised without
              separate confirmation.
            </p>
          </div>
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
              <p className="eyebrow">IN THE FIELD</p>
              <h2 id="field-heading">
                Recognise the signs.
                <br />
                <em>Understand the impact.</em>
              </h2>
            </div>
            <p className="intro-copy">
              Field photographs supplied for Mainland show the kind of ground
              disturbance, animal tracks and tree damage that can inform a site
              assessment. These are not before-and-after results or
              sample-report evidence.
            </p>
          </div>
          <div className="field-gallery">
            {[
              [
                "pig-damage",
                "Ground disturbance",
                "Ground disturbance attributed to pigs in the supplied field photograph",
              ],
              [
                "pig-tunnel",
                "Tracks through vegetation",
                "Animal track through dense vegetation in the supplied field photograph",
              ],
              [
                "deer-damage",
                "Damage to young trees",
                "Damage to a young plantation tree attributed to deer in the supplied field photograph",
              ],
            ].map(([file, title, alt]) => (
              <figure key={file}>
                <img
                  src={`/images/${file}.webp`}
                  alt={alt}
                  width={564}
                  height={423}
                  loading="lazy"
                />
                <figcaption>
                  {title}
                  <span>Supplied Mainland field photograph</span>
                </figcaption>
              </figure>
            ))}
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
        <section className="section shell" aria-labelledby="planning-heading">
          <div className="section-intro">
            <div>
              <p className="eyebrow">OUR APPROACH</p>
              <h2 id="planning-heading">
                Planned Operations.
                <br />
                <em>Documented Work.</em>
              </h2>
            </div>
            <p className="intro-copy">
              Practical planning with landowners and land managers, from the
              first assessment through to follow-up.
            </p>
          </div>
          <ol className="operation-steps">
            {[
              [
                "Assess",
                "Understand the property, pest species, access and operational requirements.",
              ],
              [
                "Plan",
                "Agree the appropriate control methods, operating conditions and safety arrangements.",
              ],
              ["Operate", "Carry out targeted pest-management activities."],
              ["Record", "Document the work undertaken and relevant results."],
              [
                "Review",
                "Identify whether further monitoring or control is required.",
              ],
            ].map(([title, body], i) => (
              <li key={title}>
                <span className="eyebrow">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </section>
        <section id="programmes" className="section shell reporting-layout">
          <div className="reporting-copy">
            <p className="eyebrow">04 / PROGRAMMES & REPORTING</p>
            <h2>
              Know What’s Been Done
              <br />
              <em>on Your Property</em>
            </h2>
            <p>
              Pest management doesn’t finish when the fieldwork is completed.
            </p>
            <p>
              Mainland can provide operational records to help landowners
              understand what work has been undertaken, which species were
              targeted and whether further action may be required.
            </p>
            <p>
              Where appropriate, this information can support ongoing
              pest-management programmes, land-management reviews and evidence
              requirements.
            </p>
            <p className="small muted">
              Sample Report · fictional demonstration records only. Professional
              control records and unverified hunter-submitted returns are kept
              separate.
            </p>
            <details className="compliance-note">
              <summary>About sample records and proposed services</summary>
              <p>
                Operational reporting records the work. Compliance-support
                services remain proposed. Records do not guarantee regulatory
                compliance; kill counts alone do not establish compliance.
              </p>
              <p>
                Confirm evidence requirements with the relevant council or
                adviser. Proposed RAMS/FCM integrations are not connected to
                this preview. No actual evidence is attached to the sample
                report.
              </p>
            </details>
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
                Built Around Experience.
                <br />
                <em>Driven by the Outdoors.</em>
              </h2>
              <p className="lead">
                Mainland Pest Control was established from a genuine passion for
                hunting, the outdoors and practical pest management.
              </p>
              <p>
                Led by Rob Crawford, Mainland brings field experience,
                specialist equipment and a hands-on approach to managing
                mammalian pests across a range of environments.
              </p>
              <p>
                Whether working in forestry, on farmland, around public
                recreation areas or in challenging terrain, our focus is on
                understanding the job and getting the work done properly.
              </p>
              <p>
                We work with landowners and land managers to develop practical
                solutions suited to their property, the target species and the
                outcomes they’re looking to achieve.
              </p>
              <p>
                Mainland Pest Control Limited also works alongside R&M Security
                & Investigations, allowing the businesses to draw on
                complementary operational experience and supporting systems.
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
                relationship and nationwide coverage supplied for this preview.
                Each job’s scope is agreed after site assessment. No client
                endorsements or accreditations are implied.
              </p>
            </div>
          </div>
        </section>
        <section
          className="section shell safety-section"
          aria-labelledby="safety-heading"
        >
          <div className="section-intro">
            <div>
              <p className="eyebrow">HEALTH & SAFETY</p>
              <h2 id="safety-heading">
                Safety Is Part
                <br />
                <em>of Every Operation</em>
              </h2>
            </div>
            <div className="intro-copy">
              <p>
                Pest-control work can involve challenging terrain, specialist
                equipment, firearms and environments shared with workers,
                landowners and members of the public.
              </p>
              <p>
                Mainland approaches each operation with consideration for the
                people, property and environment involved.
              </p>
            </div>
          </div>
          <div className="safety-copy">
            <p>
              Mainland’s health and safety documentation addresses operational
              planning, hazard identification, contractor management, emergency
              preparedness and safe working practices.
            </p>
            <p>
              We work with landowners and site managers to establish appropriate
              operating conditions, access arrangements and safety requirements
              before work begins.
            </p>
            <p className="small muted">
              Preview review note: the supplied manual is marked draft, and
              policy/SOP approval details are incomplete. Current approval
              status must be confirmed by Rob before public launch. No
              certification or independent audit is claimed.
            </p>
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
              Forests to Farmland.
              <br />
              Practical Pest Management.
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
          <p className="legal-identity">
            Mainland Pest Control Limited
            <br />
            Company No. 9400662 · NZBN 9429053402479
          </p>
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
