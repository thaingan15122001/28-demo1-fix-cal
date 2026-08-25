import { useRef, useState } from 'react';

/**
 * 23 unique images (anh's list had "imageGallary_7" sent twice, at slots
 * #9 and #13 - the duplicate was dropped here rather than showing the same
 * photo twice on the live site; let mình know which photo should fill that
 * slot and mình swaps it in).
 */
const GALLERY_IMAGES = [
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582825/imageGallary_1.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582827/imageGallary_14.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582819/imageGallary_33.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582828/imageGallary_23.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582817/imageGallary_26.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582826/imageGallary_35.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582806/imageGallary_2.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582807/imageGallary_6.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582808/imageGallary_7.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582814/imageGallary_22.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582813/imageGallary_17.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582812/imageGallary_16.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582809/imageGallary_5.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582810/imageGallary_9.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582811/imageGallary_13.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582811/imageGallary_15.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582815/imageGallary_25.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582816/imageGallary_30.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582821/imageGallary_34.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582821/imageGallary_18.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582825/imageGallary_10.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582823/imageGallary_31.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787582818/imageGallary_32.jpg',
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787643735/image_2.jpg',
];

const INITIAL_VISIBLE = 12;

export default function HairGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleImages = showAll ? GALLERY_IMAGES : GALLERY_IMAGES.slice(0, INITIAL_VISIBLE);
  const remaining = GALLERY_IMAGES.length - INITIAL_VISIBLE;

  return (
    <section
      ref={sectionRef}
      id="lookbook"
      aria-label="Hair gallery"
      className="bg-[#FAF8F5] pt-12 pb-16 md:pt-16 md:pb-24"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12 flex flex-col gap-3 md:mb-16">
          <span
            className="text-[11px] uppercase tracking-[0.3em] text-[#7a6b5d]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Lookbook
          </span>
          <h2
            className="text-[32px] leading-[1.1] tracking-tight text-[#2a221c] md:text-[44px]"
            style={{ fontFamily: "'Newsreader', serif", fontWeight: 400 }}
          >
            Khoảnh Khắc Của Khách Hàng
          </h2>
          <p
            className="max-w-[480px] text-[14px] leading-[1.8] text-[#7a6b5d] md:text-[15px]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Các kiểu tóc được thực hiện tại 2Eight Hair Studio, từ những đường cắt tỉa tỉ mỉ, kiểu uốn tự nhiên đến những phối màu nhuộm đa chiều. Chúng tôi sẽ mang đến những kiểu tóc vượt cả mong đợi của bạn.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-6"
        >
          {visibleImages.map((src, i) => (
            <div
              key={src}
              className="gallery-card group aspect-[3/4] overflow-hidden rounded-xl bg-[#f0ebe2] shadow-[0_2px_12px_rgba(42,34,28,0.06)] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(42,34,28,0.12)]"
            >
              <img
                src={src}
                alt={`Kiểu tóc thực tế tại 2Eight Hair Studio ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>

        {!showAll && remaining > 0 && (
          <div className="mt-10 flex justify-center md:mt-14">
            <button
              onClick={() => setShowAll(true)}
              className="whitespace-nowrap border border-[#2a221c]/25 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.15em] text-[#2a221c] transition-colors duration-300 hover:border-[#2a221c]/60 hover:bg-[#2a221c]/[0.03] active:scale-95"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Xem Thêm ({remaining})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
