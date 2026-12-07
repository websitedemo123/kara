import { FormEvent, useEffect, useState } from 'react';
import { X, ArrowRight, MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { FilterCategory } from '../types/store';

interface MobileCategorySheetProps {
  isOpen: boolean;
  activeCategory: FilterCategory;
  onClose: () => void;
  onSelectCategory: (category: FilterCategory) => void;
}

const CATEGORY_LIST: Array<{ id: FilterCategory; desc: string }> = [
  { id: 'All', desc: 'Complete Winter ’26 wardrobe' },
  { id: 'Outerwear', desc: 'Virgin wool coats & 800-fill puffers' },
  { id: 'Knitwear', desc: 'Merino turtlenecks & cashmere cardigans' },
  { id: 'Trousers', desc: 'Tailored Italian flannel trousers' },
  { id: 'Accessories', desc: 'Cashmere scarves & merino beanies' },
];

export function MobileCategorySheet({
  isOpen,
  activeCategory,
  onClose,
  onSelectCategory,
}: MobileCategorySheetProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Browse categories"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-t-2xl border-t border-[#E1E4EA] p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-[#121316]">
            Winter Categories
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close categories"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E1E4EA] text-[#121316] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="divide-y divide-[#EFF1F5]">
          {CATEGORY_LIST.map((item) => {
            const isSelected = activeCategory === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectCategory(item.id);
                  onClose();
                  document
                    .getElementById('collection')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div>
                  <p
                    className={`text-sm font-semibold ${
                      isSelected ? 'text-[#1E3A8A]' : 'text-[#121316]'
                    }`}
                  >
                    {item.id}
                  </p>
                  <p className="text-xs text-[#5B5E66] mt-0.5">{item.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#5B5E66]" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [sent, setSent] = useState(false);
  const [phoneInput, setPhoneInput] = useState('');
  const [messageInput, setMessageInput] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setSent(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!phoneInput.trim() || !messageInput.trim()) return;
    setSent(true);
    setPhoneInput('');
    setMessageInput('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact Showroom"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#F6F7F9] rounded-t-2xl sm:rounded-xl border border-[#E1E4EA] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-white border-b border-[#E1E4EA] flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#121316]">
              Showroom &amp; Client Desk
            </h2>
            <p className="text-xs text-[#5B5E66]">
              Sizing support, bulk orders &amp; fittings
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E1E4EA] text-[#121316] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="p-4 bg-white border border-[#E1E4EA] rounded-xl space-y-2.5 text-xs text-[#5B5E66]">
            <p className="flex items-center gap-2 text-[#121316] font-medium">
              <MapPin className="w-4 h-4 text-[#1E3A8A] shrink-0" aria-hidden="true" />
              <span>Banani Road 11, House 24, Dhaka 1213</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#1E3A8A] shrink-0" aria-hidden="true" />
              <span className="font-mono">+880 1700-002626 (10 AM – 9 PM)</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#1E3A8A] shrink-0" aria-hidden="true" />
              <span>concierge@kara-winter.com</span>
            </p>
          </div>

          {sent ? (
            <div className="p-5 bg-white border border-[#E1E4EA] rounded-xl text-center space-y-2">
              <CheckCircle2 className="w-6 h-6 text-[#1E3A8A] mx-auto" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#121316]">
                Callback Request Received
              </p>
              <p className="text-xs text-[#5B5E66]">
                Our showroom stylist will call you shortly regarding your sizing
                or order inquiry.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label htmlFor="contact-phone" className="block text-xs text-[#5B5E66] mb-1">
                  Your Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="+880 17XX-XXXXXX"
                  className="w-full min-h-[40px] px-3 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
              <div>
                <label htmlFor="contact-msg" className="block text-xs text-[#5B5E66] mb-1">
                  Size or Product Question
                </label>
                <textarea
                  id="contact-msg"
                  rows={2}
                  required
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Ask about overcoat fit, stock, or delivery..."
                  className="w-full px-3 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
              <button
                type="submit"
                className="w-full min-h-[42px] px-4 py-2.5 bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                Request Callback
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

interface AccountModalProps {
  isOpen: boolean;
  userName: string | null;
  onClose: () => void;
  onSignIn: (name: string) => void;
  onSignOut: () => void;
  onOpenTracker: () => void;
}

export function AccountModal({
  isOpen,
  userName,
  onClose,
  onSignIn,
  onSignOut,
  onOpenTracker,
}: AccountModalProps) {
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !phoneInput.trim()) return;
    onSignIn(nameInput.trim());
    setNameInput('');
    setPhoneInput('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Client Account"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#F6F7F9] rounded-t-2xl sm:rounded-xl border border-[#E1E4EA] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-white border-b border-[#E1E4EA] flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#121316]">
              {userName ? `Welcome, ${userName}` : 'Client Sign In'}
            </h2>
            <p className="text-xs text-[#5B5E66]">
              Manage orders and saved delivery info
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E1E4EA] text-[#121316] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {userName ? (
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenTracker();
                }}
                className="w-full min-h-[44px] px-4 py-2.5 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg cursor-pointer"
              >
                View Order History &amp; Tracking
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className="w-full min-h-[42px] px-4 py-2.5 bg-white border border-[#D8DCE3] text-[#121316] text-sm font-medium rounded-lg cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label htmlFor="login-name" className="block text-xs text-[#5B5E66] mb-1">
                  Full Name
                </label>
                <input
                  id="login-name"
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="e.g. Tanvir Hasan"
                  className="w-full min-h-[40px] px-3 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
              <div>
                <label htmlFor="login-phone" className="block text-xs text-[#5B5E66] mb-1">
                  Mobile Number
                </label>
                <input
                  id="login-phone"
                  type="tel"
                  required
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="+880 17XX-XXXXXX"
                  className="w-full min-h-[40px] px-3 py-2 bg-white border border-[#D8DCE3] rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
              <button
                type="submit"
                className="w-full min-h-[42px] px-4 py-2.5 bg-[#121316] hover:bg-[#1E3A8A] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                Continue
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenTracker();
                }}
                className="w-full min-h-[40px] text-xs font-medium text-[#1E3A8A] hover:underline underline-offset-4 cursor-pointer"
              >
                Track an order without signing in
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
