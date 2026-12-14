/**
 * Per-kg rates in GEL, supplied by the business on 2026-10-08 (Czechia and
 * the Netherlands added later the same day, Romania on 2026-10-15, Italy and
 * Spain on 2026-10-27; Germany, Hungary, Czechia, Spain, Sweden, Denmark and
 * Finland raised by 1 ₾ on 2026-11-01; Croatia added on 2026-11-10; every
 * 18 ₾ destination raised to 19 ₾ on 2026-11-17, and Luxembourg added at 19 ₾
 * the same day; France raised to 21 ₾ and Malta added at 24 ₾ on 2026-11-20).
 * Cheapest first;
 * ties keep the order the business gave them in. A destination missing from
 * this list is quoted on request — never estimate one (CLAUDE.md §1 rule 2).
 *
 * Norway was removed on 2026-10-27 by the business's decision, because it is
 * not in the EU. Great Britain was removed on 2026-12-14, page and rate, because
 * the business no longer sends there. Don't add either back unless the
 * business asks.
 *
 * `id` is the country-page slug where one exists, so the price table links to
 * the page and the page shows its own rate.
 */
const rates = [
  { id: "greece", flag: "🇬🇷", name: "საბერძნეთი", perKg: 9 },
  { id: "poland", flag: "🇵🇱", name: "პოლონეთი", perKg: 15 },
  { id: "germany", flag: "🇩🇪", name: "გერმანია", perKg: 16 },
  { id: "hungary", flag: "🇭🇺", name: "უნგრეთი", perKg: 16 },
  { id: "czechia", flag: "🇨🇿", name: "ჩეხეთი", perKg: 16 },
  { id: "slovakia", flag: "🇸🇰", name: "სლოვაკეთი", perKg: 16 },
  { id: "austria", flag: "🇦🇹", name: "ავსტრია", perKg: 19 },
  { id: "lithuania", flag: "🇱🇹", name: "ლიტვა", perKg: 19 },
  { id: "latvia", flag: "🇱🇻", name: "ლატვია", perKg: 19 },
  { id: "estonia", flag: "🇪🇪", name: "ესტონეთი", perKg: 19 },
  { id: "belgium", flag: "🇧🇪", name: "ბელგია", perKg: 19 },
  { id: "netherlands", flag: "🇳🇱", name: "ნიდერლანდები", perKg: 19 },
  { id: "romania", flag: "🇷🇴", name: "რუმინეთი", perKg: 19 },
  { id: "italy", flag: "🇮🇹", name: "იტალია", perKg: 19 },
  { id: "spain", flag: "🇪🇸", name: "ესპანეთი", perKg: 19 },
  { id: "croatia", flag: "🇭🇷", name: "ხორვატია", perKg: 19 },
  { id: "luxembourg", flag: "🇱🇺", name: "ლუქსემბურგი", perKg: 19 },
  { id: "sweden", flag: "🇸🇪", name: "შვედეთი", perKg: 21 },
  { id: "denmark", flag: "🇩🇰", name: "დანია", perKg: 21 },
  { id: "finland", flag: "🇫🇮", name: "ფინეთი", perKg: 21 },
  { id: "portugal", flag: "🇵🇹", name: "პორტუგალია", perKg: 21 },
  { id: "bulgaria", flag: "🇧🇬", name: "ბულგარეთი", perKg: 21 },
  { id: "france", flag: "🇫🇷", name: "საფრანგეთი", perKg: 21 },
  { id: "ireland", flag: "🇮🇪", name: "ირლანდია", perKg: 24 },
  { id: "malta", flag: "🇲🇹", name: "მალტა", perKg: 24 },
] as const;

/** Lets the translations key their country names, so a missing one fails the build. */
export type RateId = (typeof rates)[number]["id"];

/**
 * The primary contact, changed on 2026-11-29 (was +995 551 23 15 19). Defined
 * once here so every sentence that quotes the number reads it from this record.
 */
const phone = {
  display: "+995 544 406 618",
  tel: "+995544406618",
} as const;

