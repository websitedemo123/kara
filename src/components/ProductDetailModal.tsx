import { useEffect, useState } from 'react';
import { X, Minus, Plus, CheckCircle2, ShieldCheck, Ruler, Heart } from 'lucide-react';
import { Product } from '../types/store';
import { formatTaka, FREE_SHIPPING_THRESHOLD } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToBag: (
    product: Product,
    variantId: string,
    size: string,
    quantity: number
  ) => void;
  onOrderNow: (
    product: Product,
    variantId: string,
    size: string,
    quantity: number
  ) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  onClose,
  onAddToBag,
  onOrderNow,
  onToggleWishlist,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setSelectedSize(
        product.sizes.includes('M') ? 'M' : product.sizes[0] ?? 'One Size'
      );
      setQuantity(1);
      setShowSizeGuide(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1060px] max-h-[92vh] overflow-y-auto bg-[#F6F7F9] rounded-xl border border-[#E1E4EA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close garment details"
          className="sticky top-4 float-right mr-4 mt-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/95 border border-[#E1E4EA] text-[#121316] hover:bg-[#121316] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Gallery */}
          <div className="lg:col-span-6 bg-[#ECEEF2] p-6 md:p-8 flex flex-col justify-between">
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-white border border-[#E1E4EA]">
              <ResilientImage
                src={product.image}
                alt={product.alt}
                fallbackTitle={product.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="mt-6 pt-5 border-t border-[#D8DCE3] grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-[#5B5E66]">Thermal Rating</p>
                <p className="font-medium text-[#121316] mt-0.5 tabular-nums">
                  {product.thermalRating}
                </p>
              </div>
              <div>
                <p className="text-[#5B5E66]">Origin</p>
                <p className="font-medium text-[#121316] mt-0.5">
                  {product.origin}
                </p>
              </div>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="lg:col-span-6 p-6 md:p-10 bg-white flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#5B5E66] mb-2">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{product.sku}</span>
              </div>

              <div className="flex items-start justify-between gap-3 mb-3">
                <h2
                  id="pdp-title"
                  className="font-display text-2xl md:text-3xl font-semibold text-[#121316] tracking-tight"
                >
                  {product.name}
                </h2>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-pressed={isWishlisted}
                  aria-label={
                    isWishlisted
                      ? `Remove ${product.name} from wishlist`
                      : `Save ${product.name} to wishlist`
                  }
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A8A] ${
                    isWishlisted
                      ? 'bg-[#FEF2F2] border-[#FECACA] text-[#DC2626]'
                      : 'bg-[#F6F7F9] border-[#E1E4EA] text-[#5B5E66] hover:text-[#121316]'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${isWishlisted ? 'fill-[#DC2626]' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-[#EFF1F5]">
                <span className="text-xl font-mono font-medium text-[#121316] tabular-nums">
                  {formatTaka(product.price)}
                </span>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{product.statusText} · Ready to Ship</span>
                </span>
              </div>

              <p className="text-sm text-[#4B4E56] leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Colorway Selector */}
              <div className="mb-5">
                <p className="text-xs font-medium text-[#121316] mb-2.5">
                  Colorway:{' '}
                  <span className="font-normal text-[#5B5E66]">
                    {activeVariant?.label}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant?.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A8A] ${
                          isSelected
                            ? 'border-[#1E3A8A] bg-[#1E3A8A]/5 text-[#121316]'
                            : 'border-[#D8DCE3] bg-white text-[#5B5E66] hover:border-[#121316]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: variant.swatchHex }}
                          aria-hidden="true"
                        />
                        <span>{variant.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector + Interactive Size Guide Toggle */}
              <div className="mb-6">
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <p className="text-xs font-medium text-[#121316]">
                    Size:{' '}
                    <span className="font-mono font-normal text-[#5B5E66]">
                      {selectedSize}
                    </span>
                  </p>

                  {product.sizeChart && (
                    <button
                      type="button"
                      onClick={() => setShowSizeGuide((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{showSizeGuide ? 'Hide Size Guide' : 'Size Guide'}</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = size === selectedSize;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[48px] min-h-[40px] px-3 py-2 rounded-lg text-xs font-mono font-medium border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A8A] ${
                          isSelected
                            ? 'border-[#121316] bg-[#121316] text-white'
                            : 'border-[#D8DCE3] bg-white text-[#121316] hover:border-[#121316]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {/* Tabular Garment Measurements */}
                {showSizeGuide && product.sizeChart && (
                  <div className="mt-3 p-3.5 bg-[#F6F7F9] border border-[#E1E4EA] rounded-lg overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="border-b border-[#E1E4EA] text-[#5B5E66]">
                          <th className="py-1.5 pr-3 font-medium">Size</th>
                          <th className="py-1.5 px-3 font-medium">Chest / Waist</th>
                          <th className="py-1.5 px-3 font-medium">Shoulder / Rise</th>
                          <th className="py-1.5 pl-3 font-medium text-right">Length</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E1E4EA] font-mono tabular-nums text-[#121316]">
                        {product.sizeChart.map((row) => (
                          <tr key={row.size}>
                            <td className="py-1.5 pr-3 font-semibold">{row.size}</td>
                            <td className="py-1.5 px-3">{row.chest}</td>
                            <td className="py-1.5 px-3">{row.shoulder}</td>
                            <td className="py-1.5 pl-3 text-right">{row.length}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Quantity Stepper + Add to Cart & Order Now CTAs */}
              <div className="space-y-3 mb-6">
                <div className="flex items-stretch gap-3">
                  <div className="inline-flex items-center border border-[#D8DCE3] rounded-lg bg-[#F6F7F9]">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-11 h-11 flex items-center justify-center text-[#121316] hover:bg-[#ECEEF2] rounded-l-lg cursor-pointer"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="w-10 text-center text-sm font-mono font-medium tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      className="w-11 h-11 flex items-center justify-center text-[#121316] hover:bg-[#ECEEF2] rounded-r-lg cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (!activeVariant) return;
                      onAddToBag(product, activeVariant.id, selectedSize, quantity);
                      onClose();
                    }}
                    className="flex-1 min-h-[44px] px-5 py-3 bg-[#F0F2F6] hover:bg-[#121316] text-[#121316] hover:text-white border border-[#D8DCE3] text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                  >
                    Add to Cart
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (!activeVariant) return;
                    onOrderNow(product, activeVariant.id, selectedSize, quantity);
                    onClose();
                  }}
                  className="w-full min-h-[44px] px-6 py-3 bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  Order Now — {formatTaka(product.price * quantity)}
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#5B5E66] pb-6 border-b border-[#EFF1F5]">
                <ShieldCheck className="w-4 h-4 text-[#1E3A8A] shrink-0" aria-hidden="true" />
                <span>
                  14-day free size exchange · Free shipping over {formatTaka(FREE_SHIPPING_THRESHOLD)}
                </span>
              </div>
            </div>

            {/* Fabric & Garment Specifications */}
            <div>
              <p className="text-xs font-semibold text-[#121316] mb-3">
                Fabric &amp; Construction
              </p>
              <dl className="divide-y divide-[#EFF1F5] text-xs">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-[#5B5E66] shrink-0">{spec.label}</dt>
                    <dd className="text-[#121316] text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
