import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';

/**
 * "Cảm Nhận Khách Hàng" - a tall, premium split layout: a large portrait
 * interview video anchors the left side (desktop: ~80–90% of viewport
 * height, vertically centered), with the heading and a compact stack of
 * three review cards on the right - vertically centered against the video
 * rather than spanning full width, so the section reads quiet/minimal
 * instead of card-heavy. Click-to-play with sound - never autoplay with
 * audio. The bottom control bar is intentionally minimal: play/pause,
 * scrub/seek, time, mute - no big center play button, no fullscreen.
 *
 * Review copy is 2Eight's real customer reviews (9 total), paginated
 * 3-per-page across 3 pages - provided by the owner.
 */

const INTERVIEW_VIDEO =
  'https://res.cloudinary.com/gdcc1lu9/video/upload/f_auto,q_auto/v1787586865/Feedback.mp4';
const INTERVIEW_POSTER =
  'https://res.cloudinary.com/gdcc1lu9/video/upload/f_auto,q_auto,so_0/v1787586865/Feedback.jpg';

const REVIEWS = [
  {
    name: 'Vân Nguyễn',
    service: 'Nhuộm & Uốn',
    text: 'Giá thì hạt dẻ, chăm sóc khách hàng thì quá là okila luôn, chất lượng thì không còn gì để nói, mọi thứ quá là tuyệt vời ạ 🥰',
  },
  {
    name: 'Trần Thanh Hằng',
    service: 'Cắt Tóc & Phục Hồi',
    text: 'Kiểu tóc cắt tỉa rất tinh tế, đúng như mình mong muốn. Liệu trình phục hồi giúp tóc mềm mại trở lại.',
  },
  {
    name: 'Ngọc Tuyết',
    service: 'Nhuộm tóc',
    text: 'Làm tóc ở đây xong là làm đâu cũng không ưng nữa. 1 năm làm 2 kiểu tóc 2 màu tóc mà không hề khô luôn . Ưng ảnh chủ chị chủ dễ thương ❤️',
  },
  {
    name: 'Thanh Trúc',
    service: 'Uốn Hàn Quốc',
    text: 'Làm tóc ở đây chỉ có xinh đẹp tuyệt vời. Anh chị chủ ở đây siu đáng iuuuu 🌹',
  },
  {
    name: 'Mai Phương',
    service: 'Cắt Layer & Style',
    text: 'nvien vui tính tận tình lắm ah, tóc làm còn đẹp hơn cả ảnh mẫu đưa nữa siu rcm mn tới làm nhen',
  },
  {
    name: 'Nhi Lun',
    service: 'Nhuộm Balayage',
    text: 'Anh chủ có tâm, tư vấn nhiệt tình, tỉ mỉ không chèo kéo khách làm những dịch vụ khác, nhân viên tiệm vui vẻ rất nhiệt tình. Lần tới làm tóc mình nhất định sẽ quay lại ủng hộ.',
  },
  {
    name: 'Huỳnh Thư',
    service: 'Phục Hồi Tóc',
    text: 'Ở đây cắt tóc đẹp nha mn, giá cả hợp lý nữa, anh chủ cắt có tâm lắm í',
  },
  {
    name: 'Quý Nguyễn',
    service: 'Nối Tóc',
    text: 'Từ anh chủ đến 2 anh chị nhân viên đều 10₫ nhiệt tình, nói chuyện vui vẻ thoải mái. Chăm chút cho khách lắm ạaa. Rcm cho mn nha.',
  },
  {
    name: 'Bảo Thương',
    service: 'Nối Tóc',
    text: 'Tiệm tóc dễ thương lắm nha. Tư vấn nhiệt tình, giá cả phải chăng, chùi ui đông xỉu luônnn, mấy bà tới coa thể nhắn tin cho page của tiệm nhe.',
  },
];

const VISIBLE_COUNT = 3;
const PAGE_COUNT = Math.ceil(REVIEWS.length / VISIBLE_COUNT);

