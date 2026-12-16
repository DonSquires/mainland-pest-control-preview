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

Business identity and working relationship are supplied by the project brief. Thermal and night capabilities and Tasman location are reflected on the existing Mainland site. New service descriptions are concept proposals, not verified operating commitments. Compliance support is specifically proposed, does not promise regulatory compliance, and does not equate kill counts with compliance.

No staff history, testimonials, qualifications, client names or operational achievements have been invented. The brand is plain typeset text, not an official replacement logo. No reusable logo asset was available from the accessible existing-site text.

`mainlandpestcontrol.co.nz` is proposed and unconfirmed, and is not linked. Existing website: https://mpcnz.com. R&M reference: https://rmsecurity.co.nz, presentation/enquiry approach only.

## Photography

Unsplash landscape images are illustrative; their New Zealand location is not verified. Species imagery uses Wikimedia Commons with on-site author/source/licence credits; images are cropped via CSS. The thermal panel is an explicitly labelled colour-treated illustration, not real thermal footage. No image represents Mainland staff or completed operations.

**Before launch:** replace concept images with owner-approved New Zealand forestry, rural, native-bush, trapping equipment and field-operation photographs. Confirm all service offerings, operating areas, legal registration details, rights to brand assets, RAMS destination and a separately approved live enquiry/privacy workflow. This preview deliberately does not invent operational photography or equipment ownership.

## Structure

- `app/page.tsx`: page composition and editorial sections
- `components/interactive.tsx`: reusable dialogs, navigation, report and demo enquiry
- `lib/content.ts`: services, species and image references
- `app/globals.css`: responsive forest/earth/copper visual system, with Tailwind utilities available
- `tests/preview.spec.ts`: desktop and mobile interaction/privacy checks

Deploy only to Vercel's **preview** environment. Keep production systems and custom domains unchanged.
