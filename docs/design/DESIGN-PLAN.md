# Gulf Orbit Green: design plan (v1 redesign)

**Status:** proposal for owner approval, 2026-12-20. No code changes until approved.
**Goal:** replace the template look with a design that feels like *our nursery and our trade*: clean,
professional, interactive, green, and built for contractors who want to send a request fast.

---

## 1. Why the current site looks AI-generated (audit, VERIFIED in the browser)

| Symptom | Where | Fix in this plan |
|---|---|---|
| Every section is the same rounded white card grid | Services, why-us, process, related, trees | Each section gets its own layout (rail, editorial rows, timeline, table, map) |
| Icon in a pale square on every card | Services, related | Custom botanical line icons, used inline, not boxed |
| Same rhythm repeated: heading → paragraph → grid | Home, every page | Varied rhythm: full-bleed photo bands, split layouts, sticky side panels |
| Stock-feeling hero: two tilted photos beside text | Home | Full-bleed nursery photo with a self-drawing tree line and a request bar |
| No motion, no feedback | Everywhere | Purposeful motion: growth, water flow, reveal (section 6) |
| Nothing interactive except WhatsApp links | Everywhere | Species explorer, request list ("سلة الطلب"), coverage map, gallery lightbox |
| Lucide generic icons | Everywhere | One custom SVG set drawn for this trade (section 4) |
| Brand mark is a placeholder circle | Header | Done 2026-12-20: owner logo (navy + green) in header, footer, favicon, OG image and schema; assets built by `scripts/make-brand-assets.mjs` from `brand/source/` |

## 2. Design direction: "The nursery ledger"

One idea ties everything together: **the site looks and behaves like a well-run nursery**: rows of trees,
drip lines, tags, measured stock. Clean, organised, alive.

- **Rows:** layouts align to a strong grid like nursery rows; generous white space between them.
- **Drip line:** a thin dotted irrigation line is the site's signature. It connects sections, carries the
  process timeline, and droplets travel along it as you scroll.
- **Tags:** species and specs appear as nursery-tag chips (rounded tab with a punched hole), the same tags
  contractors see on site.
- **Growth:** things grow into view: SVG stems draw themselves, leaves unfold, counts of the request list grow.
- **Real photos first:** our nursery photos are the hero of every page; illustrations support them, never replace them.

What we avoid: gradients everywhere, glassmorphism, floating 3D blobs, stock smiling people, fake counters
("+500 projects"), carousels that auto-advance.

## 3. Brand system (design tokens)

### Colour

| Token | Hex | Use |
|---|---|---|
| `forest-900` | `#0E3B2C` | Headings, footer, dark bands |
| `forest-700` | `#17573F` | Primary buttons, links |
| `sap-500` | `#3E9B5B` | Icons, active states, drip line |
| `leaf-300` | `#A8D98A` | Highlights, tag accents, focus ring |
| `shoot-200` | `#DDF2C8` | Soft fills, hover backgrounds |
| `sand-100` | `#F6F1E7` | Page background (warm, not grey) |
| `clay-400` | `#C9A26B` | Small warm accents (soil, pots), never large areas |
| `bark-700` | `#4A3B2E` | Secondary text on sand |
| `whatsapp` | `#1F9D55` | WhatsApp actions only, so they are always recognisable |

All text/background pairs meet WCAG AA (4.5:1 body, 3:1 large text); checked before build.

### Typography (self-hosted, subset, `font-display: swap`)

| Role | Arabic | English | Why |
|---|---|---|---|
| Display / headings | **Alexandria** (600–700) | Alexandria | Geometric, modern Saudi feel, one family for both scripts so AR/EN pages match |
| Body | **IBM Plex Sans Arabic** (400–500) | IBM Plex Sans | Highly readable, professional, Latin + Arabic designed together |
| Numbers / specs | IBM Plex Sans (tabular) | same | Heights, sizes and quantities line up in tables |

Scale: 14 / 16 / 18 / 22 / 28 / 36 / 48 / 64 px, line-height 1.7 for Arabic body (Arabic needs more), 1.6 English.

### Space, radius, shadow

- 8-px spacing scale; sections 96 px apart on desktop, 64 px on mobile.
- Radius: 6 px for inputs and tags, 16 px for media, no "pill everything".
- One soft shadow level only, used for raised interactive items (request list, dialogs).

## 4. Iconography and SVG system (all custom, green)

One hand-built set, 24 × 24, 1.75 px stroke, rounded caps and joins, `currentColor`, with an optional
`leaf-300` duotone fill. Stored as React components in `components/icons/` (tree-shaken, no icon font).

