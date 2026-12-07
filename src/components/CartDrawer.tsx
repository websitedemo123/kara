import { FormEvent, useEffect, useState } from 'react';
import {
  X,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  CheckCircle2,
  Truck,
  CreditCard,
  Banknote,
} from 'lucide-react';
import { CartItem, OrderRecord, PaymentMethod, UserProfile } from '../types/store';
import {
  formatTaka,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  initialStep?: 'bag' | 'checkout';
  items: CartItem[];
  profile: UserProfile;
  onClose: () => void;
  onUpdateQuantity: (
    productId: string,
    variantId: string,
    size: string,
    delta: number
  ) => void;
  onRemoveItem: (productId: string, variantId: string, size: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
  onTrackOrder: (orderId: string) => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export function CartDrawer({
  isOpen,
  initialStep = 'bag',
  items,
  profile,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onTrackOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    profile.preferredPayment
  );
  const [fullName, setFullName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone);
  const [email, setEmail] = useState(profile.email);
  const [address, setAddress] = useState(profile.address);
  const [city, setCity] = useState(profile.city);
  const [postalCode, setPostalCode] = useState(profile.postalCode);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep(items.length > 0 ? initialStep : 'bag');
      setPaymentMethod(profile.preferredPayment);
      setFullName(profile.fullName);
      setPhone(profile.phone);
      setEmail(profile.email);
      setAddress(profile.address);
      setCity(profile.city);
      setPostalCode(profile.postalCode);
    }
  }, [isOpen, initialStep, items.length, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shippingCost = qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingCost;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim() || !city.trim() || !postalCode.trim()) {
      setFormError('Please fill in all required delivery fields.');
      return;
    }
    setFormError('');

    const randomNum = Math.floor(2610 + Math.random() * 7200);
    const newOrder: OrderRecord = {
      id: `KR-${randomNum}`,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Confirmed — Preparing Shipment',
      paymentMethod,
      customer: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || 'Not provided',
        address: address.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
        notes: notes.trim() || undefined,
      },
      items: [...items],
      subtotal,
      shipping: shippingCost,
      total,
    };

    onPlaceOrder(newOrder);
    setConfirmedOrder(newOrder);
    setStep('confirmed');
  };

  const resetAndClose = () => {
    setStep('bag');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Checkout"
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-[480px] h-full bg-[#F6F7F9] border-l border-[#E1E4EA] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-white border-b border-[#E1E4EA] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#121316]">
              {step === 'bag' && 'Shopping Bag'}
              {step === 'checkout' && 'Delivery & Payment'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
            {step === 'bag' && (
              <p className="text-xs text-[#5B5E66] tabular-nums">
                {items.reduce((acc, i) => acc + i.quantity, 0)} garments selected
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close bag"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E1E4EA] text-[#121316] hover:bg-[#121316] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Step 1: Shopping Bag */}
        {step === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-white border-b border-[#EFF1F5]">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[#121316] font-medium">
                    <Truck className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
                    {qualifiesFreeShipping
                      ? 'Complimentary nationwide courier unlocked'
                      : `Add ${formatTaka(remainingForFree)} for free courier`}
                  </span>
                  <span className="font-mono text-[#5B5E66] tabular-nums">
                    {formatTaka(FREE_SHIPPING_THRESHOLD)}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-[#ECEEF2] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1E3A8A] transition-[width] duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="font-display text-xl text-[#121316] mb-2">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-[#5B5E66] max-w-[30ch] mb-6">
                    Explore our Winter ’26 wool overcoats, merino knitwear, and
                    cold-weather accessories.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="min-h-[44px] px-6 py-2.5 bg-[#121316] text-white text-sm font-medium rounded-lg hover:bg-[#1E3A8A] transition-colors cursor-pointer"
                  >
                    Browse Winter ’26
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}-${item.size}`}
                    className="p-4 bg-white border border-[#E1E4EA] rounded-xl flex gap-4"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#ECEEF2] shrink-0">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-[#121316] truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[#5B5E66] mt-0.5">
                            {item.variantLabel} · Size {item.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onRemoveItem(item.productId, item.variantId, item.size)
                          }
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 text-[#787C85] hover:text-[#B91C1C] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-3">
                        <div className="inline-flex items-center border border-[#D8DCE3] rounded-md bg-[#F6F7F9]">
                          <button
                            type="button"
                            aria-label="Decrease garment quantity"
                            onClick={() =>
                              onUpdateQuantity(
                                item.productId,
                                item.variantId,
                                item.size,
                                -1
                              )
                            }
                            className="w-8 h-8 flex items-center justify-center text-[#121316] hover:bg-[#ECEEF2] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-xs font-mono font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase garment quantity"
                            onClick={() =>
                              onUpdateQuantity(
                                item.productId,
                                item.variantId,
                                item.size,
                                1
                              )
                            }
                            className="w-8 h-8 flex items-center justify-center text-[#121316] hover:bg-[#ECEEF2] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-mono font-medium text-[#121316] tabular-nums">
                          {formatTaka(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-[#E1E4EA] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5B5E66]">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums">{formatTaka(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#5B5E66]">
                    <span>Courier Shipping</span>
                    <span className="font-mono tabular-nums">
                      {shippingCost === 0 ? 'Complimentary' : formatTaka(shippingCost)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#EFF1F5] flex justify-between font-semibold text-[#121316]">
                    <span>Total</span>
                    <span className="font-mono tabular-nums">{formatTaka(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full min-h-[44px] px-6 py-3 bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-sm font-medium rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout Form */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Compact Order Summary Strip */}
              <div className="p-3.5 bg-white border border-[#E1E4EA] rounded-xl space-y-1.5 text-xs">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}-${item.size}`}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="text-[#121316] truncate">
                      {item.quantity} × {item.name} ({item.size})
                    </span>
                    <span className="font-mono font-medium text-[#121316] tabular-nums shrink-0">
                      {formatTaka(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-1.5 border-t border-[#EFF1F5] flex justify-between text-[#5B5E66]">
                  <span>Delivery Charge</span>
                  <span className="font-mono tabular-nums">
                    {shippingCost === 0 ? 'Free' : formatTaka(shippingCost)}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#121316] mb-2.5">
                  Payment Method
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-[#1E3A8A] bg-[#1E3A8A]/5 text-[#121316]'
                        : 'border-[#D8DCE3] bg-white text-[#5B5E66]'
                    }`}
                  >
                    <Banknote className="w-4 h-4 mb-1.5 text-[#1E3A8A]" aria-hidden="true" />
                    <p className="text-xs font-semibold text-[#121316]">
                      Cash on Delivery
                    </p>
                    <p className="text-[11px] text-[#5B5E66] mt-0.5">
                      Pay after fit check
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-[#1E3A8A] bg-[#1E3A8A]/5 text-[#121316]'
                        : 'border-[#D8DCE3] bg-white text-[#5B5E66]'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 mb-1.5 text-[#1E3A8A]" aria-hidden="true" />
                    <p className="text-xs font-semibold text-[#121316]">
                      Card / bKash Link
                    </p>
                    <p className="text-[11px] text-[#5B5E66] mt-0.5">
                      Digital payment link
                    </p>
                  </button>
                </div>
              </div>

              <div className="space-y-3.5">
                <p className="text-xs font-semibold text-[#121316]">
                  Recipient Verification (Bangladesh)
                </p>

                <div>
                  <label htmlFor="checkout-name" className="block text-xs text-[#5B5E66] mb-1">
                    Full Name *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rafiq Islam"
                    className="w-full min-h-[40px] px-3 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-phone" className="block text-xs text-[#5B5E66] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 17XX-XXXXXX"
                      className="w-full min-h-[40px] px-3 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-email" className="block text-xs text-[#5B5E66] mb-1">
                      Email (optional)
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full min-h-[40px] px-3 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-xs text-[#5B5E66] mb-1">
                    Delivery Address *
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House, Road, Area / Thana"
                    className="w-full min-h-[40px] px-3 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-city" className="block text-xs text-[#5B5E66] mb-1">
                      District / City *
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Dhaka"
                      className="w-full min-h-[40px] px-3 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-postal" className="block text-xs text-[#5B5E66] mb-1">
                      Postal Code *
                    </label>
                    <input
                      id="checkout-postal"
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="1213"
                      className="w-full min-h-[40px] px-3 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-notes" className="block text-xs text-[#5B5E66] mb-1">
                    Courier Instructions (optional)
                  </label>
                  <input
                    id="checkout-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred delivery window"
                    className="w-full min-h-[40px] px-3 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {formError}
                </p>
              )}
            </div>

            <div className="p-6 bg-white border-t border-[#E1E4EA] space-y-3">
              <div className="flex items-center justify-between text-sm font-semibold text-[#121316]">
                <span>
                  {paymentMethod === 'cod' ? 'Cash Due on Delivery' : 'Order Total'}
                </span>
                <span className="font-mono tabular-nums">{formatTaka(total)}</span>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="min-h-[44px] px-4 py-2.5 border border-[#D8DCE3] bg-white text-sm font-medium text-[#121316] rounded-lg hover:bg-[#ECEEF2] transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[44px] px-6 py-2.5 bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
                >
                  Confirm Order
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Step 3: Order Confirmed Receipt */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="p-5 bg-white border border-[#E1E4EA] rounded-xl">
              <div className="flex items-center gap-2.5 text-[#1E3A8A] mb-2">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Receipt Verified
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#121316] mb-1">
                Order #{confirmedOrder.id} Confirmed
              </h3>
              <p className="text-sm text-[#5B5E66]">
                {confirmedOrder.status} · {confirmedOrder.createdAt}
              </p>
            </div>

            <div className="p-5 bg-white border border-[#E1E4EA] rounded-xl space-y-4">
              <p className="text-xs font-semibold text-[#121316]">
                Delivery Summary
              </p>
              <div className="text-xs text-[#5B5E66] space-y-1">
                <p className="font-medium text-[#121316]">
                  {confirmedOrder.customer.fullName}
                </p>
                <p>{confirmedOrder.customer.phone}</p>
                <p>
                  {confirmedOrder.customer.address}, {confirmedOrder.customer.city}{' '}
                  {confirmedOrder.customer.postalCode}
                </p>
                <p className="pt-1 text-[#1E3A8A] font-medium">
                  Payment:{' '}
                  {confirmedOrder.paymentMethod === 'cod'
                    ? 'Cash on Delivery'
                    : 'Card / bKash Link'}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EFF1F5] space-y-2.5">
                {confirmedOrder.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}-${item.size}`}
                    className="flex items-center justify-between gap-4 text-xs"
                  >
                    <span className="text-[#121316]">
                      {item.quantity} × {item.name} ({item.variantLabel} · Size{' '}
                      {item.size})
                    </span>
                    <span className="font-mono text-[#121316] tabular-nums shrink-0">
                      {formatTaka(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#EFF1F5] flex items-center justify-between text-sm font-semibold text-[#121316]">
                <span>Total Amount</span>
                <span className="font-mono tabular-nums">
                  {formatTaka(confirmedOrder.total)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onTrackOrder(confirmedOrder.id);
                }}
                className="w-full min-h-[44px] px-5 py-2.5 bg-[#121316] hover:bg-[#1E3A8A] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                Track Shipment #{confirmedOrder.id}
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full min-h-[44px] px-5 py-2.5 border border-[#D8DCE3] bg-white text-[#121316] text-sm font-medium rounded-lg hover:bg-[#ECEEF2] transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
