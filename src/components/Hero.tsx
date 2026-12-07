import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { Product } from '../types/store';
import { formatTaka, FREE_SHIPPING_THRESHOLD } from '../data/products';

interface HeroProps {
  featuredProduct: Product;
  onInspectFeatured: (product: Product) => void;
}

export function Hero({ featuredProduct, onInspectFeatured }: HeroProps) {
  return (
    <section id="top" className="border-b border-[#E1E4EA] bg-[#F6F7F9]">
      {/* Full-bleed edge-to-edge hero on phone; framed on large desktop */}
      <div className="max-w-[1440px] mx-auto">
        <div className="relative w-full min-h-[430px] sm:min-h-[480px] lg:min-h-[540px] overflow-hidden bg-[#1A1C20]">
          <ResilientImage
            src={featuredProduct.image}
            alt={featuredProduct.alt}
            fallbackTitle={featuredProduct.name}
            className="absolute inset-0 w-full h-full object-cover object-[center_18%]"
          />

          {/* Measured Contrast Scrim for WCAG AA Legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/15"
          />

          {/* Overlaid Editorial Copy & CTAs */}
          <div className="relative z-10 h-full min-h-[430px] sm:min-h-[480px] lg:min-h-[540px] max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 py-7 sm:py-10 lg:py-12 flex flex-col justify-end">
            <div className="max-w-[580px]">
              <p className="text-[11px] sm:text-xs font-medium tracking-wider text-white/85 mb-2.5 sm:mb-3">
                Winter Collection 2026 · Bangladesh Edition
              </p>

              <h1
                className="font-display font-semibold text-white tracking-tight leading-[1.08] mb-3 sm:mb-4"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 3.35rem)',
                  textWrap: 'balance',
                }}
              >
                Architectural warmth in virgin wool, cashmere, and down.
              </h1>

              <p className="hidden sm:block text-sm md:text-base text-white/85 leading-relaxed max-w-[46ch] mb-6">
                Structured winter overcoats, 5-gauge merino knitwear, and
                800-fill storm jackets tailored for crisp winter evenings.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2 min-h-[42px] sm:min-h-[44px] px-5 sm:px-6 py-2.5 sm:py-3 bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Shop Winter ’26</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onInspectFeatured(featuredProduct)}
                  className="min-h-[42px] sm:min-h-[44px] px-1 text-xs sm:text-sm font-medium text-white underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Wool Overcoat · {formatTaka(featuredProduct.price)}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Guarantees Strip Below Hero */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 py-6 sm:py-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div>
          <p className="text-xs sm:text-sm font-semibold text-[#121316]">
            Complimentary Delivery
          </p>
          <p className="text-[11px] sm:text-xs text-[#5B5E66] mt-0.5 sm:mt-1 tabular-nums">
            Free courier over {formatTaka(FREE_SHIPPING_THRESHOLD)}
          </p>
        </div>
        <div>
          <p className="text-xs sm:text-sm font-semibold text-[#121316]">
            Cash on Delivery
          </p>
          <p className="text-[11px] sm:text-xs text-[#5B5E66] mt-0.5 sm:mt-1">
            Doorstep payment across 64 districts
          </p>
        </div>
        <div>
          <p className="text-xs sm:text-sm font-semibold text-[#121316]">
            14-Day Size Exchange
          </p>
          <p className="text-[11px] sm:text-xs text-[#5B5E66] mt-0.5 sm:mt-1">
            Easy doorstep pickup for size swaps
          </p>
        </div>
        <div>
          <p className="text-xs sm:text-sm font-semibold text-[#121316]">
            Thermal Rated Garments
          </p>
          <p className="text-[11px] sm:text-xs text-[#5B5E66] mt-0.5 sm:mt-1 tabular-nums">
            Tested from -20°C to +16°C
          </p>
        </div>
      </div>
    </section>
  );
}
