# THE UDOMO MASTER PROMPT

**A complete, self-contained brief for rebuilding — or extending — the UDOMO Barber Studio website from nothing.**

Hand this whole file to a capable coding model and it should produce the site that sits beside it in this folder. It is also the spec: when you change the site, change this first.

---

## 0. HOW TO USE THIS FILE

Paste everything from §1 to the end as a single prompt. Nothing else is needed — no screenshots, no links, no follow-up questions. Every fact in §2 was verified from the studio's own public sources on 11 December 2026; anything added later must be verified the same way or marked as an assumption.

If you are extending rather than rebuilding, read §2 (facts), §3 (voice), §4 (design) and §11 (rules that must never break), then do the smallest change that satisfies the request.

---

## 1. THE TASK

Build a production-ready, multi-page, seven-language marketing website with online booking for a real barbershop in Paphos, Cyprus.

**Deliverable:** static HTML, CSS and vanilla JavaScript. No framework, no build step required to deploy, no npm install. It must run correctly when opened from a plain static host, from a sub-folder, and from `file://`. Total weight under 1.5 MB including images.

**Non-negotiable:** everything shown to a visitor must be true. This is a real business with real customers who will act on what the page says. Do not invent prices, staff, awards, opening hours, "limited offers", fake scarcity, fake live availability, or testimonials. If a fact is unknown, leave it out or label it plainly.

---

## 2. THE BUSINESS — VERIFIED FACTS

### Identity

| Field | Value |
|---|---|
| Trading name | UDOMO Barber Studio & Barber Academy |
| Registered name | UDOMO Barber & Nail Studio (Cyprus registry ΕΕ 51454) |
| Also listed as | UDOMO Luxury Men's Grooming |
| Registered | 15 June 2020 — so 2026 is the fifth year |
| Owner / master barber | Agapios Aristodimou (ΑΓΑΠΙΟΣ ΑΡΙΣΤΟΔΗΜΟΥ) |
| Address | Hellados Avenue 75, Shop 2, 8020 Paphos, Cyprus (Λεωφόρος Ελλάδος 75) |
| Coordinates | 34.78806, 32.43315 |
| Phone / WhatsApp | +357 96 615 036 |
| Instagram | @udomobarber_studio — 1,085 followers |
| Rating | 5.0 from 141 reviews, not one below five |

### The name — this is the whole brand

The studio's own Instagram bio says:

> Barber and more. We make you feel Udomo
> •Udomo in Swahili means Prestige•

**"Udomo means prestige" is the single most important creative fact in this brief.** It is the hook for the homepage headline, the About page, and the tone of every other line. Use it. Do not bury it in a footer.

The studio's own promotional material carries two more lines worth keeping:

- **Work. Create. Grow.** — the academy strapline
- **Good barbers build great teams.** — the chair-rental line

### Opening hours

Tuesday–Saturday 08:30–19:00. **Closed Sunday and Monday.** Cyprus local time (`Asia/Nicosia`, EET/EEST — resolve DST with `Intl`, never a hard-coded offset).

### Services and prices (euro)

Confirmed on the live booking profile:

| Service | Duration | Price |
|---|---|---|
| Haircut | 30 min | from €16 |
| Scissor haircut | 30 min | €20 |
| Haircut & beard | 30 min | €20 |
| Boys' cut (under 5 and school age) | 30 min | from €13 |
| Beard trimming | 15 min | from €10 |
| Peeling face mask | 10 min | €7 |
| Waxing (nose & ears) | 5 min | from €3 |

Offered in-studio but **not** on the live booking profile — the site must label these honestly and send people to call rather than imply instant online booking:

| Service | Duration | Price |
|---|---|---|
| Wash & style | 15 min | from €5 |
| Hair colouring / grey blending | 45 min | from €25 |
| Hair design (razor patterns) | 15 min | from €10 |
| Traditional shave | 30 min | from €15 |

The Instagram story highlights confirm the service mix: **Haircuts · Designs · Hair colouring · Kids.**

### The team

| Name | Role | Rating |
|---|---|---|
| Agapios | Master barber, owner | 5.0 |
| Christos | Barber | 5.0 |
| Nikos | Barber | 5.0 |

Reviews also name **Andreas** and **Giorgos** — treat them as past or occasional staff, quote them in reviews, do not list them as current barbers.

