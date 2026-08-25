# Project Context - 2Eight Hair Studio

> **Important:** The website content (all headings, paragraphs, buttons, labels, navigation items) must **always remain in Vietnamese** because the target users are Vietnamese salon customers. This document is written in English so Bolt can understand the project context in future sessions.

---

## Project Overview

**2Eight Hair Studio** is a hair salon based in Lái Thiêu, Thuận An, Bình Dương, Vietnam. This repository is the salon's marketing website - an editorial, premium, single-page experience built to feel like a high-end beauty brand or fashion magazine rather than a generic landing page.

This project started from a template ("Triệu Tóc Đẹp" demo) and was fully re-populated with 2Eight's real content: photos and videos sourced from the salon's own customers (Zalo shares, outdoor after-photos, before/after shots, salon walkthroughs, staff-at-work footage). Unlike a typical salon site built on stock photography, the content strategy here leans on **real, high-volume customer proof** as the main differentiator - the design exists to organize and pace that volume, not to hide a lack of content.

**Do not reintroduce "Luna Make Up" anywhere in the UI.** The original client lead mentioned "2Eight Hair Studio & Luna Make Up" (the name the location is indexed under on Google Maps), but this site is scoped to 2Eight Hair Studio only. The Google Maps place URL still contains "LUNA+MAKE+UP" in its query string because that is how Google indexed the physical location - **do not edit that URL's query string**, but never surface "Luna" in any visible heading, paragraph, alt text, or title attribute.

---

## Design Philosophy

- **Editorial, premium, confident, real** - closer to a fashion magazine or lookbook than a typical local-business template.
- Minimal motion, but polished. Animations feel calm and intentional (`power3`/`power4` easing, never bounce/elastic).
- Large serif display type, mono uppercase labels for editorial detail, generous whitespace.
- Warm palette: dark espresso backgrounds (`#1c1612`, `#2a221c`), warm cream/ivory (`#FAF8F5`), gold accent (`#c9a96e`).
- Content strategy: curate the best of a very large media library per section - show a fixed, hand-picked set rather than rendering the entire library at once - keeps the page fast and premium instead of overwhelming.

---

## Brand Identity

- **Name:** 2Eight Hair Studio
- **Location:** 6/5a Cách Mạng Tháng 8, KP. Hòa Long, P. Lái Thiêu, TP. Thuận An, Bình Dương
- **Phone:** 0961 074 024 (also the Zalo number)
- **Email:** 2eighthairstudio@gmail.com
- **Hours:** 08:00 – 22:00, every day including Saturday & Sunday
- **Social:** Zalo, Messenger, TikTok - no Instagram/Facebook/YouTube accounts have been provided; do not add placeholder links for those.
- **Booking:** Cal.com embed, `daile1512/dat-lich` (shared booking account - not 2Eight-specific, confirmed intentional by the site owner).
- **Typography:**
  - Display / Headlines: **Newsreader** (serif, weights 300–500).
  - Body: **Inter** (sans-serif, weight 400).
  - Labels / Eyebrows / Mono: **JetBrains Mono** (weight 500) - uppercase, wide tracking.
- **Color palette:**
  - Warm cream / champagne / ivory (`#FAF8F5`, `#e8dcc8`) for section backgrounds and the intro overlay.
  - Deep warm dark (`#1c1612`, `#2a221c`) for the hero, nav, and footer.
  - Gold (`#c9a96e`) as the accent.

---

## Target Audience

- Vietnamese customers (mostly women) seeking hair services, primarily browsing on mobile.
- Vietnamese language throughout. No English in user-facing UI copy.

---

## Page Structure (top to bottom)

