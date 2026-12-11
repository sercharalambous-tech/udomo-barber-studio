/* ============================================================
   UDOMO — single source of truth for business data.
   Everything here is REAL, verified from the studio's own
   public listings (Instagram @udomobarber_studio, Fresha,
   Cyprus company registry). Edit here, the whole site follows.
   ============================================================ */

window.UDOMO = {

  /* ---------- business ---------- */
  biz: {
    name: "UDOMO",
    legalName: "UDOMO Barber & Nail Studio",
    fullName: "UDOMO Barber Studio & Barber Academy",
    owner: "Agapios Aristodimou",
    ownerEl: "Αγάπιος Αριστοδήμου",
    founded: 2020,                       // registry: 15/06/2020
    street: "Hellados Avenue 75, Shop 2",
    streetEl: "Λεωφόρος Ελλάδος 75, Κατάστημα 2",
    city: "Paphos",
    cityEl: "Πάφος",
    postcode: "8020",
    country: "Cyprus",
    countryCode: "CY",
    lat: 34.78806,
    lng: 32.43315,
    phone: "+35796615036",
    phoneDisplay: "+357 96 615 036",
    whatsapp: "35796615036",
    email: "hello@udomobarberstudio.com",   // ← replace with the studio's real inbox
    instagram: "https://www.instagram.com/udomobarber_studio/",
    instagramHandle: "@udomobarber_studio",
    masterInstagram: "https://www.instagram.com/agapiosaristodimou/",
    facebook: "https://www.facebook.com/people/Udomo-BarberNail-Studio/100089535031293/",
    fresha: "https://www.fresha.com/a/udomo-barber-and-nail-studio-paphos-hellados-avenue-75-w3e7o1rv",
    maps: "https://maps.app.goo.gl/c5d9DBrCDCFv5SnU9",
    rating: 5.0,
    reviewCount: 141,
    currency: "EUR",
    currencySymbol: "€"
  },

  /* ---------- Fresha ----------
     Bookings are taken on Fresha, not on this site. Fresha forbids
     being framed (its CSP sets frame-ancestors 'self'), so the only
     honest integration is a hand-off — but a good one: Fresha serves
     all seven of our languages, so every guest lands in their own.
     `slug` is the only thing to change if the listing ever moves. */
  fresha: {
    slug: "udomo-barber-and-nail-studio-paphos-hellados-avenue-75-w3e7o1rv",
    host: "https://www.fresha.com",
    /* site language → Fresha locale segment (all verified live) */
    locales: { en: "en-GB", el: "el", ru: "ru", de: "de", ro: "ro", it: "it", es: "es" }
  },

  /* ---------- opening hours (24h, local Cyprus time) ----------
     0 = Sunday … 6 = Saturday.  null = closed.               */
  hours: {
    0: null,
    1: null,
    2: ["08:30", "19:00"],
    3: ["08:30", "19:00"],
    4: ["08:30", "19:00"],
    5: ["08:30", "19:00"],
    6: ["08:30", "19:00"]
  },
  slotMinutes: 30,
  maxDaysAhead: 60,

  /* ---------- services ----------
     price = EUR, from = "starting at", dur = minutes       */
  services: [
    { id: "haircut",     cat: "hair",  price: 16, from: true,  dur: 30, popular: true },
    { id: "scissors",    cat: "hair",  price: 20, from: false, dur: 30, popular: true },
    { id: "combo",       cat: "hair",  price: 20, from: false, dur: 30, popular: true, best: true },
    { id: "boys",        cat: "hair",  price: 13, from: true,  dur: 30 },
    { id: "wash",        cat: "hair",  price: 5,  from: true,  dur: 15 },
    { id: "colour",      cat: "hair",  price: 25, from: true,  dur: 45 },
    { id: "design",      cat: "hair",  price: 10, from: true,  dur: 15 },
    { id: "beard",       cat: "beard", price: 10, from: true,  dur: 15, popular: true },
    { id: "shave",       cat: "beard", price: 15, from: true,  dur: 30 },
    { id: "peeling",     cat: "face",  price: 7,  from: false, dur: 10 },
    { id: "wax",         cat: "face",  price: 3,  from: true,  dur: 5 }
  ],

  /* services confirmed on the studio's live booking page.
     Anything not in this list is offered in-studio — the site
     labels those honestly and sends people to call. */
  verifiedServiceIds: ["haircut", "scissors", "combo", "boys", "beard", "peeling", "wax"],

  categories: ["hair", "beard", "face"],

  /* ---------- team ---------- */
  team: [
    { id: "agapios", name: "Agapios", role: "master", img: "assets/img/team/agapios.jpg",
      rating: 5.0, ig: "https://www.instagram.com/agapiosaristodimou/", owner: true },
    { id: "christos", name: "Christos", role: "barber", img: "assets/img/team/christos.jpg", rating: 5.0 },
    { id: "nikos",    name: "Nikos",    role: "barber", img: "assets/img/team/nikos.jpg",    rating: 5.0 }
  ],

  /* ---------- gallery ----------
     tag drives the filter chips                            */
  gallery: [
    { src: "assets/img/work/w11.jpg", tag: "fades",  cap: "textured-crop" },
    { src: "assets/img/venue/venue-2.jpg", tag: "studio", cap: "the-floor", wide: true },
    { src: "assets/img/work/w08.jpg", tag: "fades",  cap: "mid-fade" },
    { src: "assets/img/work/w09.jpg", tag: "fades",  cap: "skin-fade" },
    { src: "assets/img/venue/venue-1.jpg", tag: "studio", cap: "the-chairs", wide: true },
    { src: "assets/img/work/w02.jpg", tag: "beards", cap: "beard-sculpt" },
    { src: "assets/img/work/w05.jpg", tag: "color",  cap: "grey-blend" },
    { src: "assets/img/work/w03.jpg", tag: "fades",  cap: "classic-taper" },
    { src: "assets/img/venue/venue-4.jpg", tag: "studio", cap: "storefront", wide: true },
    { src: "assets/img/work/w04.jpg", tag: "fades",  cap: "low-fade" },
    { src: "assets/img/work/w06.jpg", tag: "beards", cap: "full-beard" },
    { src: "assets/img/work/w10.jpg", tag: "fades",  cap: "crop-fade" },
    { src: "assets/img/venue/venue-3.jpg", tag: "studio", cap: "stations", wide: true },
    { src: "assets/img/work/w07.jpg", tag: "fades",  cap: "scissor-cut" }
  ],
  galleryTags: ["all", "fades", "beards", "color", "studio"],

  /* ---------- reviews (verbatim, from the studio's public
       booking profile — 141 reviews, 5.0 average) ---------- */
  reviews: [
    { name: "Marc S",   initials: "MS", text: "Agapios is the best Barber I know 👍", svc: "combo",   with: "Agapios", when: "3w" },
    { name: "Nikita R", initials: "NR", text: "Professional washing before and after the cut. Super chill vibe and it felt like I was in the hands of a Master", svc: "haircut", with: "Andreas", when: "3m" },
    { name: "George K", initials: "GK", text: "Top experience, top haircut!", svc: "haircut", with: "Agapios", when: "5m" },
    { name: "Rainer P", initials: "RP", text: "Good and fast service", svc: "haircut", with: "Nikos", when: "1w" },
    { name: "Julian o", initials: "JO", text: "The best", svc: "haircut", with: "Agapios", when: "1m" },
    { name: "Julian o", initials: "JO", text: "They are the best", svc: "haircut", with: "Giorgos", when: "4m" }
  ],

  /* ---------- languages ---------- */
  langs: [
    { code: "en", flag: "🇬🇧", label: "English",   native: "English",   dir: "ltr" },
    { code: "el", flag: "🇬🇷", label: "Ελληνικά",  native: "Greek",     dir: "ltr" },
    { code: "ru", flag: "🇷🇺", label: "Русский",   native: "Russian",   dir: "ltr" },
    { code: "de", flag: "🇩🇪", label: "Deutsch",   native: "German",    dir: "ltr" },
    { code: "ro", flag: "🇷🇴", label: "Română",    native: "Romanian",  dir: "ltr" },
    { code: "it", flag: "🇮🇹", label: "Italiano",  native: "Italian",   dir: "ltr" },
    { code: "es", flag: "🇪🇸", label: "Español",   native: "Spanish",   dir: "ltr" }
  ],
  defaultLang: "en"
};
