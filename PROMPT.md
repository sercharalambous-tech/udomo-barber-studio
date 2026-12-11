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

> **v3, after two rejected attempts.** v1 was black everywhere. v2 added an ivory
> ground but kept a metallic gold gradient, and the verdict was blunt: it looked
> cheap. The lesson is written down here so nobody repeats it.

### The two things that made it look cheap

1. **A metallic gradient used as a colour.** A gold gradient on type and buttons
   reads as a template, not as craft. The accent must be **one flat ochre**, and
   never a gradient on text.
2. **Near-black as the page ground.** Dark is dramatic for one section and
   oppressive for ten. Paper is the ground; dark is a guest.

### Colour

```
--paper:#F7F2E7   --paper-2:#FCF9F2  --paper-3:#FFFFFF
--sand:#EEE4D1    --sand-2:#E2D5BC
--ink:#1B1815     --ink-2:#423C34    --ink-3:#6E6659   --ink-4:#9C9284
--ochre:#B07D22   --ochre-lt:#D2A03A --ochre-pale:#F2E5C8
```

Ink is a warm espresso, never `#000`. Ochre appears on about a dozen elements per
page: the eyebrow, one italic phrase per headline, prices, the chip icons, the
primary button, the today row in the hours table. That is the entire budget.

### Shape and depth

Corners are generous — 16px on cards, 24px on large ones, 32px on the CTA block;
buttons are full pills. Shadows are nearly invisible: a 1px hairline plus a wide,
very soft drop. The sharp 2px corners and heavy borders of v1 read as stiff.

### The signature move

Every headline is a serif line with **one italic ochre phrase** inside it:
*What happens **in the chair***, *Find the **chair***, *141 reviews. **Not one
below five.*** Once per section, and the only decoration the headline gets.

### Dark is a guest

Exactly two dark areas per page: the hero, which is a photograph and so has to
be, and one `.ink` section — the reviews. Everything else is paper. A third dark
block means the page has drifted back to v1.

### Photography is a constraint, so design around it

The studio's public images are uneven: two interiors at 2560×1440, one portrait
at 3024×4032, the rest at 360×640 from video covers. The big three carry the
hero. The small ones live in cards no wider than ~380px, where they stay sharp.
Never stretch a 360px source across a hero. Landscape frames are flagged
`wide: true` in `data.js`.

### Type

- **Playfair Display 600** — every headline, price and pull quote.
  Letter-spacing `-.022em`, line-height `1.02`. Italic carries the ochre phrase.
- **Inter** — body, UI, eyebrows, buttons, labels.

Two families, no third. Cinzel went out with v2: another display face was one
flourish too many.

### Length

The homepage is **seven sections and about seven viewports**. v2 ran to twenty
and the owner said so. Hero · ribbon · menu · why · reviews · visit · close.
If a section is not one of those, it belongs on an inner page.


## 5. MOTION

v2 shipped a zoom-through portal, a pinned horizontal rail and word-by-word
illumination. The owner removed the portal on sight and the reference sites they
chose use none of it. **Restraint is the brief now.**

What stays:

1. **Reveal on scroll** — `data-r` fades an element up 22px; `data-rs` cascades
   its children at 70ms. One IntersectionObserver, `threshold: 0`, unobserved
   after firing, plus a timed sweep so a missed callback can never leave a hole.
2. **Hero cross-fade** — three frames, 6s apart, 1.3s fade, a very slow scale
   from 1.03 to 1.10. Dots mark the position.
3. **Ribbon** — a 52s marquee of real review lines and service names, paused on
   hover, duplicated inline so the loop is seamless.
4. **Header** — transparent over the hero, solid paper with a hairline past 24px.
5. **Hover** — cards lift 3px, buttons lift 2px, links widen their gap, team
   portraits desaturate back toward colour. Nothing else moves.

`prefers-reduced-motion: reduce` switches all of it off.

One trap worth keeping: an element that starts at zero area — a clipped reveal —
never satisfies a ratio threshold, so use `threshold: 0` and keep the sweep.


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
- There is no booking page on the site. Every CTA opens Fresha directly; an interstitial that explains Fresha is a detour, and it duplicated the menu, the hours and the contact details.

**Rules that still apply**

- Never fabricate availability of any kind on this site.
- Never imply the site itself confirms anything.
- `data.js → fresha.slug` is the single place the listing is identified. If the Fresha listing ever moves, that one line is the fix.

---

## 8. PAGES

| File | Contains |
|---|---|
| `index.html` | Hero · ribbon · menu · why · reviews · visit · close — seven sections, no more |
| `services.html` | The full menu as a bento grid, the "from" note, one CTA. Nothing else |
| `team.html` | Three barber cards and the chair-rental invitation |
| `gallery.html` | Filterable masonry · lightbox · Instagram CTA |
| `academy.html` | How it works · three courses · chair rental with the studio's own six bullets |
| `about.html` | The story, two photographs, the motto, four values |
| `contact.html` | Details, hours, the only map, the form, the only FAQ |
| `404.html` | Oversized gold numeral, two ways back |

### One block, one home

Every repeated block was cut back to a single page, because a visitor who meets
the same price list three times stops reading it:

| Block | Lives on |
|---|---|
| Price list | `services.html` (four most-booked on the homepage) |
| Reviews | the homepage |
| Team | `team.html` |
| Opening hours | the homepage and `contact.html` |
| FAQ | `contact.html` |
| Map | `contact.html` only — an iframe is the slowest thing on a page |
| Ribbon | the homepage |

`booking.html` was deleted outright. Once every CTA goes straight to Fresha, a
page that explains Fresha is a detour that also repeated the menu, the hours and
the contact details.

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
