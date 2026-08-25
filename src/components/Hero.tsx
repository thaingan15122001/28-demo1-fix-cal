import { forwardRef, useEffect, useRef, useState, useCallback } from 'react';

/**
 * Fullscreen photo slideshow - 8 outdoor shots of real 2Eight clients,
 * shown right after they leave the salon. Chosen deliberately over stock
 * "studio" photography: this is what the hair actually looks like out in
 * the world, in daylight, which is the whole promise of the brand.
 *
 * Each image gets its own `pos` (CSS object-position). Source photos are
 * portrait (~0.57-0.75 ratio) and the Hero is a wide/fullscreen frame, so
 * horizontal cropping on desktop is unavoidable -- `pos` only controls the
 * vertical anchor (keeps faces/hair in frame instead of a default center
 * crop cutting through them). These are a first-pass estimate; nudge the
 * y-value per image once the real crop is visible on a wide screen.
 */
// Cloudinary path (version/filename) for each slide, kept separate from the
// width parameter so we can generate a `srcSet` with several widths instead
// of always shipping the same fixed 1920px-wide file to every device --
// phones were downloading the full desktop-size image for a viewport a
// fraction of that width. `sizes="100vw"` below tells the browser the image
// always fills the viewport, so it can pick the closest match itself.
const HERO_SLIDE_WIDTHS = [640, 828, 1080, 1440, 1920];

function cloudinarySrcSet(path: string): string {
  return HERO_SLIDE_WIDTHS.map(
    (w) => `https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,w_${w}/${path} ${w}w`,
  ).join(', ');
}

const RAW_SLIDES: { path: string; pos: string }[] = [
  { path: 'v1787582450/fb_c%E1%BB%A7a_kh%C3%A1ch_cute_2.jpg', pos: 'center 22%' },
  { path: 'v1787582450/fb_c%E1%BB%A7a_kh%C3%A1ch_cute_1.jpg', pos: 'center 20%' },
  { path: 'v1787582450/fb_c%E1%BB%A7a_kh%C3%A1ch_cute_15.jpg', pos: 'center 25%' },
  { path: 'v1787643732/image_1.jpg', pos: 'center 18%' },
  { path: 'v1787582814/imageGallary_22.jpg', pos: 'center 24%' },
  { path: 'v1787582449/fb_c%E1%BB%A7a_kh%C3%A1ch_cute_9.jpg', pos: 'center 20%' },
  { path: 'v1787582812/imageGallary_16.jpg', pos: 'center 22%' },
  { path: 'v1787582825/imageGallary_10.jpg', pos: 'center 20%' },
];

// No explicit type annotation here - HERO_SLIDES needs to keep the extra
// `src`/`srcSet` fields the .map() adds, and an annotation matching only
// RAW_SLIDES's shape would erase them from the inferred type.
const HERO_SLIDES = RAW_SLIDES.map((slide) => ({
  ...slide,
  src: `https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,w_1080/${slide.path}`,
  srcSet: cloudinarySrcSet(slide.path),
}));

const AUTO_ADVANCE_MS = 4000;
const DRAG_THRESHOLD_PX = 56;

/**
 * The Hero is always mounted -- from frame one. It is never faded in,
 * never swapped, never replaced. The IntroOverlay simply reveals it.
 *
 * The slideshow lives entirely inside this component and is independent
 * of the IntroOverlay's portal-reveal mask (a separate fixed layer, see
 * IntroOverlay.tsx) -- so it can autoplay/drag freely without touching the
 * App.tsx GSAP timeline. All of the timeline's target ids/classes
 * (#hero-title, #hero-review-badge, #hero-content .hero-content-item,
 * #hero-scroll) are unchanged from the previous version.
 */