function formatTime(t: number): string {
  if (!Number.isFinite(t) || t < 0) return '00:00';
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** Interview video - mounts only when scrolled near (lazy), stays paused on
 *  its poster frame until the viewer explicitly plays it (with sound), by
 *  clicking the video itself or the play button in the bottom bar. A
 *  compact bottom control bar (play/pause, seek, time, mute) is always
 *  visible - no center play button, no fullscreen - matching the quiet,
 *  editorial control language the rest of the site uses. The video also
 *  pauses itself if scrolled out of view so audio never keeps playing
 *  off-screen. On desktop it's large and tall (~80–90% of viewport
 *  height); on mobile it keeps its original contained 3:4 frame. */
function InterviewVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const seeking = useRef(false);
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            videoRef.current?.pause();
            setPlaying(false);
          }
          setMounted(entry.isIntersecting);
        }
      },
      { threshold: 0.15, rootMargin: '200px 0px 200px 0px' },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      if (video.muted) {
        video.muted = false;
        setMuted(false);
      }
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  // -- Seek bar: click to jump, drag to scrub --
  const seekFromClientX = (clientX: number) => {
    const bar = progressRef.current;
    const video = videoRef.current;
    if (!bar || !video || !duration) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    video.currentTime = ratio * duration;
    setCurrentTime(ratio * duration);
  };

  const onSeekPointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    seeking.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    seekFromClientX(e.clientX);
  };

  const onSeekPointerMove = (e: React.PointerEvent) => {
    if (!seeking.current) return;
    seekFromClientX(e.clientX);
  };

  const onSeekPointerUp = () => {
    seeking.current = false;
  };

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      className="group relative flex aspect-[3/4] w-full max-w-[380px] flex-col overflow-hidden rounded-2xl bg-[#2a221c] shadow-[0_20px_50px_rgba(42,34,28,0.14)] md:aspect-[9/16] md:h-[min(84vh,780px)] md:w-auto md:max-w-none"
    >
      <div className="relative flex-1 overflow-hidden">
        {mounted && (
          <video
            ref={videoRef}
            src={INTERVIEW_VIDEO}
            poster={INTERVIEW_POSTER}
            playsInline
            loop
            muted={muted}
            preload="metadata"
            onClick={togglePlay}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onTimeUpdate={(e) => {
              if (!seeking.current) setCurrentTime(e.currentTarget.currentTime);
            }}
            className="h-full w-full cursor-pointer object-cover"
          />
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 p-5 md:p-6">
          <span
            className="rounded-full bg-black/35 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-white backdrop-blur-sm"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Phỏng Vấn Khách Hàng
          </span>
        </div>
      </div>

      {/* -- Bottom control bar - always visible, quiet/light chrome.
             Play/pause, seek, time, mute only - no fullscreen. -- */}
      <div className="flex shrink-0 items-center gap-3 bg-[#231b16] px-4 py-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Tạm dừng' : 'Phát'}
          className="flex h-7 w-7 shrink-0 items-center justify-center text-white/90 transition-colors duration-300 hover:text-white"
        >
          {playing ? (
            <Pause className="h-4 w-4" fill="currentColor" />
          ) : (
            <Play className="ml-0.5 h-4 w-4" fill="currentColor" />
          )}
        </button>

        <div
          ref={progressRef}
          onPointerDown={onSeekPointerDown}
          onPointerMove={onSeekPointerMove}
          onPointerUp={onSeekPointerUp}
          onPointerCancel={onSeekPointerUp}
          className="group/bar relative flex h-4 flex-1 cursor-pointer items-center"
        >
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full rounded-full bg-white transition-[width] duration-100 ease-linear"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div
            className="absolute h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-white opacity-0 shadow transition-opacity duration-200 group-hover/bar:opacity-100"
            style={{ left: `${progressPct}%` }}
          />
        </div>

        <span
          className="shrink-0 whitespace-nowrap text-[10px] tracking-[0.1em] text-white/70"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
          className="flex h-7 w-7 shrink-0 items-center justify-center text-white/90 transition-colors duration-300 hover:text-white"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}

/** Compact review card - stars + a small decorative quote glyph share the
 *  top row (instead of one oversized glyph bleeding across the whole
 *  card), and the quote copy is set tighter so three cards stack into a
 *  short, premium block next to the video rather than dominating the
 *  section. */
function ReviewCard({ review }: { review: (typeof REVIEWS)[number] }) {
  return (
    <figure className="relative flex w-full flex-col gap-2.5 rounded-2xl border border-[#2a221c]/8 bg-white p-5 shadow-[0_2px_16px_rgba(42,34,28,0.05)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(42,34,28,0.09)] md:p-6">
      <div className="flex items-start justify-between">
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="text-[11px] text-[#c9a96e]">
              ★
            </span>
          ))}
        </div>
        <span
          aria-hidden="true"
          className="select-none text-[32px] leading-none text-[#c9a96e]/40"
          style={{ fontFamily: "'Newsreader', serif" }}
        >
          ”
        </span>
      </div>
      <blockquote
        className="text-[13px] italic leading-[1.65] text-[#2a221c] md:text-[14px]"
        style={{ fontFamily: "'Newsreader', serif", fontWeight: 400 }}
      >
        “{review.text}”
      </blockquote>
      <figcaption>
        <p
          className="text-[13px]"
          style={{ fontFamily: "'Newsreader', serif", fontWeight: 500 }}
        >
          - {review.name}
        </p>
        <p
          className="mt-0.5 text-[9px] uppercase tracking-[0.2em] text-[#7a6b5d]"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Khách hàng
        </p>
      </figcaption>
    </figure>
  );
}

