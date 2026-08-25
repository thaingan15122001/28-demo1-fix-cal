import { useRef } from 'react';
import CarouselControls from '@/components/CarouselControls';

/**
 * "Về 2E" - an editorial, magazine-style horizontal strip: staff at work,
 * the salon interior, the everyday texture of the place. Sits between the
 * Lookbook and Stylists sections as a breathing beat before introducing
 * the team by name.
 */
const AMBIENCE_IMAGES = [
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,c_fill,ar_3:4,w_700/v1787583211/lamtoc_salon_21.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,c_fill,ar_4:3,w_900/v1787583211/lamtoc_salon_7.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,c_fill,ar_3:4,w_700/v1787583190/lamtoc_salon_12.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,c_fill,ar_1:1,w_800/v1787583212/lamtoc_salon_6.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,c_fill,ar_3:4,w_700/v1787583188/lamtoc_salon_19.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,c_fill,ar_4:3,w_900/v1787583208/lamtoc_salon_3.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,c_fill,ar_3:4,w_700/v1787583209/lamtoc_salon_5.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,c_fill,ar_1:1,w_800/v1787583213/lamtoc_salon_8.jpg',
];

// Alternating card widths give the strip a magazine rhythm instead of a
// uniform filmstrip - matches the aspect ratio baked into each image above.
const CARD_WIDTH = ['w-[240px]', 'w-[320px]', 'w-[240px]', 'w-[280px]', 'w-[240px]', 'w-[320px]', 'w-[240px]', 'w-[280px]'];

export default function AboutSalon() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByDirection = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth * 0.7,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="ve-2e"
      aria-label="Về 2Eight Hair Studio"
      className="bg-[#FAF8F5] py-16 md:py-24"
    >
      {/* Heading row AND the photo strip live inside this one container, so
          the strip's first card shares the exact same left inset as the
          heading - plain box-model inheritance, nothing measured at runtime. */}
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-10 flex flex-col gap-8 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <span
              className="text-[11px] uppercase tracking-[0.3em] text-[#7a6b5d]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Về 2E
            </span>
            <h2
              className="text-[32px] leading-[1.1] tracking-tight text-[#2a221c] md:text-[44px]"
              style={{ fontFamily: "'Newsreader', serif", fontWeight: 400 }}
            >
              Không Gian 2Eight Hair Studio
            </h2>
            <p
              className="max-w-[560px] text-[14px] leading-[1.8] text-[#7a6b5d] md:text-[15px]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Một góc nhìn thật về salon - nơi các stylist làm việc mỗi ngày, và không khí bạn sẽ bước vào khi đặt lịch tại 2Eight.
            </p>
          </div>

          {/* Carousel controls - desktop only. This is now the sole way to
              navigate the strip on desktop; mouse drag has been removed. */}
          <div className="hidden md:block">
            <CarouselControls
              scrollPrev={() => scrollByDirection(-1)}
              scrollNext={() => scrollByDirection(1)}
              canScrollPrev={true}
              canScrollNext={true}
            />
          </div>
        </div>

        {/* Horizontal photo-essay strip - native scroll + snap.
            Left edge: inherited automatically from this container's own
            padding (matches the heading above, pixel-for-pixel).
            Right edge: bleeds to the viewport edge on desktop only via
            `.about-strip-bleed` (see index.css) - mobile keeps the
            container's ordinary right padding, unchanged from before.
            Desktop mouse drag-to-scroll has been removed entirely - the
            arrow buttons above are the only desktop navigation now.
            Mobile keeps its native touch-swipe scrolling as-is. */}
        <div
          ref={trackRef}
          className="about-strip-bleed flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 select-none md:gap-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {AMBIENCE_IMAGES.map((src, i) => (
            <div
              key={src}
              className={`group relative h-[320px] shrink-0 snap-start overflow-hidden rounded-xl bg-[#f0ebe2] md:h-[420px] ${CARD_WIDTH[i % CARD_WIDTH.length]}`}
            >
              <img
                src={src}
                alt={`Không gian và đội ngũ 2Eight Hair Studio ${i + 1}`}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          ))}
          <div aria-hidden="true" className="w-1 shrink-0 md:w-3" />
        </div>
      </div>
    </section>
  );
}
