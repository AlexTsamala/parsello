# CLAUDE.md

Guidance for Claude Code working in this repository.

## Project

**Parcello Georgia** — marketing + SEO website for a Georgian parcel-delivery company that sends parcels from Georgia to Europe (Poland, Germany, France, Hungary, Bulgaria, Czechia, Slovakia, the Netherlands, Finland, Sweden, Portugal, Lithuania, Latvia, Estonia, Austria, Belgium, Romania, Ireland, Denmark, Greece, Spain, Croatia, Italy, Luxembourg, Malta).

This is a **marketing and SEO site**, not an application. Its job: explain the service in 5 seconds, build trust, and generate order inquiries.

Stack: Next.js (App Router) · TypeScript · Tailwind CSS · deployed to Vercel.

The full product brief lives in `plan.md` (git-ignored, local only). Read it when you need business context.

---

## 1. Hard rules — never break these

These are the boundaries. If following an instruction would violate one, stop and ask.

1. **Never invent business information.** No prices, delivery times, weight limits, prohibited items, guarantees, addresses, phone numbers, emails, social links, company registration details, or legal text unless the user gave them.
2. **Publish only the per-kg rates the business supplied.** Since 2026-10-08 the business publishes a per-kg rate in GEL for some destinations. The rates live in `business.pricing.rates` and nowhere else, and are rendered from there on `/prices`, the homepage, the price FAQ answer and the matching country pages. Prices are in GEL only — no euro prices or conversions (business decision, 2026-10-09). Never add a rate the business didn't give, a price range, a starting-from figure, an example total, a discount, or a price calculator, and never estimate a destination missing from the table — those are quoted on request, routing the customer to contact.
3. **Unknown data goes in one place.** All business facts live in `src/content/business.ts`. Missing values are explicit `TODO` placeholders there — never hardcoded guesses scattered across components.
4. **Never make a promise the business hasn't confirmed.** No "fast delivery", "guaranteed 5 days", "cheapest prices", "insured". If it isn't verified, omit the claim entirely rather than softening it. A claim the business itself authored in its own brand assets *is* confirmed — see §10, "Claims in supplied brand assets".
5. **Structured data must match visible content.** Never put a fact in JSON-LD that isn't rendered on the page. In particular: no `Offer`, `price`, or `priceRange` properties anywhere. A `FAQPage` answer may quote the published rates, because it repeats the visible FAQ text word for word.
6. **No placeholder text ships.** Anything unresolved must be obviously marked (`TODO:`) and listed in `docs/OPEN-QUESTIONS.md`, not quietly filled in with plausible-sounding filler.
7. **Don't add scope.** No auth, user accounts, tracking system, dashboard, payments, database, CMS, or admin panel. Version 1 is static marketing pages.
8. **Don't redesign the brand.** Logo, colors, and identity are fixed (see §4).
9. **Never commit `plan.md`** or any file containing unpublished business data.
10. **Keep researched facts separate from Parcello claims.** General destination-country information (customs basics, common practices, postal norms) may be researched and published, but it lives in its own typed field with a source, and must never be phrased as something Parcello does, offers, or guarantees. A researched fact describes the world; a Parcello claim describes the business — only the user supplies the second kind.
11. **Every researched fact still records its source, even though sources are not shown.** The business asked for citation links off the page (decided 2026-09-01), so `source` / `sources` fields are stored but not rendered. Recording the source is not optional — it is how a claim stays checkable and re-verifiable later. Never add a researched fact without one, and never delete the fields to tidy up. Verification stays mandatory: check a fact before publishing it, exactly as if the citation were visible.

## 2. When to stop and ask

Ask rather than guess when:

- A page needs a business fact that isn't in `src/content/business.ts`.
- The plan and an explicit user instruction conflict.
- A change would add a dependency, change the stack, or restructure folders.
- Georgian copy needs to state a policy or rule (packaging limits, customs, restrictions).
- You'd need to write more than ~2 paragraphs of new marketing copy that makes factual claims.

Otherwise, make the routine call yourself and note it. Don't stall on formatting or naming choices.

## 3. Working method

- **Follow the phases in `plan.md` §39.** One phase at a time. Verify previous pages still render before moving on.
- **Small, complete units.** Finish a feature (a page, a section, a system) before starting the next.
- **Read before writing.** Check existing components and `src/content/` before creating anything new — reuse over reinvention.
- **After each phase**, run `npm run build` and `npm run lint`. Both must pass before committing.
- **Don't refactor unrelated code** while doing a task. Mention it instead.
- **Don't write tests, docs, or changelogs** unless asked. This is a static marketing site.

## 4. Design system — fixed values

Never introduce colors outside this palette. Define them once in Tailwind config, use tokens everywhere.

