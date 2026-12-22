# Mainland Pest Control — public website

Owner-approved launch authorised by the user on 22 December 2026. Canonical origin: https://mainlandpest.co.nz. Hosted in the existing mainland-pest-control-preview Vercel project; the name is historical.

Contact is phone/email only. No online form submission, booking, payment, RAMS or FCM connection. `EnquiryForm` currently renders the public contact card; selected service becomes an email subject. FCM agents must implement a separately governed Mainland integration, not R&M routing. See docs/RM-PEST-CONTROL-REUSE.md for historical contract review.

Sample reporting/diagram remains fictional and clearly labelled. Media, company identity, headline/tagline and capabilities retained. User relayed Rob’s content approval; no certification or unverified Pete biography inferred.

Run npm ci, npm run lint, npm run typecheck, npm test, npm run build. Preview/local remain noindex; VERCEL_ENV=production enables indexing and canonical metadata. Git automatic deployments remain disabled. Source is published through the existing PR; explicit production deployment is authorised for launch. No mail/DNS provider secrets belong in source.
