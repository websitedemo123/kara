import { FormEvent, useEffect, useState } from 'react';
import {
  X,
  MapPin,
  Phone,
  Mail,
  PackageCheck,
  Ruler,
  Pencil,
  Check,
  RotateCcw,
  Banknote,
  CreditCard,
  Heart,
  Trash2,
} from 'lucide-react';
import { OrderRecord, Product, UserProfile } from '../types/store';
import { formatTaka } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ProfileModalProps {
  isOpen: boolean;
  profile: UserProfile;
  orders: OrderRecord[];
  wishlistProducts: Product[];
  onClose: () => void;
  onUpdateProfile: (updated: UserProfile) => void;
  onResetDemoProfile: () => void;
  onTrackOrder: (orderId: string) => void;
  onBrowseCollection: () => void;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOrderNow: (product: Product) => void;
}

type ProfileTab = 'overview' | 'wishlist' | 'orders' | 'measurements';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'KA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ProfileModal({
  isOpen,
  profile,
  orders,
  wishlistProducts,
  onClose,
  onUpdateProfile,
  onResetDemoProfile,
  onTrackOrder,
  onBrowseCollection,
  onToggleWishlist,
  onSelectProduct,
  onAddToCart,
  onOrderNow,
}: ProfileModalProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<UserProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(profile);
      setIsEditing(false);
      setSavedNotice(false);
    }
  }, [isOpen, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = draft.fullName.trim() || profile.fullName;
    onUpdateProfile({
      ...draft,
      fullName: cleanedName,
      initials: getInitials(cleanedName),
    });
    setIsEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[680px] max-h-[90vh] flex flex-col bg-[#F6F7F9] rounded-t-2xl sm:rounded-xl border border-[#E1E4EA] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Profile Identity Header */}
        <div className="px-5 sm:px-6 py-5 bg-white border-b border-[#E1E4EA] flex items-start justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-14 h-14 rounded-full bg-[#1E3A8A] text-white font-display text-lg font-semibold flex items-center justify-center shrink-0">
              {profile.initials}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-[#5B5E66]">
                <span className="font-medium text-[#1E3A8A]">{profile.tier}</span>
                <span aria-hidden="true">·</span>
                <span>Since {profile.memberSince}</span>
              </div>
              <h2
                id="profile-modal-title"
                className="font-display text-xl sm:text-2xl font-semibold text-[#121316] truncate"
              >
                {profile.fullName}
              </h2>
              <p className="text-xs text-[#5B5E66] truncate mt-0.5">
                {profile.phone} · {profile.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E1E4EA] text-[#121316] hover:bg-[#121316] hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Summary Metrics Strip */}
        <div className="grid grid-cols-4 divide-x divide-[#E1E4EA] bg-white border-b border-[#E1E4EA] text-center py-3">
          <div className="px-2">
            <p className="font-mono text-sm sm:text-base font-semibold text-[#121316] tabular-nums">
              {orders.length}
            </p>
            <p className="text-[10px] sm:text-[11px] text-[#5B5E66]">Orders</p>
          </div>
          <div className="px-2">
            <p className="font-mono text-sm sm:text-base font-semibold text-[#121316] tabular-nums">
              {wishlistProducts.length}
            </p>
            <p className="text-[10px] sm:text-[11px] text-[#5B5E66]">Wishlist</p>
          </div>
          <div className="px-2">
            <p className="font-mono text-sm sm:text-base font-semibold text-[#121316] tabular-nums">
              {formatTaka(totalSpent)}
            </p>
            <p className="text-[10px] sm:text-[11px] text-[#5B5E66]">Spent</p>
          </div>
          <div className="px-2">
            <p className="font-mono text-sm sm:text-base font-semibold text-[#121316] tabular-nums">
              Size {profile.fitPreferences.outerwearSize}
            </p>
            <p className="text-[10px] sm:text-[11px] text-[#5B5E66]">Saved Fit</p>
          </div>
        </div>

        {/* Segmented Navigation Tabs */}
        <div className="px-4 sm:px-6 pt-3.5 pb-3 bg-[#F6F7F9] border-b border-[#E1E4EA]">
          <div
            role="tablist"
            aria-label="Profile sections"
            className="grid grid-cols-4 gap-1 p-1 bg-[#ECEEF2] rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              onClick={() => setActiveTab('overview')}
              className={`min-h-[36px] px-2 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-white text-[#121316] shadow-xs'
                  : 'text-[#5B5E66] hover:text-[#121316]'
              }`}
            >
              Profile
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'wishlist'}
              onClick={() => setActiveTab('wishlist')}
              className={`min-h-[36px] px-2 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                activeTab === 'wishlist'
                  ? 'bg-white text-[#121316] shadow-xs'
                  : 'text-[#5B5E66] hover:text-[#121316]'
              }`}
            >
              Wishlist ({wishlistProducts.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'orders'}
              onClick={() => setActiveTab('orders')}
              className={`min-h-[36px] px-2 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-white text-[#121316] shadow-xs'
                  : 'text-[#5B5E66] hover:text-[#121316]'
              }`}
            >
              Orders ({orders.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'measurements'}
              onClick={() => setActiveTab('measurements')}
              className={`min-h-[36px] px-2 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'measurements'
                  ? 'bg-white text-[#121316] shadow-xs'
                  : 'text-[#5B5E66] hover:text-[#121316]'
              }`}
            >
              Saved Fit
            </button>
          </div>
        </div>

        {/* Scrollable Tab Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Tab 1: Overview & Address */}
          {activeTab === 'overview' && (
            <>
              {savedNotice && (
                <div className="p-3 bg-white border border-[#1E3A8A]/30 rounded-lg flex items-center gap-2 text-xs font-medium text-[#1E3A8A]">
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Demo profile details updated and saved.</span>
                </div>
              )}

              {isEditing ? (
                <form
                  onSubmit={handleSaveProfile}
                  className="p-5 bg-white border border-[#E1E4EA] rounded-xl space-y-4"
                >
                  <p className="text-xs font-semibold text-[#121316]">
                    Edit Demo Profile
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="prof-name" className="block text-xs text-[#5B5E66] mb-1">
                        Full Name
                      </label>
                      <input
                        id="prof-name"
                        type="text"
                        required
                        value={draft.fullName}
                        onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                        className="w-full min-h-[40px] px-3 py-2 bg-[#F6F7F9] border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="prof-phone" className="block text-xs text-[#5B5E66] mb-1">
                        Mobile Number
                      </label>
                      <input
                        id="prof-phone"
                        type="tel"
                        required
                        value={draft.phone}
                        onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                        className="w-full min-h-[40px] px-3 py-2 bg-[#F6F7F9] border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="prof-email" className="block text-xs text-[#5B5E66] mb-1">
                      Email Address
                    </label>
                    <input
                      id="prof-email"
                      type="email"
                      required
                      value={draft.email}
                      onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                      className="w-full min-h-[40px] px-3 py-2 bg-[#F6F7F9] border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="prof-address" className="block text-xs text-[#5B5E66] mb-1">
                      Default Delivery Address
                    </label>
                    <input
                      id="prof-address"
                      type="text"
                      required
                      value={draft.address}
                      onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                      className="w-full min-h-[40px] px-3 py-2 bg-[#F6F7F9] border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="prof-city" className="block text-xs text-[#5B5E66] mb-1">
                        District / City
                      </label>
                      <input
                        id="prof-city"
                        type="text"
                        required
                        value={draft.city}
                        onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                        className="w-full min-h-[40px] px-3 py-2 bg-[#F6F7F9] border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="prof-postal" className="block text-xs text-[#5B5E66] mb-1">
                        Postal Code
                      </label>
                      <input
                        id="prof-postal"
                        type="text"
                        required
                        value={draft.postalCode}
                        onChange={(e) => setDraft({ ...draft, postalCode: e.target.value })}
                        className="w-full min-h-[40px] px-3 py-2 bg-[#F6F7F9] border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDraft(profile);
                        setIsEditing(false);
                      }}
                      className="min-h-[40px] px-4 py-2 bg-white border border-[#D8DCE3] text-xs font-medium text-[#121316] rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 min-h-[40px] px-4 py-2 bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-xs font-medium rounded-lg cursor-pointer"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  {/* Contact & Delivery Card */}
                  <div className="p-5 bg-white border border-[#E1E4EA] rounded-xl space-y-4">
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#EFF1F5]">
                      <p className="text-xs font-semibold text-[#121316]">
                        Contact &amp; Default Delivery Address
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsEditing(true)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A] hover:underline underline-offset-4 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Edit Profile</span>
                      </button>
                    </div>

                    <div className="space-y-2.5 text-xs text-[#5B5E66]">
                      <p className="flex items-center gap-2.5 text-[#121316]">
                        <Phone className="w-4 h-4 text-[#1E3A8A] shrink-0" aria-hidden="true" />
                        <span className="font-mono">{profile.phone}</span>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Mail className="w-4 h-4 text-[#1E3A8A] shrink-0" aria-hidden="true" />
                        <span>{profile.email}</span>
                      </p>
                      <p className="flex items-start gap-2.5 text-[#121316]">
                        <MapPin className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          {profile.address}, {profile.city} {profile.postalCode}, Bangladesh
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Payment Preference Card */}
                  <div className="p-5 bg-white border border-[#E1E4EA] rounded-xl flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      {profile.preferredPayment === 'cod' ? (
                        <Banknote className="w-5 h-5 text-[#1E3A8A] shrink-0" aria-hidden="true" />
                      ) : (
                        <CreditCard className="w-5 h-5 text-[#1E3A8A] shrink-0" aria-hidden="true" />
                      )}
                      <div>
                        <p className="text-xs font-semibold text-[#121316]">
                          Preferred Settlement
                        </p>
                        <p className="text-xs text-[#5B5E66] mt-0.5">
                          {profile.preferredPayment === 'cod'
                            ? 'Cash on Delivery (Pay after fit inspection)'
                            : 'bKash / Card Settlement'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onUpdateProfile({
                          ...profile,
                          preferredPayment:
                            profile.preferredPayment === 'cod' ? 'card' : 'cod',
                        })
                      }
                      className="min-h-[36px] px-3 py-1.5 border border-[#D8DCE3] rounded-lg text-xs font-medium text-[#121316] hover:bg-[#ECEEF2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Switch
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-[#5B5E66]">
                      Demo profile is automatically pre-filled during checkout.
                    </span>
                    <button
                      type="button"
                      onClick={onResetDemoProfile}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5B5E66] hover:text-[#121316] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      <span>Reset Demo</span>
                    </button>
                  </div>
                </>
              )}
            </>
          )}

          {/* Tab 2: Dedicated Wishlist Section */}
          {activeTab === 'wishlist' && (
            <div className="space-y-4">
              {wishlistProducts.length === 0 ? (
                <div className="p-8 bg-white border border-[#E1E4EA] rounded-xl text-center space-y-3">
                  <Heart
                    className="w-7 h-7 text-[#9CA3AF] mx-auto stroke-[1.5]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-lg font-medium text-[#121316]">
                      Your wishlist is empty
                    </p>
                    <p className="text-xs text-[#5B5E66] mt-1 max-w-[34ch] mx-auto">
                      Tap the heart icon on any Winter ’26 garment card to save it
                      here for quick comparison and checkout.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseCollection();
                    }}
                    className="min-h-[40px] px-5 py-2 bg-[#121316] hover:bg-[#1E3A8A] text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
                  >
                    Browse Winter ’26
                  </button>
                </div>
              ) : (
                wishlistProducts.map((product) => (
                  <div
                    key={product.id}
                    className="p-4 bg-white border border-[#E1E4EA] rounded-xl flex gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      aria-label={`Inspect ${product.name}`}
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden bg-[#ECEEF2] shrink-0 cursor-pointer"
                    >
                      <ResilientImage
                        src={product.image}
                        alt={product.alt}
                        className="w-full h-full object-cover object-top"
                      />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] text-[#5B5E66]">
                            {product.category} · {product.thermalRating}
                          </p>
                          <h3 className="text-sm font-semibold text-[#121316] truncate mt-0.5">
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onSelectProduct(product);
                              }}
                              className="text-left hover:underline underline-offset-4 cursor-pointer"
                            >
                              {product.name}
                            </button>
                          </h3>
                          <p className="font-mono text-xs font-semibold text-[#121316] tabular-nums mt-1">
                            {formatTaka(product.price)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleWishlist(product.id)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="p-1.5 text-[#787C85] hover:text-[#B91C1C] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => onAddToCart(product)}
                          className="min-h-[34px] px-3 py-1.5 bg-[#F0F2F6] hover:bg-[#121316] text-[#121316] hover:text-white border border-[#E1E4EA] text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Add to Cart
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOrderNow(product);
                          }}
                          className="min-h-[34px] px-3.5 py-1.5 bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Order Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Tab 3: Orders History */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 sm:p-5 bg-white border border-[#E1E4EA] rounded-xl space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#EFF1F5]">
                    <div>
                      <p className="text-xs font-mono text-[#5B5E66]">
                        Order #{order.id} · {order.createdAt}
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A8A] mt-1">
                        <PackageCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{order.status}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm font-semibold text-[#121316] tabular-nums">
                        {formatTaka(order.total)}
                      </p>
                      <p className="text-[11px] text-[#5B5E66]">
                        {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'bKash / Card'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {order.items.map((item) => (
                      <div
                        key={`${order.id}-${item.productId}-${item.variantId}-${item.size}`}
                        className="flex items-center gap-3"
                      >
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#ECEEF2] shrink-0">
                          <ResilientImage
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-[#121316] truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-[#5B5E66]">
                            {item.variantLabel} · Size {item.size} · Qty {item.quantity}
                          </p>
                        </div>
                        <span className="text-xs font-mono font-medium text-[#121316] tabular-nums shrink-0">
                          {formatTaka(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[#EFF1F5] flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onTrackOrder(order.id);
                      }}
                      className="min-h-[36px] px-4 py-1.5 bg-[#F0F2F6] hover:bg-[#121316] text-[#121316] hover:text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
                    >
                      Track Shipment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 4: Saved Fit & Measurements */}
          {activeTab === 'measurements' && (
            <div className="space-y-4">
              <div className="p-5 bg-white border border-[#E1E4EA] rounded-xl space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#121316]">
                  <Ruler className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
                  <span>Recommended Winter ’26 Sizes</span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 bg-[#F6F7F9] rounded-lg border border-[#E1E4EA]">
                    <p className="text-[11px] text-[#5B5E66]">Outerwear</p>
                    <p className="font-mono text-base font-semibold text-[#121316] mt-0.5">
                      {profile.fitPreferences.outerwearSize}
                    </p>
                  </div>
                  <div className="p-3 bg-[#F6F7F9] rounded-lg border border-[#E1E4EA]">
                    <p className="text-[11px] text-[#5B5E66]">Knitwear</p>
                    <p className="font-mono text-base font-semibold text-[#121316] mt-0.5">
                      {profile.fitPreferences.knitwearSize}
                    </p>
                  </div>
                  <div className="p-3 bg-[#F6F7F9] rounded-lg border border-[#E1E4EA]">
                    <p className="text-[11px] text-[#5B5E66]">Trousers</p>
                    <p className="font-mono text-base font-semibold text-[#121316] mt-0.5">
                      {profile.fitPreferences.trouserSize}
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-[#EFF1F5] text-xs pt-1">
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#5B5E66]">Chest Circumference</dt>
                    <dd className="font-mono text-[#121316] tabular-nums">
                      {profile.fitPreferences.chestCm}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#5B5E66]">Shoulder Width</dt>
                    <dd className="font-mono text-[#121316] tabular-nums">
                      {profile.fitPreferences.shoulderCm}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#5B5E66]">Height</dt>
                    <dd className="font-mono text-[#121316] tabular-nums">
                      {profile.fitPreferences.heightCm}
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCollection();
                }}
                className="w-full min-h-[44px] px-5 py-2.5 bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                Shop Size {profile.fitPreferences.outerwearSize} Collection
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