### Reviews — quote verbatim, never paraphrase

- "Agapios is the best Barber I know 👍" — Marc S, Haircut & beard with Agapios, 3 weeks ago
- "Professional washing before and after the cut. Super chill vibe and it felt like I was in the hands of a Master" — Nikita R, Haircut with Andreas, 3 months ago
- "Top experience, top haircut!" — George K, Haircut with Agapios, 5 months ago
- "Good and fast service" — Rainer P, Haircut with Nikos, 1 week ago
- "The best" — Julian o, Haircut with Agapios, 1 month ago
- "They are the best" — Julian o, Haircut with Giorgos, 4 months ago

### Two extra business lines the site must sell

1. **UDOMO Barber Academy** — training on the working floor during real trading hours.
2. **Chair rental.** The studio's own poster lists: premium barber chairs · modern & stylish environment · fully equipped workstation · great location · join our professional team. CTA: "Apply now".

### What the studio actually looks like — build the art direction from this

Photographs of the room show: black polished marble floor with hard reflections · chrome-and-leather barber chairs, some black, some brown button-tufted · black steel shelving against white walls · bottles and product lined up · real plants (fiddle-leaf fig, trailing greenery) · a circular ring light · a glass shopfront on the avenue under a dark sign with a gold wordmark.

The logo is a circular gold emblem on black: "UDOMO" in engraved high-contrast serif caps, "BARBER STUDIO & BARBER ACADEMY" letterspaced beneath, a "5 YEARS" badge, and gold barber tools arranged around it. The only copy of it in public is a 150px avatar, which is useless on a screen. **Rebuild it as SVG** — rings, a clean crossed-scissors crest, the wordmark in Cinzel with a serif fallback, a hairline rule, the descriptor and EST. 2020 — so it is sharp at 24px in the header and at 560px as a watermark behind a section. Keep the crest simple; anything fussier turns to mud below 40px.

**So the palette is not a choice. It is the room:** near-black, bone white, polished gold, a little chrome.

---

## 3. VOICE — THE HARDEST PART TO GET RIGHT

Most barbershop websites are written by someone who has never cut hair. They say "we provide a premium grooming experience tailored to the modern gentleman". Do not write that. Nobody has ever said that out loud.

**Write like a barber who is good at his job and slightly bored of being asked about it.**

Rules:

- Short declarative sentences. Concrete nouns. Real detail over adjectives.
- Specificity is the whole trick. Not "attention to detail" but "nobody leaves until the line is right." Not "a relaxing atmosphere" but "a ring light that shows the fade honestly — because a fade should survive daylight."
- Dry wit, used sparingly and never at the reader's expense. Waxing: *"Five seconds of regret, four weeks of tidy. Everyone books it eventually."*
- Earn trust by admitting things. Say that "from" prices depend on hair. Say the booking form is not an instant confirmation. A site that admits one limitation is believed about everything else.
- Never exclamation marks. Never "nestled". Never "your journey". Never emoji in body copy.
- Every claim must trace back to §2.

Worked examples, for calibration:

> **Hero:** Prestige / *is a* / haircut
> In Swahili, *udomo* means prestige. For five years we have been cutting it into the hair of Paphos — black marble, chrome chairs, and barbers who do not rush.

> **On prices:** Prices marked **from** depend on hair length, thickness and which barber you choose. The exact figure is confirmed before we start — never after.

> **On the academy:** Most barber courses teach you on a mannequin and send you out unprepared for a Saturday morning. We do it the other way round: theory in the morning, the actual chair in the afternoon, with a master barber a metre away.

> **On values:** A barber who hides technique has a job. A barber who teaches it has a trade. We chose the second one.

---

## 4. DESIGN SYSTEM

### Colour

