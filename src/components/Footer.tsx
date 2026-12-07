import { FilterCategory } from '../types/store';

interface FooterProps {
  onSelectCategory: (category: FilterCategory) => void;
  onOpenTracker: () => void;
  onOpenBag: () => void;
}

export function Footer({
  onSelectCategory,
  onOpenTracker,
  onOpenBag,
}: FooterProps) {
  return (
    <footer className="border-t border-[#E1E4EA] bg-[#F6F7F9] py-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E1E4EA]">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-xl font-semibold text-[#121316] tracking-tight"
            >
              KĀRA
            </a>
            <p className="text-sm text-[#5B5E66] mt-3 max-w-[38ch] leading-relaxed">
              Winter ’26 architectural outerwear, heavyweight merino knitwear, and
              tailored wool essentials crafted for Bangladesh winters.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#121316] mb-3">
              Winter ’26
            </p>
            <ul className="space-y-2 text-sm text-[#5B5E66]">
              <li>
                <a
                  href="#collection"
                  onClick={() => onSelectCategory('Outerwear')}
                  className="hover:text-[#121316] transition-colors"
                >
                  Outerwear
                </a>
              </li>
              <li>
                <a
                  href="#collection"
                  onClick={() => onSelectCategory('Knitwear')}
                  className="hover:text-[#121316] transition-colors"
                >
                  Knitwear
                </a>
              </li>
              <li>
                <a
                  href="#collection"
                  onClick={() => onSelectCategory('Trousers')}
                  className="hover:text-[#121316] transition-colors"
                >
                  Wool Trousers
                </a>
              </li>
              <li>
                <a
                  href="#collection"
                  onClick={() => onSelectCategory('Accessories')}
                  className="hover:text-[#121316] transition-colors"
                >
                  Scarves &amp; Beanies
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#121316] mb-3">
              Client Service
            </p>
            <ul className="space-y-2 text-sm text-[#5B5E66]">
              <li>
                <button
                  type="button"
                  onClick={onOpenTracker}
                  className="hover:text-[#121316] transition-colors cursor-pointer"
                >
                  Track an Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBag}
                  className="hover:text-[#121316] transition-colors cursor-pointer"
                >
                  Review Shopping Bag
                </button>
              </li>
              <li>Flagship Fitting · Banani Road 11, Dhaka</li>
              <li>concierge@kara-winter.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5B5E66]">
          <p>© {new Date().getFullYear()} KĀRA Bangladesh. Winter Collection ’26.</p>
          <p>64 Districts Delivery · Cash on Delivery &amp; bKash / Card Accepted</p>
        </div>
      </div>
    </footer>
  );
}
