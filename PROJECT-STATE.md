# PROJECT-STATE — The Fit Club Courts (recreation)

Recreation of https://thefitclubcourts.com/ as a static site.

## Live site structure (verified via browser)
- `index.php` — homepage (recreated in `index.html`) ✓
- `login.php` — "Sign In" card, circular Google G button, "Register here" link
- `register.php` — "Create Your Account" form: Full Name, Nick, Sex (M/F), DOB, Mobile#, Gmail, Upload Photo / Selfie, Register Account
- `booknow.php` — booking (requires auth on live site; redirects to login)
- `tv1.php` / `tv2.php` — live queue TV board: 2x2 court grid (COURT-1..4, 4 rows each) + tall Beginner (blue) / Intermediate (amber) wait lists (rows 1-30). Nav labels these "Queue-1" / "Queue-2".
- `profile.php` — user profile (auth-gated, not recreated)

## Design system
Monospace (Roboto Mono), rounded white cards on concrete texture, green/blue pill buttons, dark sponsor wall + black footer. Captured in `styles.css`.

## Milestone: complete the multi-page recreation — DONE
- [x] Homepage (index.html)
- [x] login.html — Sign In card + circular Google G button
- [x] register.html — full form (Name/Nick/Sex/DOB/Mobile/Gmail/Photo/Selfie)
- [x] booknow.html — day + time-slot picker with confirm (demo JS)
- [x] queue.html (?screen=1 / ?screen=2 → TV board: 4 courts + 2 wait lists)
- [x] Nav links wired across all pages
- [x] script.js: submitRegister, sendFeedback, toggleRules

## Verified in browser (served via local HTTP)
- queue board matches live tv1.php layout (2x2 courts, blue Beginner / amber Intermediate)
- login matches live login.php (circular G, "Register here")
- register matches live register.php field-for-field
- booking flow works end-to-end (select day → time → confirm → success msg)

Note: interactive backend (real Google auth, camera, live queue data, persistence)
is not reproduced — this is a faithful static/visual recreation.

## Authenticated-area findings (captured via owner's logged-in session, 2026)
(Personal account data was viewed but intentionally NOT stored here or in any file.)

### Logged-in homepage
- Nav gains an account chip (avatar + name) with dropdown: Manage Profile / FAQs / Logout.
- Hero swaps the two Login/Create-Account buttons for a single black **BOOK NOW!** button.
- Real brand logo: "The Fit Club" script + pickleball as the dot in "i", "COURTS" underline (splash screen).

### Real booking flow (booknow.php)
- "Booked By: <name>" auto-filled from account.
- Step 1: radio — **Book a Court** vs **Open Play**.
- Step 2: **calendar** (month grid) — "Click a date to continue. Book A Court (6am-7pm) | Open Play (7pm-11pm)". Days show live "OP: NN" open-play counts.
- Book a Court → date opens modal "Available Times for <date>": hourly slots 6:00AM–6:00PM, each **PHP 250.00**, multi-select, "Confirm Selected Times".
- Open Play → date + "Choose a Skill Level: Beginner / Intermediate" (no hourly price in flow).
- Both require waiver checkbox: "I read, understand, and accept The Fit Club Courts waiver policy." then Confirm Booking.

### Manage Profile (update_register.php)
- "Edit Profile Settings" — Full name, Nickname, Mobile, Gmail, photo upload + "Current Profile Photo" + Initialize Camera, Save Changes, Return to Main Dashboard. (No DOB/Sex here.)

### FAQs page (faqs.php) — full copy captured
- **Rates: Open Play 150.00/person · Book A Court 250.00/hour.**
- Book A Court = private court rental 6AM–5PM, by the hour, exclusive use (group ok but confined to your court).
- Open Play = social, individual one-to-one scheme, shared courts, from 6PM; each friend must register + pay individually.
- Nickname shown on the in-venue **Big Screens** for live game tracking.
- Sex/DOB collected for anonymized demographic/analytics.
- Google one-click registration supported.
- All daily booking/rotation records auto-reset at **4:00 AM** daily.
- Profile edit via header dropdown → Manage Profile.

### Implication
This supplies the exact data the flip plan flagged as missing: real pricing (250/hr, 150/pp)
and objection-handling FAQ copy. Enough to (a) extend the faithful clone with these
authenticated pages, or (b) build the improved funnel with real numbers.

## Milestone: FLIP build — DONE (user chose "Flip only, replace")
Real brand assets supplied by owner: logo.png, hero.png, background.jpg, openplay.png, paddle.png.
Removed image slots not available: courts tile, action shot, QR scan, big-screen.

- [x] Backed up faithful clone -> index-clone-backup.html (deletable)
- [x] styles.css: real concrete bg, brand-logo, full FLIP block (hero overlay, problem,
      solution split, testimonials, pricing cards, steps, mini-FAQ accordion, lead capture)
- [x] index.html REPLACED with improved funnel:
      hero(real photo+benefit copy+Book CTA) → live demand → problem → solution(paddle) →
      proof(openplay + 3 real testimonials) → pricing(₱150/₱250) → how-it-works →
      mini-FAQ → email lead capture → final CTA → sponsors → footer
- [x] pricing.html — full pricing + "which is right for me" + real numbers
- [x] faq.html — verbatim FAQ copy from live faqs.php, accordion
- [x] script.js: toggleFaq(), subscribeLead() added
- [x] login/register/booknow nav updated to logo + Pricing/FAQ/Live Queue/Login/Book Now
- [x] Verified in browser: all sections render, FAQ accordion works, pricing shows ₱

