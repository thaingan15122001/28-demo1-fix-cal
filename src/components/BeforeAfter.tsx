import { useEffect, useRef, useState } from 'react';

/**
 * "Thay Đổi" - the before/after proof section.
 *
 * Asset note: the 2 clips below are genuine split-screen videos (before on
 * the left half of frame, after on the right half, baked into a single
 * file) - they don't need a drag-reveal UI, the comparison is already
 * visible at a glance, which is actually a stronger, faster read than a
 * slider interaction. The 6 photos are customer-submitted before/after
 * shots (each already a single composed image), shown as a supporting
 * editorial grid below the videos. If separate "before" and "after" image
 * pairs become available later, a drag-compare slider can be added on top
 * of this same section.
 */
const SPLIT_VIDEOS = [
  'https://res.cloudinary.com/gdcc1lu9/video/upload/f_auto,q_auto/v1787586974/Split_2.mp4',
  'https://res.cloudinary.com/gdcc1lu9/video/upload/f_auto,q_auto/v1787586973/Split_1.mp4',
];

const BEFORE_AFTER_IMAGES = [
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,w_800/v1787582678/feedback3_8.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,w_800/v1787582679/feedback3_5.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,w_800/v1787582678/feedback3_7.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,w_800/v1787582680/feedback3_9.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,w_800/v1787582677/feedback3_4.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,dpr_auto,w_800/v1787582681/feedback3_6.jpg',
];

/** Mounts/unmounts a native <video> based on viewport proximity - same
 *  single-source-of-truth pattern as VideoCard.tsx (autoplay attributes
 *  do the play/pause work; nothing else to manage). */
function SplitVideo({ src, index }: { src: string; index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setMounted(entry.isIntersecting);
      },
      { threshold: 0.2, rootMargin: '200px 0px 200px 0px' },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="group relative aspect-video w-full overflow-hidden rounded-xl bg-[#f0ebe2]"
    >
      {mounted && (
        <video
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          className="h-full w-full object-cover"
        />
      )}

      {/* Baked-in split labels - the video itself is already the compare */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between p-4">
        <span
          className="rounded-full bg-black/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-sm"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Trước
        </span>
        <span
          className="rounded-full bg-black/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-sm"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Sau
        </span>
      </div>

      <span
        className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#2a221c]"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
    </div>
  );
}

export default function BeforeAfter() {
  return (
    <section
      id="thay-doi"
      aria-label="Before and after transformations"
      className="bg-[#FAF8F5] py-16 md:py-24"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12 flex flex-col gap-3 md:mb-16">
          <span
            className="text-[11px] uppercase tracking-[0.3em] text-[#7a6b5d]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Thay Đổi
          </span>
          <h2
            className="text-[32px] leading-[1.1] tracking-tight text-[#2a221c] md:text-[44px]"
            style={{ fontFamily: "'Newsreader', serif", fontWeight: 400 }}
          >
            Trước &amp; Sau - Thật 100%
          </h2>
          <p
            className="max-w-[560px] text-[14px] leading-[1.8] text-[#7a6b5d] md:text-[15px]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Không dàn dựng, không chỉnh sửa. Đây là những gì khách hàng thật của 2Eight nhận được - quay và chụp ngay tại salon.
          </p>
        </div>

        {/* Featured: real split-screen before/after videos */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {SPLIT_VIDEOS.map((src, i) => (
            <SplitVideo key={src} src={src} index={i} />
          ))}
        </div>

        {/* Supporting grid: customer-submitted before/after photos */}
        <div className="mt-6 grid grid-cols-2 gap-4 md:mt-6 md:grid-cols-3 md:gap-6">
          {BEFORE_AFTER_IMAGES.map((src, i) => (
            <div
              key={src}
              className="group aspect-[3/4] overflow-hidden rounded-xl bg-[#f0ebe2] shadow-[0_2px_12px_rgba(42,34,28,0.06)] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(42,34,28,0.12)]"
            >
              <img
                src={src}
                alt={`Kiểu tóc trước và sau tại 2Eight Hair Studio ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
