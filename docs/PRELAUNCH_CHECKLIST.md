# Pre-launch checklist

Nothing below is done by the development team alone. Items marked 🔒 need **explicit written
approval** from CROW & GRAIN.

## Gate 1 → Mode B (approved brand preview, no purchase)

- [ ] 🔒 Approval to expose the site without a password
- [ ] Hosting account chosen (e.g. Vercel / Netlify / own) — no production domain yet
- [ ] Shared rate-limit store replaces the in-memory limiter
- [ ] Newsletter / waiting-list provider chosen; double opt-in; privacy text reviewed
- [ ] Template fixtures removed from content (they are already hidden in B)
- [ ] Brand copy approved (homepage, FOLD story, philosophy)
- [ ] Turkish and German translations reviewed
- [ ] Vector logo delivered and swapped in
- [ ] At least the hero, FOLD and material photography delivered
- [ ] `noindex` verified on the deployed preview (header, meta, robots)

## Gate 2 → Mode C (commercial launch)

### Business & legal
- [ ] 🔒 Launch approval
- [ ] Legal entity / entities per market confirmed
- [ ] Privacy policy, terms, shipping & returns, cookie policy written and **legally reviewed** (per market: KVKK, GDPR, UK GDPR, US state laws; distance-selling / Mesafeli Satış rules)
- [ ] Imprint / company details page (required in DE)
- [ ] Consent manager in place before any analytics/marketing tag

### Product
- [ ] FOLD prototype validated: dimensions, mechanism, load, food-contact finish, cutting use
- [ ] Specifications marked `verified: true` only after validation
- [ ] Care guides approved
- [ ] Real photography of the validated product (no renders of the mechanism)
- [ ] Prices set per currency; `purchaseApproved` and `lifecycle: 'available'` set per product

### Commerce
- [ ] 🔒 Commerce platform chosen (see COMMERCE_ARCHITECTURE)
- [ ] Shopify Payments / gateway availability for the entity **verified in writing**
- [ ] 🔒 Live payment account creation
- [ ] Hosted checkout tested end-to-end in sandbox for every active market
- [ ] Taxes, duties, shipping zones and rates configured
- [ ] Order emails, returns flow, customer service channel
- [ ] Markets set `active: true` only where all of the above are true

### Technical
- [ ] 🔒 Production domain connected; HTTPS; `NEXT_PUBLIC_SITE_URL` set
- [ ] `SITE_MODE=C` build; sitemap populated; robots allow; Search Console
- [ ] Strict CSP with nonces; dependency audit
- [ ] Performance: LCP ≤ 2.5 s on mobile with real images/CDN
- [ ] Accessibility audit (automated + manual screen reader pass)
- [ ] Error monitoring (privacy-respecting)
- [ ] Backup/rollback plan