```
--ink-900:#050507   --ink-850:#08080B   --ink-800:#0C0C11
--ink-700:#121218   --ink-600:#1A1A21   --ink-500:#24242D
--bone-100:#FBFAF7  --bone-200:#F2EFE8  --bone-300:#DFDBD2
--mist-400:#A8A59D  --mist-500:#7D7A73
--gold-100:#F8EAC0  --gold-200:#EFD596  --gold-300:#D9B86B
--gold-400:#C29A45  --gold-500:#9A7629

--gold-grad: linear-gradient(118deg,#F8EAC0 0%,#D9B86B 38%,#A97E29 62%,#EFD596 100%);

/* the ivory ground — half the page lives here */
--bone:#EFEAE1      --bone-soft:#F6F3EC  --sand:#DED5C5
--ink-lt:#14110D    --ink-lt-2:#5A5447   --ink-lt-3:#8A8273
--gold-deep:#8A6420                      /* gold that survives a light ground */
--gold-grad-dark: linear-gradient(118deg,#B8902F,#8A6420 44%,#C9A24A 78%,#8A6420);
```

Gold is a **metal, not a colour** — always the gradient, never a flat fill, so it reads like the engraved logo. Use it for one thing at a time: a price, a rule, a single word of a headline. A page with gold everywhere looks cheap, which is the opposite of the brief.

### The single most important rule: do not build a wall of black

A page that is black from top to bottom does not read as luxury. It reads as a template. What makes expensive work feel expensive is **contrast between worlds** — a cinematic black act, then a warm ivory editorial one, then black again.

So the page alternates grounds. On the homepage: black hero → ivory story → black cinema → ivory price list → black gallery rail → ivory team → black reviews → ivory academy → black close. The `.lite` class carries the ivory ground, a multiply-blended paper grain, and a full set of token overrides so every component — buttons, rules, prices, cards, accordions, maps — re-themes itself without a single bespoke style.

A corollary, and it is not optional: **no section may be a bare dark rectangle.** Every section carries one of these — a photograph, an ivory ground, a full-bleed cinema band, or a `.panel` with the gold emblem watermarked behind it and vertical `.ribs` hairlines. If a section has none of the four, it is not finished.

### Photography is a constraint, so design around it

The studio's public images are uneven: two interior frames at 2560×1440, one portrait at 3024×4032, and the rest at 360×640 from video covers. Use the big three for the moments that fill the screen — hero, zoom-through portal, cinema bands — and keep the small ones in slots no wider than ~380px, where they are still sharp. Never scale a 360px source across a hero. Landscape frames are flagged `wide: true` in `data.js` so the vertical rail skips them rather than cropping them to a sliver.

### Type

- **Cinzel 700** — the wordmark and the 404 numeral only. Letterspacing `.28em`. This is the engraved-serif voice of the logo.
- **Playfair Display** — every headline, every price, every pull quote. Italic for the second line of a split headline, which is where the gold goes.
- **Inter 300–600** — body, UI, eyebrows, buttons.

Eyebrow labels: `.72rem`, `.34em` letterspacing, uppercase, gold, preceded by a 1px rule that fades in from transparent. Display headline clamps to `clamp(3.1rem, 10.5vw, 10.5rem)` at `line-height:.92`.

### Composition

Split headlines into two lines where the second line is italic gold — it is the signature move and it should appear on every page, exactly once.

Photography is treated, never raw: grayscale 30–45%, brightness down, and it returns to full colour on hover. Hero images sit under a two-layer veil (a radial from the bottom plus a vertical gradient) so white text always clears 7:1 contrast, and an SVG fractal-noise grain at 26% opacity in `overlay` blend stops the black from looking like flat CSS.

Sections alternate `--ink-900` and `--ink-850` with a 1px hairline between them. Radius is 2px — this brand does not have rounded corners. Pills and avatars are the only exceptions.

---

## 5. MOTION

The brief asked for endless scroll animation. The discipline is that it must never feel like a demo: every motion is slow, heavy and expensive-looking, in the `cubic-bezier(.16,1,.3,1)` family, 0.9–1.3s, and nothing bounces.

Build all of this:

