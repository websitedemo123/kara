import { FormEvent, useEffect, useState } from 'react';
import { X, Search, CheckCircle2, PackageCheck } from 'lucide-react';
import { OrderRecord } from '../types/store';
import { formatTaka } from '../data/products';

interface OrderTrackerModalProps {
  isOpen: boolean;
  initialOrderId: string;
  orders: OrderRecord[];
  onClose: () => void;
}

export function OrderTrackerModal({
  isOpen,
  initialOrderId,
  orders,
  onClose,
}: OrderTrackerModalProps) {
  const [queryId, setQueryId] = useState(initialOrderId || 'KR-2604');
  const [searchedId, setSearchedId] = useState(initialOrderId || 'KR-2604');

  useEffect(() => {
    if (isOpen && initialOrderId) {
      setQueryId(initialOrderId);
      setSearchedId(initialOrderId);
    }
  }, [isOpen, initialOrderId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const normalizedSearch = searchedId.replace(/^#/, '').trim().toUpperCase();
  const matchedOrder = orders.find(
    (order) => order.id.toUpperCase() === normalizedSearch
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSearchedId(queryId);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tracker-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] bg-[#F6F7F9] border border-[#E1E4EA] rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-white border-b border-[#E1E4EA] flex items-center justify-between">
          <div>
            <h2
              id="tracker-title"
              className="font-display text-xl font-semibold text-[#121316]"
            >
              Order Tracking
            </h2>
            <p className="text-xs text-[#5B5E66]">
              Enter your order ID (try KR-2604 or a recent checkout ID)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order tracker"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E1E4EA] text-[#121316] hover:bg-[#121316] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <form onSubmit={handleSubmit} className="flex gap-2.5">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#5B5E66] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={queryId}
                onChange={(e) => setQueryId(e.target.value)}
                placeholder="KR-2604"
                aria-label="Order ID"
                className="w-full min-h-[42px] pl-9 pr-3 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm font-mono uppercase focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>
            <button
              type="submit"
              className="min-h-[42px] px-5 py-2 bg-[#121316] hover:bg-[#1E3A8A] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Lookup
            </button>
          </form>

          {matchedOrder ? (
            <div className="p-5 bg-white border border-[#E1E4EA] rounded-xl space-y-4">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EFF1F5]">
                <div>
                  <p className="text-xs font-mono text-[#5B5E66]">
                    Order #{matchedOrder.id} · {matchedOrder.createdAt}
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] mt-1">
                    <PackageCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{matchedOrder.status}</span>
                  </p>
                </div>
                <span className="font-mono text-sm font-semibold text-[#121316] tabular-nums">
                  {formatTaka(matchedOrder.total)}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-[#1E3A8A]/8 text-[#121316]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1E3A8A] mb-1" aria-hidden="true" />
                  <p className="font-medium">Confirmed</p>
                </div>
                <div
                  className={`p-2.5 rounded-lg ${
                    matchedOrder.status !== 'Confirmed — Preparing Shipment'
                      ? 'bg-[#1E3A8A]/8 text-[#121316]'
                      : 'bg-[#F6F7F9] text-[#5B5E66]'
                  }`}
                >
                  <CheckCircle2
                    className={`w-3.5 h-3.5 mb-1 ${
                      matchedOrder.status !== 'Confirmed — Preparing Shipment'
                        ? 'text-[#1E3A8A]'
                        : 'text-[#9CA3AF]'
                    }`}
                    aria-hidden="true"
                  />
                  <p className="font-medium">In Transit</p>
                </div>
                <div
                  className={`p-2.5 rounded-lg ${
                    matchedOrder.status === 'Delivered'
                      ? 'bg-[#1E3A8A]/8 text-[#121316]'
                      : 'bg-[#F6F7F9] text-[#5B5E66]'
                  }`}
                >
                  <CheckCircle2
                    className={`w-3.5 h-3.5 mb-1 ${
                      matchedOrder.status === 'Delivered'
                        ? 'text-[#1E3A8A]'
                        : 'text-[#9CA3AF]'
                    }`}
                    aria-hidden="true"
                  />
                  <p className="font-medium">Delivered</p>
                </div>
              </div>

              <div className="pt-2 space-y-2 text-xs">
                <p className="font-semibold text-[#121316]">Garments</p>
                {matchedOrder.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}-${item.size}`}
                    className="flex justify-between text-[#5B5E66]"
                  >
                    <span>
                      {item.quantity} × {item.name} ({item.variantLabel} · Size{' '}
                      {item.size})
                    </span>
                    <span className="font-mono tabular-nums text-[#121316]">
                      {formatTaka(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-6 bg-white border border-[#E1E4EA] rounded-xl text-center">
              <p className="text-sm font-medium text-[#121316]">
                No order found for “{searchedId}”
              </p>
              <p className="text-xs text-[#5B5E66] mt-1">
                Verify your order number or try the sample record KR-2604.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
