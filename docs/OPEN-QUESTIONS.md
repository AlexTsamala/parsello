# Open questions

Business facts still needed. Nothing here may be guessed, filled with plausible copy, or inferred from what competitors do — see hard rules in `CLAUDE.md` §1.

Answered items move to `CLAUDE.md` §10 and into `src/content/business.ts`.

## Blocking — pages can't be finished without these

| # | Question | Blocks |
|---|---|---|
| 3 | Pickup is confirmed — **which cities/regions** does courier pickup actually cover? | How-it-works, trust section, FAQ |
| 6 | Image **files** saved into `public/images/` (see that folder's README). Chat-pasted images do not reach disk. The logo is needed as a clean vector/PNG — not cropped out of the courier photo. | Navbar, favicon, hero, OG image |

## Needed for content quality

| # | Question | Blocks |
|---|---|---|
| 22 | **Native-speaker review of the Russian copy.** The Russian site (2026-09-24) was translated from the approved Georgian/English copy and has not yet been proofread by a native Russian speaker. Priority: titles, H1s and meta descriptions, then country pages. | `/ru` |
| 8 | Maximum parcel weight / size limits | FAQ, how-it-works |
| 9 | Prohibited items (real list, not a generic one) | FAQ, blog article on what can be sent |
| 11 | When and how does the customer pay? | FAQ, order flow |
| 18 | **Online-shopping service** — how does a customer get their forwarding address? Is there registration? Which countries have an address? Where is the parcel collected in Georgia, and is there a weight/price basis? | /services |
| 14 | Parcello-specific detail per destination (routes, typical timing, what customers usually send there) | Country pages — the researched layer alone can't carry them |
| 21 | **Commercial freight — inbound transit time and origin countries.** The freight article (2026-11-06) gives the outbound time (about 2–3 weeks) and says freight also runs Europe → Georgia, but names no inbound time or origin countries. The service page states the outbound time in its text and keeps `deliveryTimeGenitive: null`. | `/services` |
## Resolved

- **Pricing** — per-kg rates in GEL for 25 destinations, supplied 2026-10-08 (Romania, 18 ₾, on 2026-10-15, which closed #23; Italy, 18 ₾, and Spain, 17 ₾, on 2026-10-27; Norway removed on 2026-10-27 because it is not in the EU; Germany, Hungary and Czechia raised to 16 ₾, Spain to 18 ₾, and Sweden, Denmark and Finland to 21 ₾ on 2026-11-01; Croatia, 18 ₾, with its country page, on 2026-11-10; every 18 ₾ destination — Austria, Lithuania, Latvia, Estonia, France, Belgium, the Netherlands, Romania, Italy, Spain and Croatia — raised to 19 ₾ on 2026-11-17; Luxembourg, 19 ₾, with its country page, the same day; France raised to 21 ₾ on 2026-11-20; Malta, 24 ₾, with its country page, the same day; Great Britain removed, page and rate, on 2026-12-14 because the business no longer sends there) and published on `/prices`, the homepage, the price FAQ answer and the matching country pages. Every other destination is quoted on request via Facebook or phone. See `CLAUDE.md` §1 rule 2 and §10.
- **Commercial freight, outbound (#20)** — answered 2026-11-06 by the business's freight article: shipped regularly to the countries the article lists (23 on 2026-11-06, the rate table as of that day, so not Croatia; Great Britain taken off on 2026-12-14) and to other European countries on request, typically 1–2 tonnes, about 2–3 weeks, picked up anywhere in Georgia. See `CLAUDE.md` §10.
- **Primary phone** — `+995 544 406 618` (changed 2026-11-29; was `+995 551 23 15 19`). Always rendered via `<PhoneButton />` / `<PhoneLink />`.
- **Northern Ireland (#24)** — no longer relevant: Great Britain was removed as a destination on 2026-12-14.
- **Parcel handover** — both courier pickup and drop-off are offered. Coverage details still open (#3, #4).
- **Facebook** — `https://www.facebook.com/parcellogeorgia`.
- **Instagram** — `https://www.instagram.com/parcellogeorgia`.
- **Email** (#12) — `parcellogeorgia@gmail.com`. Shown in the footer and on the contact page, and carried in the `LocalBusiness` schema.
- **Domain** (#5) — `https://parcello.ge`, apex form, with `www` redirecting to it. Set `NEXT_PUBLIC_SITE_URL` to match; see `DEPLOYMENT.md`.
- **Delivery time** (#7) — 2–3 weeks to every destination, Poland included (confirmed 2026-10-09). Every country page uses the shared `business.deliveryTimeGenitive`. Whether it means calendar or working days was not specified.
- **Delivery to the recipient** (#10) — a courier brings the parcel to the recipient's door (confirmed 2026-10-09). Stored once as `business.doorDelivery`.
- **Departure day** (#23) — parcels leave Georgia once every two weeks, on a Sunday (confirmed 2026-11-20; every Sunday from 2026-10-10). Stored once as `business.departure`. No hand-in cut-off was given, so none is published.
- **Currency** — prices stay in GEL only; no euro prices or conversions (business decision, 2026-10-09).
- **Drop-off address** — გრიგოლ რობაქიძის გამზირი 4, თბილისი, საქართველო.
- **Working hours** — every day, 08:00–22:00. Published on the contact page and in `openingHoursSpecification`.
- **Services** — four confirmed: Georgia→Europe, Greece/Poland→Georgia and online-shopping forwarding (2026-09-03), plus commercial freight Europe→Georgia (2026-09-13), extended to Georgia→Europe as well (2026-09-29). Each has its own URL at `/services/<slug>`; `/services` is the hub and `/how-it-works` permanently redirects there.
- **Inbound handover** (#16) — the sender messages Parcello, receives the warehouse address in reply, and drops the parcel there. Confirmed 2026-09-13; the address itself is given on request, not published.
- **Inbound delivery time** (#17) — 2 weeks, Europe → Georgia. Confirmed 2026-09-13. Stored as `business.inboundDeliveryTime` / `inboundDeliveryTimeGenitive`, separate from the outbound 2–3 weeks.
- **Customer-service languages** (#19) — Georgian, English and Russian. Russian and English confirmed 2026-09-24. Declared in `availableLanguage`. The Russian site lives at `/ru`, targets Russian speakers living in Georgia, keeps English URL slugs, and its language switcher entry has no flag (text «РУС» only), by the business's choice.
- **Coverage inside a destination** — Parcello delivers anywhere in each destination country, villages included (confirmed 2026-10-09). Country pages list cities as examples only. Delivery is to the door (#10).
- **Cheese vs the EU dairy rule** (#15) — Parcello ships cheese to Europe (confirmed 2026-10-08). The researched EU rule that meat and dairy may not be brought in from non-EU countries ([Your Europe](https://europa.eu/youreurope/citizens/travel/carry/meat-dairy-animal/index_en.htm)) stays in `src/content/shipping-rules.ts` with its source, but is **not published**, by the business's decision: the `animal-products` fact is filtered out of country pages and the FAQ. Do not remove the filter, and do not trim cheese from the list to agree with the rule. How cheese is handled at customs was not specified. The business's article of 2026-12-16 (`/blog/prohibited-and-allowed-items`) extends the claim to meat, dairy and other animal products, sent "without any restriction".
- **Country-page content** — general destination facts are researched and published with sources, kept structurally separate from Parcello claims. See `CLAUDE.md` §1 rule 10 and `docs/RESEARCH-SOURCES.md`.