| Token | Hex | Use |
|---|---|---|
| Primary orange | `#F47C20` | CTA buttons, icons, accents, hover states |
| Dark charcoal | `#151515` | Navbar, headings, footer, strong text |
| Secondary dark | `#252525` | Secondary dark surfaces |
| White | `#FFFFFF` | Base background |
| Light background | `#F7F7F5` | Alternating sections |
| Light border | `#E7E7E7` | Borders, dividers |
| Text gray | `#666666` | Body copy, muted text |

Rules:

- White/light backgrounds dominate. **The site is not orange** — orange is an accent only.
- Generous whitespace, large typography, moderate rounding, minimal shadows.
- Subtle animation only: button/card hover, light fade-in on scroll. **No** parallax, spinning elements, flashy gradients, or glassmorphism.
- Must feel like a real logistics company, not an AI template.

## 5. Language

- **Primary language is Georgian.** All customer-facing copy is Georgian.
- Write natural Georgian a native speaker would write. **Never translate English word-for-word.**
- **Never build a Georgian word's case form by concatenation.** Georgian inflects — the stem changes. Appending a suffix to a nominative in JSX or a template literal produces broken words: `{deliveryTime}-ის` → `2-3 კვირა-ის` (should be `2-3 კვირის`), `{item}-ს` → `მედიკამენტებ-ს`. This bug has shipped twice.
  - Store the inflected form in the content file, as its own field (`deliveryTimeGenitive`, `nameKaIn`), or write the whole sentence there (`prohibitedSentence`). Components render text, they never decline it.
  - A hyphenated suffix is correct **only** after Latin script: `Parcello-ს`, `Facebook-ზე`.
- **English was added on 2026-09-10** and lives at `/en`; Georgian stays at `/` and stays primary. English copy lives in `src/content/en/`, typed against the Georgian shapes so an untranslated string fails the build. Pages never import a language directly — they take a `Locale` and call `getContent(locale)`.
- **Russian was added on 2026-09-24** and lives at `/ru`, for Russian speakers living in Georgia. Copy lives in `src/content/ru/`, typed the same way. URL slugs stay English (`/ru/countries/germany`). Titles are built around the phrases people search with — «Отправить посылку из Грузии в Германию».
- English and Russian are **translations, not second voices**: they may claim only what the Georgian already claims. No speed, guarantee, insurance or price that the Georgian copy does not state.
- Russian inflects like Georgian, so the same rule applies: never build a case form in code. Store «в Германию» / «в Германии» as whole phrases.
- The language switcher shows **no flag for Russian** — text «РУС» only. This is the business's decision; do not add 🇷🇺.
- The blog is deliberately Georgian-only. It carries no `hreflang` alternates and is absent from the English and Russian navigation.
- Code, comments, filenames, commit messages, and URL slugs stay in English.

## 6. SEO rules

- One `<h1>` per page; logical `h2`/`h3` hierarchy.
- Every page: unique `title`, unique `description`, canonical URL, Open Graph + Twitter metadata.
- Use Next.js `generateMetadata` for country and blog pages — never duplicate metadata objects by hand.
- Country and blog pages are generated from typed config (`src/content/countries.ts`, blog content), **not** copy-pasted JSX.
- **The six country pages must not be the same text with the country name swapped.** Each needs genuinely country-specific information.
- Keywords appear naturally in titles, headings, body copy, internal links, and URLs. **No keyword stuffing**, including in alt text.
- Every meaningful image gets useful, descriptive Georgian alt text.
- Internal linking is deliberate: homepage → countries/prices/how-it-works/FAQ/blog; country pages → prices/FAQ/related countries/blog; blog → country page/pricing/contact.
- `robots.txt` and `sitemap.xml` are generated, not hand-maintained.
- **Write for humans first.** Never produce filler paragraphs that exist only to hit a keyword. Thin content is worse than no content.

## 7. Code standards

- **Server Components by default.** Add `"use client"` only where interaction genuinely requires it (mobile menu, FAQ accordion, form). Never make a page client-side.
- TypeScript everywhere. Type all content data — no `any`.
- Reusable components over duplication; content in `src/content/`, presentation in `src/components/`.
- Use `next/image` for images and `next/font` for fonts.
- Minimal dependencies. **Adding a package requires asking first.**
- Semantic HTML: real `<nav>`, `<main>`, `<section>`, `<button>`, `<a>`. Accessible focus states, keyboard navigation, labeled form fields, sufficient contrast.
- Mobile-first. No horizontal scroll at any breakpoint. Thumb-friendly tap targets.

## 8. Git workflow