export const business = {
  name: "Parcello Georgia",
  shortName: "Parcello",
  phone,

  facebookUrl: "https://www.facebook.com/parcellogeorgia",

  instagramUrl: "https://www.instagram.com/parcellogeorgia",

  email: "parcellogeorgia@gmail.com",

  address: {
    lines: ["გრიგოლ რობაქიძის გამზირი 4", "თბილისი, საქართველო"],
    street: "გრიგოლ რობაქიძის გამზირი 4",
    locality: "თბილისი",
    countryCode: "GE",
  },

  workingHours: {
    display: "ყოველდღე, 08:00–22:00",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "08:00",
    closes: "22:00",
  },

  handover: {
    pickup: true,
    dropOff: true,
    pickupCities: null as string[] | null,
  },

  pricing: {
    // Per kg for the destinations in `rates`; on request everywhere else.
    model: "per-kg",
    rates,
    currency: "₾",

    // Confirmed 2026-10-28 for every destination. Shown next to every per-kg
    // price, so nobody multiplies a light parcel's weight by the rate.
    minimumCharge:
      "6 კილოგრამამდე ამანათის შემთხვევაში იხდით 6 კილოს საფასურს.",

    dependsOn:
      "ღირებულება დამოკიდებულია იმაზე, თუ რომელ ქვეყანაში აგზავნით ამანათს და რა არის მისი წონა.",
    copy: `მოგვწერეთ ქვეყანა და ამანათის დაახლოებითი წონა — ზუსტ ფასს დაგიანგარიშებთ. დაგვიკავშირდით ნომერზე ${phone.display} ან მოგვწერეთ Facebook გვერდზე.`,
  },

  deliveryTime: "2-3 კვირა",

  // Genitive, for "... 2-3 კვირის ვადაში". Georgian inflects, so the case form
  // is written out — never built by appending "-ის" to the nominative above.
  deliveryTimeGenitive: "2-3 კვირის",

  // Inbound, Europe → Georgia. Confirmed 2026-09-13, separately from the
  // 2-3 week outbound figure above — the two routes are not the same journey.
  inboundDeliveryTime: "2 კვირა",
  inboundDeliveryTimeGenitive: "2 კვირის",

  // Confirmed 2026-10-09: in every destination a courier brings the parcel to
  // the recipient's door. No pickup points.
  doorDelivery:
    "ამანათს მიმღებს კურიერი კარამდე მიუტანს — თქვენ მიერ მითითებულ მისამართზე.",

  // Confirmed 2026-11-20: parcels leave Georgia once every two weeks, on a
  // Sunday (was every Sunday, 2026-10-10). "კვირა" alone also means "week",
  // so the day is always written "კვირა დღეს". No hand-in cut-off was given —
  // don't add one.
  departure: "ამანათები საქართველოდან ყოველ 2 კვირაში ერთხელ იგზავნება კვირა დღეს.",

  // Confirmed 2026-11-20: parcels travel by land only. Shown just before the
  // outbound delivery-time sentence wherever that sentence appears.
  transportMode: "ამანათების გაგზავნა ხდება მხოლოდ სახმელეთო გზით.",

  weightLimit: null as string | null,

  coverage: {
    scope: "ვაგზავნით ამანათებს ევროპის მასშტაბით, ნებისმიერ ქვეყანაში.",
    priorityNote: "ქვემოთ ჩამოთვლილია ჩვენი ძირითადი მიმართულებები.",
  },

  restrictions: {
    prohibited: ["მედიკამენტები", "კანონით აკრძალული ნივთები"],

    prohibitedSentence:
      "არ ვაგზავნით მედიკამენტებს, ასევე კანონით აკრძალულ ნივთებს",

    conditional:
      "მინის ნივთები სათანადოდ უნდა იყოს შეფუთული, რომ ტრანსპორტირებისას არ დაზიანდეს.",

    packingLiability: "შეფუთვაზე პასუხისმგებლობას არ ვიღებთ.",
  },

  packaging: [
    "ნივთები მოათავსეთ მუყაოს ყუთში.",
    "ყუთზე მიუთითეთ გამგზავნის სახელი, გვარი და ტელეფონის ნომერი.",
    "ყუთზე მიუთითეთ მიმღების ზუსტი მისამართი.",
  ],
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://parcello.ge";
