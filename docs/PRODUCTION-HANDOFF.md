# Mainland production handoff

Owner authorised the approved public website on 22 December 2026.

- Canonical frontend origin: `https://mainlandpest.co.nz`
- Contact section: `https://mainlandpest.co.nz/#contact`
- Repository: `DonSquires/mainland-pest-control-preview`
- Latest launch source: `concept/mainland-preview` / existing PR #1. Do not start from the older `main` tree or overwrite the approved design/media.
- Vercel project: `mainland-pest-control-preview`, team `iron-eagle-security`. The project name is historical; it now has an explicitly authorised Production deployment.
- Automatic Git deployments remain disabled in `vercel.json`. Deployments currently require an explicit Vercel deployment. Do not assume a push publishes the website.

## Contact integration boundary

The `EnquiryForm` export in `components/interactive.tsx` currently renders a working phone/email contact card, not a form. Service/method links retain context in memory and add it to the email subject. Phone: 027 530 6230. Email: ops@mainlandpest.co.nz.

No online submission endpoint, FCM/RAMS callback or client-report API exists on this frontend. FCM agents may prepare integration against the canonical origin, not a temporary deployment URL. Backend organisation routing, notifications, allowed origins, privacy, validation and live functional testing must remain Mainland-specific and separately approved. Do not reuse R&M tenant routing or credentials. The repository's historical reuse report documents the contract reviewed at that time; inspect current authoritative backend source before implementing.

Keep sample report/diagram labelled fictional and hunting bookings unavailable unless a real authorised destination is configured. Do not restore demo submission confirmations.

## Domain/DNS boundary

Domain attached to Production. Registration/DNS is external (user reports iwantmyname); no nameservers or MX/TXT records changed here. Custom-domain availability/HTTPS depends on external DNS updates and verification. Use exact current output of `vercel domains verify mainlandpest.co.nz --project mainland-pest-control-preview --scope iron-eagle-security --json` before prescribing records.
