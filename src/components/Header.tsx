import { ShoppingBag } from 'lucide-react';
import { FilterCategory } from '../types/store';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onOpenTracker: () => void;
  onOpenProfile: () => void;
  onSelectCategoryLink: (category: FilterCategory) => void;
}

export function Header({
  bagCount,
  onOpenBag,
  onOpenTracker,
  onOpenProfile,
  onSelectCategoryLink,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-14 md:h-16 bg-[#F6F7F9]/95 backdrop-blur-sm border-b border-[#E1E4EA]">
      <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 md:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#121316] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          KĀRA
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5B5E66]"
        >
          <a
            href="#collection"
            onClick={() => onSelectCategoryLink('All')}
            className="hover:text-[#121316] hover:underline underline-offset-4 decoration-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Winter ’26
          </a>
          <a
            href="#collection"
            onClick={() => onSelectCategoryLink('Outerwear')}
            className="hover:text-[#121316] hover:underline underline-offset-4 decoration-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Outerwear
          </a>
          <a
            href="#collection"
            onClick={() => onSelectCategoryLink('Knitwear')}
            className="hover:text-[#121316] hover:underline underline-offset-4 decoration-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Knitwear
          </a>
          <button
            type="button"
            onClick={onOpenTracker}
            className="hover:text-[#121316] hover:underline underline-offset-4 decoration-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Track Order
          </button>
          <button
            type="button"
            onClick={onOpenProfile}
            className="hover:text-[#121316] hover:underline underline-offset-4 decoration-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Profile
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag, ${bagCount} items`}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-[#121316] hover:bg-[#1E3A8A] text-white text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">Bag ({bagCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