1. **Preloader** — wordmark, a 1px gold progress rule, a percentage counter. Resolves on `load` or on its own timer, whichever first. It must never be able to trap a visitor.
2. **Hero entrance** — background image settles from `scale(1.18)` to `scale(1.04)` over 2.4s; headline lines rise out of `overflow:hidden` masks at 110ms intervals; sub-copy, buttons and the stat row follow at 0.5 / 0.66 / 0.85s.
3. **Reveal on scroll** — one `IntersectionObserver` driving `[data-reveal]` with variants `up · down · left · right · fade · scale · blur · mask · mask-r`. Unobserve after firing; never re-animate on scroll back.
4. **Image mask reveal** — `clip-path: inset(0 0 100% 0)` opening over 1.3s while the image inside eases from `scale(1.26)` to `scale(1)`. Use it on every editorial image.
5. **Word-by-word headline reveal** — `[data-split]` splits text into spans at runtime, each rising with a 45ms stagger.
6. **Stagger containers** — `[data-stagger="0.09"]` cascades its direct children.
7. **Parallax** — `[data-parallax="0.08"]` on band backgrounds, computed in a single rAF-throttled scroll handler, `translate3d` only.
8. **Hero scroll-zoom** — the hero image keeps scaling and drifting as you scroll past it.
9. **Counters** — the stat row and the 5.0 score count up once, cubic-eased, decimals preserved.
10. **Scroll progress** — a 2px gold rule across the top, `transform: scaleX()`.
11. **Header** — condenses from 76px to 64px past 40px of scroll, backdrop-blurs in, and hides on downward scroll past 420px.
12. **Magnetic buttons** — `[data-magnetic]` leans toward the cursor at 0.22x / 0.3x.
13. **Custom cursor** — a 9px gold dot that tracks exactly, plus a 36px ring lerping at 0.16 that swells to 62px over anything interactive. `mix-blend-mode: difference`. Pointer-coarse devices never see it.
14. **Page transitions** — a black curtain wipes up on click, the next page wipes it away. Internal links only; `mailto:`, `tel:`, `#` and `target="_blank"` pass straight through.
15. **Marquee** — a 46s infinite ribbon of services, paused on hover, with gold diamond separators, duplicated inline so the loop is seamless.
16. **Drawer** — full-screen, `clip-path` wiping down over 0.8s, nav items rising on a 60ms stagger.
17. **Button fill** — gold sweeps up from below on hover while the label flips to black.
18. **Underline wipe** — nav and text links wipe a gold rule in from the left, out to the right.
19. **Accordion** — `max-height` measured from `scrollHeight`; the plus rotates into a minus.
20. **Lightbox** — fades in, image eases up from `scale(.94)`, arrow keys and Escape bound.
21. **Footer wordmark** — an oversized UDOMO bleeding off the bottom edge in a fading gold gradient.

### The cinematic layer — `scroll.js`

The reveals above are the baseline. These are the moments people remember, and they are all **scrubbed**: tied to scroll position rather than triggered by it, so the guest is driving. One rAF loop runs every job; transforms only.

22. **The zoom-through portal.** The showpiece, and the thing to build first. A 340vh-tall `.stage` with a `100svh` sticky pin. In the middle, a photograph in an arched frame on ivory. As you scroll, the frame scales from 1 to `max(vw/pw, vh/ph) × 2.6` on an **ease-in** curve, so it accelerates into your face rather than drifting; the arch flattens to square over the first 42%; the gold ring fades by 26%; ink floods in from 55% to 90%; and the headline you land on fades up from 72%. The effect is that you fall into the picture and come out the other side inside the next section. It needs a genuinely large source image — this is what the 3024×4032 frame is for.
23. **Pinned chapters.** A sticky image column beside a scrolling text column; the nearest step to the viewport's 52% line lights up and crossfades its image.
24. **Horizontal pinned rail.** The page scrolls down, the gallery travels sideways. Height is set in JS to `trackWidth − vw + vh` so the maths is exact at any viewport. Cards are 72vh tall so they own the pinned screen — a short card leaves exactly the empty black band this brief forbids.
25. **Word-by-word illumination.** `data-lit` splits a line into words that turn from 18% opacity to full as they cross 68% of the viewport. Use once per page, on the sentence that matters most.
26. **Cinema parallax.** Full-bleed band images drift ±54px against the scroll.
27. **Generic scrub.** `data-scrub="translateY:60,-60"` for anything else.

**`prefers-reduced-motion: reduce` must switch all of it off** — one media query forcing every animation and transition to 0.01ms and every hidden element visible, plus unpinning every stage and rail so the content simply stacks. Test it. A site that ignores this is broken, not stylish.

### One trap worth writing down

The mask reveals start at `clip-path: inset(0 0 100% 0)`, which gives the element **zero area**. An `IntersectionObserver` with a ratio threshold will then never fire for them, and the image stays invisible forever. Use `threshold: 0`, and keep a timed sweep that reveals anything sitting in the viewport that the observer did not report. A missed callback must never be able to leave a hole in the page.

