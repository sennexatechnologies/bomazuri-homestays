# BomaZuri demonstration — verification report

## Passed

| Check                     | Result                                                                                                                                                                                                                                             |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Responsive browser layout | Chromium at 360, 390, 430, 768, 1024 and 1440 px: no horizontal overflow; mobile and desktop navigation switch as designed.                                                                                                                        |
| Navigation and media      | Homepage fragment links resolve, the mobile menu opens and closes, the hero CTAs navigate to their sections, and all seven distinct primary WebP images load.                                                                                      |
| Property journey          | Each stay opens its own details and gallery, carries the selected stay into the enquiry form, and limits the guest selector to two or four. The Two-Bedroom Home does not show a bathroom count.                                                   |
| Gallery and location      | Category filtering, image expansion, next/previous, and Escape closing the top dialog were exercised. Directions target the town area and the map iframe is only created after a click.                                                            |
| Enquiry flow              | Required-field and same-day checkout errors, focus on the first invalid field, review, editing, and copying the prepared draft passed. The demo does not expose a live WhatsApp link.                                                              |
| Production handoff        | An intercepted runtime config with a fictional number generated the expected `wa.me` link, including dates, property, guests and correctly encoded message. The link was not opened or sent.                                                       |
| Browser diagnostics       | No JavaScript exceptions or browser resource errors during the Chromium journey. No relevant errors appeared in the Make preview console check.                                                                                                    |
| Type and validation tests | TypeScript check and five Node tests passed, including impossible dates, past dates, both property capacities and WhatsApp encoding.                                                                                                               |
| Build and SEO             | Production build passed. The demo serves `noindex, nofollow` and a disallow-all `robots.txt`. A separate build with a non-production test origin generated the expected canonical URL, Open Graph fields, lodging structured data and XML sitemap. |

## Before going live

- Repeat the journey on physical iPhone and Android devices, with assistive technology as appropriate. The width checks above are desktop Chromium emulation, not cross-device certification.
- Run Lighthouse or field measurement on the deployed HTTPS origin before making Core Web Vitals claims.
- Confirm the legitimate property photos and image rights, verify the WhatsApp recipient with the owner, and test the live map and WhatsApp handoff only after approval.
- Verify preview access restrictions and production HTTPS, canonical redirects and Search Console ownership on the chosen host. No external deployment or DNS change was made.
