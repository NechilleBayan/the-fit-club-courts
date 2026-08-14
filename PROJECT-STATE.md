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

### Still open / possible next steps
- mobile-staging: Owner decision needed on rotating codes versus downloadable passes.
- mobile-staging: The 1440px+ token block (64px gutter, 1400px container) is a pure token
  change and was not exercised on a physical viewport that wide.
- Owner may still send star counts → add star rows to testimonial cards.
- booknow.html is still the simple demo (7-11pm slots); could be upgraded to mirror the
  real calendar + 250/hr time modal discovered in the authenticated flow.
- No real court "action"/QR/big-screen photos yet — sections that would use them omitted.
