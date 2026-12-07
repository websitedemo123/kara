import { Search, Check, X, Heart } from 'lucide-react';
import { FilterCategory, Product, SortOption } from '../types/store';
import { formatTaka } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: FilterCategory;
  searchQuery: string;
  sortBy: SortOption;
  recentlyAddedId: string | null;
  wishlistIds: string[];
  onCategoryChange: (category: FilterCategory) => void;
  onSearchChange: (value: string) => void;
  onSortChange: (sort: SortOption) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOrderNow: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

const CATEGORIES: FilterCategory[] = [
  'All',
  'Outerwear',
  'Knitwear',
  'Trousers',
  'Accessories',
];

export function CatalogSection({
  products,
  activeCategory,
  searchQuery,
  sortBy,
  recentlyAddedId,
  wishlistIds,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onSelectProduct,
  onAddToCart,
  onOrderNow,
  onToggleWishlist,
}: CatalogSectionProps) {
  return (
    <section id="collection" className="py-10 sm:py-14 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-3 sm:px-6 md:px-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#5B5E66] mb-1.5 sm:mb-2">
              Winter ’26 Wardrobe · 06 Essentials
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-[#121316] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Winter Collection
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#5B5E66] tabular-nums">
            Showing {products.length} {products.length === 1 ? 'garment' : 'garments'}
          </p>
        </div>

        {/* Filter, Search, and Sort Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 pb-6 sm:pb-8 mb-6 sm:mb-8 border-b border-[#E1E4EA]">
          {/* Interactive Category Segmented Controls */}
          <div
            role="tablist"
            aria-label="Apparel categories"
            className="flex items-center gap-1 p-1 bg-[#ECEEF2] rounded-lg w-full sm:w-fit overflow-x-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`min-h-[36px] px-3 sm:px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                    isActive
                      ? 'bg-white text-[#121316] shadow-xs'
                      : 'text-[#5B5E66] hover:text-[#121316]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#5B5E66] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search wool, puffer, scarf..."
                aria-label="Search winter garments"
                className="w-full min-h-[40px] pl-9 pr-9 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm text-[#121316] placeholder:text-[#787C85] focus:outline-none focus:border-[#1E3A8A] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5B5E66] hover:text-[#121316] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="shrink-0">
              <label htmlFor="catalog-sort" className="sr-only">
                Sort garments
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="w-full sm:w-auto min-h-[40px] px-3.5 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm text-[#121316] focus:outline-none focus:border-[#1E3A8A] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {products.length === 0 ? (
          <div className="py-16 px-6 text-center bg-white border border-[#E1E4EA] rounded-xl">
            <p className="font-display text-xl text-[#121316] mb-2">
              No matching garments found
            </p>
            <p className="text-sm text-[#5B5E66] mb-6">
              Try clearing your search query or viewing all winter categories.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onSearchChange('');
              }}
              className="min-h-[40px] px-5 py-2 bg-[#121316] text-white text-sm font-medium rounded-lg hover:bg-[#1E3A8A] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* 2-Column on Mobile, 3-Column on Desktop Product Grid */
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6 lg:gap-8">
            {products.map((product) => {
              const isJustAdded = recentlyAddedId === product.id;
              const isWishlisted = wishlistIds.includes(product.id);
              const sizeRangeLabel =
                product.sizes.length > 1
                  ? `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`
                  : product.sizes[0];

              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-white border border-[#E1E4EA] rounded-xl overflow-hidden transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* 4:3 Garment Image Container */}
                  <div className="relative w-full aspect-[4/3] bg-[#ECEEF2] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      aria-label={`Inspect ${product.name}`}
                      className="block w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E3A8A]"
                    >
                      <ResilientImage
                        src={product.image}
                        alt={product.alt}
                        fallbackTitle={product.name}
                        className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-pressed={isWishlisted}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Save ${product.name} to wishlist`
                      }
                      className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full border shadow-xs flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                        isWishlisted
                          ? 'bg-white border-[#FECACA] text-[#DC2626]'
                          : 'bg-white/90 hover:bg-white border-[#E1E4EA] text-[#5B5E66] hover:text-[#121316]'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${isWishlisted ? 'fill-[#DC2626]' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Garment Card Body */}
                  <div className="p-2.5 sm:p-5 flex-1 flex flex-col justify-between gap-2.5 sm:gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-1 text-[10px] sm:text-xs text-[#5B5E66] mb-1">
                        <span className="truncate tabular-nums">
                          {product.category}
                          <span className="hidden sm:inline">
                            {' '}· {product.thermalRating}
                          </span>
                        </span>
                        <span className="shrink-0 font-medium text-[#1E3A8A]">
                          {product.statusText}
                        </span>
                      </div>

                      <h3 className="text-[12.5px] sm:text-base font-semibold text-[#121316] leading-snug line-clamp-2">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:underline underline-offset-4 decoration-[#1E3A8A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <div className="mt-1.5 flex items-baseline justify-between gap-2">
                        <span className="text-xs sm:text-[15px] font-mono font-semibold text-[#121316] tabular-nums">
                          {formatTaka(product.price)}
                        </span>
                        <span className="text-[10px] sm:text-xs text-[#5B5E66] tabular-nums truncate">
                          {sizeRangeLabel}
                        </span>
                      </div>

                      <p className="hidden sm:block text-xs text-[#5B5E66] mt-1 truncate">
                        {product.fabricSummary}
                      </p>
                    </div>

                    {/* Action Row: Left = Add to Cart (where price used to be), Right = Order Now (where Add used to be) */}
                    <div className="pt-2.5 sm:pt-3 border-t border-[#EFF1F5] grid grid-cols-2 gap-1.5 sm:gap-2.5">
                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className={`inline-flex items-center justify-center gap-1 min-h-[36px] sm:min-h-[40px] px-1.5 sm:px-3 py-1.5 text-[10.5px] sm:text-xs font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                          isJustAdded
                            ? 'bg-[#1E3A8A]/10 border-[#1E3A8A] text-[#1E3A8A]'
                            : 'bg-[#F0F2F6] border-[#E1E4EA] text-[#121316] hover:bg-[#121316] hover:text-white hover:border-[#121316]'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <span>Add to Cart</span>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onOrderNow(product)}
                        className="inline-flex items-center justify-center min-h-[36px] sm:min-h-[40px] px-1.5 sm:px-3 py-1.5 bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-[10.5px] sm:text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                      >
                        Order Now
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
