const LOGO_SRC =
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,w_120/v1787628623/456410587_122099543564485810_8253999569345410244_n.jpg';

const SOCIAL_LINKS = [
  { label: 'Zalo', href: 'https://zalo.me/0961074024' },
  { label: 'Messenger', href: 'https://www.messenger.com/t/61564574314603' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@phanvu19xx' },
  {
    label: 'Google Maps',
    href: 'https://www.google.com/maps/place/2+EIGHT+HAIR+STUDIO+%26+LUNA+MAKE+UP+%7C+SALON+T%C3%93C+%C4%90%E1%BA%B8P+THU%E1%BA%ACN+AN%7C+MAKE+UP+GI%C3%81+R%E1%BA%BA+THU%E1%BA%ACN+AN/@10.893722,106.697457,1161m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3174d7001c47cd77:0x5b52f9d8252e8ad2!8m2!3d10.8937167!4d106.7000319!16s%2Fg%2F11lmwmr83s?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D',
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#2a221c] px-6 py-16 md:py-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-8">
          {/* Logo + intro */}
          <div className="flex flex-col gap-4">
            <img
              src={LOGO_SRC}
              alt="2Eight Hair Studio"
              className="h-11 w-11 rounded-full object-cover ring-1 ring-white/15"
            />
            <p
              className="text-[13px] leading-[1.8] text-white/50"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              2Eight Hair Studio - salon tóc tại Lái Thiêu, Thuận An. Chuyên cắt, uốn, nhuộm, duỗi và phục hồi tóc.
            </p>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <span
              className="text-[11px] uppercase tracking-[0.3em] text-[#c9a96e]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Liên Hệ
            </span>
            <p
              className="text-[13px] leading-[1.8] text-white/60"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              6/5a Cách Mạng Tháng 8<br />
              KP. Hòa Long, P. Lái Thiêu<br />
              TP. Thuận An, Bình Dương<br />
              0961 074 024<br />
              2eighthairstudio@gmail.com
            </p>
          </div>

          {/* Opening hours */}
          <div className="flex flex-col gap-3">
            <span
              className="text-[11px] uppercase tracking-[0.3em] text-[#c9a96e]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Giờ Mở Cửa
            </span>
            <p
              className="text-[13px] leading-[1.8] text-white/60"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              08:00 – 22:00<br />
              Tất cả các ngày, kể cả T7 &amp; CN
            </p>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <span
              className="text-[11px] uppercase tracking-[0.3em] text-[#c9a96e]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Kết Nối
            </span>
            <div className="flex flex-col gap-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-white/60 transition-colors hover:text-white"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <p
            className="text-[11px] uppercase tracking-[0.2em] text-white/30"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            © 2026 2Eight Hair Studio. Bảo Lưu Mọi Quyền.
          </p>
        </div>
      </div>
    </footer>
  );
}
