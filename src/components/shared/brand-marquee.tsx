const defaultBrands = [
  "/assets/img/brand/brand-logo01.png",
  "/assets/img/brand/brand-logo02.png",
  "/assets/img/brand/brand-logo03.png",
  "/assets/img/brand/brand-logo04.png",
  "/assets/img/brand/brand-logo05.png",
  "/assets/img/brand/brand-logo06.png",
];

export function BrandMarquee({
  title = "Trusted by 2,500+ fast-growing D2C brands, clinics & institutions",
  logos = defaultBrands,
}: {
  title?: string;
  logos?: string[];
}) {
  const doubled = [...logos, ...logos];
  return (
    <section className="py-10 border-y border-[#e2e8f0] bg-[#f8fafc]/70 overflow-hidden">
      <div className="mxw-1330 px-5 lg:px-8 mb-6 text-center">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#475569]">
          {title}
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="animate-marquee items-center gap-12 px-6">
          {doubled.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Partner brand ${i + 1}`}
              className="h-8 sm:h-10 w-auto object-contain opacity-75 grayscale hover:grayscale-0 hover:opacity-100 transition-all"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
