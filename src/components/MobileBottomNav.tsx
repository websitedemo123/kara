import { Menu, Phone, Home, ShoppingCart, User } from 'lucide-react';

interface MobileBottomNavProps {
  bagCount: number;
  onOpenCategories: () => void;
  onOpenContact: () => void;
  onGoHome: () => void;
  onOpenBag: () => void;
  onOpenProfile: () => void;
}

export function MobileBottomNav({
  bagCount,
  onOpenCategories,
  onOpenContact,
  onGoHome,
  onOpenBag,
  onOpenProfile,
}: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed inset-x-0 bottom-0 z-40 h-14 bg-white border-t border-[#E1E4EA] px-2 shadow-[0_-4px_16px_rgba(18,19,22,0.06)]"
    >
      <div className="h-full max-w-md mx-auto grid grid-cols-5 items-center">
        <button
          type="button"
          onClick={onOpenCategories}
          className="h-full flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#5B5E66] hover:text-[#121316] active:text-[#1E3A8A] cursor-pointer"
        >
          <Menu className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Category</span>
        </button>

        <button
          type="button"
          onClick={onOpenContact}
          className="h-full flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#5B5E66] hover:text-[#121316] active:text-[#1E3A8A] cursor-pointer"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Contact</span>
        </button>

        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Go to Home"
            className="-mt-5 w-14 h-14 rounded-full bg-[#1E3A8A] hover:bg-[#172E6E] text-white border-4 border-[#F6F7F9] shadow-md flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-transform active:scale-95 cursor-pointer"
          >
            <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="leading-none">Home</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenBag}
          aria-label={`Open cart, ${bagCount} items`}
          className="h-full flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#5B5E66] hover:text-[#121316] active:text-[#1E3A8A] cursor-pointer"
        >
          <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap tabular-nums">Cart ({bagCount})</span>
        </button>

        <button
          type="button"
          onClick={onOpenProfile}
          className="h-full flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#5B5E66] hover:text-[#121316] active:text-[#1E3A8A] cursor-pointer"
        >
          <User className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Profile</span>
        </button>
      </div>
    </nav>
  );
}
