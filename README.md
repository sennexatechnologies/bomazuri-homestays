# BomaZuri Homestays

Private demonstration by Sennexa Technologies. The site runs on the existing React, TypeScript, Vite and Tailwind scaffold. Payload setup was declined, so there is no CMS, enquiry database, availability integration or payment processing. No real reservation enquiry is sent in demo mode.

## Edit the site

`public/site-content.json` is a runtime override for the defaults in `src/site-content.ts`. Update the JSON on the host to change the content without recompiling the JavaScript bundle. On an immutable deployment platform, publish a new static deployment to replace the JSON and image files. This is configuration, not a staff admin panel.

- `demo`: Keep `true` for private demonstrations. This keeps the watermark visible and disables all live WhatsApp handoffs.
- `whatsapp`: Leave empty until the owner confirms control of and authorizes the publicly listed business number. Use an international-format number once approved. Never put a secret in this file.
- `mapQuery`, `mapLabel`: Default to the Tala Town area. Do not publish precise directions or coordinates without the owner's explicit approval.
- `hero`, `welcome`, `stays`: Optional replacements for the defaults. A `stays` override replaces the whole list; copy both records from `src/site-content.ts` using valid JSON, keep the stable IDs, and assign photos and amenities only to the verified property. A photo uses `src` (path relative to `public/`), `category`, `alt`, and `concept`. Mark every placeholder `concept: true`; use `false` only for a verified and approved image. Supply optimized WebP or AVIF files under `public/images/`.

The supplied WebP files are explicitly labelled illustrations, not property photography. The source Airbnb listings and image rights were not verified. There are no guest reviews, prices, live availability, or unconfirmed bathroom details for the Two-Bedroom Home.

## Enquiry and data handling

The browser validates details, dates in the Tala time zone, and guest count before preparing a review. Demo visitors can inspect and copy the generated WhatsApp message. Once `demo` is `false` and a valid number is configured, the CTA opens a WhatsApp draft for the guest to send manually. The site doesn't store forms, claim delivery, or confirm a reservation. There is no public submission API to spam. If persistent storage is later approved, add independent server-side validation, rate limiting, access controls, and an agreed retention and deletion process before capturing live enquiries.

## Build and verify

```sh
pnpm install --frozen-lockfile
pnpm exec tsc --noEmit
node --test tests/enquiry.test.ts
NODE_ENV=production pnpm build
```

Use Node 22 as pinned in `.mise.toml`. In Figma Make, use the existing managed preview; do not start another development server. The default build writes `dist/` with `noindex, nofollow` and a disallow-all `robots.txt`. These are crawler controls, **not** access controls.

## Private preview and production launch

1. **Preview:** Keep the default demo config and build. Share through restricted Make access or put `dist/` on a static host with deployment protection enabled. Confirm a signed-out browser cannot access the site before sharing. Don't connect the proposed public domain to the demo.
2. **Approve content:** Confirm the current listing URLs, property-to-photo mapping, reproduction rights, property facts, town-versus-exact map scope, and the WhatsApp number. Confirm a bathroom count for the Two-Bedroom Home only if the owner wants it published. Replace illustrations and approve the privacy notice and booking terms with the client. Agree on who handles enquiries and any data the host receives.
3. **Enable live handoff:** Update `site-content.json` with the approved content and number, and set `demo` to `false`. Test on a staging build without indexing first; verify the recipient with the owner before sending any real test message.
4. **Configure hosting and domain:** In Vercel or another static host, select the Vite preset and publish `dist/` using the build command above. Register the preferred domain if available. Add the domain in the host's settings, copy the DNS records exactly as shown by the host into the registrar's DNS panel, and wait for domain verification and automatic TLS. Redirect aliases (such as `www`) to the selected canonical hostname.
5. **Enable indexing only after approval:** Set `BOMAZURI_PUBLIC_ORIGIN` to the verified HTTPS origin (no path), and `BOMAZURI_SHARE_IMAGE` to the absolute HTTPS URL of an approved photo under that origin's `/images/` directory. Deploy a new production build. This generates the canonical link, absolute Open Graph image and URL, lodging structured data, `robots.txt`, and `sitemap.xml`. Check them on the live domain, then verify ownership in Google Search Console and submit the sitemap.
6. **Analytics:** GA4 is off. If approved, implement consent before loading tracking, update the privacy notice, and never send guest-entered data to analytics.

See [the verification report](QA.md) for what was and wasn't tested.
