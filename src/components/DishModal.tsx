import { useEffect, useMemo, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import {
  calculateItemUnitPrice,
  getBilingualText,
  SPICE_LABELS,
  UI_COPY,
} from '../data/menu';
import { Language, MenuItem, SpiceLevel } from '../types';
import { formatPrice } from '../utils/format';
import { DishImage } from './DishImage';

interface DishModalProps {
  dish: MenuItem | null;
  lang: Language;
  onClose: () => void;
  onAdd: (payload: {
    dishId: string;
    portionId: string;
    spice: SpiceLevel;
    addonIds: string[];
    note: string;
    quantity: number;
  }) => void;
}

const SPICE_OPTIONS: SpiceLevel[] = ['mild', 'medium', 'spicy'];

export function DishModal({ dish, lang, onClose, onAdd }: DishModalProps) {
  const [portionId, setPortionId] = useState('solo');
  const [spice, setSpice] = useState<SpiceLevel>('medium');
  const [addonIds, setAddonIds] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!dish) return;
    setPortionId(dish.portions[0]?.id ?? 'solo');
    setSpice(dish.defaultSpice);
    setAddonIds([]);
    setNote('');
    setQuantity(1);
  }, [dish]);

  useEffect(() => {
    if (!dish) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [dish, onClose]);

  const unitPrice = useMemo(() => {
    if (!dish) return 0;
    return calculateItemUnitPrice(dish, portionId, addonIds);
  }, [dish, portionId, addonIds]);

  if (!dish) return null;

  const toggleAddon = (id: string) => {
    setAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleConfirm = () => {
    onAdd({
      dishId: dish.id,
      portionId,
      spice,
      addonIds,
      note: note.trim(),
      quantity,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1812]/50 backdrop-blur-[2px] p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-4xl bg-white sm:rounded-xl overflow-hidden flex flex-col md:grid md:grid-cols-12 shadow-2xl border border-[#E6DAC0]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={getBilingualText(UI_COPY.modal.close, lang)}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 border border-[#E6DAC0] text-[#1C1812] hover:bg-[#FAF8F4] flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Sticky Media Showcase */}
        <div className="md:col-span-5 bg-[#FAF8F4] relative aspect-[4/3] md:aspect-auto md:min-h-full">
          <DishImage
            src={dish.image}
            category={dish.category}
            alt={getBilingualText(dish.name, lang)}
            fallbackTitle={getBilingualText(dish.name, lang)}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="md:col-span-7 flex flex-col overflow-y-auto max-h-[calc(100vh-42vh)] sm:max-h-[90vh]">
          <div className="p-6 sm:p-8 space-y-6 flex-1">
            <div>
              <p className="text-xs text-[#8C6A1D] font-medium tracking-wide mb-2">
                {getBilingualText(dish.shortTag, lang)}
                <span aria-hidden="true" className="mx-2 text-[#C8A24A]">·</span>
                <span className="tabular-nums">{formatPrice(dish.basePrice, lang)}</span>
                <span aria-hidden="true" className="mx-2 text-[#C8A24A]">·</span>
                <span className="tabular-nums text-[#786F60]">
                  {dish.prepMinutes} {getBilingualText(UI_COPY.menu.minutes, lang)}
                </span>
              </p>
              <h2
                id="dish-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1812] leading-tight pr-8 headline-balance"
              >
                {getBilingualText(dish.name, lang)}
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-[#5C5447] leading-relaxed">
                {getBilingualText(dish.description, lang)}
              </p>
              <p className="mt-3 text-xs text-[#786F60] leading-relaxed border-t border-[#F3EFE7] pt-3">
                <span className="font-semibold text-[#1C1812]">
                  {getBilingualText(UI_COPY.modal.ingredients, lang)}:{' '}
                </span>
                {getBilingualText(dish.ingredients, lang)}
              </p>
            </div>

            {/* Portion Selection */}
            <div>
              <h3 className="text-sm font-semibold text-[#1C1812] mb-3">
                {getBilingualText(UI_COPY.modal.portion, lang)}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {dish.portions.map((portion) => {
                  const selected = portion.id === portionId;
                  return (
                    <button
                      key={portion.id}
                      type="button"
                      onClick={() => setPortionId(portion.id)}
                      className={`text-left px-3.5 py-2.5 rounded-lg border cursor-pointer ${
                        selected
                          ? 'border-[#8C6A1D] bg-[#FAF6EC] text-[#1C1812]'
                          : 'border-[#E6DAC0] bg-white text-[#5C5447] hover:border-[#C8A24A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold whitespace-nowrap">
                          {getBilingualText(portion.label, lang)}
                        </span>
                        <span className="text-xs font-medium text-[#8C6A1D] tabular-nums whitespace-nowrap">
                          {portion.priceDelta === 0
                            ? formatPrice(dish.basePrice, lang)
                            : `+${formatPrice(portion.priceDelta, lang)}`}
                        </span>
                      </div>
                      <span className="block text-xs text-[#786F60] mt-0.5">
                        {getBilingualText(portion.serves, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Spice Level (hidden for desserts and drinks) */}
            {dish.category !== 'desserts' && dish.category !== 'drinks' && (
              <div>
                <h3 className="text-sm font-semibold text-[#1C1812] mb-3">
                  {getBilingualText(UI_COPY.modal.spice, lang)}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {SPICE_OPTIONS.map((level) => {
                    const active = spice === level;
                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setSpice(level)}
                        className={`px-4 py-2 rounded-lg border text-sm font-medium whitespace-nowrap cursor-pointer ${
                          active
                            ? 'border-[#8C6A1D] bg-[#8C6A1D] text-white'
                            : 'border-[#E6DAC0] bg-white text-[#5C5447] hover:border-[#C8A24A]'
                        }`}
                      >
                        {getBilingualText(SPICE_LABELS[level], lang)}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Optional Add-ons */}
            {dish.addons.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-[#1C1812] mb-3">
                  {getBilingualText(UI_COPY.modal.addons, lang)}
                </h3>
                <div className="divide-y divide-[#F3EFE7] border border-[#E6DAC0] rounded-lg">
                  {dish.addons.map((addon) => {
                    const checked = addonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[#FAF8F4] cursor-pointer"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                              checked
                                ? 'bg-[#8C6A1D] border-[#8C6A1D] text-white'
                                : 'border-[#C8A24A] bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3.5 h-3.5" />}
                          </span>
                          <span className="text-sm text-[#1C1812]">
                            {getBilingualText(addon.label, lang)}
                          </span>
                        </span>
                        <span className="text-sm font-medium text-[#8C6A1D] tabular-nums whitespace-nowrap">
                          +{formatPrice(addon.price, lang)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Special Instructions */}
            <div>
              <label
                htmlFor="dish-kitchen-note"
                className="block text-sm font-semibold text-[#1C1812] mb-2"
              >
                {getBilingualText(UI_COPY.modal.noteLabel, lang)}
              </label>
              <textarea
                id="dish-kitchen-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={getBilingualText(UI_COPY.modal.notePlaceholder, lang)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E6DAC0] bg-white text-[#1C1812] placeholder:text-[#9A9080] focus:outline-none focus:border-[#8C6A1D] focus:ring-2 focus:ring-[#C8A24A]/20 resize-none"
              />
            </div>
          </div>

          {/* Sticky Bottom Purchase Bar */}
          <div className="sticky bottom-0 bg-white border-t border-[#E6DAC0] px-6 py-4 flex items-center gap-4">
            <div className="flex items-center border border-[#E6DAC0] rounded-lg bg-[#FAF8F4]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-10 flex items-center justify-center text-[#1C1812] hover:text-[#8C6A1D] cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-sm font-semibold tabular-nums text-[#1C1812]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="w-10 h-10 flex items-center justify-center text-[#1C1812] hover:text-[#8C6A1D] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={handleConfirm}
              className="flex-1 h-11 px-6 rounded-lg bg-[#8C6A1D] hover:bg-[#735614] text-white text-sm font-semibold flex items-center justify-between gap-3 cursor-pointer"
            >
              <span className="whitespace-nowrap">
                {getBilingualText(UI_COPY.modal.addToBag, lang)}
              </span>
              <span className="tabular-nums whitespace-nowrap">
                {formatPrice(unitPrice * quantity, lang)}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
