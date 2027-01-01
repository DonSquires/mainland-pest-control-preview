import Link from "next/link";
import { ServiceDirectory, CoverageNote } from "@/components/service-directory";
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
  EnquiryLink,
  ServiceCards,
  MethodCards,
  SpeciesGallery,
  HunterButton,
  ReportPreview,
  EnquiryForm,
  FooterDetails,
  ContactLinks,
} from "@/components/interactive";
export default function Home() {
  return (
    <>
      <Header />
      <main id="home" tabIndex={-1}>
        <section className="hero">
          <img
            className="hero-image"
            src="/images/field-survey-hero.webp"
            alt="Person surveying rugged hills and distant farmland with binoculars"
            width={1905}
            height={789}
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
              <a href="tel:+64275306230" className="text-link light-link">
                Call 027 530 6230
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
          <div className="home-service-pathways">
            <div className="section-intro">
              <div>
                <p className="eyebrow">FIND YOUR NEXT STEP</p>
                <h2>
                  Initial control.
                  <br />
                  <em>Long-term thinking.</em>
                </h2>
              </div>
              <p className="intro-copy">
                Explore our services, from targeted trapping and ground work to
                helicopter support, managed-hunting enquiries and ongoing
                programmes.
              </p>
            </div>
            <ServiceDirectory
              slugs={[
                "trapping-and-monitoring",
                "ground-shooting",
                "helicopter-supported-operations",
                "managed-hunting-and-permits",
                "ongoing-pest-management",
                "conservation-pest-control",
              ]}
            />
            <Link href="/services" className="text-link all-services-link">
              Explore all pest-control services <ArrowUpRight size={18} />
            </Link>
            <CoverageNote />
          </div>
        </section>
        <section
          className="section shell wildlife-feature"
          aria-labelledby="specialist-environments-heading"
        >
          <figure>
            <img
              src="/images/kea-alpine-landscape.webp"
              alt="Kea on a rock above a steep alpine valley with a bridge in the background"
              width={1430}
              height={763}
              loading="lazy"
            />
            <figcaption>New Zealand native wildlife | Kea</figcaption>
          </figure>
          <div>
            <p className="eyebrow">SPECIALIST PEST OPERATIONS</p>
            <h2 id="specialist-environments-heading">
              FROM VALLEYS TO MOUNTAINS.
            </h2>
            <p className="lead">
              Specialist pest management for challenging environments.
            </p>
            <p>
              Hard-to-reach pest activity calls for careful access planning and
              a method suited to the terrain.
            </p>
            <p>
              We assess the location, target species and operational
              requirements before agreeing the scope.
            </p>
            <p>
              Ground-based and helicopter-supported options are available where
              suitable; explore the methods below or discuss your site with us.
            </p>
            <p className="small muted">
              Kea are native wildlife, not a target species. Environmental
              photograph only.
            </p>
            <EnquiryLink
              selection="Specialist Pest Operations"
              className="button green"
            >
              Discuss specialist pest control <ArrowUpRight size={18} />
            </EnquiryLink>
          </div>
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
        <section className="section shell" aria-labelledby="helicopter-heading">
          <div className="wildlife-feature helicopter-feature">
            <figure>
              <img
                src="/images/helicopter-supported-flight.webp"
                alt="Helicopter in flight above rugged terrain with a suspended load; identifying markings obscured"
                width={962}
                height={345}
                loading="lazy"
              />
              <figcaption>
                Helicopter support in rugged terrain | Identifying markings
                obscured
              </figcaption>
            </figure>
            <div>
              <p className="eyebrow">SPECIALIST PEST OPERATIONS</p>
              <h2 id="helicopter-heading">HELICOPTER-SUPPORTED OPERATIONS</h2>
              <p className="lead">
                Specialist capabilities for challenging environments.
              </p>
              <p>
                Mainland Pest Control undertakes helicopter-supported operations
                where terrain, access or operational requirements call for
                specialist aerial support.
              </p>
              <p>
                Working within agreed operational and safety requirements,
                helicopter support can form part of a targeted pest-management
                programme.
              </p>
              <p className="small muted">
                Helicopter support and poisoning are separate capabilities;
                aerial poisoning is not advertised. Photographs are
                illustrative, not a claim of aircraft ownership.
              </p>
              <EnquiryLink
                selection="Helicopter Operations"
                className="button green"
              >
                Discuss helicopter support <ArrowUpRight size={18} />
              </EnquiryLink>
            </div>
          </div>
          <div className="field-gallery helicopter-gallery">
            <figure>
              <img
                src="/images/helicopters-remote-support.webp"
                alt="Helicopters on the ground beneath transmission towers and misty hills; identifying markings obscured"
                width={1851}
                height={793}
                loading="lazy"
              />
              <figcaption>
                Remote support and operational planning
                <span>
                  Supporting photograph · Identifying markings obscured
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
        <section
          className="section shell ground-operations"
          aria-labelledby="ground-operations-heading"
        >
          <div className="wildlife-feature">
            <figure>
              <img
                src="/images/woodland-ground-operations.webp"
                alt="Person with a scoped rifle in woodland during authorised Mainland field activity"
                width={1600}
                height={690}
                loading="lazy"
              />
              <figcaption>
                Authorised field activity | Woodland ground operations
              </figcaption>
            </figure>
            <div>
              <p className="eyebrow">GROUND SHOOTING</p>
              <h2 id="ground-operations-heading">TARGETED GROUND OPERATIONS</h2>
              <p className="lead">
                Practical pest control in challenging environments.
              </p>
              <p>
                Mainland Pest Control provides targeted ground-based shooting
                operations for mammalian pest management.
              </p>
              <p>
                Our approach considers the target species, terrain, landowner
                requirements and operational safety arrangements.
              </p>
              <p>
                Daytime and nighttime capabilities allow control programmes to
                be planned around the conditions and objectives of each site.
              </p>
              <EnquiryLink selection="Ground Shooting" className="button green">
                Discuss ground operations <ArrowUpRight size={18} />
              </EnquiryLink>
            </div>
          </div>
          <div className="wildlife-feature ground-support">
            <figure>
              <img
                src="/images/rural-ground-operations.webp"
                alt="Close view of a scoped rifle and operator facing an open grassy area with surrounding vegetation"
                width={1382}
                height={606}
                loading="lazy"
              />
              <figcaption>
                Supporting field photograph | Ground-based capability
              </figcaption>
            </figure>
            <div>
              <h3>PROFESSIONAL GROUND-BASED PEST CONTROL</h3>
              <p>
                Ground work is scoped around the property and target species.
              </p>
              <p>
                Suitable equipment and operating windows are agreed before work
                begins.
              </p>
              <p className="small muted">
                Field photographs are illustrative, not verified control
                results.
              </p>
            </div>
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
              <figure className="reused-field-video">
                <video
                  controls
                  muted
                  playsInline
                  preload="none"
                  poster="/media/pest-control/thermal-night-control-poster.jpg"
                  width={960}
                  height={720}
                  aria-label="Recorded thermal night-control footage"
                >
                  <source
                    src="/media/pest-control/thermal-night-control.mp4"
                    type="video/mp4"
                  />
                  <a href="/media/pest-control/thermal-night-control.mp4">
                    Download thermal recording
                  </a>
                </video>
                <figcaption>
                  Recorded thermal observation · 20 seconds, silent. Reused from
                  existing R&M pest-control material, not a live feed or new
                  Mainland control result.
                </figcaption>
              </figure>
              <EnquiryLink
                className="text-link light-link"
                selection="Thermal Imaging"
              >
                Discuss thermal & night operations <ArrowUpRight size={18} />
              </EnquiryLink>
            </div>
          </div>
        </section>
        <section
          className="field-section shell"
          aria-labelledby="field-heading"
        >
          <div className="section-intro">
            <div>
              <p className="eyebrow">TRAPPING & MONITORING</p>
              <h2 id="field-heading">
                TARGETED TRAPPING
                <br />
                <em>& MONITORING</em>
              </h2>
            </div>
            <div className="intro-copy">
              <p>
                Mainland Pest Control provides trapping and monitoring services
                suited to the target species, property and operational
                requirements.
              </p>
              <p>
                From forestry plantations to rural properties, trapping can form
                part of a planned pest-management programme supported by regular
                inspections and documented results.
              </p>
            </div>
          </div>
          <figure className="curated-trap-photo">
            <img
              src="/images/trapping-monitoring-primary.webp"
              alt="Cage trap and monitoring equipment overlooking forestry, farmland and surrounding hills"
              width={1802}
              height={1536}
              loading="lazy"
            />
            <figcaption>
              Trapping equipment in a forestry environment · Not evidence of
              control results
            </figcaption>
          </figure>
          <div className="section-intro">
            <div>
              <p className="eyebrow">PEST MONITORING & ASSESSMENT</p>
              <h3>KNOW WHAT’S OUT THERE.</h3>
            </div>
            <div className="intro-copy">
              <p>
                Understanding pest activity helps landowners make informed
                decisions about control programmes.
              </p>
              <p>
                Monitoring cameras, field observations and recorded activity can
                help identify target species, assess pest presence and inform
                ongoing management.
              </p>
            </div>
          </div>
          <div className="field-gallery monitoring-gallery">
            <figure>
              <img
                src="/images/goat-camera-recording.webp"
                alt="Goats recorded by a monitoring camera, cropped from a photograph of a screen"
                width={1638}
                height={645}
                loading="lazy"
              />
              <figcaption>
                Recorded goat activity
                <span>
                  Camera recording · Screen photograph, not a live feed or
                  thermal image
                </span>
              </figcaption>
            </figure>
            <figure>
              <img
                src="/images/night-trap-camera.webp"
                alt="Night camera recording of a pig near a cage trap and vegetation"
                width={1822}
                height={788}
                loading="lazy"
              />
              <figcaption>
                Night camera observation
                <span>
                  Recorded camera image · Not thermal imaging or a live feed
                </span>
              </figcaption>
            </figure>
          </div>
          <p className="scope-note">
            Illustrative recorded activity, not verified population estimates,
            control results or evidence attached to the sample report.
            Timestamps and screen details have been cropped out.
          </p>
          <details className="compliance-note">
            <summary>Trap networks, camera alerts and follow-up</summary>
            <p>
              Trap and bait-station programmes can include planned inspections,
              resets and rebaiting, with each visit recorded. Camera-trigger
              alerts can prompt a site review or inspection; response
              arrangements depend on the equipment, connectivity and agreed
              programme, not a guaranteed instant response.
            </p>
            <p>
              Wallaby activity can also be assessed using cameras and field
              observation, with targeted ground control considered where
              suitable. Availability, permissions and programme scope are agreed
              for each property.
            </p>
          </details>
          <figure className="reused-field-video monitoring-video">
            <video
              controls
              muted
              playsInline
              preload="none"
              poster="/media/pest-control/monitored-trap-alarm-poster.jpg"
              width={1280}
              height={720}
              aria-label="Recorded trap-camera activity"
            >
              <source
                src="/media/pest-control/monitored-trap-alarm.mp4"
                type="video/mp4"
              />
              <a href="/media/pest-control/monitored-trap-alarm.mp4">
                Download trap-camera recording
              </a>
            </video>
            <figcaption>
              Recorded trap-camera activity · Approximately 20 seconds, silent.
              Existing R&M pest-control recording illustrating camera
              monitoring, not thermal imaging, a live alert or evidence attached
              to the sample report.
            </figcaption>
          </figure>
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
                bookings and hunter kill returns. Contact Mainland to discuss
                the appropriate access and booking pathway.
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
              Mainland can document work undertaken, operational dates, target
              species, recorded control results, relevant supporting evidence
              and recommended follow-up. Where appropriate, these records can
              support ongoing pest-management programmes and land-management
              reviews.
            </p>
            <ul className="check-list reporting-records">
              <li>
                <Check size={17} />
                Operational activity: site visits, agreed work areas, dates and
                target species.
              </li>
              <li>
                <Check size={17} />
                Trap and bait-station inspections: checks, resets, rebaits and
                observations.
              </li>
              <li>
                <Check size={17} />
                Recorded control results, with photographic or monitoring
                references where available and authorised for the client.
              </li>
              <li>
                <Check size={17} />A practical client summary, recommended
                follow-up and clear distinction between observations and
                verified outcomes.
              </li>
            </ul>
            <p className="small muted">
              Sample Report · fictional demonstration records only. Professional
              control records and unverified hunter-submitted returns are kept
              separate.
            </p>
            <p className="small muted">
              Kill counts alone do not establish population reduction or
              regulatory compliance. Outcomes need to be assessed against the
              property’s objectives and relevant monitoring information.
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
                adviser. No actual evidence is attached to the sample report.
                Sample records are illustrative, not a live client portal.
              </p>
            </details>
          </div>
          <div className="reporting-examples">
            <figure className="demonstration-map">
              <svg
                viewBox="0 0 600 310"
                role="img"
                aria-labelledby="demo-map-title demo-map-description"
              >
                <title id="demo-map-title">
                  Fictional pest-management planning diagram
                </title>
                <desc id="demo-map-description">
                  Invented zones A, B and C, a sample access path and
                  observation points. No real property boundaries, routes,
                  coordinates or client information.
                </desc>
                <rect width="600" height="310" fill="#edf0e7" />
                <path
                  d="M35 45 L265 30 L285 160 L60 190 Z"
                  fill="#c3d1b8"
                  stroke="#52684a"
                  strokeWidth="2"
                />
                <path
                  d="M285 35 L555 60 L530 175 L310 155 Z"
                  fill="#dce2cd"
                  stroke="#52684a"
                  strokeWidth="2"
                />
                <path
                  d="M70 210 L300 180 L535 205 L500 275 L90 280 Z"
                  fill="#b3c7a9"
                  stroke="#52684a"
                  strokeWidth="2"
                />
                <path
                  d="M30 275 Q200 110 565 220"
                  fill="none"
                  stroke="#976a45"
                  strokeWidth="5"
                  strokeDasharray="10 8"
                />
                <g fill="#213d2d" fontSize="20" fontFamily="sans-serif">
                  <text x="120" y="95">
                    Zone A
                  </text>
                  <text x="380" y="110">
                    Zone B
                  </text>
                  <text x="270" y="255">
                    Zone C
                  </text>
                </g>
                <g fill="#976a45" stroke="white" strokeWidth="3">
                  <circle cx="150" cy="185" r="8" />
                  <circle cx="350" cy="178" r="8" />
                  <circle cx="480" cy="200" r="8" />
                </g>
                <text
                  x="20"
                  y="300"
                  fill="#415a39"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  FICTIONAL DEMONSTRATION · NOT FOR NAVIGATION
                </text>
              </svg>
              <figcaption>
                Sample planning diagram · Entirely fictional, not a client
                property
              </figcaption>
              <p className="small muted">
                Illustrates agreed work zones, access planning and observation
                points only. No real boundaries, gates, access routes or client
                records are published.
              </p>
            </figure>
            <ReportPreview />
          </div>
        </section>
        <section id="about" className="about-section">
          <div className="shell about-layout">
            <div className="about-photo">
              <img
                src="/images/coastal-outlook.webp"
                alt="Sunlit coastal water with distant hills, ships and a tree-lined foreground"
                width={1800}
                height={761}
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
                Each job’s scope is agreed after site assessment, with methods
                suited to the property, target species and landowner’s
                objectives.
              </p>
            </div>
          </div>
          <div className="shell team-profiles" aria-labelledby="team-heading">
            <p className="eyebrow">THE PEOPLE BEHIND THE FIELDWORK</p>
            <h3 id="team-heading">
              Practical people. A shared fieldwork focus.
            </h3>
            <div className="team-profile-grid">
              <article>
                <h4>Rob Crawford</h4>
                <p className="eyebrow">OWNER · PEST CONTROL</p>
                <p>
                  Rob leads Mainland with the practical field experience,
                  specialist equipment and passion for hunting and the outdoors
                  described above. Property-specific planning and hands-on
                  mammalian pest management remain the focus.
                </p>
              </article>
              <article>
                <h4>Pete</h4>
                <p className="eyebrow">PRINCIPAL PEST-CONTROL TEAM MEMBER</p>
                <p>
                  Pete works alongside Rob in Mainland’s pest-control team. His
                  detailed professional biography is pending verified source
                  material and approval.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section
          className="section shell land-connection"
          aria-labelledby="land-connection-heading"
        >
          <figure>
            <img
              src="/images/alpine-valley-panorama.webp"
              alt="Wide alpine valley with a glacier, waterfalls and native vegetation beneath low cloud"
              width={1600}
              height={677}
              loading="lazy"
            />
            <figcaption>
              New Zealand’s wild places | Landscape photograph, not a Mainland
              project site
            </figcaption>
          </figure>
          <h2 id="land-connection-heading">
            A PASSION FOR NEW ZEALAND’S WILD PLACES
          </h2>
          <p>
            Mainland Pest Control grew from a genuine connection to the outdoors
            and an appreciation for New Zealand’s landscapes.
          </p>
          <p>
            From forests and farmland to remote valleys and alpine environments,
            we understand the importance of responsible land management and
            protecting the places that make New Zealand unique.
          </p>
        </section>
        <section
          className="section shell safety-section"
          aria-labelledby="safety-heading"
        >
          <div className="section-intro">
            <div>
              <p className="eyebrow">PROFESSIONAL STANDARDS</p>
              <h2 id="safety-heading">RESPONSIBLE PEST MANAGEMENT</h2>
              <p className="lead">
                Practical Experience. Professional Standards.
              </p>
            </div>
            <div className="intro-copy">
              <p>
                Mainland Pest Control combines practical field experience with
                structured operational planning and responsible pest-management
                practices.
              </p>
              <p>
                Our operations are planned around the target species, location,
                environmental conditions, landowner requirements and applicable
                regulations.
              </p>
            </div>
          </div>
          <div className="wildlife-feature biodiversity-feature">
            <figure>
              <img
                src="/images/weka-native-bush.webp"
                alt="Weka standing among sunlit moss-covered rocks and native bush"
                width={1910}
                height={805}
                loading="lazy"
              />
              <figcaption>New Zealand native wildlife | Weka</figcaption>
            </figure>
            <div>
              <h3>Protecting What Makes New Zealand Unique</h3>
              <p>
                New Zealand’s native wildlife and natural environments face
                ongoing pressure from introduced mammalian pests.
              </p>
              <p>
                Mainland Pest Control supports landowners and land managers
                through targeted pest-management operations that consider
                biodiversity, animal welfare and environmental protection.
              </p>
              <p>
                From native bush and conservation areas to forestry, farmland
                and public reserves, our approach is tailored to the environment
                and the species being managed.
              </p>
              <p className="small muted">
                Weka are not a target species. Wildlife imagery is illustrative,
                not project-outcome evidence.
              </p>
            </div>
          </div>
          <div className="safety-copy">
            <p>Our approach considers:</p>
            <ul className="check-list">
              {[
                "Animal welfare and humane control methods",
                "Public and worker safety",
                "Protection of non-target animals",
                "Environmental impacts",
                "Landowner permissions and access restrictions",
                "Appropriate equipment and competent operators",
                "Documented activities and operational outcomes",
              ].map((item) => (
                <li key={item}>
                  <Check size={17} />
                  {item}
                </li>
              ))}
            </ul>
            <p>
              Effective pest management requires understanding the environment,
              selecting suitable methods and maintaining accountability for the
              work undertaken.
            </p>
            <details className="compliance-note">
              <summary>Reference guidance</summary>
              <p className="small muted">
                Reference guidance covers animal welfare and humane control,
                non-target protection, permissions, environmental effects and
                risk management:{" "}
                <a
                  href="https://www.mpi.govt.nz/animals/animal-welfare/animal-welfare-and-pest-management/traps-and-devices-used-to-manage-pests/restricted-traps-and-devices"
                  target="_blank"
                  rel="noreferrer"
                >
                  Ministry for Primary Industries (MPI)
                </a>
                ,{" "}
                <a
                  href="https://www.doc.govt.nz/get-involved/apply-for-permits/business-or-activity/animal-pest-control-operations/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Department of Conservation (DOC)
                </a>
                ,{" "}
                <a
                  href="https://www.worksafe.govt.nz/dmsdocument/2626-hazardous-substance-risk-management-quick-guide/"
                  target="_blank"
                  rel="noreferrer"
                >
                  WorkSafe New Zealand
                </a>{" "}
                and{" "}
                <a
                  href="https://www.bionet.nz/assets/Uploads/Publications/P1-Humane-Trapping.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  Bionet vertebrate pest-control guidance
                </a>
                . These are reference organisations only, not claims of
                membership, accreditation, endorsement or DOC/MPI certification.
              </p>
            </details>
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
              Send an enquiry using the form, or call or email Mainland to
              discuss your property, the requirements and appropriate next steps.
            </p>
            <ContactLinks />
            <div className="contact-disclaimer">
              <span className="status-dot" />
              <p>
                <strong>Enquire online, or contact us by phone or email.</strong>{" "}
                The form sends your enquiry to Mainland Pest Control. Hunting
                bookings, permit issuing and payments are not available on this
                website.
              </p>
            </div>
            <div className="next-steps">
              <p className="eyebrow">A SIMPLE PATH FORWARD</p>
              <p>01 &nbsp; Discuss your property and pest problem</p>
              <p>02 &nbsp; Assess the requirements</p>
              <p>03 &nbsp; Agree appropriate work and next steps</p>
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
              ["Our Services", "/services"],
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
          <section
            id="website-information"
            aria-labelledby="website-information-heading"
          >
            <h3 id="website-information-heading" className="eyebrow">
              Website Information
            </h3>
            <FooterDetails />
            <p className="footer-concept">
              Online enquiries, phone or email · Sample reports are illustrative.
              Existing website:{" "}
              <a href="https://mpcnz.com" target="_blank" rel="noreferrer">
                mpcnz.com
              </a>
            </p>
          </section>
        </div>
      </footer>
    </>
  );
}