/** Eyebrow + heading + intro paragraph - rendered twice (mobile block
 *  above the video, desktop block inside the right-hand column) so the
 *  same content can sit full-width on mobile but move next to the cards
 *  on desktop without any runtime measurement or reflow trickery. Only
 *  one copy is ever visible at a given breakpoint. */
function SectionHeading() {
  return (
    <div className="flex flex-col gap-3">
      <span
        className="text-[11px] uppercase tracking-[0.3em] text-[#7a6b5d]"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        Khách Hàng Nói Gì
      </span>
      <h2
        className="text-[32px] leading-[1.1] tracking-tight text-[#2a221c] md:text-[36px]"
        style={{ fontFamily: "'Newsreader', serif", fontWeight: 400 }}
      >
        Cảm Nhận Khách Hàng
      </h2>
      <p
        className="max-w-[440px] text-[14px] leading-[1.8] text-[#7a6b5d] md:text-[15px]"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        Những chia sẻ chân thật từ khách hàng là nguồn cảm hứng để chúng tôi không ngừng hoàn thiện.
      </p>
    </div>
  );
}

/** Shared prev/next pagination row - the counter text and arrow buttons
 *  are identical between the mobile (1-card) and desktop (3-card) modes,
 *  only the numbers and click handlers differ, so this keeps both in
 *  visual sync without duplicating markup. */
function PaginationRow({
  current,
  total,
  onPrev,
  onNext,
}: {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex w-full items-center justify-between">
      <span
        className="text-[12px] tracking-[0.2em] text-[#7a6b5d]"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>

      <div className="flex items-center gap-3">
        <button
          onClick={onPrev}
          aria-label="Đánh giá trước"
          className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#2a221c]/15 text-[#2a221c] transition-all duration-300 hover:border-[#2a221c]/40 hover:bg-[#2a221c]/[0.03]"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            strokeWidth={1.5}
          />
        </button>
        <button
          onClick={onNext}
          aria-label="Đánh giá tiếp theo"
          className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#2a221c]/15 text-[#2a221c] transition-all duration-300 hover:border-[#2a221c]/40 hover:bg-[#2a221c]/[0.03]"
        >
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
            strokeWidth={1.5}
          />
        </button>
      </div>
    </div>
  );
}

