const STYLISTS = [
  {
    name: 'Tuấn Vũ',
    role: 'Chuyên Gia Tạo Mẫu',
    img: 'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787583380/stylist_7.jpg',
  },
  {
    name: 'Mỹ Linh',
    role: 'Chuyên Gia Nhuộm Màu',
    img: 'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787583379/stylist_4.jpg',
  },
  {
    name: 'Hà Nam',
    role: 'Chuyên Gia Nối Tóc',
    img: 'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787583378/stylist_3.jpg',
  },
  {
    name: 'Đình Thắng',
    role: 'Chuyên Gia Uốn & Phục Hồi',
    img: 'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787583382/stylist_2.jpg',
  },
  {
    name: 'Tuấn Kiệt',
    role: 'Chuyên Gia Tóc Layer',
    img: 'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto:eco,dpr_auto,c_fill,ar_3:4,w_400/v1787583377/stylist_8.jpg',
  },
];

export default function Stylists() {
  return (
    <section
      id="stylist"
      aria-label="Meet our stylists"
      className="bg-[#FAF8F5] py-16 md:py-24"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12 flex flex-col gap-3 md:mb-16">
          <span
            className="text-[11px] uppercase tracking-[0.3em] text-[#7a6b5d]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Team
          </span>
          <h2
            className="text-[32px] leading-[1.1] tracking-tight text-[#2a221c] md:text-[44px]"
            style={{ fontFamily: "'Newsreader', serif", fontWeight: 400 }}
          >
            Các Nhà Tạo Mẫu
          </h2>
          <p
            className="max-w-[640px] text-[15px] leading-[1.7] text-[#7a6b5d]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Đội ngũ thiết kế tóc chuyên tạo mẫu &amp; tư vấn kiểu các kiểu tóc phù hợp với từng cá nhân tại 2Eight Hair Studio, Lái Thiêu, Thuận An.
          </p>
        </div>

        <div
          className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 md:grid-cols-5 md:gap-x-[3px]"
        >
          {STYLISTS.map((stylist) => (
            <article key={stylist.name} className="group cursor-pointer">
              <div className="mx-auto aspect-[3/4] max-w-[220px] overflow-hidden rounded-xl bg-[#f0ebe2] md:max-w-none">
                <img
                  src={stylist.img}
                  alt={`${stylist.name}, ${stylist.role} tại 2Eight Hair Studio, Lái Thiêu`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p
                className="mt-4 text-center text-[10px] uppercase tracking-[0.15em] text-[#8b5e3c] md:text-[11px]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {stylist.role}
              </p>
              <h3
                className="mt-1.5 text-center text-[20px] leading-[1.1] tracking-tight text-[#2a221c] md:text-[24px]"
                style={{ fontFamily: "'Newsreader', serif", fontWeight: 500 }}
              >
                {stylist.name}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