const Hero = forwardRef<HTMLElement>((_props, ref) => {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const dragState = useRef({ startX: 0, deltaX: 0, active: false });
  const trackRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // All 8 slides sit stacked in the exact same viewport rect (only opacity
  // differs), so native `loading="lazy"` never actually defers any of them --
  // the browser sees them all as "in viewport" from frame one. To keep the
  // initial page load light, we only ever add an <img> to the DOM once its
  // slide has been shown or is about to be shown (current + next), and once
  // added it stays mounted so revisiting a slide never re-fetches it.
  const [mountedSlides, setMountedSlides] = useState<Set<number>>(() => new Set([0, 1 % HERO_SLIDES.length]));

  const goTo = useCallback((next: number) => {
    const normalized = ((next % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
    indexRef.current = normalized;
    setIndex(normalized);
    setMountedSlides((prev) => {
      const nextSlide = (normalized + 1) % HERO_SLIDES.length;
      if (prev.has(normalized) && prev.has(nextSlide)) return prev;
      const updated = new Set(prev);
      updated.add(normalized);
      updated.add(nextSlide);
      return updated;
    });
  }, []);

  const restartTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      goTo(indexRef.current + 1);
    }, AUTO_ADVANCE_MS);
  }, [goTo]);

  useEffect(() => {
    restartTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [restartTimer]);

  // -- Drag / swipe to browse (mouse + touch via Pointer Events) --
  const onPointerDown = (e: React.PointerEvent) => {
    dragState.current = { startX: e.clientX, deltaX: 0, active: true };
    trackRef.current?.setPointerCapture(e.pointerId);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragState.current.active) return;
    dragState.current.deltaX = e.clientX - dragState.current.startX;
  };

  const endDrag = () => {
    if (!dragState.current.active) return;
    const { deltaX } = dragState.current;
    dragState.current.active = false;
    if (deltaX > DRAG_THRESHOLD_PX) {
      goTo(index - 1);
    } else if (deltaX < -DRAG_THRESHOLD_PX) {
      goTo(index + 1);
    }
    restartTimer();
  };

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[700px] w-full overflow-hidden bg-[#1c1612]"
    >
      {/* -- Hero background: fullscreen draggable photo slideshow -- */}
      <div
        ref={trackRef}
        className="absolute inset-0 touch-pan-y select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
      >
        {HERO_SLIDES.map((slide, i) =>
          mountedSlides.has(i) ? (
            <img
              key={slide.src}
              src={slide.src}
              srcSet={slide.srcSet}
              sizes="100vw"
              alt={
                i === 0
                  ? 'Khách hàng 2Eight Hair Studio khoe kiểu tóc mới sau khi làm tại salon'
                  : ''
              }
              aria-hidden={i === 0 ? undefined : true}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'low'}
              draggable={false}
              className={`hero-slide absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-out ${
                i === index ? 'opacity-100 hero-slide-active' : 'opacity-0'
              }`}
              style={{ objectPosition: slide.pos }}
            />
          ) : null,
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1c1612]/30 via-transparent to-[#1c1612]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1c1612]/60 via-[#1c1612]/10 to-transparent" />
      </div>

      {/* -- Slide progress indicator -- thin segmented bar, vertically
          centered on the right edge. Deliberately kept clear of the nav's
          top band (which slides in/out on scroll) by anchoring to the
          viewport's vertical center instead of a fixed top offset. -- */}
      <div
        className="absolute right-6 top-1/2 z-[95] hidden -translate-y-1/2 flex-col gap-2.5 md:right-16 md:flex"
      >
        {HERO_SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => {
              goTo(i);
              restartTimer();
            }}
            aria-label={`Xem ảnh ${i + 1}`}
            aria-current={i === index}
            className="group -my-1.5 -mx-2 flex h-10 w-6 cursor-pointer items-center justify-center"
          >
            <span className="h-7 w-[2px] overflow-hidden bg-white/25 transition-colors duration-300 group-hover:bg-white/50">
              <span
                className="block h-full w-full origin-top bg-white transition-transform duration-500 ease-out"
                style={{
                  transform: `scaleY(${i === index ? 1 : 0})`,
                }}
              />
            </span>
          </button>
        ))}
      </div>

      {/* -- Unified content stack (title + badge + description + CTA) --
          A single flex column anchored to the bottom-left of the Hero.
          Children flow in document order so they never overlap. The stack
          keeps z-[90] so the title stays above the IntroOverlay (z-[80])
          during the intro mask reveal. All responsive geometry is in CSS. */}
      <div
        id="hero-stack"
        className="hero-stack pointer-events-none absolute inset-0 z-[90] flex flex-col justify-end"
      >
        <div className="hero-stack-inner flex flex-col">
          {/* -- Title -- */}
          <h1
            id="hero-title"
            className="hero-title text-white tracking-tight"
            style={{
              fontFamily: "'Newsreader', serif",
              lineHeight: 1,
              fontWeight: 300,
              letterSpacing: '-0.01em',
            }}
          >
            2Eight
            <br />
            Hair Studio
          </h1>

          {/* -- Google review badge -- */}
          <div
            id="hero-review-badge"
            className="hero-review-badge mt-6 inline-flex flex-nowrap items-center gap-2 w-max max-w-none whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] text-white backdrop-blur-sm"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            aria-label="Google đánh giá 2Eight Hair Studio"
          >
            <span className="font-medium tracking-[0.08em]">GOOGLE</span>
            <span className="inline-flex flex-nowrap gap-0.5 text-[12px] text-[#c9a96e]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>★</span>
              ))}
            </span>
            <span className="font-medium">2Eight Hair Studio</span>
          </div>

          {/* -- Description + CTA -- */}
          <div id="hero-content" className="hero-content mt-10 flex flex-col">
            <p
              className="hero-content-item hero-description text-white/65"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              2Eight Hair Studio tại Lái Thiêu, Thuận An - chuyên cắt, uốn, nhuộm, duỗi và phục hồi tóc. Mỗi kiểu tóc được tư vấn dựa trên chất tóc, khuôn mặt và phong cách riêng để bạn có một mái tóc đẹp, dễ chăm sóc và phù hợp với bạn.
            </p>

            <div className="hero-content-item hero-cta-row pointer-events-auto mt-10 flex items-center gap-2 md:gap-4">
              <a
                href="https://zalo.me/0961074024"
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap text-[#1c1612] bg-white px-5 md:px-8 py-4 hover:bg-white/90 transition-colors duration-300 uppercase tracking-[0.12em] md:tracking-[0.15em] text-[11px] md:text-[12px] font-medium active:scale-95"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Đặt Lịch Hẹn
              </a>
              <a
                href="#services-pricing"
                className="whitespace-nowrap border border-white/60 px-5 md:px-8 py-4 text-[11px] md:text-[12px] font-medium uppercase tracking-[0.12em] md:tracking-[0.15em] text-white transition-colors duration-300 hover:border-white hover:bg-white/10 active:scale-95"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Dịch Vụ &amp; Giá
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* -- Scroll indicator -- */}
      <div
        id="hero-scroll"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
      >
        <span
          className="text-white/40 text-[10px] uppercase tracking-[0.3em]"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Cuộn Xuống
        </span>
        <div className="w-px h-12 bg-white/20 overflow-hidden">
          <div className="w-full h-1/2 bg-white scroll-line" />
        </div>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;
