import { useRef, useEffect } from 'react';
import { MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MAPS_URL =
  'https://www.google.com/maps/place/2+EIGHT+HAIR+STUDIO+%26+LUNA+MAKE+UP+%7C+SALON+T%C3%93C+%C4%90%E1%BA%B8P+THU%E1%BA%ACN+AN%7C+MAKE+UP+GI%C3%81+R%E1%BA%BA+THU%E1%BA%ACN+AN/@10.893722,106.697457,1161m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3174d7001c47cd77:0x5b52f9d8252e8ad2!8m2!3d10.8937167!4d106.7000319!16s%2Fg%2F11lmwmr83s?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D';

const MAPS_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5055.544570782215!2d106.69745697600663!3d10.893721957017254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3174d7001c47cd77%3A0x5b52f9d8252e8ad2!2zMiBFSUdIVCBIQUlSIFNUVURJTyAmIExVTkEgTUFLRSBVUCB8IFNBTE9OIFTDk0MgxJDhurhQIFRIVeG6rE4gQU58IE1BS0UgVVAgR0nDgSBS4bq6IFRIVeG6rE4gQU4!5e1!3m2!1sen!2s!4v1787581303034!5m2!1sen!2s';

export default function MapSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const map = mapRef.current;
    if (!section || !card || !map) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 80%', once: true },
        },
      );
      gsap.fromTo(
        map,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          delay: 0.15,
          scrollTrigger: { trigger: section, start: 'top 80%', once: true },
        },
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="lien-he"
      aria-label="Salon location"
      className="bg-[#FAF8F5] py-16 md:py-24"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12 flex flex-col gap-3 md:mb-16">
          <span
            className="text-[11px] uppercase tracking-[0.3em] text-[#7a6b5d]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Địa điểm
          </span>
          <h2
            className="text-[32px] leading-[1.1] tracking-tight text-[#2a221c] md:text-[44px]"
            style={{ fontFamily: "'Newsreader', serif", fontWeight: 400 }}
          >
            Hãy Đến Salon Của Chúng Tôi
          </h2>
        </div>

        <div className="flex flex-col gap-8 md:flex-row md:gap-10">
          {/* Left: info card */}
          <div
            ref={cardRef}
            className="flex w-full items-center md:w-[35%]"
          >
            <div className="flex w-full flex-col gap-8 rounded-3xl bg-white p-8 shadow-[0_4px_24px_rgba(42,34,28,0.06)] md:p-10">
              <div className="flex flex-col gap-2">
                <span
                  className="text-[11px] uppercase tracking-[0.3em] text-[#7a6b5d]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  2Eight Hair Studio
                </span>
                <h3
                  className="text-[24px] leading-[1.2] text-[#2a221c] md:text-[28px]"
                  style={{ fontFamily: "'Newsreader', serif", fontWeight: 400 }}
                >
                  2Eight Hair Studio
                </h3>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 shrink-0 text-[#c9a96e]" size={20} />
                  <p
                    className="text-[15px] leading-[1.7] text-[#2a221c]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    6/5a Cách Mạng Tháng 8, KP. Hòa Long
                    <br />
                    P. Lái Thiêu, TP. Thuận An, Bình Dương
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <Phone className="shrink-0 text-[#c9a96e]" size={20} />
                  <a
                    href="tel:0961074024"
                    className="text-[15px] text-[#2a221c] transition-colors hover:text-[#c9a96e]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    0961 074 024
                  </a>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-1 shrink-0 text-[#c9a96e]" size={20} />
                  <p
                    className="text-[15px] leading-[1.7] text-[#2a221c]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    8:00 – 22:00
                    <br />
                    Mở cửa tất cả các ngày, kể cả T7 &amp; CN
                  </p>
                </div>
              </div>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn flex items-center justify-center gap-2 rounded-full bg-[#2a221c] px-8 py-4 text-[14px] text-white transition-colors hover:bg-[#3d2f24]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Mở bản đồ trong Google Maps
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                />
              </a>
            </div>
          </div>

          {/* Right: live Google Maps embed */}
          <div
            ref={mapRef}
            className="relative w-full overflow-hidden rounded-[28px] shadow-[0_4px_24px_rgba(42,34,28,0.06)] md:w-[65%]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden">
              <iframe
                src={MAPS_EMBED_SRC}
                title="Bản đồ chỉ đường tới 2Eight Hair Studio, Lái Thiêu, Thuận An"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
