import { useEffect, useState } from 'react';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  calculateItemUnitPrice,
  DELIVERY_AREAS,
  FREE_DELIVERY_THRESHOLD,
  getBilingualText,
  MENU_ITEMS,
  PAYMENT_METHODS,
  PROMO_CODE_KEY,
  PROMO_DISCOUNT_RATE,
  SPICE_LABELS,
  UI_COPY,
} from '../data/menu';
import { CartItem, Language, PaymentMethod } from '../types';
import { formatPrice } from '../utils/format';
import { DishImage } from './DishImage';

interface CartDrawerProps {
  open: boolean;
  lang: Language;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onPlaceOrder: (payload: {
    customerName: string;
    phone: string;
    areaId: string;
    address: string;
    deliveryNote: string;
    paymentMethod: PaymentMethod;
    promoCode: string | null;
    deliveryFee: number;
    discount: number;
    subtotal: number;
    total: number;
  }) => void;
}

export function CartDrawer({
  open,
  lang,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout'>('bag');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [areaId, setAreaId] = useState(DELIVERY_AREAS[0].id);
  const [address, setAddress] = useState('');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open && items.length === 0) {
      setStep('bag');
    }
  }, [open, items.length]);

  if (!open) return null;

  const detailedItems = items
    .map((item) => {
      const dish = MENU_ITEMS.find((m) => m.id === item.dishId);
      if (!dish) return null;
      const portion = dish.portions.find((p) => p.id === item.portionId) ?? dish.portions[0];
      const addons = dish.addons.filter((a) => item.addonIds.includes(a.id));
      const unitPrice = calculateItemUnitPrice(dish, item.portionId, item.addonIds);
      return { item, dish, portion, addons, unitPrice };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = detailedItems.reduce(
    (sum, entry) => sum + entry.unitPrice * entry.item.quantity,
    0,
  );
  const selectedArea =
    DELIVERY_AREAS.find((a) => a.id === areaId) ?? DELIVERY_AREAS[0];
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = items.length === 0 || qualifiesFreeDelivery ? 0 : selectedArea.fee;
  const discount = appliedPromo ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
  const total = Math.max(0, subtotal - discount + deliveryFee);
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (cleaned === PROMO_CODE_KEY) {
      setAppliedPromo(PROMO_CODE_KEY);
      setPromoError(false);
    } else {
      setAppliedPromo(null);
      setPromoError(true);
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');
    if (
      customerName.trim().length < 2 ||
      cleanedPhone.replace(/\D/g, '').length < 10 ||
      address.trim().length < 5
    ) {
      setFormError(getBilingualText(UI_COPY.cart.validationError, lang));
      return;
    }
    setFormError('');
    onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      areaId: selectedArea.id,
      address: address.trim(),
      deliveryNote: deliveryNote.trim(),
      paymentMethod,
      promoCode: appliedPromo,
      deliveryFee,
      discount,
      subtotal,
      total,
    });
    setStep('bag');
    setAppliedPromo(null);
    setPromoInput('');
    setDeliveryNote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1812]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={getBilingualText(UI_COPY.cart.title, lang)}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#E6DAC0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E6DAC0] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label={getBilingualText(UI_COPY.cart.backToBag, lang)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#5C5447] hover:bg-[#FAF8F4] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-2xl font-semibold text-[#1C1812]">
              {getBilingualText(
                step === 'bag' ? UI_COPY.cart.title : UI_COPY.cart.checkoutTitle,
                lang,
              )}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={getBilingualText(UI_COPY.modal.close, lang)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#5C5447] hover:bg-[#FAF8F4] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Empty State */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <div className="w-16 h-16 rounded-full bg-[#FAF8F4] border border-[#E6DAC0] flex items-center justify-center text-[#8C6A1D] mb-4">
              <ShoppingBag className="w-7 h-7" strokeWidth={1.5} />
            </div>
            <h3 className="text-lg font-semibold text-[#1C1812]">
              {getBilingualText(UI_COPY.cart.emptyTitle, lang)}
            </h3>
            <p className="mt-2 text-sm text-[#5C5447] max-w-xs leading-relaxed">
              {getBilingualText(UI_COPY.cart.emptyBody, lang)}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-6 py-2.5 rounded-lg bg-[#8C6A1D] hover:bg-[#735614] text-white text-sm font-semibold cursor-pointer"
            >
              {getBilingualText(UI_COPY.cart.browseMenu, lang)}
            </button>
          </div>
        ) : step === 'bag' ? (
          <>
            {/* Free Delivery Progress */}
            <div className="px-6 py-3.5 bg-[#FAF8F4] border-b border-[#E6DAC0]">
              <p className="text-xs font-medium text-[#1C1812] mb-2">
                {qualifiesFreeDelivery
                  ? getBilingualText(UI_COPY.cart.freeDeliveryUnlocked, lang)
                  : getBilingualText(UI_COPY.cart.freeDeliveryAway, lang).replace(
                      '{amount}',
                      formatPrice(remainingForFree, lang),
                    )}
              </p>
              <div className="h-1.5 w-full bg-[#E6DAC0] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#8C6A1D] rounded-full transition-[width] duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Item List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#F3EFE7]">
              {detailedItems.map(({ item, dish, portion, addons, unitPrice }) => (
                <div key={item.cartKey} className="py-4 flex gap-3.5">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#FAF8F4] border border-[#E6DAC0] shrink-0">
                    <DishImage
                      src={dish.image}
                      category={dish.category}
                      alt={getBilingualText(dish.name, lang)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#1C1812] leading-snug">
                        {getBilingualText(dish.name, lang)}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={getBilingualText(UI_COPY.cart.remove, lang)}
                        className="text-[#9A9080] hover:text-[#7D2B1F] p-1 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#786F60] mt-1 leading-relaxed">
                      {getBilingualText(portion.label, lang)}
                      {dish.category !== 'desserts' && dish.category !== 'drinks' && (
                        <>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          {getBilingualText(SPICE_LABELS[item.spice], lang)}
                        </>
                      )}
                      {addons.length > 0 && (
                        <>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          {addons.map((a) => getBilingualText(a.label, lang)).join(', ')}
                        </>
                      )}
                    </p>
                    {item.note && (
                      <p className="text-xs text-[#8C6A1D] mt-1 italic truncate">
                        “{item.note}”
                      </p>
                    )}
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#E6DAC0] rounded-lg bg-[#FAF8F4]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#1C1812] hover:text-[#8C6A1D] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold tabular-nums text-[#1C1812]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#1C1812] hover:text-[#8C6A1D] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#1C1812] tabular-nums">
                        {formatPrice(unitPrice * item.quantity, lang)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="pt-5 pb-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      setPromoError(false);
                    }}
                    placeholder={getBilingualText(UI_COPY.cart.promoPlaceholder, lang)}
                    className="flex-1 px-3.5 py-2 text-sm rounded-lg border border-[#E6DAC0] bg-white text-[#1C1812] focus:outline-none focus:border-[#8C6A1D]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg border border-[#8C6A1D] text-[#8C6A1D] hover:bg-[#FAF6EC] text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    {getBilingualText(UI_COPY.cart.apply, lang)}
                  </button>
                </div>
                {appliedPromo && (
                  <p className="text-xs text-[#2F6846] font-medium mt-1.5">
                    {PROMO_CODE_KEY} · {getBilingualText(UI_COPY.cart.promoApplied, lang)}
                  </p>
                )}
                {promoError && (
                  <p className="text-xs text-[#9A3412] mt-1.5">
                    {getBilingualText(UI_COPY.cart.promoInvalid, lang)}
                  </p>
                )}
              </form>
            </div>

            {/* Bag Footer Summary */}
            <div className="px-6 py-5 border-t border-[#E6DAC0] bg-[#FAF8F4] space-y-2.5">
              <div className="flex justify-between text-sm text-[#5C5447]">
                <span>{getBilingualText(UI_COPY.cart.subtotal, lang)}</span>
                <span className="tabular-nums font-medium text-[#1C1812]">
                  {formatPrice(subtotal, lang)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-[#2F6846]">
                  <span>{getBilingualText(UI_COPY.cart.discount, lang)}</span>
                  <span className="tabular-nums font-medium">
                    -{formatPrice(discount, lang)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-sm text-[#5C5447]">
                <span>{getBilingualText(UI_COPY.cart.deliveryFee, lang)}</span>
                <span className="tabular-nums font-medium text-[#1C1812]">
                  {deliveryFee === 0
                    ? getBilingualText(UI_COPY.cart.free, lang)
                    : formatPrice(deliveryFee, lang)}
                </span>
              </div>
              <div className="pt-2.5 border-t border-[#E6DAC0] flex justify-between text-base font-semibold text-[#1C1812]">
                <span>{getBilingualText(UI_COPY.cart.total, lang)}</span>
                <span className="tabular-nums text-[#8C6A1D]">
                  {formatPrice(total, lang)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full mt-3 h-11 rounded-lg bg-[#8C6A1D] hover:bg-[#735614] text-white text-sm font-semibold cursor-pointer"
              >
                {getBilingualText(UI_COPY.cart.proceedCheckout, lang)}
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {formError && (
                <div className="p-3 rounded-lg border border-[#E5B8B0] bg-[#FDF4F2] text-xs text-[#8A2C1D] font-medium">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#1C1812] mb-1.5">
                  {getBilingualText(UI_COPY.cart.fullName, lang)} *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E6DAC0] text-[#1C1812] focus:outline-none focus:border-[#8C6A1D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1C1812] mb-1.5">
                  {getBilingualText(UI_COPY.cart.phone, lang)} *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="018XX-XXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E6DAC0] text-[#1C1812] focus:outline-none focus:border-[#8C6A1D] tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1C1812] mb-1.5">
                  {getBilingualText(UI_COPY.cart.area, lang)}
                </label>
                <select
                  value={areaId}
                  onChange={(e) => setAreaId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E6DAC0] bg-white text-[#1C1812] focus:outline-none focus:border-[#8C6A1D]"
                >
                  {DELIVERY_AREAS.map((area) => (
                    <option key={area.id} value={area.id}>
                      {getBilingualText(area.name, lang)} ({area.etaMinutes}{' '}
                      {getBilingualText(UI_COPY.menu.minutes, lang)})
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-[#786F60] tabular-nums">
                  {getBilingualText(UI_COPY.cart.etaLabel, lang)}: {selectedArea.etaMinutes}{' '}
                  {getBilingualText(UI_COPY.menu.minutes, lang)}
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1C1812] mb-1.5">
                  {getBilingualText(UI_COPY.cart.address, lang)} *
                </label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E6DAC0] text-[#1C1812] focus:outline-none focus:border-[#8C6A1D] resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1C1812] mb-1.5">
                  {getBilingualText(UI_COPY.cart.deliveryNote, lang)}
                </label>
                <input
                  type="text"
                  value={deliveryNote}
                  onChange={(e) => setDeliveryNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E6DAC0] text-[#1C1812] focus:outline-none focus:border-[#8C6A1D]"
                />
              </div>

              {/* Payment Method */}
              <div>
                <span className="block text-xs font-semibold text-[#1C1812] mb-2">
                  {getBilingualText(UI_COPY.cart.paymentMethod, lang)}
                </span>
                <div className="space-y-2">
                  {PAYMENT_METHODS.map((pm) => {
                    const active = paymentMethod === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border cursor-pointer ${
                          active
                            ? 'border-[#8C6A1D] bg-[#FAF6EC]'
                            : 'border-[#E6DAC0] bg-white hover:border-[#C8A24A]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#1C1812]">
                            {getBilingualText(pm.label, lang)}
                          </span>
                          <span
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              active ? 'border-[#8C6A1D]' : 'border-[#C8A24A]'
                            }`}
                          >
                            {active && <span className="w-2 h-2 rounded-full bg-[#8C6A1D]" />}
                          </span>
                        </div>
                        <span className="block text-xs text-[#786F60] mt-0.5">
                          {getBilingualText(pm.helper, lang)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Submit Bar */}
            <div className="px-6 py-5 border-t border-[#E6DAC0] bg-[#FAF8F4] space-y-3">
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-medium text-[#5C5447]">
                  {getBilingualText(UI_COPY.cart.total, lang)}
                </span>
                <span className="text-lg font-bold text-[#8C6A1D] tabular-nums">
                  {formatPrice(total, lang)}
                </span>
              </div>
              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-[#8C6A1D] hover:bg-[#735614] text-white text-sm font-semibold cursor-pointer"
              >
                {getBilingualText(UI_COPY.cart.placeOrder, lang)}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