1. **Nav** (`Nav.tsx`) - fixed nav, logo image, links to every section below, phone number, "ĐẶT LỊCH" CTA button linking to Zalo.
2. **Hero** (`Hero.tsx`) - fullscreen photo slideshow (8 outdoor customer photos), Ken Burns zoom, pointer-driven drag/swipe between slides, per-image `object-position` focal points, GSAP intro timeline (title reveal → image reveal → content fade-in) via `IntroOverlay.tsx`. Auto-advances every 4s, looping continuously on both mobile and desktop. On desktop, the vertical slide-progress indicator (right edge) is clickable - each of the 8 segments jumps directly to that slide and restarts the auto-advance timer.
3. **Before/After - "Thay Đổi"** (`BeforeAfter.tsx`, `id="thay-doi"`) - 2 split-screen before/after videos as the highlight, plus a supporting grid of 6 before/after photo pairs. (Note: the 6 photos are single flattened before/after composites, not two separable images, so there is no drag-to-compare slider on the photos - only on video would that make sense, and the source videos are already split-screen, not needing one.)
4. **Video Reel Wall - "Niềm Vui Của Khách Hàng Tại Salon"** (`VideoShowcase.tsx` + `VideoCard.tsx`, `id="video"`) - horizontal scroll-snap carousel of 10 curated customer videos (the full displayed set - no "view all" flow, no lightbox), each card autoplaying muted/looped once scrolled near (mobile and desktop alike, via `IntersectionObserver` mount/unmount - never all cards playing unless visible). Cards are not clickable/expandable; this mirrors the simpler reel-only mechanism from the reference "Triệu Tóc Đẹp" demo (`demo1`), which this section was rebuilt to match structurally. The section has no scroll-triggered fade-in - it renders immediately, no GSAP/ScrollTrigger dependency here.
5. **Hair Gallery - "Lookbook"** (`HairGallery.tsx`, `id="lookbook"`) - masonry grid, 12 images shown initially, "Xem thêm (12)" reveals the rest (24 unique images total; one duplicate from the original asset batch was removed, then a new photo was added later, bringing the count back up to 24).
6. **About / "Về 2E"** (`AboutSalon.tsx`, `id="ve-2e"`) - horizontal photo-essay scroll strip of ambience/staff-at-work photos, uneven card widths for a magazine rhythm rather than a uniform grid. The strip is a **direct child of the same `container mx-auto px-6 md:px-12` div as the heading** (not a separate full-bleed element outside it), so the first photo's left edge always matches the heading's left edge exactly via ordinary box-model inheritance - no runtime measurement. On desktop only, the strip's *right* edge bleeds out to the viewport edge via a CSS rule (`.about-strip-bleed` in `index.css`, `margin-right: calc((100% - 100vw) / 2)`, active `md:` and up) - this formula is padding-independent so it stays pixel-exact at any viewport width without per-breakpoint tuning. Mobile is untouched: below `md` the strip just uses the container's ordinary padding on both sides (contained, not bled), same as it always has. **Desktop mouse drag-to-scroll has been removed** - Prev/next arrow buttons (`CarouselControls`, next to the heading, desktop only) are now the sole desktop navigation method. Mobile keeps its native touch-swipe scrolling (`overflow-x-auto`), unchanged.
7. **Services & Pricing** (`ServicesPricing.tsx`, `id="services-pricing"`) - pricing table. **Currently still placeholder pricing carried over from the original template**, kept intentionally until the owner provides 2Eight's real price list.
8. **Stylists** (`Stylists.tsx`, `id="stylist"`) - 5 stylists (Tuấn Vũ, Mỹ Linh, Hà Nam, Đình Thắng, Tuấn Kiệt) with action-shot photos and assigned specialties; specialties were assigned by best guess and should be re-confirmed against each stylist's actual specialty. Grid is 2 → 3 → 5 columns (mobile → tablet → desktop). On desktop only, photos are enlarged (no `max-w` cap) with a tight 3px column gap between the 5 portraits; mobile/tablet keep the original max-width-220px, 20px-gap sizing unchanged.
9. **Booking CTA** (`BookingCTA.tsx`) - Cal.com embed (`@calcom/embed-react`) plus a Zalo quick-contact link.
10. **Testimonials - "Cảm Nhận Khách Hàng"** (`Testimonials.tsx`, `id="cam-nhan"`) - a premium split layout: a real customer-interview video (native 608×1080, served via Cloudinary `f_auto,q_auto`, never upscaled) anchors the left side, and on desktop is large and tall (~80–90% of viewport height via `h-[min(84vh,780px)]` at a 9:16 aspect ratio, vertically centered) rather than a small fixed box; mobile keeps its original contained 3:4 frame, unchanged. The video is click-to-play with sound (never autoplay with audio) via clicking the video itself or the play button in the bottom bar - **there is no big center play button overlay anymore** (removed per the owner's request). The bottom control bar is intentionally minimal: play/pause, a click-and-drag seek bar, current/duration time, and mute - **no fullscreen button** (removed). `preload="metadata"` plus a poster image and `IntersectionObserver` mount/unmount keep this lazy and light. On the right, three **compact** review cards are shown at once, drawn from a fixed set of **9 real 2Eight reviews** (provided by the owner) laid out as true pages - 3 pages of 3 cards each (`01 / 03` → `03 / 03`), not a sliding window, so no review repeats within a full cycle - smaller padding, tighter type, and a small decorative quote glyph in the card's top-right corner (not a large one bleeding across the card) so the whole card stack + pagination reads short and quiet, occupying roughly half the section's width at most next to the video, not the dominant element. The heading/eyebrow/intro paragraph is rendered via a shared `SectionHeading` component in two places in the JSX - a mobile-only copy full-width above the video, and a desktop-only copy inside the right-hand column above the cards - so it can sit full-width on mobile but move next to the review cards on desktop without any runtime measurement (only one copy is ever visible at a given breakpoint via `md:hidden` / `hidden md:block`). Pagination text + prev/next arrow buttons sit below the cards. Review text is 2Eight's real customer reviews now (real names, real quotes) - no longer placeholder copy.
11. **Map / Location** (`MapSection.tsx`, `id="lien-he"`) - real embedded Google Maps `<iframe>` (not a static image) pointed at 2Eight's actual location, plus an info card (address, phone, hours, "Mở bản đồ" link-out button).
12. **Footer** (`Footer.tsx`) - logo image, address/contact/hours recap, and real social links (Zalo, Messenger, TikTok, Google Maps) - no Instagram/Facebook/YouTube placeholders.
13. **Floating Contact** (`FloatingContact.tsx`) - persistent corner icon cluster (Maps, Zalo, Messenger, TikTok), mounted after first user interaction with the intro.

---

## Video / Image Performance Rules

- All video cards use `IntersectionObserver`-driven mount/unmount (`VideoCard.tsx`) - the `<video autoPlay muted loop playsInline>` element is only present in the DOM when the card is near the viewport; otherwise a poster `<img>` renders instead. This is the single mechanism controlling play/pause - there is no separate JS play/pause state to keep in sync.
- The video reel carousel has no lightbox/fullscreen mode and no click handler on cards - they are muted autoplay previews only, matching the simpler `demo1` reference mechanism. Do not reintroduce a click-to-expand or "view all" flow here unless explicitly requested again.
- On desktop, reel cards do **not** show a hover play-button icon over the autoplaying preview - the video is already visibly playing, so a play icon on hover would be redundant/confusing.
- Cloudinary URLs use `f_auto,q_auto` (and `dpr_auto` / `c_fill` / `w_` where sizing is known) for automatic format/quality/responsive sizing. Don't serve full-resolution (2048px-tall) source images into small card slots.
- The Hair Gallery's "load more" pattern is cluster-based (12 shown, then the rest via "Xem thêm") - the video wall no longer uses this pattern since it now shows its full 10-video set inline.

---

## Technologies Used

- **React 19** + **TypeScript** - UI layer.
- **Vite 8** - build tool and dev server (`@tailwindcss/vite` plugin).
- **Tailwind CSS v4** - styling, configured via CSS `@theme` in `src/index.css` (no `tailwind.config.js`).
- **GSAP** (+ `ScrollTrigger`, `SplitText`) - hero intro timeline and scroll-triggered section fade-ins.
- **@calcom/embed-react** - booking embed.
- **lucide-react** - icons.
- Fonts via Google Fonts: Newsreader, Inter, JetBrains Mono.

---

## Folder Structure Overview

```
project/
├── index.html                      # lang="vi", Vietnamese title
├── package.json
├── vite.config.ts
├── tsconfig*.json
├── src/
│   ├── main.tsx                    # React entry
│   ├── App.tsx                     # composes Nav + all sections in order, lazy-loaded
│   ├── index.css                   # Tailwind v4 @theme, warm palette, Ken Burns + intro helper classes
│   ├── lib/                        # shared utilities
│   ├── data/
│   │   └── videoData.ts            # 10-video reel dataset (id, src, poster)
│   └── components/
│       ├── Nav.tsx
│       ├── IntroOverlay.tsx
│       ├── Hero.tsx                # fullscreen slideshow + GSAP intro timeline
│       ├── BeforeAfter.tsx         # "Thay Đổi" section
│       ├── VideoShowcase.tsx       # reel carousel section shell (no lightbox/view-all)
│       ├── VideoCard.tsx           # individual reel card (IO mount/unmount, not clickable)
│       ├── CarouselControls.tsx    # shared prev/next arrow buttons
│       ├── HairGallery.tsx         # "Lookbook" masonry grid
│       ├── AboutSalon.tsx          # "Về 2E" photo-essay strip
│       ├── ServicesPricing.tsx     # pricing table (placeholder data)
│       ├── Stylists.tsx
│       ├── BookingCTA.tsx          # Cal.com embed + Zalo CTA
│       ├── Testimonials.tsx        # "Cảm Nhận Khách Hàng" - video + review carousel
│       ├── MapSection.tsx          # live Google Maps iframe + info card
│       ├── Footer.tsx
│       ├── FloatingContact.tsx     # corner Maps/Zalo/Messenger/TikTok cluster
│       └── ui/                     # low-level shared UI primitives
├── PROJECT_CONTEXT.md              # this document
└── public/
```

---

## Current Implementation Status

- **Hero, Before/After, Video Reel Wall, Hair Gallery, About/"Về 2E", Stylists, Booking CTA, Testimonials, Nav, Footer, Floating Contact, Map:** Complete, populated with 2Eight's real assets and contact info.
- **Known placeholders still in place, intentionally, pending the owner:**
  - `ServicesPricing.tsx` - pricing is still the original template's, not 2Eight's real prices.
  - `Stylists.tsx` - specialty labels per stylist are a best-guess assignment, not confirmed by the owner.
  - `Testimonials.tsx` reviews are now 2Eight's real customer feedback (9 reviews, real names) - no longer placeholder.
- **`index.html` SEO metadata is now fully 2Eight's own:** `<title>`, meta description, keywords, `og:*`/`twitter:*` tags, favicon, and the `HairSalon` JSON-LD block (name, image, logo, phone, email, real address, `08:00-22:00` every day of the week, `sameAs` social links) all reflect 2Eight Hair Studio - no "Triệu Tóc Đẹp" template copy remains in any user-facing or crawler-facing field. No canonical `og:url` is set (no production domain has been provided yet) - add one once the site has a real domain.
- **Build:** Should be verified with `npm install && npm run build` after any change. Registry access in the sandbox varies by session - when available, run the build to confirm before handing off; when not, tell the owner to build on a real machine before checking in.

---

## Important Implementation Constraints

1. **All user-facing copy stays in Vietnamese.**
2. **Never surface "Luna Make Up" in any visible text, alt text, or title attribute.** The Google Maps embed/place URLs are the one exception (query string only) - do not alter those query strings.
3. **The video reel wall has no lightbox and no click-to-expand.** Cards are muted autoplay previews only, matching the `demo1` reference mechanism - do not reintroduce a fullscreen/view-all flow without an explicit request.
4. **Keep the two-layer image architecture** in Hero's GSAP intro (container for `clip-path`, image for `scale`) if that animation is modified.
5. **No WebGL / Three.js / Canvas.** Animation stays DOM + GSAP.
6. **No `Bounce` / `Elastic` / `Back` easing.** Use `power4.out`, `power3.inOut`, `power2.*`.
7. **Animate transforms and `clip-path`, not `width`/`height`**, to keep animations smooth on mobile.
8. **The Testimonials interview video is the only video that plays with sound**, and only on explicit click (never autoplay with audio) - every other video on the site (Hero has none, reel cards, before/after clips) stays muted.
9. **Don't render the full media library at once** - keep the cluster-based "load more" pattern for the Hair Gallery.
10. **The Video Reel Wall has no scroll-triggered fade-in.** It renders immediately with no GSAP/ScrollTrigger dependency - don't reintroduce one without an explicit request.
