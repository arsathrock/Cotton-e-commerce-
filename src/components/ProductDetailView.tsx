import {useEffect, useState} from 'react';
import {ArrowLeft, Check, Minus, Plus, ShoppingCart} from 'lucide-react';
import {
  buildWhatsAppUrl,
  COMPANY_INFO,
  formatINR,
  getLandedPerKg,
  Product,
  PRODUCTS,
} from '../data/catalog';
import {SafeImage} from './SafeImage';
import {WhatsAppIcon} from './WhatsAppIcon';
import {Reveal} from './Reveal';

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToQuote: (product: Product, quantityKg: number) => void;
}

export function ProductDetailView({
  product,
  onBack,
  onSelectProduct,
  onAddToQuote,
}: ProductDetailViewProps) {
  const [quantity, setQuantity] = useState<string>(String(product.moqKg));
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setQuantity(String(product.moqKg));
    setAddedFeedback(false);
  }, [product.id, product.moqKg]);

  const numericQty = Number.parseInt(quantity, 10);
  const validQty = Number.isFinite(numericQty) && numericQty > 0 ? numericQty : 0;
  const effectiveQty = validQty > 0 ? validQty : product.moqKg;
  const isBelowMoq = validQty > 0 && validQty < product.moqKg;

  const landedPerKg = getLandedPerKg(
    product.pricePerKg,
    product.packingPerKg,
    product.gstPercent
  );
  const materialTotal = effectiveQty * product.pricePerKg;
  const packingTotal = effectiveQty * product.packingPerKg;
  const gstTotal = (materialTotal + packingTotal) * (product.gstPercent / 100);
  const grandTotal = materialTotal + packingTotal + gstTotal;

  const handleDecrease = () => {
    const base = validQty || product.moqKg;
    setQuantity(String(Math.max(product.moqKg, base - 25)));
  };

  const handleIncrease = () => {
    const base = validQty || 0;
    setQuantity(String(base + 25));
  };

  const handleAddClick = () => {
    onAddToQuote(product, effectiveQty);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const whatsappMessage = [
    `Hello ${COMPANY_INFO.name},`,
    'I would like a quote for:',
    `Product: ${product.name}`,
    `Base Rate: ₹${product.pricePerKg} / KG`,
    `Additional Packing Charge: ₹${product.packingPerKg} per kg`,
    `GST: ${product.gstPercent}%`,
    `Approx. Landed Rate: ${formatINR(landedPerKg, 2)} / KG`,
    `Quantity: ${effectiveQty} KG`,
    `Estimated Landed Total: ${formatINR(grandTotal, 2)}`,
    '',
    'Please share availability and dispatch details from Chennai.',
  ].join('\n');

  const otherProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <section
      key={product.id}
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-12"
    >
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#525252] hover:text-[#111111] ag-press ag-fade-in mb-5 sm:mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Products</span>
      </button>

      {/* Main 2-column product detail layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-stretch">
        {/* Large Cropped 4:3 Product Image */}
        <div className="lg:col-span-6 flex ag-scale-in">
          <div className="w-full rounded-[12px] overflow-hidden border border-[#e5e5e5] bg-[#f5f5f7] shadow-[0_2px_12px_rgba(0,0,0,0.04)] flex items-center justify-center group">
            <SafeImage
              src={product.image}
              alt={product.imageAlt}
              loading="eager"
              className="w-full h-full aspect-[4/3] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Contiguous B2B Quote Module */}
        <div
          className="lg:col-span-6 flex flex-col justify-between bg-white border border-[#e5e5e5] rounded-[12px] p-4 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)] ag-fade-up"
          style={{animationDelay: '80ms'}}
        >
          <div>
            <p className="text-xs font-medium text-[#525252]">
              <span>{product.category}</span>
              <span aria-hidden="true" className="mx-2 text-[#a3a3a3]">
                ·
              </span>
              <span className="text-[#15803d]">{product.availability}</span>
            </p>

            <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] text-balance">
              {product.name}
            </h1>

            {/* Per-KG Price Breakdown */}
            <div className="mt-5 p-4 rounded-[12px] bg-[#f5f5f7] border border-[#e5e5e5]">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-3xl font-semibold text-[#111111] tabular-nums">
                  ₹{product.pricePerKg}
                </span>
                <span className="text-sm text-[#525252]">/ KG</span>
                <span className="text-xs text-[#525252] ml-1 tabular-nums">
                  + Additional Packing Charge: ₹{product.packingPerKg} per kg + {product.gstPercent}% GST
                </span>
              </div>
              <div className="mt-2 pt-2 border-t border-[#e5e5e5] flex items-center justify-between text-sm">
                <span className="text-[#525252]">Approx. Landed Cost</span>
                <span className="font-semibold text-[#111111] tabular-nums">
                  {formatINR(landedPerKg, 2)} / KG
                </span>
              </div>
            </div>

            {/* Clean quality checklist */}
            <ul className="mt-6 space-y-2.5" aria-label="Material features">
              {product.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-[#111111]"
                >
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#15803d]/10 text-[#15803d] shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-sm leading-relaxed text-[#525252]">
              {product.description}
            </p>

            {/* B2B Specs */}
            <div className="mt-5 pt-5 border-t border-[#e5e5e5] space-y-2 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#525252]">MOQ</span>
                <span className="font-medium text-[#111111] tabular-nums">
                  {product.moqKg} KG
                </span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <span className="text-[#525252] shrink-0">Packing</span>
                <span className="font-medium text-[#111111] text-right">
                  {product.packing}
                </span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <span className="text-[#525252] shrink-0">Dispatch</span>
                <span className="font-medium text-[#111111] text-right">
                  {product.dispatch}
                </span>
              </div>
            </div>
          </div>

          {/* Quantity selector + Cost Summary + Actions */}
          <div className="mt-7 pt-6 border-t border-[#e5e5e5]">
            <label
              htmlFor="quote-quantity-input"
              className="block text-sm font-medium text-[#111111] mb-2.5"
            >
              Quantity
            </label>

            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#e5e5e5] rounded-[12px] bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={handleDecrease}
                  disabled={effectiveQty <= product.moqKg}
                  aria-label="Decrease quantity by 25 KG"
                  className="w-11 h-11 inline-flex items-center justify-center text-[#111111] hover:bg-[#f5f5f7] disabled:text-[#a3a3a3] disabled:hover:bg-white transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  id="quote-quantity-input"
                  type="number"
                  inputMode="numeric"
                  min={product.moqKg}
                  step={25}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-20 h-11 text-center text-base font-medium text-[#111111] tabular-nums border-x border-[#e5e5e5] focus:outline-none focus:bg-[#f5f5f7]"
                />
                <button
                  type="button"
                  onClick={handleIncrease}
                  aria-label="Increase quantity by 25 KG"
                  className="w-11 h-11 inline-flex items-center justify-center text-[#111111] hover:bg-[#f5f5f7] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <span className="text-sm font-medium text-[#525252]">KG</span>
            </div>

            {isBelowMoq && (
              <p className="mt-2 text-xs text-[#525252]">
                Minimum order quantity is {product.moqKg} KG. Estimates use {effectiveQty} KG.
              </p>
            )}

            {/* Detailed Live Cost Breakdown */}
            <div className="mt-4 space-y-1.5 text-xs sm:text-sm text-[#525252]">
              <div className="flex justify-between">
                <span>Material ({effectiveQty} KG × ₹{product.pricePerKg})</span>
                <span className="tabular-nums text-[#111111]">{formatINR(materialTotal, 2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Additional Packing Charge ({effectiveQty} KG × ₹{product.packingPerKg})</span>
                <span className="tabular-nums text-[#111111]">{formatINR(packingTotal, 2)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST ({product.gstPercent}%)</span>
                <span className="tabular-nums text-[#111111]">{formatINR(gstTotal, 2)}</span>
              </div>
              <div className="pt-2 border-t border-[#e5e5e5] flex justify-between text-sm sm:text-base font-semibold text-[#111111]">
                <span>Est. Landed Total</span>
                <span key={effectiveQty} className="tabular-nums ag-number-tick">
                  {formatINR(grandTotal, 2)}
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#15803d] hover:bg-[#166534] rounded-[12px] ag-press whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp for Quote</span>
              </a>

              <button
                type="button"
                onClick={handleAddClick}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#111111] bg-white border border-[#e5e5e5] hover:border-[#111111] rounded-[12px] ag-press cursor-pointer whitespace-nowrap"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4 text-[#15803d] ag-badge-pop" />
                    <span>Added to Quote</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Quote List</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* More Products */}
      <div className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-[#e5e5e5]">
        <Reveal>
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#111111] mb-4 sm:mb-6">
            More Products
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {otherProducts.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 60} className="flex">
              <button
                type="button"
                onClick={() => onSelectProduct(item)}
                className="group flex flex-col w-full bg-white border border-[#e5e5e5] rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:border-[#111111]/30 ag-card-hover text-left cursor-pointer"
              >
                <div className="w-full aspect-[4/3] bg-[#f5f5f7] overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <div className="text-xs sm:text-sm font-semibold text-[#111111] leading-snug line-clamp-2">
                    {item.name}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm font-medium text-[#111111] tabular-nums">
                    ₹{item.pricePerKg} / KG
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