| Group | Icons |
|---|---|
| Services (6) | seedling in pot, shade tree, palm, spade + tree (planting), garden bed with path (landscaping), drip emitter with drops (irrigation) |
| Process (5) | BOQ sheet, nursery tag with check, camera with leaf (photos before loading), truck with tree, handover clipboard |
| Specs | height ruler, trunk girth, canopy width, pot, grow bag, sun, water drop |
| Contact | WhatsApp, phone, mail, map pin, clock, calendar |
| UI | arrow (mirrors in RTL), plus/minus, close, filter, list |

**Tree silhouettes (9):** one simple canopy-form drawing per species we stock, so the species explorer
shows the *shape* a contractor will get: round (Neem, Indian almond), spreading umbrella (Acacia, Talh,
Prosopis, Lebbek), upright oval (Ash), flowering crown (Tecoma, Jacaranda with a flower dot pattern).

**Decorative SVGs:** leaf-vein line pattern (section backgrounds at 4% opacity), the dotted drip line,
contour lines for the coverage map, a soil-line divider under photo bands.

## 5. Page-by-page layout

### Header
- Slim bar: wordmark, 5 links, language switch, phone, **"قائمة الطلب (n)"** request-list button that fills
  as the user adds species, and the primary "اطلب عرض سعر" button.
- Desktop: a **services mega-panel** (6 services with icons + one nursery photo). Mobile: full-screen sheet
  with large tap targets and the WhatsApp/call bar kept.
- Header shrinks and gains a hairline border on scroll.

### Home
1. **Hero (full-bleed photo of nursery rows)** with a dark-to-clear overlay. H1 + the owner's sentence.
   A self-drawing tree line grows beside the heading (1.2 s, once). Below it, the **quick request bar**:
   *Service ▾ · Species or item · Quantity · City ▾ · [Send on WhatsApp]*. It builds the WhatsApp message;
   no form backend needed.
2. **Trust strip:** four facts we can stand behind, as icon + short line: *Our nursery in Riyadh ·
   Photos before loading · Riyadh, Al-Kharj and beyond · A brand of Gulf Orbit Company (CR 7023622322)*.
3. **Services as nursery rows:** desktop shows editorial alternating rows (photo / text) for the three
   supply services, then a compact three-column row for planting, landscaping, irrigation. Mobile: a
   horizontal scroll-snap rail with peeking next card.
4. **Species in stock (preview):** 9 tag-chips with silhouettes; tapping one opens a mini card with
   "Add to request list". Link to the full explorer.
5. **From nursery to your site:** the **drip-line timeline**: 5 steps on a dotted line; droplets travel to
   each step as it scrolls into view.
6. **Nursery photo band:** a full-bleed horizontal strip of photos that drifts slowly (pauses on hover and
   for reduced motion), opening the gallery.
7. **Coverage map:** stylised SVG of Riyadh and Al-Kharj with a route line drawing between them and a
   pulsing pin at the nursery (exact pin added when the owner sends it).
8. **FAQ** in two columns on desktop, smooth-height accordion.
9. **Closing CTA band** on the forest-green leaf-vein pattern.

### Service page template
- Split hero: answer text left, real photo right, **sticky "Request this service" panel** on desktop
  (pre-filled service, quantity, city, date → WhatsApp). On mobile the panel becomes the bottom bar.
- "What's included" as an icon list in two columns, not cards.
- **Spec checklist ("what to send")** styled as a nursery tag sheet with tick boxes the user can tick;
  the ticked items are appended to the WhatsApp message.
- Long-form sections as clean editorial text with pull-quotes for the key advice.
- Process uses the same drip-line timeline (shared component).
- Related services as a slim horizontal rail.

### Trees and plants (species explorer)
- Filter chips: *All · Shade · Flowering* (more categories when stock grows), and a search box (AR/EN).
- Grid of **species cards**: silhouette + Arabic/English/botanical names + use tag + "Add to request list".
- **Request list drawer ("سلة الطلب")**: slides in from the side; each line has quantity and size
  fields; "Send list on WhatsApp" composes one clean message. Saved in the browser so it survives page
  changes. This is the main interactive feature: it turns browsing into a quotable request.
- When sizes arrive, each species gets its own page from the same card data.

### Our nursery
- Masonry gallery with a **lightbox** (`<dialog>`, swipe on mobile, arrow keys on desktop, captions).
- **Video reel**: the 5 nursery videos compressed (≤ 2 MB each), poster frames, play on tap, never autoplay with sound.
- "What to look for in tree photos" as an annotated photo: hotspots on stem, canopy, root ball, measuring pole.

