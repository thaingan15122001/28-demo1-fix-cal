import { useEffect, useRef, useState } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';

export default function BookingCTA() {
  // Cal.com's embed script is heavy (~1.9MB, ~750ms of main-thread work) and
  // was previously initialized on every page load regardless of scroll
  // position, even though this section sits far below the fold. Loading it
  // only once the section is about to enter the viewport keeps that cost
  // out of the critical path for FCP/LCP/TBT. Once triggered it stays
  // mounted - no need to tear the calendar down again after it's loaded.
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoadCal, setShouldLoadCal] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoadCal(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: '600px 0px 600px 0px' },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoadCal) return;
    (async () => {
      const cal = await getCalApi({ namespace: 'dat-lich' });
      cal('ui', {
        hideEventTypeDetails: false,
        layout: 'month_view',
        theme: 'light',
      });
    })();
  }, [shouldLoadCal]);

  return (
    <section
      ref={sectionRef}
      aria-label="Booking call to action"
      className="bg-[#FAF8F5] px-6 py-24 md:py-36"
    >
      <div className="mx-auto max-w-[800px] text-center">
        <span
          className="text-[11px] uppercase tracking-[0.3em] text-[#7a6b5d]"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Đặt Lịch Hẹn
        </span>
        <h2
          className="mt-6 text-[36px] leading-[1.1] tracking-tight text-[#2a221c] md:text-[56px]"
          style={{ fontFamily: "'Newsreader', serif", fontWeight: 300 }}
        >
          Đặt Lịch Ngay Hôm Nay
        </h2>
        <p
          className="mx-auto mt-6 max-w-[520px] text-[15px] leading-[1.8] text-[#7a6b5d] md:text-[16px]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Hãy để chúng tôi chăm sóc mái tóc của bạn.
          <br />
          Đặt lịch hẹn để nhận tư vấn cá nhân hóa, chọn kiểu tóc và dịch vụ phù hợp, và trải nghiệm dịch vụ chu đáo hôm nay.
        </p>
        <div className="mt-10">
          <a
            href="https://zalo.me/0961074024"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#2a221c] px-10 py-4 text-[12px] uppercase tracking-[0.15em] text-white transition-colors duration-300 hover:bg-[#3d2f24] active:scale-95 inline-block"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Đặt Lịch Hẹn
          </a>
        </div>
      </div>

      {/* ── Cal.com booking calendar embed ── */}
      <div className="mx-auto mt-16 w-full max-w-[1100px]">
        <div
          className={
            shouldLoadCal
              ? 'cal-embed-wrapper w-full overflow-hidden rounded-xl border border-[#2a221c]/8 bg-white shadow-[0_4px_24px_rgba(42,34,28,0.06)]'
              : 'cal-embed-wrapper flex min-h-[400px] w-full items-center justify-center overflow-hidden rounded-xl border border-[#2a221c]/8 bg-white shadow-[0_4px_24px_rgba(42,34,28,0.06)]'
          }
        >
          {shouldLoadCal ? (
            <Cal
              namespace="dat-lich"
              calLink="daile1512/dat-lich"
              style={{ width: '100%', height: '100%', overflow: 'auto' }}
              config={{ layout: 'month_view', useSlotsViewOnSmallScreen: true }}
            />
          ) : (
            <span
              className="text-[13px] text-[#7a6b5d]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Đang tải lịch đặt hẹn…
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
