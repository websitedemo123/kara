import { ATELIER_METRICS, CLIENT_TESTIMONIALS } from '../data/products';

export function CraftSection() {
  return (
    <section id="atelier" className="py-16 lg:py-24 border-t border-[#E1E4EA] bg-white">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Claim & Adjacent Quantitative Proof */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#E1E4EA]">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#5B5E66] mb-3">
              Textile Mill Standards · Winter ’26 Engineering
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-semibold text-[#121316] tracking-tight leading-[1.15] mb-5"
              style={{ textWrap: 'balance' }}
            >
              Milled for warmth without synthetic bulk.
            </h2>
            <p className="text-base text-[#4B4E56] leading-relaxed max-w-[56ch]">
              Our Winter ’26 garments pair Biella virgin wool, 5-gauge extra-fine
              merino, and RDS-certified goose down with breathable cupro linings
              so every layer transitions cleanly from freezing streets indoors.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6 lg:self-end">
            {ATELIER_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="pt-4 border-t border-[#121316]/15"
              >
                <p className="font-display text-2xl md:text-3xl font-semibold text-[#121316] tabular-nums mb-2">
                  {metric.value}
                </p>
                <p className="text-xs text-[#5B5E66] leading-relaxed">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Attributable Wearer Testimonials */}
        <div className="pt-14 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {CLIENT_TESTIMONIALS.map((item) => (
            <figure key={item.name} className="flex flex-col justify-between gap-6">
              <blockquote className="text-base text-[#292B30] leading-relaxed">
                “{item.quote}”
              </blockquote>
              <figcaption className="pt-4 border-t border-[#EFF1F5]">
                <p className="text-sm font-semibold text-[#121316]">
                  {item.name}
                </p>
                <p className="text-xs text-[#5B5E66] mt-0.5">
                  {item.role} · {item.organization}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
