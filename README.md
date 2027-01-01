# Mainland Pest Control — public website

Owner-approved launch authorised by the user on 22 December 2026. Canonical origin: https://mainlandpest.co.nz. Hosted in the existing mainland-pest-control-preview Vercel project; the name is historical.

The homepage enquiry form uses the existing dedicated Mainland FCM intake endpoint; phone and email remain alternatives. Keep the endpoint, request format and organisation routing Mainland-specific: do not substitute R&M routing or credentials. Online hunting booking, permit issuing and payments are not available. Sample reports and diagrams are fictional, not a live reporting integration. See docs/RM-PEST-CONTROL-REUSE.md for historical contract review. The owner reported a successful live enquiry notification on 1 January 2027; that does not independently establish inbox delivery for every submission.

Sample reporting/diagram remains fictional and clearly labelled. Media, company identity, headline/tagline and capabilities retained. User relayed Rob’s content approval; no certification or unverified Pete biography inferred.

Run npm ci, npm run lint, npm run typecheck, npm test, npm run build. Preview/local remain noindex; VERCEL_ENV=production enables indexing and canonical metadata. Automatic Production deployments on main are enabled in vercel.json. Review changes before merging. No mail/DNS provider secrets belong in source.