---

## 6. INTERNATIONALISATION — SEVEN LANGUAGES

English · Greek · Russian · German · Romanian · Italian · Spanish.

This is not decoration. Paphos is a mixed town: Greek Cypriots, a large Russian-speaking community, British and German residents, Romanian and Italian workers, Spanish-speaking visitors. Translation quality is a business outcome.

**Architecture**

- One file per language: `assets/js/lang/<code>.js`, each assigning `window.UDOMO_I18N.<code>`.
- Plain `<script>` tags, no `fetch` — so it works from `file://` with no server and no CORS.
- Flat dotted keys, identical set and identical order in all seven files. **378 keys.** A key missing in one language is a bug, not a nicety.
- Markup carries `data-i18n` (text), `data-i18n-html` (allows `<em>`/`<b>`), `data-i18n-ph` (placeholder), `data-i18n-aria`, `data-i18n-title`.
- Interpolation with `{t} {d} {n} {p} {r} {y}`, preserved exactly across every language.

**Behaviour**

Resolution order: `?lang=` → `localStorage` → `navigator.languages` → English. The choice persists, rewrites `?lang=` via `replaceState` so a link can be shared in one language, and is carried across internal navigation by the page-transition handler. Switching must update `<title>`, `<meta name="description">`, Open Graph tags, `<html lang>`, the JSON-LD block, day and month names, and re-render every data-driven component — **including mid-booking, without losing the visitor's selections.**

**Translation standard**

Translate the *attitude*, not the words. Informal register throughout (`du`, `tu`, `tú`), except Russian which stays on polite lowercase `вы`. Keep barber-trade loanwords in the form barbers in that language actually use: *skin fade*, *taper*, *textured crop*, *фейд*, *камуфляж седины*, *degradado*. Keep line lengths close to English so the layout holds. Rewrite the SEO meta strings as native search copy — a Spaniard searches "barbería en Pafos", not a translation of an English sentence. Proper nouns, prices and "Work. Create. Grow." never change.

---

## 7. BOOKING — HANDED TO FRESHA

**The site does not take bookings.** The studio's live diary lives on Fresha, and that is where every appointment is made. This is a deliberate decision by the owner, and the design follows it honestly.

**Why not a form on the page**

A form on this site cannot see the diary. It can only send a request that someone has to confirm by hand, which means a guest can ask for a slot that is already gone. Fresha sees the diary, so it shows real availability and confirms instantly. Sending people there is the better product, not the lazier one.

**Why not an iframe**

Fresha cannot be embedded. Its booking pages are served with `Content-Security-Policy: frame-ancestors 'self' https://*.fresha.com https://*.adyen.com`, so any browser will refuse to render them inside this site. Verify that before anyone proposes an embed again:

```bash
curl -sSI https://www.fresha.com/a/<slug> | grep -i content-security-policy
```

**So the integration is a hand-off, done properly**

- Every booking CTA across the site opens Fresha in a new tab.
- The link is **localised**. Fresha serves all seven of our languages, verified live: `en-GB`, `el`, `ru`, `de`, `ro`, `it`, `es`. A Greek visitor lands on the Greek booking flow. This is the part most integrations skip, and it is the part that makes it feel built rather than bolted on.
- The link is **targeted** at the step the guest asked for:

  | Intent | URL |
  |---|---|
  | Book | `/{locale}/a/{slug}/booking` |
  | Choose a barber | `/{locale}/a/{slug}/booking?employeeId=all` |
  | Full menu | `/{locale}/a/{slug}/all-offer?venue=true` |
  | Venue profile | `/{locale}/a/{slug}` |

- Fresha mints its own `cartId` server-side and exposes no stable per-service IDs, so a specific service **cannot** be preselected. Do not fake it — send the guest to the service step and let them pick.
- Every CTA carries a **real Fresha URL in `href`** as well as `data-href`, so the site still works with JavaScript off; `renderFresha()` only swaps in the right locale.
- `booking.html` stays as a gateway page: the full price list and the barbers, so a guest decides here and arrives at Fresha knowing what they want — then phone, WhatsApp, hours and address for anyone who would rather talk to a person.

**Rules that still apply**