- **Commit each time a feature or phase is complete** and the build passes — not at the end of everything.
- **Every commit message starts with a type prefix**, then a colon and a short description:

  | Prefix | Use for |
  |---|---|
  | `feat` | A new page, section, component, or capability |
  | `fix` | Incorrect behaviour, wrong output, broken markup or grammar |
  | `content` | Business copy — country pages, FAQ answers, blog posts, wording |
  | `docs` | `CLAUDE.md`, anything in `docs/`, README |
  | `chore` | Config, dependencies, tooling, assets |
  | `refactor` | Restructuring with no change in behaviour |
  | `style` | Formatting only |

- **Keep it to 1–2 sentences, plain and factual.** Lowercase after the colon, imperative mood, no trailing period. No bullet lists, no long bodies, no ceremony.
  - Good: `feat: add homepage hero and trust sections`
  - Good: `content: add Poland page copy with city keywords`
  - Good: `fix: correct Georgian noun inflection in prohibited-items sentence`
  - Bad: `Updated some stuff` — no prefix, says nothing
  - Bad: multi-paragraph messages explaining every file changed
- **One type per commit.** If a change is both a `feat` and a `docs`, split it into two commits.
- Never commit `plan.md`, `.env*`, or unverified business data.
- Don't push, tag, or open PRs unless asked.

## 9. Content boundary example

Do this:

```ts
// src/content/business.ts
export const business = {
  name: "Parcello Georgia",
  phone: { display: "+995 544 406 618", tel: "+995544406618" },
  deliveryDays: null, // TODO: awaiting business — do not render a range
  pricing: { rates: [{ id: "poland", perKg: 15 } /* … */] }, // only rates the business gave; see hard rule #2
} as const;
```

Not this:

```tsx
<p>ამანათი ევროპაში მიდის 5-7 დღეში</p>       // invented delivery time
<p>ფასი იწყება 5 ლარიდან</p>                   // invented price
```

If a section can't be written without a missing fact, build the section shell and leave a `TODO` — don't fabricate content to fill it.

## 10. Confirmed business facts

The only verified facts so far. Everything else is an open question (`docs/OPEN-QUESTIONS.md`).

