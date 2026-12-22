import { useEffect } from 'react';
import { Check, CheckCircle2, Clock, MapPin, MessageCircle, X } from 'lucide-react';
import {
  BRAND_NAME,
  getBilingualText,
  ORDER_STEPS,
  PAYMENT_METHODS,
  SPICE_LABELS,
  UI_COPY,
  WHATSAPP_NUMBER,
} from '../data/menu';
import { Language, Order } from '../types';
import { formatOrderTime, formatPrice } from '../utils/format';

interface OrderTrackerModalProps {
  open: boolean;
  lang: Language;
  orders: Order[];
  activeOrderId: string | null;
  justConfirmed: boolean;
  onSelectOrder: (orderId: string) => void;
  onAdvanceStatus: (orderId: string) => void;
  onClose: () => void;
  onOrderAgain: () => void;
}

export function OrderTrackerModal({
  open,
  lang,
  orders,
  activeOrderId,
  justConfirmed,
  onSelectOrder,
  onAdvanceStatus,
  onClose,
  onOrderAgain,
}: OrderTrackerModalProps) {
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

  if (!open) return null;

  const activeOrder =
    orders.find((o) => o.id === activeOrderId) ?? orders[0] ?? null;

  const currentStepIdx = activeOrder
    ? ORDER_STEPS.findIndex((s) => s.id === activeOrder.status)
    : -1;

  const paymentLabel = activeOrder
    ? PAYMENT_METHODS.find((p) => p.id === activeOrder.paymentMethod)?.label
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1812]/50 backdrop-blur-[2px] p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={getBilingualText(UI_COPY.tracker.title, lang)}
      onClick={onClose}
    >
      <div
        className="w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-2xl bg-white sm:rounded-xl overflow-hidden flex flex-col shadow-2xl border border-[#E6DAC0]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E6DAC0] flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-[#1C1812]">
            {getBilingualText(UI_COPY.tracker.title, lang)}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={getBilingualText(UI_COPY.modal.close, lang)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#5C5447] hover:bg-[#FAF8F4] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {!activeOrder ? (
            <div className="py-12 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#FAF8F4] border border-[#E6DAC0] flex items-center justify-center text-[#8C6A1D] mb-4">
                <Clock className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-[#1C1812]">
                {getBilingualText(UI_COPY.tracker.noOrdersTitle, lang)}
              </h3>
              <p className="mt-2 text-sm text-[#5C5447] max-w-sm mx-auto">
                {getBilingualText(UI_COPY.tracker.noOrdersBody, lang)}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOrderAgain();
                }}
                className="mt-6 px-6 py-2.5 rounded-lg bg-[#8C6A1D] hover:bg-[#735614] text-white text-sm font-semibold cursor-pointer"
              >
                {getBilingualText(UI_COPY.cart.browseMenu, lang)}
              </button>
            </div>
          ) : (
            <>
              {justConfirmed && (
                <div className="p-4 rounded-lg bg-[#FAF6EC] border border-[#C8A24A] flex items-center gap-3 text-[#1C1812]">
                  <CheckCircle2 className="w-5 h-5 text-[#8C6A1D] shrink-0" />
                  <p className="text-sm font-semibold">
                    {getBilingualText(UI_COPY.tracker.confirmedBanner, lang)}
                  </p>
                </div>
              )}

              {/* Order Selector Tabs if Multiple */}
              {orders.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  <span className="text-xs text-[#786F60] whitespace-nowrap mr-1">
                    {getBilingualText(UI_COPY.tracker.pastOrders, lang)}:
                  </span>
                  {orders.map((order) => {
                    const selected = order.id === activeOrder.id;
                    return (
                      <button
                        key={order.id}
                        type="button"
                        onClick={() => onSelectOrder(order.id)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap tabular-nums cursor-pointer ${
                          selected
                            ? 'border-[#8C6A1D] bg-[#8C6A1D] text-white'
                            : 'border-[#E6DAC0] bg-white text-[#5C5447] hover:border-[#C8A24A]'
                        }`}
                      >
                        #{order.id}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Order Summary Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#F3EFE7]">
                <div>
                  <p className="text-xs text-[#8C6A1D] font-medium tabular-nums">
                    {getBilingualText(UI_COPY.tracker.orderNumber, lang)} #{activeOrder.id}
                    <span aria-hidden="true" className="mx-2 text-[#C8A24A]">·</span>
                    {formatOrderTime(activeOrder.createdAt, lang)}
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#1C1812]">
                    {activeOrder.customerName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5C5447] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#8C6A1D] shrink-0" />
                    <span>
                      {activeOrder.address}, {getBilingualText(activeOrder.areaName, lang)}
                    </span>
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-[#786F60]">
                    {getBilingualText(UI_COPY.cart.etaLabel, lang)}
                  </p>
                  <p className="text-sm font-semibold text-[#1C1812] tabular-nums">
                    {activeOrder.etaMinutes} {getBilingualText(UI_COPY.menu.minutes, lang)}
                  </p>
                </div>
              </div>

              {/* Status Timeline */}
              <div className="space-y-4">
                {ORDER_STEPS.map((step, idx) => {
                  const completed = idx <= currentStepIdx;
                  const isCurrent = idx === currentStepIdx;
                  return (
                    <div key={step.id} className="flex gap-3.5">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center border shrink-0 ${
                            completed
                              ? 'bg-[#8C6A1D] border-[#8C6A1D] text-white'
                              : 'bg-white border-[#E6DAC0] text-[#9A9080]'
                          }`}
                        >
                          {completed ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <span className="text-xs tabular-nums">{idx + 1}</span>
                          )}
                        </div>
                        {idx < ORDER_STEPS.length - 1 && (
                          <div
                            className={`w-px flex-1 min-h-[20px] my-1 ${
                              idx < currentStepIdx ? 'bg-[#8C6A1D]' : 'bg-[#E6DAC0]'
                            }`}
                          />
                        )}
                      </div>
                      <div className="pb-2">
                        <p
                          className={`text-sm font-semibold ${
                            isCurrent
                              ? 'text-[#8C6A1D]'
                              : completed
                                ? 'text-[#1C1812]'
                                : 'text-[#9A9080]'
                          }`}
                        >
                          {getBilingualText(step.label, lang)}
                        </p>
                        <p className="text-xs text-[#786F60] mt-0.5">
                          {getBilingualText(step.description, lang)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    [
                      `${BRAND_NAME} - Order #${activeOrder.id}`,
                      `Name: ${activeOrder.customerName}`,
                      `Phone: ${activeOrder.phone}`,
                      `Address: ${activeOrder.address}, ${activeOrder.areaName.en}`,
                      `Payment: ${paymentLabel ? paymentLabel.en : activeOrder.paymentMethod}`,
                      '---',
                      ...activeOrder.items.map(
                        (item) =>
                          `${item.quantity}x ${item.name.en} (${item.portionLabel.en}, ${item.spice}) - BDT ${item.unitPrice * item.quantity}`,
                      ),
                      '---',
                      `Total: BDT ${activeOrder.total}`,
                    ].join('\n'),
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#8C6A1D] hover:bg-[#735614] text-white text-xs font-semibold whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{getBilingualText(UI_COPY.tracker.sendWhatsApp, lang)}</span>
                </a>
                {activeOrder.status !== 'delivered' && (
                  <button
                    type="button"
                    onClick={() => onAdvanceStatus(activeOrder.id)}
                    className="px-4 py-2.5 rounded-lg border border-[#8C6A1D] text-[#8C6A1D] hover:bg-[#FAF6EC] text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    {getBilingualText(UI_COPY.tracker.advanceDemo, lang)}
                  </button>
                )}
              </div>

              {/* Receipt Breakdown */}
              <div className="bg-[#FAF8F4] border border-[#E6DAC0] rounded-xl p-4 sm:p-5 space-y-3">
                <div className="divide-y divide-[#E6DAC0]/70">
                  {activeOrder.items.map((item, idx) => (
                    <div key={`${item.dishId}-${idx}`} className="py-2.5 flex justify-between gap-4 text-sm">
                      <div>
                        <p className="font-medium text-[#1C1812]">
                          <span className="tabular-nums">{item.quantity}×</span>{' '}
                          {getBilingualText(item.name, lang)}
                        </p>
                        <p className="text-xs text-[#786F60]">
                          {getBilingualText(item.portionLabel, lang)}
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          {getBilingualText(SPICE_LABELS[item.spice], lang)}
                          {item.addonLabels.length > 0 && (
                            <>
                              <span aria-hidden="true" className="mx-1.5">·</span>
                              {item.addonLabels.map((a) => getBilingualText(a, lang)).join(', ')}
                            </>
                          )}
                        </p>
                      </div>
                      <span className="tabular-nums font-medium text-[#1C1812] whitespace-nowrap">
                        {formatPrice(item.unitPrice * item.quantity, lang)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#E6DAC0] space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5C5447]">
                    <span>{getBilingualText(UI_COPY.tracker.paymentLabel, lang)}</span>
                    <span className="font-medium text-[#1C1812]">
                      {paymentLabel ? getBilingualText(paymentLabel, lang) : activeOrder.paymentMethod}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5C5447]">
                    <span>{getBilingualText(UI_COPY.cart.deliveryFee, lang)}</span>
                    <span className="tabular-nums text-[#1C1812]">
                      {activeOrder.deliveryFee === 0
                        ? getBilingualText(UI_COPY.cart.free, lang)
                        : formatPrice(activeOrder.deliveryFee, lang)}
                    </span>
                  </div>
                  {activeOrder.discount > 0 && (
                    <div className="flex justify-between text-[#2F6846]">
                      <span>{getBilingualText(UI_COPY.cart.discount, lang)}</span>
                      <span className="tabular-nums">-{formatPrice(activeOrder.discount, lang)}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-[#E6DAC0] flex justify-between font-semibold text-base text-[#1C1812]">
                    <span>{getBilingualText(UI_COPY.cart.total, lang)}</span>
                    <span className="tabular-nums text-[#8C6A1D]">
                      {formatPrice(activeOrder.total, lang)}
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