### Request a quote
- Two paths side by side: **"Build your request"** (step form: service → items → site → date → contact,
  progress bar, composes WhatsApp) and **"Send your BOQ"** (WhatsApp with file prompt + call).
- Copy-to-clipboard for the message template.

### About / Contact / FAQ
- About: full-bleed photo, short story, "Part of Gulf Orbit" band with both brand marks.
- Contact: details as a clean definition list with icons, coverage map, hours with an "open now" state.
- FAQ: search box that filters questions as you type; grouped by service.

### Footer
- Forest-green with leaf-vein pattern, four columns, the drip line as the top border.

## 6. Motion and interaction rules

| Motion | Where | Spec |
|---|---|---|
| Grow (stroke draw) | Hero tree line, coverage route, silhouettes on first view | 900–1200 ms, ease-out, once |
| Reveal | Section content on scroll | 16 px rise + fade, 500 ms, 60 ms stagger, once |
| Flow | Drip-line droplets in the timeline | Droplet moves to the next step as it enters view |
| Drift | Photo band | 40 s loop, pauses on hover/focus |
| Feedback | Add to request list | Leaf "pops" into the header counter (300 ms) |
| Hover | Cards, links, buttons | Colour/underline shift, image zoom 1.03, 200 ms; no bouncing |
| Accordion | FAQ | Height + chevron rotate, 250 ms |

Rules: animate only `transform`, `opacity` and SVG `stroke-dashoffset`; everything respects
`prefers-reduced-motion` (motion becomes instant); no animation blocks reading or delays the first paint;
arrows and slide directions mirror correctly in RTL.

## 7. Technical approach

- Keep the stack: Next.js static export, Tailwind, no CMS. **No heavy animation library**: CSS keyframes,
  CSS scroll-driven animations where supported, and one ~1 KB `useInView` hook (IntersectionObserver) as fallback.
- Interactive parts are small client components: `QuickRequestBar`, `RequestList` (context + localStorage),
  `SpeciesExplorer`, `Lightbox`, `FaqSearch`, `StepRequest`. Everything else stays server-rendered HTML, so SEO is unchanged.
- All WhatsApp messages come from one `composeWhatsApp()` helper so wording stays consistent.
- Fonts subset to Arabic + Latin; preload only the current locale's heading font.
- Images: keep 480/960 WebP; hero gets a 1600 px version; add AVIF where smaller.

### Budgets (tested before each phase is accepted)

| Metric (mobile, Lighthouse) | Target |
|---|---|
| LCP | ≤ 2.5 s |
| CLS | ≤ 0.05 |
| Total JS (home) | ≤ 130 KB gzipped |
| Accessibility / SEO score | 100 / 100 |
| Crawl gate (`seo-crawl.mjs`) and content tests | all pass |

## 8. Accessibility and RTL

- Keyboard reachable everything; visible `leaf-300` focus ring; dialogs trap focus and close on Esc.
- Colour is never the only signal (filters show a tick, not just a colour).
- Arabic-first layout using logical CSS (`ms/me`, `start/end`); icons with direction (arrows, truck) mirror in RTL.
- Phone numbers and botanical names forced LTR inside Arabic text.
- Touch targets ≥ 44 px; the mobile bottom bar never covers form fields.

## 9. Delivery phases (each ends with a review in the browser)

| Phase | Scope | Done when |
|---|---|---|
| **D1 Foundations** | Tokens, fonts, custom icon set + 9 silhouettes, decorative SVGs, motion utilities, `composeWhatsApp` | Style sheet page renders all tokens/icons in AR and EN |
| **D2 Shell** | Header (mega-panel, request-list button), mobile sheet, footer, bottom bar | Works on 375 / 768 / 1280 px, both languages |
| **D3 Home** | All 9 home sections incl. quick request bar, drip timeline, coverage map | Owner review |
| **D4 Service template** | Sticky request panel, tick-box spec sheet, editorial sections | 6 service pages pass tests + crawl |
| **D5 Species + request list** | Explorer, filters, search, request drawer | A full list can be built and sent on WhatsApp |
| **D6 Nursery, quote, about, contact, FAQ** | Lightbox, videos, step request, FAQ search | Owner review |
| **D7 QA** | Lighthouse budgets, a11y pass, RTL/LTR, reduced motion, crawl gate | All targets in section 7 met |

## 10. What the owner can still add to lift the design further

1. **Logo** (SVG if possible): the wordmark and favicon are interim until then.
2. **A wide landscape photo** of the nursery (phone held horizontally) for the hero; current photos are portrait.
3. **Photos of planted projects** (with permission) for service pages.
4. The nursery map pin for the coverage map.
