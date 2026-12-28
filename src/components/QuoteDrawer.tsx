import {useEffect, useState} from 'react';
import {Minus, Plus, Trash2, X} from 'lucide-react';
import {
  buildWhatsAppUrl,
  COMPANY_INFO,
  formatINR,
  getLandedPerKg,
  Product,
} from '../data/catalog';
import {SafeImage} from './SafeImage';
import {WhatsAppIcon} from './WhatsAppIcon';

export interface QuoteItem {
  product: Product;
  quantityKg: number;
}

interface QuoteDrawerProps {
  isOpen: boolean;
  items: QuoteItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, nextQty: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
}

export function QuoteDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: QuoteDrawerProps) {
  const [rendered, setRendered] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      return;
    }
    if (!rendered) return;
    const timer = window.setTimeout(() => setRendered(false), 240);
    return () => window.clearTimeout(timer);
  }, [isOpen, rendered]);

  if (!rendered) return null;

  const isClosing = !isOpen;

  const baseSubtotal = items.reduce(
    (sum, item) => sum + item.product.pricePerKg * item.quantityKg,
    0
  );
  const packingTotal = items.reduce(
    (sum, item) => sum + item.product.packingPerKg * item.quantityKg,
    0
  );
  const taxableTotal = baseSubtotal + packingTotal;
  const gstTotal = taxableTotal * 0.05;
  const grandTotal = taxableTotal + gstTotal;
  const totalKg = items.reduce((sum, item) => sum + item.quantityKg, 0);

  const whatsappMessage = items.length
    ? [
        `Hello ${COMPANY_INFO.name},`,
        'I would like a bulk quote for the following items:',
        '',
        ...items.map(
          (item, i) =>
            `${i + 1}. ${item.product.name} — ${item.quantityKg} KG @ ₹${item.product.pricePerKg}/KG (+ Additional Packing Charge: ₹${item.product.packingPerKg} per kg + 5% GST ≈ ${formatINR(getLandedPerKg(item.product.pricePerKg), 2)}/KG)`
        ),
        '',
        `Total Quantity: ${totalKg} KG`,
        `Estimated Landed Total (incl. packing & 5% GST): ${formatINR(grandTotal, 2)}`,
        '',
        'Please confirm stock availability and transport schedule.',
      ].join('\n')
    : `Hello ${COMPANY_INFO.name}, I would like to request a quote for bulk cotton waste and yarn waste.`;

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px] ${
        isClosing ? 'ag-fade-out pointer-events-none' : 'ag-fade-in'
      }`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quote list"
    >
      <div
        className={`w-full max-w-md bg-white h-full flex flex-col border-l border-[#e5e5e5] shadow-2xl ${
          isClosing ? 'ag-slide-out-right' : 'ag-slide-in-right'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#e5e5e5] flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-[#111111]">Quote List</h2>
            <p className="text-xs text-[#525252] tabular-nums">
              {items.length} {items.length === 1 ? 'product' : 'products'} · {totalKg} KG total
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote list"
            className="w-9 h-9 inline-flex items-center justify-center rounded-[12px] border border-[#e5e5e5] text-[#111111] hover:bg-[#f5f5f7] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="text-base font-medium text-[#111111]">Your quote list is empty</p>
              <p className="mt-1.5 text-sm text-[#525252] max-w-xs">
                Add any cotton waste, yarn waste, rags, or fabric to send one combined WhatsApp quote request.
              </p>
            </div>
          ) : (
            items.map((item, idx) => {
              const itemLanded = getLandedPerKg(item.product.pricePerKg) * item.quantityKg;
              return (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-3.5 border border-[#e5e5e5] rounded-[12px] bg-white ag-fade-up"
                  style={{animationDelay: `${Math.min(idx * 45, 220)}ms`}}
                >
                  <div className="w-20 h-16 rounded-[8px] overflow-hidden bg-[#f5f5f7] shrink-0 border border-[#e5e5e5]">
                    <SafeImage
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#111111] leading-snug">
                        {item.product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemove(item.product.id)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#525252] hover:text-[#111111] transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-[#525252] tabular-nums">
                      ₹{item.product.pricePerKg}/KG + Additional Packing Charge: ₹{item.product.packingPerKg} per kg + 5% GST
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-[#e5e5e5] rounded-[8px] overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(
                              item.product.id,
                              Math.max(item.product.moqKg, item.quantityKg - 25)
                            )
                          }
                          aria-label="Decrease quantity by 25 KG"
                          className="w-7 h-7 inline-flex items-center justify-center text-[#111111] hover:bg-[#f5f5f7] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-medium tabular-nums text-[#111111]">
                          {item.quantityKg} KG
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, item.quantityKg + 25)}
                          aria-label="Increase quantity by 25 KG"
                          className="w-7 h-7 inline-flex items-center justify-center text-[#111111] hover:bg-[#f5f5f7] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-xs font-semibold text-[#111111] tabular-nums">
                        {formatINR(itemLanded, 2)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Summary footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#e5e5e5] bg-[#f5f5f7] space-y-2 text-sm">
            <div className="flex justify-between text-[#525252]">
              <span>Material Value</span>
              <span className="tabular-nums font-medium text-[#111111]">{formatINR(baseSubtotal, 2)}</span>
            </div>
            <div className="flex justify-between text-[#525252]">
              <span>Additional Packing Charge (₹3 per kg)</span>
              <span className="tabular-nums font-medium text-[#111111]">{formatINR(packingTotal, 2)}</span>
            </div>
            <div className="flex justify-between text-[#525252]">
              <span>GST (5%)</span>
              <span className="tabular-nums font-medium text-[#111111]">{formatINR(gstTotal, 2)}</span>
            </div>
            <div className="pt-2 border-t border-[#e5e5e5] flex justify-between text-base font-semibold text-[#111111]">
              <span>Approx. Landed Total</span>
              <span key={grandTotal} className="tabular-nums ag-number-tick">
                {formatINR(grandTotal, 2)}
              </span>
            </div>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-white bg-[#15803d] hover:bg-[#166534] rounded-[12px] ag-press"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>Send Quote on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onClear}
              className="w-full py-2 text-xs font-medium text-[#525252] hover:text-[#111111] transition-colors cursor-pointer"
            >
              Clear quote list
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
