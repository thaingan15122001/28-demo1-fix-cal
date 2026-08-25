import { forwardRef, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'THAY ĐỔI', href: '#thay-doi' },
  { label: 'VIDEO', href: '#video' },
  { label: 'LOOKBOOK', href: '#lookbook' },
  { label: 'VỀ 2E', href: '#ve-2e' },
  { label: 'DỊCH VỤ', href: '#services-pricing' },
  { label: 'STYLIST', href: '#stylist' },
  { label: 'LIÊN HỆ', href: '#lien-he' }
];

const LOGO_SRC =
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,w_120/v1787628623/456410587_122099543564485810_8253999569345410244_n.jpg';

const Nav = forwardRef<HTMLElement>((_props, ref) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const desktopMedia = window.matchMedia('(min-width: 768px)');
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (!desktopMedia.matches || !navElementRef.current) {
        lastScrollY = window.scrollY;
        return;
      }

      const currentScrollY = window.scrollY;
      if (Math.abs(currentScrollY - lastScrollY) < 8) return;

      gsap.to(navElementRef.current, {
        y: currentScrollY > lastScrollY && currentScrollY > 8 ? -100 : 0,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: true,
      });
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const setNavRef = (node: HTMLElement | null) => {
    navElementRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  return (
    <>
      <nav
        ref={setNavRef}
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
        className="fixed top-0 left-0 w-full z-[100] flex justify-between items-center px-5 md:px-16 py-6 bg-[#1c1612]/80 backdrop-blur-xl border-b border-white/10"
      >
        <div>
          <a
            href="#"
            onClick={(e) => {
              // Smooth-scroll back to the Hero instead of reloading the
              // page (previous behavior re-ran the intro overlay on every
              // click - now it just takes you back to the top, like a
              // normal "home" logo link).
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center hover:opacity-80 transition-opacity"
            aria-label="2Eight Hair Studio - Về đầu trang"
          >
            <img
              src={LOGO_SRC}
              alt="2Eight Hair Studio"
              className="h-9 w-9 rounded-full object-cover ring-1 ring-white/15 md:h-10 md:w-10"
            />
          </a>
        </div>

        <div className="hidden md:flex items-center gap-0.5 lg:gap-1.5">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#e2e2e2]/70 hover:text-[#e2e2e2] hover:bg-white/5 transition-all duration-300 py-2 px-2 lg:px-3 rounded text-[11px] lg:text-[12px] tracking-[0.05em] font-medium uppercase whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex md:items-center md:gap-5">
          <a
            href="tel:0961074024"
            aria-label="Gọi 2Eight Hair Studio: 0961 074 024"
            className="text-[#e2e2e2]/70 hover:text-[#e2e2e2] transition-colors duration-300 text-[12px] tracking-[0.05em] font-medium whitespace-nowrap"
          >
            0961 074 024
          </a>
          <a href="https://zalo.me/0961074024" target="_blank" rel="noopener noreferrer" className="text-[#1c1612] bg-white px-6 py-3 hover:bg-white/90 transition-colors duration-300 uppercase tracking-[0.15em] text-[12px] font-medium active:scale-95 whitespace-nowrap">
            ĐẶT LỊCH
          </a>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Mở menu"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-[99] bg-[#1c1612] flex flex-col items-center justify-center gap-8 pt-24">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-white/80 hover:text-white transition-colors text-[12px] uppercase tracking-[0.2em]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
});

Nav.displayName = 'Nav';

export default Nav;
