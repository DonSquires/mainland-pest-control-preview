# Search readiness and release

## Scope

The nationwide service upgrade adds a service directory and nine substantive service pages, crawl controls, an eleven-URL canonical sitemap, per-page metadata, social previews and Organization / Service / BreadcrumbList JSON-LD. It preserves the approved homepage identity, images and existing contact implementation. No rankings, rich results, indexing dates or business outcomes are promised.

The owner confirmed New Zealand-wide and island coverage, prioritising trapping, shooting, helicopter support, forestry, farming, conservation, urban work, hunting permitting, initial and ongoing control and remediation enquiries. Coverage remains conditional on access, permissions, logistics and project scope. Remediation is an enquiry topic, not a claim that restoration, replanting or repairs are confirmed services. Hunting pages do not claim DOC authority, offer permits for sale or imply that website contact authorises access.

No invented street address, review ratings, client results, certifications, offices, turnaround times or prices are added. Organization schema is intentional: no verified public street address was supplied for a Google LocalBusiness rich-result implementation. Native wildlife is not represented as a pest target. No duplicate town/region doorway pages are created.

## Release boundary

Review and merge the service-upgrade PR into main to use the existing Git deployment workflow (`vercel.json` enables main). This work does not merge, deploy to Production, change DNS, replace the existing contact-form PR or configure Google accounts. Earlier README/handoff statements that main has automatic deployment disabled are stale; the checked-in configuration and current project state govern release behaviour.

After release, verify the actual custom domain, not just the build:

- `/services` and each of the nine linked service pages return 200.
- `/robots.txt` allows `/` and lists `https://mainlandpest.co.nz/sitemap.xml`.
- `/sitemap.xml` contains eleven canonical HTTPS URLs, not preview URLs.
- Production page robots metadata allows indexing. Preview deployments retain noindex, nofollow metadata and X-Robots-Tag plus a disallow-all robots file.
- Canonical and Open Graph URLs match each route; the existing Vercel-hosted aliases are not canonical.
- Call and email links work; verify any existing contact backend independently before making delivery claims. The new service-page contacts use telephone/email only and do not submit requests.

## Google Search Console — account owner action

1. In Google Search Console, use the property selector, then **+ Add property**. Choose **Domain**, enter `mainlandpest.co.nz` without protocol or path.
2. Choose TXT verification. Copy the exact value Google supplies directly into iwantmyname: **Our nameservers & DNS → Add New Record**, type TXT, name `@`, TTL 3600. Keep existing A, NS, SOA, MX and TXT records. Return to Google to verify ownership. Do not remove the verification record afterwards.
3. Only after Production release, submit `https://mainlandpest.co.nz/sitemap.xml` in the **Sitemaps** report.
4. Use **URL Inspection** for the homepage and the priority service URLs to test access and request indexing. Requesting repeatedly does not speed up crawling.
5. Monitor indexing and search performance. Google controls whether and when pages are indexed and ranked.

Official references:
- https://support.google.com/webmasters/answer/34592
- https://support.google.com/webmasters/answer/9008080
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl

Google Search Console and Business Profile are separate Google-owned services; this repository and Vercel deployment access do not give access to the owner's Google account. Business Profile setup, eligibility and service-area claims require separate verification. Nationwide website coverage must not be turned into invented local offices or map listings.
