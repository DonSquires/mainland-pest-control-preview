"use client";
import {
  useRef,
  useState,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Trees,
  MapPinned,
  Fence,
  ScanLine,
  Helicopter,
  Dog,
  Crosshair,
  Leaf,
  FileText,
  Check,
  CheckCircle2,
  Mail,
  Phone,
  Download,
  ChevronRight,
} from "lucide-react";
import { services, methods, species, speciesImage } from "@/lib/content";
const navigation = [
  ["Home", "#home"],
  ["Our Services", "#services"],
  ["Pest Species", "#species"],
  ["Managed Hunting", "#hunting"],
  ["Programmes & Reporting", "#programmes"],
  ["About", "#about"],
  ["Contact", "#contact"],
];
let enquirySelection = "";
function setEnquirySelection(value: string) {
  enquirySelection = value;
  window.dispatchEvent(new Event("mainland-enquiry"));
}
function subscribeEnquiry(listener: () => void) {
  window.addEventListener("mainland-enquiry", listener);
  return () => window.removeEventListener("mainland-enquiry", listener);
}
const getEnquirySelection = () => enquirySelection;
const getServerEnquirySelection = () => "";
export function EnquiryLink({
  selection,
  children,
  className,
}: {
  selection: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href="#contact"
      className={className}
      onClick={(e) => {
        setEnquirySelection(selection);
        e.currentTarget.closest("dialog")?.close();
      }}
    >
      {children}
    </a>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="site-header">
        <a
          className="quick-call"
          href="tel:+64275306230"
          aria-label="Call Mainland on 027 530 6230"
        >
          <Phone size={17} />
          027 530 6230
        </a>
        <div className="nav-shell">
          <a
            className="brand"
            href="#home"
            aria-label="Mainland Pest Control home"
          >
            <img
              className="existing-logo"
              src="/images/mainland-logo.png"
              alt="Mainland Pest Control"
              width={150}
              height={68}
            />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.slice(1, 6).map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <a className="nav-contact" href="#contact">
            Send an enquiry <ArrowUpRight size={16} />
          </a>
          <button
            className="mobile-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
export function Modal({
  trigger,
  title,
  children,
  className = "",
}: {
  trigger: ReactNode;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className={className} onClick={() => dialog.current?.showModal()}>
        {trigger}
      </button>
      <dialog
        ref={dialog}
        className="detail-dialog"
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button
          className="dialog-close"
          aria-label="Close details"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <p className="eyebrow">MAINLAND PEST CONTROL</p>
        <h2>{title}</h2>
        {children}
        <button
          className="button green mt-6"
          onClick={() => dialog.current?.close()}
        >
          Back to page <ArrowRight size={16} />
        </button>
      </dialog>
    </>
  );
}
const icons = {
  trees: Trees,
  map: MapPinned,
  fence: Fence,
  scan: ScanLine,
  helicopter: Helicopter,
  dog: Dog,
  target: Crosshair,
  leaf: Leaf,
  report: FileText,
};
export function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((s, i) => (
        <article key={s.title} className="service-card">
          <img
            className="service-photo"
            src={s.image}
            alt={s.imageAlt}
            width={600}
            height={360}
            loading="lazy"
          />
          <div className="service-card-copy">
            <p className="eyebrow">0{i + 1} / MAMMALIAN PEST CONTROL</p>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <Modal
              title={s.title}
              className="service-details text-link"
              trigger={
                <>
                  Service details <ArrowUpRight size={16} />
                </>
              }
            >
              <p className="dialog-lead">{s.short}</p>
              <p>{s.detail}</p>
              <ul className="check-list">
                {s.items.map((t) => (
                  <li key={t}>
                    <Check size={17} />
                    {t}
                  </li>
                ))}
              </ul>
              <EnquiryLink className="text-link" selection={s.title}>
                Enquire about {s.title} <ArrowRight size={16} />
              </EnquiryLink>
            </Modal>
            <EnquiryLink
              className="button green service-enquiry"
              selection={s.title}
            >
              Enquire now <ArrowUpRight size={16} />
            </EnquiryLink>
          </div>
        </article>
      ))}
    </div>
  );
}
export function MethodCards() {
  return (
    <div className="method-grid">
      {methods.map((method) => {
        const Icon = icons[method.icon as keyof typeof icons];
        return (
          <article className="method-card" key={method.title}>
            {method.image ? (
              <img
                src={method.image}
                className={
                  "preservePhoto" in method ? "method-photo-natural" : undefined
                }
                alt={
                  "imageAlt" in method
                    ? method.imageAlt
                    : method.title === "Trapping"
                      ? "Existing pig-trapping equipment photograph"
                      : "Existing thermal imaging still, not a live feed"
                }
                width={"photoWidth" in method ? method.photoWidth : 600}
                height={"photoHeight" in method ? method.photoHeight : 360}
                loading="lazy"
              />
            ) : (
              <div className="method-icon">
                <Icon size={52} strokeWidth={1.2} />
              </div>
            )}
            <div>
              <h3>{method.title}</h3>
              <p>{method.text}</p>
              <EnquiryLink
                className="text-link method-enquiry"
                selection={method.title}
              >
                Discuss this method <ArrowRight size={16} />
              </EnquiryLink>
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function SpeciesGallery() {
  return (
    <>
      <div className="species-grid">
        {species.map((s, i) => (
          <Modal
            key={s.name}
            title={s.name}
            className={
              "preservePhoto" in s
                ? "species-card species-photo-natural"
                : "species-card"
            }
            trigger={
              <>
                <div className="species-photo">
                  <img
                    src={s.image ?? speciesImage(s.file)}
                    alt={"imageAlt" in s ? s.imageAlt : s.name}
                    width={480}
                    height={550}
                    loading="lazy"
                  />
                  <span className="species-number">0{i + 1}</span>
                </div>
                <div className="species-label">
                  <h3>{s.name}</h3>
                  <ArrowUpRight size={20} />
                </div>
              </>
            }
          >
            {"preservePhoto" in s && (
              <img
                className="profile-species-image"
                src={s.image}
                alt={s.imageAlt}
                loading="lazy"
              />
            )}
            <p className="latin">{s.latin}</p>
            <p>{s.text}</p>
            <p className="muted small">
              Illustrative species photograph, not a Mainland operational
              record.
            </p>
            {"previousImage" in s && (
              <img
                className="profile-support-image"
                src={s.previousImage}
                alt={s.previousAlt}
                loading="lazy"
              />
            )}
            <a
              className="text-link"
              href="#contact"
              onClick={(e) => e.currentTarget.closest("dialog")?.close()}
            >
              Enquire about {s.name.toLowerCase()} <ArrowRight size={16} />
            </a>
          </Modal>
        ))}
      </div>
      <div className="additional-species">
        <span className="eyebrow">CONSIDERED ON REQUEST</span>
        <p>Wallabies · Feral cats · Stoats · Ferrets</p>
        <span>Subject to assessment, permissions and confirmed scope.</span>
      </div>
    </>
  );
}
export function HunterButton() {
  return (
    <Modal
      className="button light"
      title="Hunting access enquiries"
      trigger={
        <>
          Hunter bookings <ArrowUpRight size={17} />
        </>
      }
    >
      <p>
        Online hunting bookings are not available on this website. Contact
        Mainland to discuss authorised access, permit requirements and the
        appropriate booking pathway. This website does not issue permits, take
        bookings or accept payments.
      </p>
      <p>
        RAMS capabilities include hunting permits, area bookings and hunter kill
        returns. Contact Mainland for the appropriate authorised pathway.
      </p>
      <p>
        Any paid permit would be subject to landowner authorisation and
        applicable requirements.
      </p>
      <a
        href="#contact"
        className="text-link"
        onClick={(e) => e.currentTarget.closest("dialog")?.close()}
      >
        Make a managed hunting enquiry <ArrowRight size={16} />
      </a>
    </Modal>
  );
}
export function ReportPreview() {
  const [view, setView] = useState("professional");
  const professional = view === "professional";
  const download = () => {
    const text =
      "DEMONSTRATION ONLY — NOT A REAL OPERATIONAL RECORD\nProperty: Sample Ridge Forest (fictional)\nPeriod: 1–30 November 2026\nOperations completed: 3 (fictional)\nProfessional control results (simulated, NOT verified): possums 12, wild goats 4\nHunter-reported kill returns (unverified, simulated): deer 2, wild pigs 1\nThese categories are separate and must not be totalled as verified results.\nSupporting evidence: demo placeholders only; no actual evidence attached.\nMonitoring: follow-up vegetation observations proposed; no survey data.\nRecommendations: review browsing pressure and agree next visit.\nKill counts alone do not establish population reduction or regulatory compliance.\n";
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "DEMO-mainland-report.txt";
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="report-preview">
      <div className="report-header">
        <div className="report-mark">
          <FileText size={22} />
          <span>
            MAINLAND <small>SAMPLE REPORT</small>
          </span>
        </div>
        <span className="demo-tag">FICTIONAL DATA</span>
      </div>
      <div className="report-body">
        <p className="eyebrow">PEST MANAGEMENT SUMMARY</p>
        <h3>Sample Ridge Forest</h3>
        <p className="muted small">Fictional property · 01—30 November 2026</p>
        <div className="report-stats">
          <div>
            <strong>03</strong>
            <span>Example operations</span>
          </div>
          <div>
            <strong>04</strong>
            <span>Species recorded</span>
          </div>
          <div>
            <strong>01</strong>
            <span>Follow-up proposed</span>
          </div>
        </div>
        <div
          className="report-tabs"
          role="group"
          aria-label="Report record category"
        >
          <button
            aria-pressed={professional}
            onClick={() => setView("professional")}
          >
            Professional records
          </button>
          <button
            aria-pressed={!professional}
            onClick={() => setView("hunter")}
          >
            Hunter returns
          </button>
        </div>
        <p className="report-explainer" aria-live="polite">
          {professional
            ? "Simulated professional control results — not actual verified records."
            : "Simulated hunter-reported counts — unverified and separate from professional records."}
        </p>
        <div
          className="report-table"
          role="table"
          aria-label={
            professional
              ? "Demonstration professional records"
              : "Demonstration hunter returns"
          }
        >
          <div role="row" className="table-heading">
            <span role="columnheader">Species</span>
            <span role="columnheader">Recorded count</span>
            <span role="columnheader">Evidence status</span>
          </div>
          {(professional
            ? [
                ["Possums", "12", "Demo only"],
                ["Wild goats", "04", "Demo only"],
              ]
            : [
                ["Deer", "02", "Unverified"],
                ["Wild pigs", "01", "Unverified"],
              ]
          ).map((row) => (
            <div role="row" key={row[0]}>
              {row.map((x, i) => (
                <span role="cell" key={i}>
                  {x}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="report-note">
          <CheckCircle2 size={17} />
          <p>
            <strong>Supporting evidence</strong>Photo and location references
            would appear here. No real evidence is attached.
          </p>
        </div>
        <div className="report-note">
          <ChevronRight size={17} />
          <p>
            <strong>Recommended next step</strong>Review browsing pressure and
            agree a follow-up visit. No actual monitoring survey has been
            conducted.
          </p>
        </div>
      </div>
      <button className="report-download" onClick={download}>
        Download demonstration summary <Download size={17} />
      </button>
    </div>
  );
}
const MPC_ENQUIRY_ENDPOINT =
  process.env.NEXT_PUBLIC_MPC_ENQUIRY_URL ||
  "https://dotczcyyzgabmtmnglqj.supabase.co/functions/v1/mpc-website-enquiry";

const MPC_SERVICE_OPTIONS: Array<{ slug: string; label: string }> = [
  { slug: "pest-control", label: "General pest control" },
  { slug: "goat-deer-control", label: "Feral goat & deer control" },
  { slug: "pig-control", label: "Feral pig control" },
  { slug: "possum-control", label: "Possum control" },
  { slug: "rabbit-hare-control", label: "Rabbit & hare control" },
  { slug: "predator-trapping", label: "Predator trapping" },
  { slug: "forestry-rural", label: "Forestry & rural blocks" },
  { slug: "monitoring-surveillance", label: "Monitoring & trail cameras" },
  { slug: "thermal-night-ops", label: "Thermal & night operations" },
  { slug: "trapping-baiting", label: "Trapping & baiting" },
  { slug: "other", label: "Something else" },
];

function mapSelectionToMpcSlug(selection: string): string | null {
  const lower = selection.toLowerCase();
  if (!lower) return null;
  if (lower.includes("possum")) return "possum-control";
  if (
    lower.includes("goat") ||
    lower.includes("deer") ||
    lower.includes("ungulate")
  )
    return "goat-deer-control";
  if (lower.includes("pig")) return "pig-control";
  if (lower.includes("rabbit") || lower.includes("hare"))
    return "rabbit-hare-control";
  if (
    lower.includes("predator") ||
    lower.includes("stoat") ||
    lower.includes("ferret")
  )
    return "predator-trapping";
  if (lower.includes("forest") || lower.includes("rural"))
    return "forestry-rural";
  if (
    lower.includes("monitor") ||
    lower.includes("camera") ||
    lower.includes("survey")
  )
    return "monitoring-surveillance";
  if (
    lower.includes("thermal") ||
    lower.includes("night") ||
    lower.includes("aerial")
  )
    return "thermal-night-ops";
  if (lower.includes("trap") || lower.includes("bait"))
    return "trapping-baiting";
  return "pest-control";
}

export function EnquiryForm() {
  const selectedService = useSyncExternalStore(
    subscribeEnquiry,
    getEnquirySelection,
    getServerEnquirySelection,
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [location, setLocation] = useState("");
  const [pickedServices, setPickedServices] = useState<string[]>([]);
  const [preferredContact, setPreferredContact] = useState<
    "either" | "email" | "phone"
  >("either");
  const [message, setMessage] = useState("");
  const [privacyAck, setPrivacyAck] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    const reopen = () => setConfirmedRef(null);
    window.addEventListener("mainland-enquiry", reopen);
    return () => window.removeEventListener("mainland-enquiry", reopen);
  }, []);
  const mappedSelection = mapSelectionToMpcSlug(selectedService);
  const [selectionOverride, setSelectionOverride] = useState<{
    selection: string;
    excluded: boolean;
  } | null>(null);
  const excludeMapped =
    selectionOverride?.selection === selectedService &&
    selectionOverride.excluded;
  const effectiveServices = Array.from(
    new Set([
      ...pickedServices,
      ...(mappedSelection && !excludeMapped ? [mappedSelection] : []),
    ]),
  );
  const formRef = useRef<HTMLFormElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (confirmedRef || submitError) feedbackRef.current?.focus();
  }, [confirmedRef, submitError]);

  const toggleService = (slug: string) => {
    const checked = effectiveServices.includes(slug);
    if (slug === mappedSelection)
      setSelectionOverride({ selection: selectedService, excluded: checked });
    setPickedServices((prev) =>
      checked ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
  };

  const subject = selectedService
    ? `Pest control enquiry — ${selectedService}`
    : "Pest control enquiry";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setFieldErrors({});
    setSubmitError(null);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(MPC_ENQUIRY_ENDPOINT, {
        method: "POST",
        signal: controller.signal,
        credentials: "omit",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: email || null,
          phone: phone || null,
          organisation: organisation || null,
          location: location || null,
          services: effectiveServices,
          message,
          preferred_contact: preferredContact,
          privacy_ack: privacyAck,
          source_page: "/#contact",
          website: websiteHoneypot,
          started_at: startedAt,
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        reference?: string | null;
        error?: string;
        fields?: Record<string, string>;
      } | null;

      if (response.ok && data?.ok) {
        if (
          typeof data.reference === "string" &&
          /^MPC-[A-F0-9]{6}$/.test(data.reference)
        ) {
          setConfirmedRef(data.reference);
        } else {
          setSubmitError(
            "We could not confirm receipt. Your enquiry has not been confirmed—please try again or call 027 530 6230.",
          );
        }
        return;
      }
      if (response.status === 400 && data?.fields) {
        setFieldErrors(data.fields);
        setSubmitError("Please check the highlighted fields and try again.");
        return;
      }
      if (response.status === 429) {
        setSubmitError(
          "Too many enquiries have been sent from this connection. Please wait a little while or call 027 530 6230.",
        );
        return;
      }
      setSubmitError(
        "We could not send your enquiry right now. Please try again, or call 027 530 6230 / email ops@mainlandpest.co.nz.",
      );
    } catch {
      setSubmitError(
        "Unable to reach Mainland Pest Control right now. Please check your connection, or call 027 530 6230 / email ops@mainlandpest.co.nz.",
      );
    } finally {
      window.clearTimeout(timeout);
      setSubmitting(false);
    }
  };

  if (confirmedRef) {
    return (
      <div
        ref={feedbackRef}
        tabIndex={-1}
        className="enquiry-panel live-contact-card"
        role="status"
        aria-live="polite"
      >
        <p className="eyebrow">ENQUIRY RECEIVED</p>
        <h3>
          <CheckCircle2
            size={22}
            style={{ display: "inline", verticalAlign: "-4px", marginRight: 8 }}
          />
          Thank you — your enquiry is with Mainland Pest Control.
        </h3>
        <p>
          Your enquiry reference is <strong>{confirmedRef}</strong>.
        </p>
        <p>
          Our team will review the details you sent and get in touch using your
          preferred contact method.
          {email.trim()
            ? " Please keep this reference for any follow-up. If a confirmation email arrives, it will use the same reference."
            : ""}
        </p>
        <button
          type="button"
          className="button green"
          onClick={() => {
            setConfirmedRef(null);
            setMessage("");
          }}
        >
          Send another enquiry <ArrowRight size={18} />
        </button>
      </div>
    );
  }

  return (
    <div className="enquiry-panel live-contact-card">
      <p className="eyebrow">CONTACT MAINLAND</p>
      <h3 id="enquiry-heading">Send a pest-control enquiry</h3>
      <p>
        Tell us about your property and pest activity so we have a clear record
        of your requirements. Prefer to talk? Call{" "}
        <a href="tel:+64275306230">027 530 6230</a>.
      </p>
      <p className="small muted">
        Name and message are required, plus an email address or phone number.
        Species and methods are assessed for each site; wallabies are considered
        on request.
      </p>
      {selectedService && (
        <p role="status">
          Enquiry about: <strong>{selectedService}</strong>
        </p>
      )}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby="enquiry-heading"
        className="enquiry-form-fields"
      >
        <div
          style={{ position: "absolute", left: "-9999px" }}
          aria-hidden="true"
        >
          <label>
            Website
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={websiteHoneypot}
              onChange={(e) => setWebsiteHoneypot(e.target.value)}
            />
          </label>
        </div>

        <label className="block mb-3">
          <span>Name *</span>
          <input
            type="text"
            name="name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "error-name" : undefined}
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full mt-1 p-2 rounded border"
          />
          {fieldErrors.name && (
            <span id="error-name" className="small" role="alert">
              {fieldErrors.name}
            </span>
          )}
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <label className="block">
            <span>Email</span>
            <input
              type="email"
              name="email"
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "error-email" : undefined}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.co.nz"
              className="w-full mt-1 p-2 rounded border"
            />
            {fieldErrors.email && (
              <span id="error-email" className="small" role="alert">
                {fieldErrors.email}
              </span>
            )}
          </label>
          <label className="block">
            <span>Phone</span>
            <input
              type="tel"
              name="phone"
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? "error-phone" : undefined}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="027 555 0100"
              className="w-full mt-1 p-2 rounded border"
            />
            {fieldErrors.phone && (
              <span id="error-phone" className="small" role="alert">
                {fieldErrors.phone}
              </span>
            )}
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <label className="block">
            <span>Organisation / Farm (optional)</span>
            <input
              type="text"
              name="organisation"
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              placeholder="Property or company name"
              className="w-full mt-1 p-2 rounded border"
            />
          </label>
          <label className="block">
            <span>Location / Area (optional)</span>
            <input
              type="text"
              name="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Nelson, Marlborough, Tasman"
              className="w-full mt-1 p-2 rounded border"
            />
          </label>
        </div>

        <fieldset className="mb-3">
          <legend className="mb-1">Services (optional)</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {MPC_SERVICE_OPTIONS.map((opt) => (
              <label key={opt.slug} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={effectiveServices.includes(opt.slug)}
                  onChange={() => toggleService(opt.slug)}
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
          {fieldErrors.services && (
            <span className="small" role="alert">
              {fieldErrors.services}
            </span>
          )}
        </fieldset>

        <label className="block mb-3">
          <span>Preferred contact</span>
          <select
            name="preferred_contact"
            value={preferredContact}
            onChange={(e) =>
              setPreferredContact(
                e.target.value as "either" | "email" | "phone",
              )
            }
            className="w-full mt-1 p-2 rounded border"
          >
            <option value="either">Email or phone</option>
            <option value="email">Email</option>
            <option value="phone">Phone</option>
          </select>
        </label>

        <label className="block mb-3">
          <span>How can we help? *</span>
          <textarea
            name="message"
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? "error-message" : undefined}
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your property, target species, and what you want to protect."
            className="w-full mt-1 p-2 rounded border"
          />
          {fieldErrors.message && (
            <span id="error-message" className="small" role="alert">
              {fieldErrors.message}
            </span>
          )}
        </label>

        <label className="flex items-start gap-2 mb-4 text-sm">
          <input
            type="checkbox"
            name="privacy_ack"
            checked={privacyAck}
            onChange={(e) => setPrivacyAck(e.target.checked)}
          />
          <span>
            I confirm Mainland Pest Control Limited may use these details to
            respond to my enquiry.
          </span>
        </label>
        {fieldErrors.privacy_ack && (
          <p className="small mb-3" role="alert">
            {fieldErrors.privacy_ack}
          </p>
        )}

        {submitError && (
          <div
            ref={feedbackRef}
            tabIndex={-1}
            className="small mb-3"
            role="alert"
          >
            {submitError}
          </div>
        )}

        <button type="submit" className="button green" disabled={submitting}>
          {submitting ? "Sending enquiry…" : "Send enquiry"}{" "}
          <ArrowRight size={18} />
        </button>
      </form>

      <div className="mt-4 pt-4 border-t flex flex-wrap gap-3">
        <a className="button green" href="tel:+64275306230">
          Call 027 530 6230 <Phone size={18} />
        </a>
        <a
          className="button green"
          href={`mailto:ops@mainlandpest.co.nz?subject=${encodeURIComponent(subject)}`}
        >
          Email Mainland <Mail size={18} />
        </a>
      </div>
    </div>
  );
}
export function FooterDetails() {
  return (
    <div className="footer-details">
      <Modal
        title="Website Information & Privacy"
        className="footer-link"
        trigger="Website information & privacy"
      >
        <p>
          Mainland Pest Control Limited is a separate legal company. Enquiries
          submitted through the contact form are recorded for Mainland Pest
          Control Limited to review and respond to using your chosen contact
          details. You may also contact us directly by phone or email.
        </p>
        <p>
          Online bookings, payments and automated RAMS remain unconnected here.
          Sample reports and the planning diagram contain fictional
          demonstration data, not actual operational evidence. Professional
          records and unverified hunter returns are separate.
        </p>
        <p>
          Hosting providers may retain access logs. External image providers
          receive requests for their images. Reference organisations do not
          imply endorsement, membership, accreditation or certification.
          Job-specific scope and permissions are agreed separately.
        </p>
      </Modal>
      <Modal
        title="Photography credits"
        className="footer-link"
        trigger="Image credits"
      >
        <p>
          The Mainland logo, forestry, rural, native-bush, trapping and
          equipment images are reused from the existing R&M website repository.
          Pig damage, pig track and deer damage photographs were supplied for
          Mainland. The fern and coastal photographs were also supplied for
          Mainland; the fern date stamp is cropped out. Don Squires confirmed
          that he took the supplied photographs and owns them. The weka and kea
          photographs retain their full compositions and illustrate native
          wildlife and environments, not Mainland operations or target species.
          Helicopter photographs are supplied with confirmed publication
          permission; visible registration/branding areas are obscured, viewer
          controls removed and metadata stripped. Aircraft ownership and load
          purpose are not claimed. Aircraft may still be recognisable from their
          appearance and setting. They are not linked to the sample report. The
          selected plantation, empty-trap and goat/night-camera photographs were
          supplied by the owner. Camera images are cropped recordings, not
          thermal images, live feeds or sample-report evidence. The planning
          diagram is wholly fictional; actual property maps, child, vehicle and
          unconfirmed group photographs are not published. The binoculars hero
          photograph was supplied with photographer ownership and subject
          commercial-use consent confirmed; it illustrates field observation,
          not a specific Mainland operation. Viewer controls are removed.
          Ground-operation photographs were supplied with confirmation of
          authorised activity and commercial publication consent. Woodland
          viewer controls and rural-image edge borders are cropped out. The
          alpine panorama illustrates landscape identity, not a Mainland project
          location. Client surveillance photographs have not been added. Thermal
          imagery is a still from its existing pest-control video, not a live
          feed or new operational record. No security credentials, customer
          endorsements or performance statistics have been transferred to
          Mainland.
        </p>
        <p>
          Rabbit and possum photographs are illustrative Wikimedia Commons
          images, cropped for display, with no endorsement implied:
        </p>
        <ul className="credits-list">
          {species
            .filter((s) => !s.image)
            .map((s) => (
              <li key={s.name}>
                <a
                  href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(s.file)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {s.name} — {s.author}
                </a>{" "}
                ·{" "}
                <a href={s.licenseUrl} target="_blank" rel="noreferrer">
                  {s.license}
                </a>
              </li>
            ))}
        </ul>
        <a
          href="https://rmsecurity.co.nz"
          target="_blank"
          rel="noreferrer"
          className="text-link"
        >
          Existing R&M website <ArrowUpRight size={16} />
        </a>
      </Modal>
      <span>© {new Date().getFullYear()} Mainland Pest Control Limited</span>
    </div>
  );
}
export function ContactLinks() {
  return (
    <div className="contact-links">
      <a href="tel:+64275306230">
        <Phone size={18} />
        <span>
          <small>EXISTING BUSINESS PHONE</small>027 530 6230
        </span>
        <ArrowUpRight size={17} />
      </a>
      <a href="mailto:ops@mainlandpest.co.nz">
        <Mail size={18} />
        <span>
          <small>EXISTING BUSINESS EMAIL</small>ops@mainlandpest.co.nz
        </span>
        <ArrowUpRight size={17} />
      </a>
    </div>
  );
}