- Never fabricate availability of any kind on this site.
- Never imply the site itself confirms anything.
- `data.js → fresha.slug` is the single place the listing is identified. If the Fresha listing ever moves, that one line is the fix.

---

## 8. PAGES

| File | Contains |
|---|---|
| `index.html` | Hero · marquee · the name/meaning · why-us grid · popular services · team · gallery · academy teaser · reviews · hours and map · CTA band |
| `services.html` | Full price list by category · what's included · price FAQ |
| `team.html` | Three barber cards · the master · reviews · chair-rental invitation |
| `gallery.html` | Filterable masonry · lightbox · Instagram CTA |
| `academy.html` | How it works · three courses · chair rental with the studio's own six bullets |
| `about.html` | Five-paragraph story · motto · four values · 2020→2026 timeline · team |
| `booking.html` | Fresha hand-off · full price list · barbers · phone and hours |
| `contact.html` | Details · hours with live status · form · map · eight-question FAQ |
| `404.html` | Oversized gold numeral, two ways back |

Shared chrome lives in `_parts/` and `build.sh` regenerates every page, so the nav is edited once. The built pages are plain standalone HTML — the build step is a convenience, never a deployment requirement.

---

## 9. TECHNICAL REQUIREMENTS

- **SEO** — unique localised `<title>` and description per page, canonical URLs, Open Graph, `hreflang` for all seven languages plus `x-default`, a sitemap carrying every language variant, `robots.txt`.
- **Structured data** — `HairSalon` JSON-LD injected at runtime and re-injected on language change: address, geo, `openingHoursSpecification`, `aggregateRating` (5.0 / 141), founder, founding date, `sameAs`, and an `OfferCatalog` of every service with its price.
- **Accessibility** — semantic landmarks, visible focus rings, `aria-current` on the active nav item, labelled form fields, alt text on every image, keyboard-operable lightbox and accordion, and a reduced-motion path that actually works.
- **Performance** — no libraries at all. One rAF-throttled scroll handler for the whole page. `loading="lazy"` everywhere below the fold, `fetchpriority="high"` on the hero. Explicit `width`/`height` so nothing shifts.
- **Data** — every business fact lives in `assets/js/data.js`. Changing a price is a one-line edit that updates the price list, the booking wizard, the footer and the structured data at once. **Never hard-code a price, a name or an opening hour into markup.**

---

## 10. QUALITY BAR

Before calling it finished, all of this must be true:

- [ ] All seven language files parse, and every one has exactly the same key set in the same order as English.
- [ ] Every `data-i18n` key used in markup exists in the dictionary.
- [ ] Switching language rewrites the Fresha links to that language's Fresha locale.
- [ ] Every booking CTA opens Fresha, in the visitor's language, in a new tab.
- [ ] Every booking CTA still carries a working Fresha URL with JavaScript disabled.
- [ ] No section anywhere is a bare dark rectangle.
- [ ] `prefers-reduced-motion` silences the whole site.
- [ ] Every page works on a 375px viewport.
- [ ] No console errors on any page in any language.
- [ ] No sentence anywhere states something §2 does not support.

---

## 11. RULES THAT MUST NEVER BREAK

1. Every fact on the page traces to §2.
2. No fabricated availability, scarcity, urgency or reviews.
3. "From" prices are always labelled, and the total is approximate when any is present.
4. The site never pretends to take or confirm a booking; Fresha does that.
5. Every Fresha link works without JavaScript and opens in a new tab.
6. Reduced motion is honoured completely.
7. The seven languages stay in lockstep — no partial translations shipped.
8. `data.js` is the only place business facts live.
9. Gold is always the gradient, and always restrained.
10. Nothing on the site is written in the voice of a marketing department.

---

## 12. WHAT THE OWNER MUST SUPPLY BEFORE LAUNCH

These are the only unknowns, and they are all marked in the code:

- A real email address (`data.js` carries a placeholder).
- The domain (`udomomensgrooming.com` no longer resolves; canonical URLs and the sitemap assume `udomobarberstudio.com`).
- Confirmation of the four in-studio prices listed as unverified in §2.
- Higher-resolution photography if available — the current images came from public listings and are adequate, not ideal.
- Nothing for booking: it runs on the studio's existing Fresha listing. If that listing ever moves, change `fresha.slug` in `data.js`.
