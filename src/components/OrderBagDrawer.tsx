import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CAFE_INFO } from '../data/bakeryData';

export interface CartEntry {
  id: string;
  name: string;
  price: number;
  quantity: number;
  categoryLabel: string;
}

type FulfillmentMode = 'Dine-in' | 'Kerbside / In-store Pickup' | 'No-Contact Delivery';

interface OrderBagDrawerProps {
  open: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
}

const FULFILLMENT_OPTIONS: FulfillmentMode[] = [
  'Dine-in',
  'Kerbside / In-store Pickup',
  'No-Contact Delivery',
];

export function OrderBagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: OrderBagDrawerProps) {
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('Kerbside / In-store Pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState<{
    ref: string;
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  if (!open) return null;

  const buildOrderMessage = (ref: string) => {
    const lines = [
      `Hello Ajwa Bakery Cafe (Taman Melawati),`,
      `I would like to place an order (${ref}):`,
      '',
      ...items.map(
        (item) =>
          `- ${item.quantity}x ${item.name} (RM ${(item.price * item.quantity).toFixed(2)})`,
      ),
      '',
      `Estimated Subtotal: RM ${subtotal.toFixed(2)}`,
      `Service Option: ${fulfillment}`,
      `Name: ${customerName.trim()}`,
      `Phone: ${customerPhone.trim()}`,
    ];
    if (orderNotes.trim()) {
      lines.push(`Notes: ${orderNotes.trim()}`);
    }
    lines.push('', 'Please confirm availability and total. Thank you!');
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Please enter your name and contact number so the cafe can confirm your order.');
      return;
    }

    setFormError('');
    const ref = `AJW-${String(Date.now()).slice(-4)}`;
    const message = buildOrderMessage(ref);
    const whatsappUrl = `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    setOrderSubmitted({ ref, message, whatsappUrl });
  };

  const handleCopySummary = async () => {
    if (!orderSubmitted) return;
    try {
      await navigator.clipboard.writeText(orderSubmitted.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleResetAfterOrder = () => {
    setOrderSubmitted(null);
    setOrderNotes('');
    onClearBag();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Order bag"
    >
      <div
        className="absolute inset-0 bg-[#1A1B18]/45 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF9F6] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E4E2DA] px-6 py-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1A1B18]">Your Order Bag</h2>
            <p className="text-xs text-[#585B52]">
              Taman Melawati · WhatsApp confirmation
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1A1B18] transition-colors hover:bg-[#F2F1EC] cursor-pointer"
            aria-label="Close order bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {orderSubmitted ? (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6">
            <div>
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#EAF1EC] text-[#183D2A]">
                <Check className="h-5 w-5" strokeWidth={2} />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#1A1B18]">
                Order Draft Ready
              </h3>
              <p className="mt-1 text-sm text-[#585B52]">
                Reference <span className="tabular-nums font-medium text-[#1A1B18]">{orderSubmitted.ref}</span>. Send this summary to Ajwa Bakery Cafe on WhatsApp ({CAFE_INFO.phoneDisplay}) to confirm stock, delivery fee, or pickup time.
              </p>

              <pre className="mt-5 whitespace-pre-wrap rounded-md border border-[#E4E2DA] bg-white p-4 font-sans text-xs leading-relaxed text-[#1A1B18]">
                {orderSubmitted.message}
              </pre>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={orderSubmitted.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#183D2A] px-5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#112D1F]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#D7D4C9] bg-white px-5 text-sm font-medium text-[#1A1B18] transition-colors hover:bg-[#F2F1EC] cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4 text-[#183D2A]" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Summary Copied' : 'Copy Order Summary'}</span>
              </button>

              <div className="mt-1 flex items-center justify-between pt-2 text-xs">
                <button
                  type="button"
                  onClick={() => setOrderSubmitted(null)}
                  className="font-medium text-[#585B52] underline-offset-4 hover:text-[#1A1B18] hover:underline cursor-pointer"
                >
                  Edit order
                </button>
                <button
                  type="button"
                  onClick={handleResetAfterOrder}
                  className="font-medium text-[#183D2A] underline-offset-4 hover:underline cursor-pointer"
                >
                  Start a new order
                </button>
              </div>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="mb-3 h-9 w-9 text-[#585B52]/40" strokeWidth={1.5} />
            <h3 className="font-display text-2xl font-semibold text-[#1A1B18]">Your bag is empty</h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#585B52]">
              Add croissants, sourdough loaves, birthday cakes, hot meals, or gathering boxes from the menu to prepare your order.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 h-10 rounded-md bg-[#183D2A] px-5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#112D1F] cursor-pointer"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="flex items-center justify-between pb-3">
                <span className="text-xs font-medium text-[#585B52]">
                  {items.reduce((sum, i) => sum + i.quantity, 0)} items selected
                </span>
                <button
                  type="button"
                  onClick={onClearBag}
                  className="text-xs font-medium text-[#585B52] hover:text-[#1A1B18] hover:underline cursor-pointer"
                >
                  Clear all
                </button>
              </div>

              <ul className="divide-y divide-[#E4E2DA] border-y border-[#E4E2DA]">
                {items.map((item) => (
                  <li key={item.id} className="flex items-start justify-between gap-4 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#585B52]">{item.categoryLabel}</p>
                      <p className="mt-0.5 text-sm font-semibold text-[#1A1B18]">{item.name}</p>
                      <p className="mt-1 tabular-nums text-sm text-[#183D2A]">
                        RM {(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#D7D4C9] bg-white text-[#1A1B18] hover:bg-[#F2F1EC] cursor-pointer"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center tabular-nums text-sm font-medium text-[#1A1B18]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#D7D4C9] bg-white text-[#1A1B18] hover:bg-[#F2F1EC] cursor-pointer"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md text-[#585B52] hover:bg-[#F2F1EC] hover:text-[#1A1B18] cursor-pointer"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#1A1B18]">
                    Service option
                  </label>
                  <div className="flex flex-col gap-1.5">
                    {FULFILLMENT_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setFulfillment(option)}
                        className={`flex h-10 items-center justify-between rounded-md border px-3 text-left text-sm transition-colors cursor-pointer ${
                          fulfillment === option
                            ? 'border-[#183D2A] bg-[#EAF1EC] font-medium text-[#183D2A]'
                            : 'border-[#E4E2DA] bg-white text-[#1A1B18] hover:bg-[#F2F1EC]'
                        }`}
                      >
                        <span>{option}</span>
                        {fulfillment === option && <Check className="h-4 w-4" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="order-name" className="mb-1 block text-xs font-medium text-[#585B52]">
                      Your name
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Aina Rahman"
                      className="h-10 w-full rounded-md border border-[#D7D4C9] bg-white px-3 text-sm text-[#1A1B18] placeholder:text-[#585B52]/60 focus:border-[#183D2A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="order-phone" className="mb-1 block text-xs font-medium text-[#585B52]">
                      Phone number
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="e.g. 012-345 6789"
                      className="h-10 w-full rounded-md border border-[#D7D4C9] bg-white px-3 text-sm text-[#1A1B18] placeholder:text-[#585B52]/60 focus:border-[#183D2A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="order-notes" className="mb-1 block text-xs font-medium text-[#585B52]">
                    Order notes (optional)
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="Preferred pickup time, birthday message, delivery address, or 3-day pre-order flavours..."
                    className="w-full rounded-md border border-[#D7D4C9] bg-white px-3 py-2 text-sm text-[#1A1B18] placeholder:text-[#585B52]/60 focus:border-[#183D2A] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {formError}
                  </p>
                )}
              </div>
            </div>

            <div className="border-t border-[#E4E2DA] bg-white px-6 py-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-[#585B52]">Estimated subtotal</span>
                <span className="tabular-nums text-lg font-semibold text-[#1A1B18]">
                  RM {subtotal.toFixed(2)}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#585B52]">
                Final total & payment (card, debit, or QR) confirmed by the cafe via WhatsApp.
              </p>
              <button
                type="submit"
                className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#183D2A] px-5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#112D1F] cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Prepare WhatsApp Order</span>
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}