export default function Testimonials() {
  // Desktop: true pages of 3 cards (01/03 -> 03/03). Mobile: one card at a
  // time through the full set (01/09 -> 09/09). Two independent states -
  // rendered as two separate blocks toggled with `md:hidden` / `hidden
  // md:flex` (same no-runtime-measurement pattern as SectionHeading below)
  // rather than one shared index, since the two modes paginate differently.
  const [desktopPage, setDesktopPage] = useState(0);
  const [mobilePage, setMobilePage] = useState(0);
  const [desktopTransitioning, setDesktopTransitioning] = useState(false);
  const [mobileTransitioning, setMobileTransitioning] = useState(false);

  const MOBILE_PAGE_COUNT = REVIEWS.length;

  const changeDesktopPage = (direction: 1 | -1) => {
    setDesktopTransitioning(true);
    window.setTimeout(() => {
      setDesktopPage((p) => (p + direction + PAGE_COUNT) % PAGE_COUNT);
      setDesktopTransitioning(false);
    }, 220);
  };

  const changeMobilePage = (direction: 1 | -1) => {
    setMobileTransitioning(true);
    window.setTimeout(() => {
      setMobilePage((p) => (p + direction + MOBILE_PAGE_COUNT) % MOBILE_PAGE_COUNT);
      setMobileTransitioning(false);
    }, 220);
  };

  const desktopVisibleReviews = REVIEWS.slice(
    desktopPage * VISIBLE_COUNT,
    desktopPage * VISIBLE_COUNT + VISIBLE_COUNT,
  );

  return (
    <section
      id="cam-nhan"
      aria-label="Customer testimonials"
      className="bg-[#FAF8F5] py-16 md:py-20"
    >
      <div className="container mx-auto px-6 md:px-12">
        {/* Mobile-only heading - full width, above the video (unchanged
            from before). Hidden on desktop in favor of the copy inside
            the right-hand column below. */}
        <div className="mb-12 md:hidden">
          <SectionHeading />
        </div>

        <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-14 lg:gap-20">
          {/* Left: interview video - large and tall on desktop, vertically
              centered against the review column via items-center above. */}
          <div className="flex items-center justify-center md:w-1/2 md:shrink-0">
            <InterviewVideo />
          </div>

          {/* Right: heading (desktop only) + review card(s) + pagination -
              kept to roughly half the section's width (at most) so the
              layout reads quiet and premium rather than card-heavy. */}
          <div className="flex w-full flex-col gap-8 md:w-1/2">
            <div className="hidden md:block">
              <SectionHeading />
            </div>

            {/* Mobile: one card at a time, prev/next arrows step through
                all 9 reviews individually (01/09 ... 09/09). */}
            <div className="flex flex-col gap-6 md:hidden">
              <div
                className={`transition-all duration-300 ease-out ${
                  mobileTransitioning ? 'translate-y-1 opacity-0' : 'translate-y-0 opacity-100'
                }`}
              >
                <ReviewCard review={REVIEWS[mobilePage]} />
              </div>
              <PaginationRow
                current={mobilePage + 1}
                total={MOBILE_PAGE_COUNT}
                onPrev={() => changeMobilePage(-1)}
                onNext={() => changeMobilePage(1)}
              />
            </div>

            {/* Desktop: unchanged - 3 cards per page, 3 pages (01/03 ...
                03/03). */}
            <div className="hidden flex-col gap-8 md:flex">
              <div
                className={`flex flex-col gap-3 transition-all duration-300 ease-out md:gap-4 ${
                  desktopTransitioning ? 'translate-y-1 opacity-0' : 'translate-y-0 opacity-100'
                }`}
              >
                {desktopVisibleReviews.map((review, i) => (
                  <ReviewCard key={`${desktopPage}-${i}`} review={review} />
                ))}
              </div>
              <PaginationRow
                current={desktopPage + 1}
                total={PAGE_COUNT}
                onPrev={() => changeDesktopPage(-1)}
                onNext={() => changeDesktopPage(1)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