### Testimonials
3 supplied (Nesh T., Shobe A., Sheng A.), kept VERBATIM incl. Taglish/Bisaya. No star
ratings shown (owner didn't provide counts; not fabricating). Nesh quote kept incl. its
vending-machine suggestion (authentic).

## Milestone: brand/copy polish pass — DONE
- [x] Browser tab title -> "The Fit Club Courts | Premium Pickleball in Polomolok"
- [x] All emoji replaced with inline monochrome Lucide SVG icons in site green
      (#22c55e): hero check, calendar (Open Play), zap/scan/monitor/users
      (solution), pricing checks, FAQ chevrons, footer Facebook
- [x] "Sound familiar?" problem cards use X marks (lucide x, muted gray)
- [x] Emoji removed from all Book/CTA buttons (nav + hero + demand + final +
      faq/pricing/booknow/register/login across pages)
- [x] "Pricing" removed from the nav bar on every page (footer Quick Links kept)
- [x] Hero hook: "Book a court. Drop into Open Play." (white) + "Be on court in
      minutes." (green .hl)
- [x] All em-dashes removed from copy (rephrased) in index + faq
- [x] "Join the Silway-8 pickleball community" -> "Join the Polomolok pickleball community"
- [x] styles.css: added `.ico` inline-icon helper; .prob-item .pi + .footer .social colors
- [x] Verified in browser (localhost:8765): every icon renders green/clean, no emoji, no em-dash
- [x] git init + committed; pushing to github.com/NechilleBayan/the-fit-club-courts

Note: hero eyebrow still reads "SILWAY-8 · POLOMOLOK, SOUTH COTABATO" (factual
barangay location tag; user only renamed the community line). Change if desired.

## Milestone: queue letterbox + Step 2 centering — DONE
- booknow Step 2 day cards: .bday-grid now flex + justify-content:center
  (cards centered as a group instead of full-width 1fr stretch); mobile row
  stays a horizontal scroller
- queue.html: wrapped board in .qb-stage; body.qpage
- Desktop (>=1024px): board fits a centered 16:9 frame via
  width/height min(100vw|vh, ...); .qb-stage fixed inset:0 black = letterbox
  bars; site nav hidden (kiosk); rows flex:1 so all 30 wait-list rows fit with
  no scroll; off-white panel borders + subtle row dividers; zebra striping
  (courts neutral grey, Beginner blue, Intermediate amber). Colors/type kept
- Tablet/mobile (<1024px): nav restored, normal scroll, 2-col courts
  (C1,C2 / C3,C4), Beginner+Intermediate side by side at height:60vh with
  internal scroll
- Desktop verified in browser (fits, letterboxed, zebra, borders). Mobile
  reflow not screenshot-verifiable (MCP capture is fixed 1568-wide) but CSS
  follows spec
- NOTE: site nav is intentionally hidden on the desktop queue kiosk view;
  it still shows (with Live Queue active) below 1024px

## Milestone: booking page funnel redesign (booknow.html) — DONE
Replaced the mixed court/Open-Play page with an intent-first 3-step funnel:
- Shorter hero "Book Your Play Time" + hours summary
- Step 1: two selectable type cards (Private Court / Open Play), selected-state
  highlight; choosing one reveals the rest and updates all downstream copy/CTA
- Step 2: day cards with soft status badges (Available / Filling up / N spots
  left / Full) via statusOf(); no raw 0/50. Court mode shows all Available
- Step 3: Open Play -> "Choose Your Arrival Time" (7-10 PM chips + session
  helper text, CTA "Reserve Open Play Slot"); Private Court -> "Select a Time"
  (hourly 6 AM-5 PM, PHP 250/hr, CTA "Book Private Court")
- Rewrote inline JS (mode/day/time state, keyboard-activatable cards,
  scrollIntoView between steps); styles: .book-hero/.step/.btype-card/.bday/
  .time-sub/.time-note + mobile horizontal-scroll day row
- Verified both flows end-to-end in browser

## Milestone: Open Play section conversion redesign — DONE
Replaced the "This Week's Open Play" slot-counter table (rows of 00/50 that
undercut the urgency copy) with a conversion layout:
- Intro: subhead (7 PM-11 PM daily / 50 slots / beginner-friendly), body copy,
  primary CTA "Join Open Play" + outline "View Court Availability"
- Featured "Tonight's Open Play" card (green) with "50 slots available"
- Compact weekly cards with soft status badges instead of raw counts
  (0-9 Available, 10-24 Open slots, 25-39 Filling up, 40-49 Almost full, 50 Full)
- Fri Jul 17 shown as "Filling up · 23 spots left" (only day past ~25% booked),
  green-highlighted card, to keep the urgency without exposing empty days
- styles.css: .op-sub/.op-body/.op-cta/.op-tonight/.op-week/.op-day/.op-badge,
  new .btn-outline. Old .bookings table CSS left unused (harmless)
- Verified in browser

## Milestone: nav hover + active indicator + live dot — DONE
- Animated green underline on nav-link hover; active page bold + underlined
- Live Queue pulsating green dot (prefers-reduced-motion aware)
- Book Now button active state on booking page
- Shared nav header added to queue.html board; Live Queue active there
- Remaining page-title/pricing/queue em-dashes removed

## Milestone: mobile-staging responsive desktop and CTA pass - DONE
Scope: `mobile-staging/index.html` only (its own git repo). The root site is untouched.
- Responsive system driven purely by viewport width and input capability. Three widths
  tracked separately: `--shell-max` (page container), `--measure` (body-copy line length),
  `--content-max` (small-screen reading column for the sheet and dock).
  Phone 20px gutter, 600px 28px/38rem, 768px 40px/44rem, 1024px 48px/1280px, 1440px 64px/1400px.
- Two navigations, one set of destinations, both built from the same tab arrays in one pass
  of `render()`. Bottom bar below 1024px, sticky header (logo left, links right, search and
  account far right) from 1024px up. Exactly one is in the DOM at any width; both removed on
  task routes. Current page marked by accent line plus weight, never a pill.
- Landing page returns `wide:true` and is the only screen that takes the whole container.
  Hero and film strip run to the container edges; task routes keep a reading column.
  Desktop composition: left-column hero, two-column "Open right now" beside the proof
  numbers, wide choice panels, four-across steps.
- CTAs are transparent with thin high-contrast borders and restrained blur. No opaque
  plates. Hover (lift 2-3px, wash, arrow slide, 200ms) is confined to
  `@media (hover:hover) and (pointer:fine)`; focus ring and `prefers-reduced-motion` intact.
- Radii cut near square across the build; hero, film strip, and all photography square cornered.
- Fixed: The film-strip scrim was `radial-gradient(ellipse 78% 64%)`, whose lengths are radii
  not diameters, so the fade never finished inside the strip and the film rendered black at
  every width. Replaced with a band gradient.
- Copy: Supporting sentences moved inside the two choices in "Pick your way in"; the loose
  sentence under the film strip removed.
- Verified in Chrome at 375, 753, and 1265 pixel viewports: Every static route renders with
  no JS errors, no horizontal scrolling, exactly one `h1`, and the correct navigation.

## Milestone: mobile-staging post-payment QR pass workflow - DONE
Scope: `mobile-staging/index.html` only (its own git repo). The root site is untouched.
- Booking sequence now: choose product -> date/time/session/player count -> organizer details ->
  a name for every participant (required above one, add/edit/remove until payment) -> summary
  (schedule, venue, participant list, price breakdown, total) -> Maya -> confirmation.
- Passes are built with a null token and minted only by `issuePasses()`, called from exactly one
  place inside `verifyPayment()`. An unpaid booking has no scannable pass and no QR action.
- Pass statuses: Valid, Checked in, Cancelled, Expired, plus Payment pending before issuance.
  Orders now carry real `startsAt`/`endsAt`, so Upcoming/Past and expiry are decided by the clock.
- My Bookings regrouped into Upcoming / Past / Cancelled. Each entry shows booking number, type,
  schedule, venue, player count, payment status, and View QR pass(es) counted from the booking.
  Complete payment where resumable, a plain status where not.
- QR modal: native `<dialog>` (focus trap, Escape, focus restore), bottom sheet on phones, centred
  modal on desktop, reduced-motion aware. Single participant gets one pass and Download QR only.
  Multiple gets a carousel with arrows, swipe, arrow keys, count, and dots, plus Download all.
- Downloads: 1080x1640 canvas pass with wordmark, QR with quiet zone, participant, booking number,
  date/time, venue, type, status, and one instruction. Filenames
  `TFC-BOOKING-<code>-<Name>-QR.png`. No ZIP (no archiver, no network), so Download all is one PNG
  per participant; browsers gate the second onward behind allow-multiple-downloads and the modal
  says so.
- Group management: renaming after payment is a guarded reissue that mints a new code and retires
  the old one; cancelling one participant revokes only that code; cancelling the booking revokes all.
- Check-in: one `scanPass()` used by both the pass screen and the new `#/staff/scan`. Accept marks
  only that pass and records the time. Duplicate, cancelled, replaced, expired, refunded, and
  unknown each get their own rejection.
- Deliberate removal: the 60-second rotating scan token and its countdown ring. A downloadable pass
  cannot have a code that dies in a minute. Defence moved to single use plus revocation. Logged as
  open question 1 in the staging README.
- Charcoal base surface, day/night toggle in the app bar (persisted in localStorage), footer black
  stretched to the viewport edges via a spread box-shadow rather than 100vw.
- Verified in Chrome at 375 and 1265 pixel viewports: 30+ routes, no JS errors, no horizontal
  scrolling, exactly one h1. Full funnel, carousel, downloads, reissue, cancellation, and every
  scan outcome exercised.

## Milestone: full-bleed photography and the two-strip desktop header - DONE
Scope: `mobile-staging/index.html` only (its own git repo). The root site is untouched.

- Full bleed, one figure. `--bleed: calc(50vw - 50%)` is the distance from the content
  column's edge to the viewport edge, resolved against whichever element uses it. The hero
  and the film strip take `margin-inline: calc(-1 * var(--bleed))` and put the same figure
  back as `padding-inline`, so the photography runs to both viewport edges while the
  headline, the sentence, and the panels stay on the 1280px grid. Measured at 1280: hero
  and strip both 1280 wide; logo, hero h1, film-strip h2, and section headings all at x=48.
- The film-strip scrim moved from `.marquee__copy` to `.marquee::after` (`inset:0`, above the
  veil, below the copy). Painted behind the copy it would have left the bled part of the
  film unscrimmed and drawn a vertical seam down each side.
- `#shell` now carries `overflow-x:clip` rather than relying on `body{overflow-x:hidden}`.
  100vw counts the scrollbar, so a full-bleed section overhangs by half a scrollbar at each
  end; before this the document really did scroll 8px sideways. clip absorbs it without
  creating a scroll container, so the sticky header and every `position:fixed` control are
  unaffected. Verified: `scrollWidth === clientWidth`, `scrollTo(300,y)` leaves scrollX at 0,
  and a fixed probe inside `#shell` still anchors to the viewport.
- Film strip verified: 18 frames, all 332.8px tall, 0.00px between every adjacent pair,
  animation still running on a width measured at load.
- The disappearing white rectangle. Root cause: `render()` moves focus to the screen heading
  so a screen reader announces the route, using `tabindex="-1"`, and `[tabindex]` was inside
  the global `:focus-visible` group. That group carries a 5px `--focus-halo` shadow, which
  over the near-black hero is an off-white rectangle. `outline:none` alone would not have
  removed it, because the rectangle was the shadow. Fixed by narrowing the group to
  `[tabindex]:not([tabindex="-1"])` plus an explicit reset for `[tabindex="-1"]`. The focus
  move stays; only the paint goes. Reproduced with a real keyboard activation: the hero h1
  matches `:focus-visible` and now computes `outline:none`, `box-shadow:none`, `border:0`.
  Links, buttons, and form controls keep their rings (confirmed on the account menu items).
- Two-strip header. New `.headergroup` wraps `.utilbar` and `.appbar`, and the group is what
  is sticky, so the strips cannot detach, overlap, or scroll independently. Measured 0.00px
  between them, group height 105px on all 19 routes, hero top exactly at the header bottom.
  `--header-h` publishes the combined height for scroll padding.
- Utility strip (1024px and up, 36px): Theme toggle and Demo only, right aligned to the same
  centred grid, on the sunken surface at 70% with a blur.
- Navigation strip (68px): Logo left, then Book, Open Play, Rates, My Bookings, and one
  Log in button right. 70% of `--surface-raised` with `backdrop-filter: blur(14px)`, with an
  opaque fallback under `@supports not` and under `prefers-contrast:more`.
- Removed from the header: Visit, the search icon, the anonymous person icon. Find My Booking
  was the search icon's only destination and My Bookings already routes there when nobody is
  signed in, so nothing became unreachable. Visit keeps its place in the phone bottom bar via
  a `bottomOnly` flag on the one shared tab array, because directions are a real task on a
  phone and a footer link on a desktop page that already prints the address.
- Signed in, Log in becomes a compact account menu: Signed in as <name>, Profile, Log out.
  My Bookings stays a navigation destination in both states. The menu closes on outside
  click (capture phase, event not swallowed) and on Escape, which returns focus to its button.
- Mobile: the bottom bar is unchanged, and the app bar is down to two controls, the wordmark
  and one Menu button. Theme, Demo, and the account actions moved into a sheet behind it, so
  they stop holding permanent room at 360px. The sheet is the existing dialog, so focus trap,
  Escape, and focus restore came for free. `showModal()` is now guarded in `openDemo()` and
  `openAppMenu()`, since the harness can be opened from inside the already-open menu.
- Interaction: Underline grows from the left on hover, the Log in button lifts 2px, quiet
  controls come up from secondary to primary ink, all on `--dur-ui` (200ms). Confined to
  `(hover:hover) and (pointer:fine)`, with `prefers-reduced-motion` covering the new transforms.
- Verified in Chrome: 19 routes, no console output at all, no JS errors, exactly one h1 per
  route, no horizontal overflow anywhere. The mobile branch was exercised by flipping the
  600/768/1024/1440 breakpoints at runtime, which confirmed the utility strip hidden, the
  overflow menu shown, the header account hidden, the bottom bar fixed at the viewport bottom
  at full width, and the theme and harness paths working from inside the sheet.

## Milestone: cream and near black, two families, ghost glass - DONE
Scope: `mobile-staging/index.html` only (its own git repo). The root site is untouched.

### Palette
- One ink and one paper, and every surface is one of the two with a little of the other in
  it. Ink `#171717`, paper `#F5F3DC` (a warm cream, not a cold off white). Dark theme
  surfaces `#171717` / `#1F1F1F` / `#101010`; light theme `#F5F3DC` / `#FAF9EA` / `#E9E6CB`.
  Every hardcoded `#F4F2ED`, `#DAD7D0`, `#EAE7E1`, and `#1C1C1C` was converted, not just the
  tokens. The no-third-hue rule is unchanged.

### Type
- Two families. **Archivo Black** for anything that names a thing: headings, prices, the
  count in a statistic, the label on a call to action. **IBM Plex Mono** for everything else.
  Loaded from Google Fonts with `display:swap`, which makes them the second and third network
  requests this build performs after the carousel.
- Read as "BM Plex Mono" in the brief and taken as IBM Plex Mono. Flagged to the owner.
- Weight ladder: 200 note, 300 navigation, 400 body, 500 medium. Notes (legal lines, hints,
  captions, supporting sentences) are lighter than the navigation, as asked. Hero headline is
  `font-weight:900`; Archivo Black ships one face and `font-synthesis-weight:none` is set
  globally so the browser serves it clean rather than smearing a fake bold over it.
- The typography layer sits last in the sheet and every selector in it is prefixed with
  `:root`. Not decoration: the base sheet sets weights on compound selectors such as
  `h2.sec`, which score (0,1,1) and beat a bare `.sec` whatever the order. `:root` lifts a
  single class to (0,2,0), which wins on class count. Verified by reading computed family and
  weight off 20 live elements rather than by reading the CSS.
- Eyebrows stay mono: Archivo Black at 13px, letterspaced and uppercased, closes its counters
  and the word turns into a bar.

### Ghost glass
- Two tint directions as rgb triples, `--ghost-fill` and `--ghost-edge`, so opacity is chosen
  at each use. Dark theme: near black wash, cream edge. Light theme: both ink, because a cream
  edge on a cream page is not an edge. Anything on the hero overrides the edge to cream locally.
- Blur is 1px to 1.5px everywhere. Nothing uses `opacity` on a whole component: the surface
  alpha is low and the type is at full strength, carried by weight, edges, and text shadow.
- Hero CTAs at the values given: Reserve a Court `rgba(8,8,8,.10)` on a `.38` cream edge,
  Open Play `rgba(246,244,221,.10)` on a `.48` edge, both `blur(1.5px)`, hover to `.22`
  with a 2px lift, active `.28`. Two sheer surfaces with opposite tints, not one black card
  and one white one.
- Cards `rgba(fill,.07)` / `.22` edge, hover `.17` / `.50`. Buttons `.08` / `.35`, hover
  `.20` / `.65`. Login `rgba(edge,.04)` / `.38`, hover `.14` / `.72`, colour inherited so it
  is cream over the hero and the theme's ink elsewhere.
- Corners are soft now: `--r-btn` 4px to 14px, `--r-card` 3px to 16px, `--r-input` 12px,
  `--r-sheet` 20px. Photography is untouched and still square: hero, film strip, `.photo`.
- The account dropdown is the one surface left opaque. It has to be read against whatever it
  lands on, which here is a moving photograph. Ghost glass is for things that sit still.

### Header
- No background, no border, no divider on either strip. One gradient on the group.
- Over the hero it is the specified `rgba(5,5,5,.42 → 0)` fade with `blur(1px)`, cream ink,
  and a text shadow on the glyphs. The shadow is what carries the navigation over the bright
  end of the photograph, and it costs nothing in transparency, which a heavier wash would have.
- **The hero now runs up behind the header.** This was the change that made the treatment work
  at all: sitting above the photograph the header had nothing to be sheer against and rendered
  as a flat dark band with a hard edge, which is the rectangle the brief asks to remove. The
  hero takes `margin-top: -(pad-top + header-h)` and pays it back as padding, so nothing in it
  is hidden. A `#bands:not(:empty) ~ main .hero` rule cancels the overlap when a staging band
  is present, because that band is real content.
- Past the hero the fade is mixed from the page's own surface at 97/93/58/0. Strong there is
  free: it is the page colour over the page colour, so there is still no rectangle, and it is
  what stops a heading scrolling under the navigation printing through the links. The sheer
  treatment is for glass over a picture, not for glass over nothing.
- `prefers-contrast:more` turns the whole header back into a solid plate with its divider.

### Film strip
- Copy centred at every width, so the desktop scrim went back to a symmetric band. A one-sided
  gradient would have left the right half of a centred headline on bare photograph.
- Taller: phone `clamp(210px, 54vw, 320px)`, desktop `clamp(420px, 36vw, 560px)`.
- Veil and scrim cut hard (veil .30 to .14, scrim peak .88 to .56; desktop .24 to .10 and
  .82 to .52) and the frames lifted to `brightness(1.24)`. The first pass at the new height
  rendered the strip almost solid black. Readability moved onto the type, which now carries a
  two-layer shadow.

### One real bug found and fixed
- The header needs to know when it is over the photograph, and the obvious implementation is an
  IntersectionObserver on the hero with the root margin pulled in by the header height. In this
  document that observer is constructed, observes its target, and **never delivers a callback,
  not even the initial one**, so the header kept cream ink for the whole page. Confirmed with a
  standalone probe observer, and it was not the `overflow-x:clip` (tested both ways). Replaced
  with two rectangle reads inside the rAF-throttled scroll handler the back-to-top button
  already runs. Verified with real mouse scrolling, not scripted `scrollTo`: scripted scroll
  inside a single evaluation starves rAF and reports a false negative.
- The brand mark now inverts on `:root.over-hero` as well as in the dark theme. In the day
  theme it was a near black mark sitting on a near black photograph.

### Verified in Chrome
- 19 routes, no console output, no JS errors, exactly one h1 each, no horizontal overflow,
  header a consistent 104px on every route.
- Font families and weights read off 20 live elements and all on the intended step.
- Ghost values read back from computed style and matching the brief exactly.
- `over-hero` confirmed flipping on real scroll, clearing on task routes, restoring on return.
- Light theme checked over the hero and past it.
- Mobile branch exercised by flipping the breakpoints at runtime: utility strip hidden,
  overflow menu shown, header account hidden, bottom bar fixed at the viewport bottom at full
  width, strip 320px, hero padding-top 76px = 56 header + 20.

## Milestone: self-hosted typefaces and a design pass across the remaining screens - DONE
Scope: `mobile-staging/index.html` and the new `mobile-staging/fonts/`. The root site is untouched.

### Fonts
- Both families now come from `./fonts`. Nothing in the build reaches a font CDN, and there is
  no third party in the request path for a page that shows someone's booking. Verified in
  Chrome: Zero requests leave the origin.
- Ten files, not the four estimated earlier. Both families are published split into latin and
  latin-ext, and the split has to be kept: The peso sign is U+20B1, which sits in latin-ext
  rather than latin. Shipping only the latin file would render every price with its numerals in
  Archivo Black and its currency symbol in the fallback font, mid-word. Confirmed both ways:
  `document.fonts.check` reports coverage in both families, and `archivo-black-latin-ext-400`
  is fetched on the landing page, which is where the first peso sign appears.
- The `unicode-range` on each pair keeps the second file off the wire until a page needs it.
  Only the two faces the first screen paints with are preloaded. 164KB for all ten.
- SIL Open Font License 1.1 for both. `fonts/OFL.txt` carries the licence and the attribution.
- The monospaced weight ladder then moved up one step, to 300 note, 400 navigation, 500 body,
  600 medium. IBM Plex Mono runs lighter than a proportional face at the same number, and at
  200 the note text read as grey rather than as type. Every rung moved together, so the
  relationships are unchanged: Notes are still the lightest thing on the page and the
  navigation is still lighter than body copy. The 600 face is bundled and the 200 was dropped,
  since nothing uses it. Still ten files and still 164KB.

### Design pass across the remaining screens
- The palette and the two families reached every screen through the tokens, but the component
  rules did not. Audited every route by reading computed background colour and border radius
  off each class, rather than by eye, then brought the stragglers into line: List rows, radio
  rows, segmented controls, form fields, chips, banners, status plates, the consent row, the
  court diagram, the drag rail and its hint, and the step rail. All now take the same sheer
  wash on a thin edge with 1px of blur and the build's soft corner.
- Left opaque deliberately: Selected states (a chosen day, a pressed segment, a checked radio
  row, a completed step), where an opaque fill is the message rather than the decoration; the
  dock and the account dropdown, both of which sit over moving content and must be readable
  against anything; and the black footer band.
- Removed the hover response from `.card`. A hover state is a promise that something happens on
  click, and `.card` is a content block that is never a button or a link here. Controls keep
  theirs, and form fields gained a border response.
- Verified across 19 routes in both themes: No console output, no JS errors, one h1 each, no
  horizontal overflow, the harness still opens.

### Deliberately not done
- The optional collapse of the utility strip on downward scroll. With a sticky group the
  strip's height is real flow height, so collapsing it shifts every following block up. The
  brief requires that it never cause a jump, and the jump-free version (sticking the group at
  `top: -utilbar-h`) only reverses at the top of the page rather than on upward scroll. Left
  out rather than shipped half-right. Both strips stay sticky together.
- Hero focal point is `background-size:cover` with `background-position`, not `object-fit` on
  an `<img>`. Same behaviour, and the hero photograph is an inlined data URI in `--img-hero`,
  so an `<img>` would mean duplicating that payload into the markup. Position moves from
  `center 28%` to `center 34%` at 1024px, where the box is a wide band rather than a tall one.

## Milestone: the landing page's button vocabulary carried to every other screen - DONE
Scope: `mobile-staging/index.html`. The root site is untouched.

### The reference, read off the landing page rather than chosen
The look was already shared, because every screen draws on the same `.btn` rules. What was
not shared was the grammar: Which shape means "this moves you forward", and which means
"this does something here". Four conventions were read off `scrLanding` and applied outward.
- Forward navigation: `btn btn--secondary btn--sm`, label in a `<span>`, chevron after it.
  This is exactly what the existing `navBtn()` helper emits, and it is what the landing's
  "See Open Play times" and "Plan a private event" already were.
- An in-place action takes no chevron. The landing's Retry button is the one that settles
  this: It is the same class list and it does not move the reader, so it has no chevron.
- Standalone secondary buttons are `--sm`. The landing carries no full-size secondary at all.
- The two front doors are the `duoCTA()` component, not a hand-built pair.

### What changed
- Seven forward-nav buttons gained the chevron they were missing, on Rates, Booking (two),
  Pass, Event status, My Bookings entries, and the staff Today screen. Five of them now call
  `navBtn()` instead of repeating its markup, so they cannot drift again.
- Three "Change" and "Back" buttons were wearing nothing, and a right chevron would have been
  a lie on them. They took a new `backBtn()`: Chevron first, then the label, which is the
  pairing the task-screen back control in `renderChrome` has always used. New `.btn--back`
  class, and one CSS rule so the hover nudge travels left rather than right. It sits directly
  after the forward rule at equal specificity, which is what wins it, and the existing
  `prefers-reduced-motion` rule still cancels both.
- Five full-size secondary buttons dropped to `--sm`: Save, Sign in, History, Saved groups,
  and Profile. Two full-size ones were deliberately left, on Status and on the pass sheet,
  because each is half of a primary/secondary pair where equal weight is the message.
- My Bookings: "Book again" was a hand-built pair of buttons with the price on a `<small>`.
  It is now `duoCTA(true)`, the same component and the same in-page arrangement the landing
  uses under "Pick your way in". A price in a smaller type size inside a button was a second
  way of saying what the duo card already says with a number, on the one screen whose reader
  has certainly met that card before.

### Deliberately not changed
- `btn--ghost` navigations, five of them. Ghost is the dashed, quiet aside, its labels are
  full sentences ("Read the policies. Your entries are kept."), and the landing page uses no
  ghost button anywhere. It has no landing precedent to be made consistent with, and a
  chevron on a two-clause sentence would read as a forward affordance it is not meant to be.
- `btn--primary` navigations. Primary is task-screen hierarchy and the landing has none.

### Verified in Chrome
- All six inline script blocks parse. 23 routes swept: No console output, no JS errors, no
  horizontal overflow, exactly one h1 each.
- A scripted checker read every `.btn` in `<main>` on every route and reported class list,
  data-action, and the leading and trailing icon per button. Zero violations of the four
  conventions, in both themes.
- The riskiest edit was folding `esc(encodeURIComponent(o.bookingCode))` into a `navBtn()`
  argument. Clicked through in the live build: "Send a pass to a player" resolves
  `/booking/XK3M%20PX9J/passes` and lands on the 4-passes screen, and "Save my details"
  lands on `/save/o1`.
- Stateful screens were reached properly rather than assumed: The demo harness seeded a paid
  booking, the Open Play flow was clicked through to the players step, the court flow to
  review, sign-in was completed to reach My Bookings, and the pass share disclosure was
  opened to reach the button hidden behind it.
- One trap worth recording: `go()` renders on `hashchange`, so a synchronous sweep loop
  probes the previous route's DOM and reports a clean run against the wrong screen. Every
  sweep here waits between navigations and asserts `location.hash` matches the route it is
  about to measure. A rAF-based wait is not an option: It starves inside a single evaluation,
  the same way scripted scrolling did during the ghost-header work.

### Still open / possible next steps
- mobile-staging: The one route not swept is the second `backBtn` on court review, "Back to
  available times", which renders only when a held time has gone. Its markup is identical to
  the sibling that was confirmed on screen, and the file parses, but it was not seen.
- mobile-staging: Owner decision needed on rotating codes versus downloadable passes.
- mobile-staging: The 1440px+ token block (64px gutter, 1400px container) is a pure token
  change and was not exercised on a physical viewport that wide. Still true after the
  full-bleed pass: Chrome in this environment would not report a viewport above 1280px, so
  1024 to 1280 is the widest band actually measured.
- mobile-staging: "BM Plex Mono" in the brief was read as IBM Plex Mono. Worth one confirmation.
- mobile-staging: The phone layout was verified by flipping the breakpoints at runtime rather
  than on a real narrow viewport, because the browser would not resize below about 1045px.
  Structure, navigation, and the sheet were all confirmed; phone-width proportions were not.
- Owner may still send star counts → add star rows to testimonial cards.
- booknow.html is still the simple demo (7-11pm slots); could be upgraded to mirror the
  real calendar + 250/hr time modal discovered in the authenticated flow.
- No real court "action"/QR/big-screen photos yet — sections that would use them omitted.

## Milestone: One navigation, a scroll-aware Book Court, and a legible wordmark - DONE
Scope: `mobile-staging/index.html`. The root site is untouched.

### What was actually wrong, before anything was changed
Three findings, and none of them was a styling slip. All three were structural.
- Two logos on a phone. `.hero__mark` was a real element inside the hero and the sticky
  header carries a wordmark on every route. `.hero__mark{display:none}` existed only inside
  the 1024px block, so below that width both painted, roughly 200 vertical pixels apart.
- Two navigations on a phone. `render()` filled `#tabhost` and `#bar-nav` from one list on
  every navigable route, and CSS picked which one to show. So the five item bottom bar and
  the header nav were both mounted at all times, and on the landing page the bar offered
  Book and Open Play while the hero's own two cards were on screen saying the same thing.
- The wordmark was the third one. `.wordmark__img` was a 118x26 box, the asset is 640x337,
  and `background-size:contain` fits by the tighter axis: The painted mark was 49x26 inside
  a 118px box, and the remaining 69px was empty. That is why it read as small and why the
  brand appeared to sit in a gap. The asset was decoded and measured: Zero transparent
  padding, so there was nothing to compensate for. The box was simply the wrong shape.

### Navigation
- One customer navigation, in the header, at every width. `PUBLIC_TABS` is now `PUBLIC_NAV`
  and holds three destinations: Rates, Visit, My Bookings. Book and Open Play are gone from
  it, because they are conversion actions the hero owns.
- The bottom bar is removed from customer routes, not hidden: `#tabhost` is left empty and
  `has-tabbar` is no longer added, so the page stops reserving 62px for a bar that is not
  rendered. Staff keep theirs. Five destinations, no hero, no conversion action, the phone
  menu carries none of them, and a shift is spent moving between them.
- `menuOnly` keeps Visit out of the desktop strip, `authHide` takes My Bookings out of it
  once there is an Account to put it behind, and `dyn` still resolves My Bookings to Find My
  Booking when nobody is signed in rather than to a sign-in wall.
- The phone menu is now the navigation, not an overflow, and its button is a hamburger
  rather than three dots. It takes the destination list unfiltered, then the account rows,
  then the two build controls: Rates, Visit, My Bookings, Log in, Day theme, Staging harness.
- My Bookings moved into the Account dropdown when signed in, which is where `authHide`
  sends it. Profile was already a real route, so it stays; nothing was invented for it.

### The scrolled Book Court action
- Absent while the hero's card pair is on screen, present everywhere else. The gate is a
  geometry read on `.hero .duo` against the header's own height, in the same rAF-throttled
  frame `syncOverHero` already uses. Not an IntersectionObserver: The earlier ghost-header
  work recorded that one constructed in this document never delivers a callback, not even
  the initial one, so the CTA would simply never have arrived.
- One action, not two, and it routes through the existing `startcourt` handler, so the
  maintenance interruption is handled by the same guard the hero card goes through and no
  second booking route exists.
- The state is a class on the root element, not on body, for the reason `over-hero` already
  is: `render()` reassigns `body.className` wholesale.

### Holding the bar still, which was the hard part
- The account control and the booking action are one grid cell on a phone, stacked, one
  visible at a time. The cell is as wide as the wider of the two at all times, so the logo,
  the menu button, and the bar's height cannot move when the contents change. Measured in
  both states at 320, 375, and 390: Logo at the same x, menu button at the same x, app bar
  56px throughout. At 1280 the slot becomes a row and the hidden action reserves its width,
  so the same thing holds: Logo at 48, Rates at 758, slot at 974 to 1217, in both states.
- `visibility`, not `display`. `display:none` cannot be transitioned and opacity alone would
  leave a control that is invisible and still tabbable. Delaying visibility to the end of
  the fade gets both. `transitionstart` and `transitionend` were observed firing for opacity
  and transform, so the fade and the 8px slide are live rather than merely declared.
- Durations use `--dur-ui`, which is 200ms and is already zeroed under
  `prefers-reduced-motion`, so the token carries that requirement. One extra rule cancels
  the movement itself at that setting, which the duration alone would not do.

### The wordmark
- Sized on height, which is the axis the app bar fixes, with `aspect-ratio:640/337` deriving
  the width. One free dimension means it cannot be stretched, squashed, or cropped.
  `clamp(36px, 10vw, 42px)` on phones and 48px from 1024px up.
- Measured: 68x36 at 320px, 71x38 at 375px, 91x48 at 1280px. Against the old painted 49x26
  and 59x31 that is roughly a 45 to 55 percent increase, and the bar stayed 56px and 68px.
- The brief asked for 88 to 108px wide. Those numbers describe a wide wordmark; this asset is
  1.9:1, so 108px wide is 57px tall and would not fit a 68px bar with any air around it, and
  88px wide is 46px tall in a 56px bar. Height was treated as the binding constraint, since
  the same brief marked "do not increase the navbar height" and "do not become the focal
  point" as the important ones. Worth one confirmation with the owner.

### Also changed
- Hero copy is "Ready when / you are.", two spans against `.hero h1 span{display:block}`, so
  the break is structural at every width rather than a wrap a wider column could undo.
- The over-hero header fade went up one step, .42/.20/.06 to .50/.26/.09, as asked. The
  past-hero fade was left alone: It is mixed from the page's own surface, it was a
  deliberate earlier decision, and the request was for more opacity, not less.
- Login button aligned to the brief's exact values, .04 fill and .35 edge, hover .12 and .65.
  Book Court sits one step above it at .08 and .42, hover .18 and .72.
- The footer gained a link to `/visit`. Visit is menu-only and the menu button is a phone
  control, so from 1024px up the page had no other way in. The label names what the page
  actually holds: It carries no directions and no parking, and both the exact address and
  the arrival window are marked to be confirmed on this build.

### Verified in Chrome
Served over a local http server and driven inside a same-origin iframe, which gives the
phone widths a real viewport and real media queries rather than breakpoints flipped at
runtime. That answers the open item from the previous milestone, for the navigation at least.
- All six inline script blocks parse. No console errors.
- Ten routes swept with the hash asserted before each measurement: `/`, `/rates`, `/visit`,
  `/openplay`, `/me`, `/me/profile`, `/find`, `/court`, `/staff/today`, `/staff/scan`. One h1
  each, no horizontal overflow anywhere, bottom bar empty on every customer route and
  populated on both staff routes.
- Every state in the brief was reached and measured, not assumed: 320, 375, 390, and 1280, at
  the hero and scrolled past it, signed out and signed in, in both themes. Signing in went
  through the harness's own `setsurface` action rather than by poking state.
- Book Court was clicked and lands on `/court` with a task shell and no navigation.
- Light theme over the photograph: The CTA inherits the cream edge and ink, so
  rgba(246,244,221,.42) and #F5F3DC, which is the brief's colour exactly.
- The footer ends at 3440 against a document height of 3439, so removing `has-tabbar` left
  no phantom gap at the bottom of a customer page.
- One trap worth recording, on top of the `hashchange` one already logged: A background tab
  runs no rendering steps, so scroll events and rAF callbacks are not delivered and a
  programmatic scroll appears to do nothing. The class had not flipped and the handler looked
  dead; it was not. A screenshot forces a frame and flushes both. Any scroll-driven state in
  this build has to be read after a forced render, never in the evaluation that scrolled.

### Still open / possible next steps
- Open Play is no longer reachable from the persistent navigation. The brief specified the
  menu contents twice without it, so it was implemented as asked. From the landing page it
  is still reachable four ways; from `/rates` or `/visit` it now takes a trip through the
  logo. Worth one confirmation.
- The wordmark widths land at 68 to 91px rather than the requested 88 to 108px, for the
  aspect-ratio reason above. Confirm the trade.
- The past-hero header fade is a 97 percent surface mix at its top edge, which is close to
  opaque. The brief's rule 13 asks for content behind it to stay perceptible. It was left as
  found because the same message asked for more opacity, not less. Flagging the tension.
- `i-dots` is now an unused sprite symbol. Left in place; it costs one line.
- The 1440px+ token block is still unexercised on a viewport that wide.
- Owner decision still needed on rotating codes versus downloadable passes.
- "BM Plex Mono" in the brief was read as IBM Plex Mono. Worth one confirmation.