| Fact | Value |
|---|---|
| Business name | Parcello Georgia |
| Phone | `+995 544 406 618` → `tel:+995544406618` (changed 2026-11-29; was 551 23 15 19) |
| Pricing model | **Per kg, in GEL**, for the 25 destinations in `business.pricing.rates` (supplied 2026-10-08; Romania added 2026-10-15, Italy and Spain 2026-10-27, Croatia 2026-11-10, Luxembourg 2026-11-17, Malta 2026-11-20; Great Britain removed 2026-12-14; every priced destination has a country page), shown on `/prices` and the matching country pages. Every other destination is quoted on request. |
| Coverage | **All of Europe.** Poland, Germany, France, Hungary, Bulgaria, Czechia, Slovakia, the Netherlands, Finland, Sweden, Portugal, Lithuania, Latvia, Estonia, Austria, Belgium, Romania, Ireland, Denmark, Greece, Spain, Croatia, Italy, Luxembourg and Malta are *priority* destinations and SEO targets — not the limit of the service. Never write copy implying only those twenty-five are served. (Italy was dropped as a priority destination on 2026-09-08 and restored, with a new page, on 2026-11-17; the Netherlands was added on 2026-09-12, Finland and Sweden on 2026-09-29, Portugal on 2026-10-08, Lithuania, Latvia and Estonia on 2026-10-09, Austria, Belgium and Romania on 2026-10-15, Ireland and Denmark on 2026-10-27, Greece on 2026-10-28, Spain on 2026-11-01, Croatia on 2026-11-10, Luxembourg on 2026-11-17, and Malta on 2026-11-20. Great Britain was added on 2026-11-17 and removed, page and rate, on 2026-12-14, because the business no longer sends there.) |
| Minimum charge | **Parcels up to 6 kg are charged as 6 kg**, for every destination (confirmed 2026-10-28). One sentence, `business.pricing.minimumCharge`, shown wherever a per-kg rate is: the country-page price box, under the rate table (`/prices` and the homepage) and in the price FAQ answer. Don't turn it into an example total. |
| Non-EU destinations | **Norway was removed from the site entirely on 2026-10-27** — rate and all — by the business's decision, because it is not in the EU. **Great Britain was removed on 2026-12-14** — page, rate and freight-list entry — because the business no longer sends there; its three URLs redirect (308) to the destination index in their own language (`next.config.ts`). It had been the only non-EU page (from 2026-11-17), carrying researched UK rules instead of the EU-wide `euImportRules`; that option (`customs: "gb"`) was removed with it and is in git history (commit 9236f9b). Every country page now appends the EU rules, so a non-EU destination would need its own customs rules researched and that option restored — ask before adding one. Don't add Norway or Great Britain back unless the business asks. |
| Parcel handover | **Both** courier pickup and drop-off are offered (specific cities/addresses still TBC) |
| Delivery within a destination | **Anywhere in the country** — big cities, small towns and villages (confirmed 2026-10-09). The cities on country pages are examples, never the limit; never write "various cities" or ask the customer to check whether a town is covered. Delivery is to the door — see below. |
| Delivery time | **2–3 weeks to every destination**, Poland included (confirmed 2026-10-09; earlier given as 16–21 days). Stored once as `business.deliveryTime` / `deliveryTimeGenitive`; a country page never states its own figure. |
| Delivery to the recipient | **A courier brings the parcel to the recipient's door** (confirmed 2026-10-09). One sentence, `business.doorDelivery`, reused in the FAQ, how-it-works and every country page. |
| Departure day | **Once every two weeks, on a Sunday** (confirmed 2026-11-20; was every Sunday from 2026-10-10). One sentence, `business.departure`, reused in the FAQ, how-it-works, the send-to-Europe service and every country page. Write the day as "კვირა დღეს" — bare "კვირა" also means "week". No hand-in cut-off was given; don't state one. |
| Transport mode | **Parcels travel by land only** (confirmed 2026-11-20). One sentence, `business.transportMode`, shown just before the outbound delivery-time sentence: the send-to-Europe service hero, how-it-works, the delivery-time FAQ answer, every country page and the send-parcel blog post. |
| Inbound handover | Sender messages Parcello first; Parcello replies with the **warehouse address**; the sender drops the parcel there. The warehouse address is given on request — it is not published on the site. |
| Inbound delivery time | **2 weeks**, Europe → Georgia. A separate figure from the 2–3 week outbound time; do not merge them. |
| Commercial freight | Supplied 2026-11-06 in the business's freight article (`/blog/send-freight-to-europe`): typically **1–2 tonnes**; picked up **anywhere in Georgia**; Parcello prepares the export and customs documents; leaves **once every two weeks, on a Sunday, with the parcels** (confirmed 2026-11-20; earlier every Sunday) and takes about **2–3 weeks**; delivered to the door anywhere in Europe. Shipped regularly to the countries the article lists (23 on 2026-11-06, the rate table as it stood that day — Croatia, priced later, is not among them; Great Britain was taken off the list on 2026-12-14), others on request. Also runs Europe → Georgia, with no transit time given. Priced per job — never publish a freight price. |
| Customer-service languages | Georgian, English and Russian (English and Russian confirmed 2026-09-24) |
| Cheese, meat and animal products | **Shipped to Europe** (cheese confirmed 2026-10-08; meat, dairy and other animal products stated as sent "without any restriction" in the business's article of 2026-12-16, `/blog/prohibited-and-allowed-items`). The EU rule banning meat and dairy from non-EU countries is researched but deliberately **not published** — the business's decision. Keep the `animal-products` filter on country pages and the FAQ. |
| Tobacco | **Not sent** (stated in the business's article of 2026-12-16). Not yet in `business.restrictions`: the site-wide prohibited list (`/what-can-i-send`, FAQ) and the packing article's "the only things we don't take" still name only medicines and illegal items. Ask before changing them. |
| Facebook | `https://www.facebook.com/parcellogeorgia` |
| Instagram | `https://www.instagram.com/parcellogeorgia` |
| Logo | The **orange cube + "Parcello GEORGIA" wordmark** (the courier-uniform mark). The circular cartoon badge is not the site logo. |

The phone number is the **primary contact** — it belongs in the footer, the contact page, every pricing context, and the mobile sticky CTA. Always render it as a `tel:` link so mobile users can tap to call.

**Claims in supplied brand assets** (confirmed 2026-09-13):

Marketing wording the business wrote into its own artwork is a confirmed business claim, not an unverified one — the business is the source, so rule #4 is satisfied. `cargo.png` carries a badge reading **უსაფრთხო · სწრაფი · საიმედო**, and the business has confirmed it stands behind it. Do not re-litigate that badge or ask about it again.

This does **not** license the same words in written copy. "სწრაფი"/"fast" still does not go into page text, headings, meta descriptions or JSON-LD unless the business asks for it specifically. Published *numbers* remain governed by rule #2 and §10 regardless of what any image says.

**Pricing copy** (single source, reused everywhere pricing is mentioned):

> ფასის გამოსათვლელად მოგვწერეთ ჩვენს Facebook გვერდზე ან დაგვიკავშირდით ნომერზე +995 544 406 618

Store this string once in `src/content/business.ts` and import it. Do not rewrite or paraphrase it per page.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
