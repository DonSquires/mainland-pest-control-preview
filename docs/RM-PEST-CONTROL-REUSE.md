# R&M pest-control reuse review

## Scope and evidence

Read-only R&M source: `DonSquires/randmsecurity-website` main at `c92b886af357ed49d7ed8524a92346d5fbabb69c`. Target: Mainland Preview branch, starting `9a96e1f`. No R&M/FCM writes, live records, endpoints, tenant data or production systems queried. Existing Mainland identity, copy, photography and demo workflows retained.

### R&M files inspected
- `AGENTS.md`, `README.md`, `docs/search-visibility.md`.
- `src/data/services.ts`: pest-control service, points, stats, videos, planning/reporting.
- `src/data/photos.ts`, `src/assets/photos/`: trapping, goat/deer/pig damage, animal/camera frames, forestry/rural scenes, wallaby photo; asset inventory reviewed. No client-sensitive gallery batch imported.
- `src/data/team.ts`: published first-name/initial profiles; no Pete entry.
- `src/pages/services/[slug].astro`: shared service renderer, stats and controlled native-video markup; `src/pages/gallery.astro`: gallery selection/privacy pattern.
- `src/components/EnquiryForm.astro`, `src/lib/enquiry.ts`, `src/data/site.ts`: form, validation/payload/response contract, endpoint selection.
- `test/pest-control.test.ts`, `test/enquiry.test.ts`: existing source/asset and enquiry rules. Pest tests verify labels/media, not field-log arithmetic.
- `public/media/pest-control/{thermal-night-control,monitored-trap-alarm}.mp4` and respective `-poster.jpg` files.

### Relevant backend contracts (read-only)
Connected FCM mirror `DonSquires/Field-Compliance-Manager-` at `eaffc2be203637bac00b780258ee9397fa0f8179`: `supabase/functions/website-enquiry/{validate.mjs,handler.mjs,index.ts,notify.mjs}`. No backend release or production invocation. Backend canon/repository rules read; GitHub is a deployment mirror, not an authorised PR release lane.

Current source allowlist includes `https://www.rmsecurity.co.nz` (older R&M documentation says it did not). It does not include Mainland origins. Source and live deployment are distinct; live policy is unverified. Do not route Mainland enquiries into R&M CRM by reusing its endpoint.

## Content reuse decisions

Adapted: forestry tree protection and regeneration, goat/deer/possum management, pig trapping, wallaby availability by assessment, trap/bait-station inspection/reset/rebait schedules, camera-trigger alerts without guaranteed latency, site-specific written planning, and activity/evidence/follow-up reporting. Rabbit remains supported by the user's prior brief, not falsely attributed to R&M species copy. Existing helicopter and thermal claims retained without importing unverified operator certification/SOP approvals.

Not imported: R&M security/surveillance marketing, subsidiary/group ownership wording, geographic coverage lists, client contracts/testimonials, trap sale/hire offers, guaranteed instant alarms, or statements that records prove regulatory compliance/population reduction. Mainland remains a separate company working alongside R&M.

## Operational figures: NOT independently verified

`services.ts` hard-codes 2,450+ pest-control log entries, 1,550+ trap/bait-station checks/resets/rebaits and 72 places. Its note attributes them jointly to Mainland/R&M through November 2026 and says entries, not animals. No underlying field-log dataset, aggregation query, date filter, deduplication or definition of distinct place accompanies those values in the website repository. Tests check the note and labels only. They are not published on Mainland in this update. Future approval requires an authorised aggregate export/calculation and scope definitions; any future display must say combined Mainland/R&M records through November 2026, not Mainland-only achievements or animals removed.

## Pete / Rob

Pete résumé/profile not found in the R&M repository, team data, documents or filenames searched. No résumé supplied during this task. No personal résumé details published. Pete is shown only as a principal pest-control team member based on the user's express brief; detailed biography remains pending verified material and approval. Rob uses already confirmed owner/fieldwork/outdoors background, without invented qualifications, dates or history. No staff photo inferred from an unidentified field operator.

## Media reuse

Transferred the two original published MP4 files and their posters, byte-for-byte, rather than screenshots or new footage. Inspected stream metadata: thermal 960×720, 20.00s; trap recording 1280×720, ~20.16s; both silent. Native controls, muted/playsInline, preload none, no autoplay. Thermal and camera footage clearly differentiated, recorded not live, not sample-report evidence or a new Mainland result. Existing images remain; no additional still photos transferred because originals already overlap Mainland imagery and privacy-sensitive frames need separate review.

## Contact reuse (documented, NOT connected)

Reusable in a future approved Mainland implementation: pure `buildEnquiryPayload`, `validateEnquiry`, `interpretResponse`; field-level accessible error patterns, busy/abort timeout states, preferred contact logic, success/reference focus and retry/fallback workflow. Astro template is not a drop-in React component; adapt existing patterns rather than porting security services or building another backend.

Contract: name 2–120; message 10–4000; email and/or phone, preference consistency; optional organisation/location; `services[]` stable slugs; privacy acknowledgement; source page; honeypot and fill-start timestamp. Server enforces origin, 16KiB limit, silent bot drops and rate limits. HTTP success has stored reference; validation/rate limit/unavailable are distinct. Notification runs after storage and failure does not change the success response; SMTP acceptance is not inbox delivery. Existing alerts/branding/recipient configuration are R&M-specific. Mainland reuse requires separately approved routing, organisation/privacy separation, sender/recipients, origin policy and end-to-end tests. Do not copy the production-fallback endpoint, enable submissions or set notification secrets in this task. Mainland demo form stays browser-only, sends/stores nothing.

## Remaining approvals

Pete résumé and explicit public bio approval; field-log aggregate evidence before statistics; job-specific service scope and wallaby availability confirmation; media publication/privacy review before public launch; current H&S approval status; separately approved future live contact/routing/privacy workflow. No production RAMS/FCM connections authorised.
