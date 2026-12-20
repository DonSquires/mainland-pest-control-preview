# Mainland Pest Control — owner discussion concept

Standalone Next.js, React and Tailwind CSS preview for discussion with the owner. **Not an approved production website.** Do not connect a domain or promote it to the existing Mainland or R&M websites.

## Run locally

Node.js 24 and npm are recommended.

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. No environment variables or application credentials are needed.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

## Boundaries

- No backend endpoints, database, analytics, payment processing, live bookings, RAMS or FCM access.
- Enquiries use browser validation and component state only. Submission clears the form and displays a demonstration confirmation. No enquiry data is sent or persisted. Use fictional inputs.
- Downloadable report data is fictional. Hunter-reported counts are explicitly unverified and kept separate from simulated professional results. No actual evidence is attached.
- Real phone and email links intentionally open the visitor's own calling/email app. Contact details were read from https://mpcnz.com on 16 December 2026.
- Hosting access logs and third-party image requests are distinct from enquiry data.
- `noindex` metadata and an X-Robots-Tag discourage indexing; they are not access control. Retain deployment protection and share a deployment-specific review link.

## Content and owner approval

Business identity and working relationship are supplied by the project brief. Thermal and night capabilities and Tasman location are reflected on the existing Mainland site. Nationwide coverage was explicitly confirmed by the user on 20 December 2026. The core methods and work environments were confirmed by owner Rob Crawford, as relayed by the user on 20 December 2026. Job-specific scope remains subject to assessment. Helicopter support and poisoning are distinct capabilities; aerial poisoning is not advertised. Compliance support is specifically proposed, does not promise regulatory compliance, and does not equate kill counts with compliance.

No staff history, testimonials, qualifications, client names or operational achievements have been invented. The existing Mainland logo is reused from the linked R&M repository; no replacement logo was invented. See CONTENT-SOURCES.md for provenance and conflicts handled conservatively.

`mainlandpestcontrol.co.nz` is proposed and unconfirmed, and is not linked. Existing website: https://mpcnz.com. R&M reference: https://rmsecurity.co.nz, presentation/enquiry approach and existing Mainland pest-control content/media. R&M security claims are not transferred.

## Photography

Existing Mainland branding, New Zealand forestry/rural/native-bush images, trapping equipment and selected field images are reused from the linked R&M website repository. The thermal panel is an existing video still, not a live feed. Rabbit/possum illustrative Wikimedia images have on-site author/source/licence credits. No photograph is linked to fictional report data.

**Before launch:** confirm media reuse rights, job-specific service scope, operating areas, legal registration/ownership details, RAMS destination and a separately approved live enquiry/privacy workflow. See CONTENT-SOURCES.md for sources and deliberately excluded conflicting offerings.

## Structure

- `app/page.tsx`: page composition and editorial sections
- `components/interactive.tsx`: reusable dialogs, navigation, report and demo enquiry
- `lib/content.ts`: services, species and image references
- `app/globals.css`: responsive forest/earth/copper visual system, with Tailwind utilities available
- `tests/preview.spec.ts`: desktop and mobile interaction/privacy checks

Deploy only to Vercel's **preview** environment. Keep production systems and custom domains unchanged.

## Latest editorial review

Five photo-led services and six methods cards retain the original design and navigation. Supplied damage/track photos replace displayed pig/deer trail-camera frames. The company documents inform only high-level safety copy; the manual remains draft and policy/SOP approval fields are incomplete, flagged on the Preview. Documents and pig alarm video are not published. Legal numbers and founder story are supplied by the user, not independently verified here. Genuine helicopter/dog/team imagery remains a future content input. Sample report and all enquiry/integration safeguards remain unchanged.
