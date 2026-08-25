import { forwardRef } from 'react';

const ZALO_LINK = 'https://zalo.me/0961074024';
const MAPS_LINK =
  'https://www.google.com/maps/place/2+EIGHT+HAIR+STUDIO+%26+LUNA+MAKE+UP+%7C+SALON+T%C3%93C+%C4%90%E1%BA%B8P+THU%E1%BA%ACN+AN%7C+MAKE+UP+GI%C3%81+R%E1%BA%BA+THU%E1%BA%ACN+AN/@10.893722,106.697457,1161m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3174d7001c47cd77:0x5b52f9d8252e8ad2!8m2!3d10.8937167!4d106.7000319!16s%2Fg%2F11lmwmr83s?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D';
const MESSENGER_LINK = 'https://www.messenger.com/t/61564574314603';
const TIKTOK_LINK = 'https://www.tiktok.com/@phanvu19xx';

const ICONS = [
  {
    name: 'Google Maps',
    href: MAPS_LINK,
    src: 'https://res.cloudinary.com/o5ikznlv/image/upload/q_auto/f_auto/w_140/v1786071157/images-Photoroom_u1pswl.png',
    label: 'Open Google Maps',
  },
  {
    name: 'Zalo',
    href: ZALO_LINK,
    src: 'https://res.cloudinary.com/o5ikznlv/image/upload/q_auto/f_auto/w_140/v1786071157/Icon_of_Zalo.svg_fvgtc7.webp',
    label: 'Chat on Zalo',
  },
  {
    name: 'Messenger',
    href: MESSENGER_LINK,
    src: 'https://res.cloudinary.com/o5ikznlv/image/upload/q_auto/f_auto/w_140/v1786071157/5968771_tdpcd6.png',
    label: 'Message on Messenger',
  },
  {
    name: 'TikTok',
    href: TIKTOK_LINK,
    src: 'https://res.cloudinary.com/o5ikznlv/image/upload/q_auto/f_auto/w_140/v1786071156/tiktok-logo_a8px9f.png',
    label: 'Visit TikTok',
  },
];

const FloatingContact = forwardRef<HTMLDivElement>((_props, ref) => {
  return (
    <div
      ref={ref}
      className="fixed bottom-5 right-5 z-[70] flex flex-col items-center gap-3 md:bottom-7 md:right-7 md:gap-4"
      style={{ opacity: 0, pointerEvents: 'none', willChange: 'opacity' }}
      aria-label="Liên hệ nhanh"
    >
      {ICONS.map((icon) => (
        <a
          key={icon.name}
          href={icon.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={icon.label}
          title={icon.label}
          className="group transition-transform duration-300 ease-out hover:scale-105"
        >
          <img
            src={icon.src}
            alt={icon.name}
            loading="lazy"
            decoding="async"
            className="floating-contact-btn h-10 w-10 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition-all duration-300 group-hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.2)] md:h-12 md:w-12"
          />
        </a>
      ))}
    </div>
  );
});

FloatingContact.displayName = 'FloatingContact';

export default FloatingContact;
