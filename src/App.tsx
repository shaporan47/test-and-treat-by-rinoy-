import { useEffect, useMemo, useState } from 'react';
import {
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { DishImage } from './components/DishImage';
import { DishModal } from './components/DishModal';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import {
  BRAND_NAME,
  calculateItemUnitPrice,
  CATEGORIES,
  DELIVERY_AREAS,
  getBilingualText,
  HERO_IMAGE,
  LOGO_IMAGE,
  MENU_ITEMS,
  ORDER_STEPS,
  SPICE_LABELS,
  TESTIMONIALS,
  UI_COPY,
  WEBSITE_DOMAIN,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from './data/menu';
import {
  CartItem,
  CategoryId,
  Language,
  MenuItem,
  Order,
  OrderItemSnapshot,
  PaymentMethod,
  SpiceLevel,
} from './types';
import { formatNumber, formatPrice } from './utils/format';

const STORAGE_KEYS = {
  lang: 'ttr_lang_v1',
  cart: 'ttr_cart_v1',
  orders: 'ttr_orders_v1',
};

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  `Hello ${BRAND_NAME}! I would like to place an order.`,
)}`;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function BrandCrest({ size = 'md', dark = false }: { size?: 'sm' | 'md' | 'lg'; dark?: boolean }) {
  const dims =
    size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';
  const gradId = `ttr-gold-${size}-${dark ? 'dark' : 'light'}`;
  const bgId = `ttr-bg-${size}-${dark ? 'dark' : 'light'}`;

  return (
    <span
      aria-hidden="true"
      className={`${dims} relative shrink-0 inline-flex items-center justify-center rounded-full ${
        dark ? 'shadow-[0_6px_20px_rgba(0,0,0,0.45)]' : 'shadow-[0_2px_10px_rgba(140,106,29,0.18)]'
      }`}
    >
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <defs>
          <linearGradient id={gradId} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={dark ? '#F6E2A1' : '#DFBC62'} />
            <stop offset="35%" stopColor={dark ? '#D9B14C' : '#B88E2E'} />
            <stop offset="70%" stopColor={dark ? '#F2D785' : '#8C6A1D'} />
            <stop offset="100%" stopColor={dark ? '#A67C23' : '#C8A24A'} />
          </linearGradient>
          <radialGradient id={bgId} cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor={dark ? '#2E261A' : '#FFFFFF'} />
            <stop offset="100%" stopColor={dark ? '#14110C' : '#F4EBD3'} />
          </radialGradient>
        </defs>

        {/* Seal Disc */}
        <circle cx="32" cy="32" r="30.5" fill={`url(#${bgId})`} stroke={`url(#${gradId})`} strokeWidth="1.8" />
        {/* Inner Precision Ring */}
        <circle cx="32" cy="32" r="25.5" stroke={`url(#${gradId})`} strokeWidth="0.9" strokeOpacity="0.85" />
        {/* Subtle Corner Accent Arcs */}
        <path
          d="M19 9.5 A25.5 25.5 0 0 1 45 9.5"
          stroke={`url(#${gradId})`}
          strokeWidth="0.6"
          strokeOpacity="0.45"
        />

        {/* Cardinal Diamond Ornaments */}
        <path d="M32 3.2 L33.7 5.2 L32 7.2 L30.3 5.2 Z" fill={`url(#${gradId})`} />
        <path d="M32 56.8 L33.7 58.8 L32 60.8 L30.3 58.8 Z" fill={`url(#${gradId})`} />
        <path d="M3.2 32 L5.2 30.3 L7.2 32 L5.2 33.7 Z" fill={`url(#${gradId})`} />
        <path d="M56.8 32 L58.8 30.3 L60.8 32 L58.8 33.7 Z" fill={`url(#${gradId})`} />

        {/* Delicate 3-Point Royal Crown Finial */}
        <path
          d="M25.5 21 L27 16.5 L30 19 L32 14.5 L34 19 L37 16.5 L38.5 21 Z"
          fill={`url(#${gradId})`}
        />
        <rect x="25.5" y="21.7" width="13" height="1" rx="0.5" fill={`url(#${gradId})`} />

        {/* Sculpted T & T Monogram */}
        <text
          x="19.5"
          y="40.5"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="19"
          fontWeight="700"
          fill={dark ? '#F8E7B2' : '#1C1812'}
        >
          T
        </text>
        <text
          x="32"
          y="41.5"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="16"
          fontWeight="600"
          fontStyle="italic"
          fill={`url(#${gradId})`}
        >
          &amp;
        </text>
        <text
          x="44.5"
          y="40.5"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="19"
          fontWeight="700"
          fill={dark ? '#F8E7B2' : '#1C1812'}
        >
          T
        </text>

        {/* Bottom Flourish Line & Star */}
        <line x1="21" y1="47.2" x2="29" y2="47.2" stroke={`url(#${gradId})`} strokeWidth="0.9" strokeLinecap="round" />
        <path d="M32 45.4 L33.2 47.2 L32 49 L30.8 47.2 Z" fill={`url(#${gradId})`} />
        <line x1="35" y1="47.2" x2="43" y2="47.2" stroke={`url(#${gradId})`} strokeWidth="0.9" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => readStorage<Language>(STORAGE_KEYS.lang, 'bn'));
  const [bannerVisible, setBannerVisible] = useState(true);
  const [category, setCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [orders, setOrders] = useState<Order[]>(() => readStorage<Order[]>(STORAGE_KEYS.orders, []));

  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [justConfirmed, setJustConfirmed] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalBagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const filteredMenu = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!query) return true;
      return (
        item.name.en.toLowerCase().includes(query) ||
        item.name.bn.toLowerCase().includes(query) ||
        item.description.en.toLowerCase().includes(query) ||
        item.description.bn.toLowerCase().includes(query) ||
        item.shortTag.en.toLowerCase().includes(query) ||
        item.shortTag.bn.toLowerCase().includes(query)
      );
    });
  }, [category, searchQuery]);

  const addToCart = (payload: {
    dishId: string;
    portionId: string;
    spice: SpiceLevel;
    addonIds: string[];
    note: string;
    quantity: number;
  }) => {
    const sortedAddons = [...payload.addonIds].sort().join(',');
    const cartKey = `${payload.dishId}__${payload.portionId}__${payload.spice}__${sortedAddons}__${payload.note}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + payload.quantity } : i,
        );
      }
      return [...prev, { ...payload, cartKey }];
    });
    const dish = MENU_ITEMS.find((m) => m.id === payload.dishId);
    if (dish) {
      setToastMessage(
        lang === 'bn'
          ? `${dish.name.bn} কার্টে যোগ হয়েছে`
          : `${dish.name.en} added to cart`,
      );
    }
  };

  const quickAddDish = (dish: MenuItem) => {
    addToCart({
      dishId: dish.id,
      portionId: dish.portions[0].id,
      spice: dish.defaultSpice,
      addonIds: [],
      note: '',
      quantity: 1,
    });
  };

  const getDishCountInCart = (dishId: string) =>
    cart.filter((item) => item.dishId === dishId).reduce((sum, item) => sum + item.quantity, 0);

  const adjustDishQuickQty = (dish: MenuItem, delta: number) => {
    setCart((prev) => {
      const matchingIndex = prev.findIndex((i) => i.dishId === dish.id);
      if (matchingIndex === -1) return prev;
      const target = prev[matchingIndex];
      const nextQty = target.quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((_, idx) => idx !== matchingIndex);
      }
      return prev.map((item, idx) =>
        idx === matchingIndex ? { ...item, quantity: nextQty } : item,
      );
    });
  };

  const handleUpdateCartQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handlePlaceOrder = (checkout: {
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
  }) => {
    const area =
      DELIVERY_AREAS.find((a) => a.id === checkout.areaId) ?? DELIVERY_AREAS[0];
    const snapshotItems: OrderItemSnapshot[] = cart
      .map((item) => {
        const dish = MENU_ITEMS.find((m) => m.id === item.dishId);
        if (!dish) return null;
        const portion = dish.portions.find((p) => p.id === item.portionId) ?? dish.portions[0];
        const addons = dish.addons.filter((a) => item.addonIds.includes(a.id));
        return {
          dishId: dish.id,
          name: dish.name,
          portionLabel: portion.label,
          addonLabels: addons.map((a) => a.label),
          spice: item.spice,
          note: item.note,
          quantity: item.quantity,
          unitPrice: calculateItemUnitPrice(dish, item.portionId, item.addonIds),
        };
      })
      .filter((entry): entry is OrderItemSnapshot => entry !== null);

    const nextSeq = 1042 + orders.length;
    const newOrder: Order = {
      id: `TTR-${nextSeq}`,
      createdAt: new Date().toISOString(),
      customerName: checkout.customerName,
      phone: checkout.phone,
      areaId: area.id,
      areaName: area.name,
      address: checkout.address,
      deliveryNote: checkout.deliveryNote,
      paymentMethod: checkout.paymentMethod,
      items: snapshotItems,
      subtotal: checkout.subtotal,
      deliveryFee: checkout.deliveryFee,
      discount: checkout.discount,
      promoCode: checkout.promoCode,
      total: checkout.total,
      status: 'received',
      etaMinutes: area.etaMinutes,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setCartOpen(false);
    setActiveOrderId(newOrder.id);
    setJustConfirmed(true);
    setTrackerOpen(true);
  };

  const handleAdvanceStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const idx = ORDER_STEPS.findIndex((s) => s.id === order.status);
        const nextIdx = Math.min(ORDER_STEPS.length - 1, idx + 1);
        return { ...order, status: ORDER_STEPS[nextIdx].id };
      }),
    );
  };

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`min-h-screen bg-white text-[#1C1812] ${
        lang === 'bn' ? 'lang-bn' : 'lang-en'
      }`}
    >
      {/* Slim Dismissible Announcement Bar */}
      {bannerVisible && (
        <div className="bg-[#FAF6EC] border-b border-[#E6DAC0] px-4 py-2 text-xs text-[#5C4612] flex items-center justify-center relative">
          <p className="text-center pr-6 leading-snug">
            {getBilingualText(UI_COPY.banner, lang)}
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-[#8C6A1D] hover:text-[#1C1812] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Strict 3-Zone Top Navigation Bar with User Circular Logo */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6DAC0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6 sm:gap-8">
          {/* Zone 1: Smart Gold-Foil Brand Crest + Full Brand Name */}
          <a
            href="#top"
            className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 group"
          >
            <BrandCrest size="md" />
            <span className="font-display text-lg sm:text-2xl font-semibold tracking-tight text-[#1C1812] group-hover:text-[#8C6A1D] transition-colors">
              Test <span className="text-[#8C6A1D] italic">&amp;</span> Treat by Rinoy
            </span>
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#5C5447]">
            <a
              href="#menu"
              className="hover:text-[#8C6A1D] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              {getBilingualText(UI_COPY.nav.menu, lang)}
            </a>
            <a
              href="#story"
              className="hover:text-[#8C6A1D] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              {getBilingualText(UI_COPY.nav.story, lang)}
            </a>
            <button
              type="button"
              onClick={() => {
                setJustConfirmed(false);
                setTrackerOpen(true);
              }}
              className="hover:text-[#8C6A1D] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {getBilingualText(UI_COPY.nav.track, lang)}
            </button>
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
              className="text-[#8C6A1D] hover:text-[#735614] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {getBilingualText(UI_COPY.nav.switchLang, lang)}
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8C6A1D] hover:bg-[#735614] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>{getBilingualText(UI_COPY.nav.bag, lang)}</span>
              <span className="tabular-nums">({formatNumber(totalBagCount, lang)})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Secondary Nav / Language Bar */}
      <div className="md:hidden border-b border-[#F3EFE7] bg-[#FAF8F4] px-5 py-2 flex items-center justify-between text-xs font-medium text-[#5C5447]">
        <div className="flex items-center gap-4">
          <a href="#menu" className="hover:text-[#8C6A1D] whitespace-nowrap">
            {getBilingualText(UI_COPY.nav.menu, lang)}
          </a>
          <a href="#story" className="hover:text-[#8C6A1D] whitespace-nowrap">
            {getBilingualText(UI_COPY.nav.story, lang)}
          </a>
          <button
            type="button"
            onClick={() => {
              setJustConfirmed(false);
              setTrackerOpen(true);
            }}
            className="hover:text-[#8C6A1D] whitespace-nowrap cursor-pointer"
          >
            {getBilingualText(UI_COPY.nav.track, lang)}
          </button>
        </div>
        <button
          type="button"
          onClick={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
          className="text-[#8C6A1D] font-semibold whitespace-nowrap cursor-pointer"
        >
          {getBilingualText(UI_COPY.nav.switchLang, lang)}
        </button>
      </div>

      <main id="top">
        {/* Section 1: Gold & White Split-Screen Editorial Hero */}
        <section className="bg-[#FAF8F4] border-b border-[#E6DAC0]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium text-[#8C6A1D] tracking-wide mb-4">
                  {getBilingualText(UI_COPY.hero.eyebrow, lang)}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold text-[#1C1812] leading-[1.16] headline-balance max-w-xl">
                  {getBilingualText(UI_COPY.hero.title, lang)}
                </h1>
                <p className="mt-5 text-[15px] sm:text-base text-[#5C5447] leading-relaxed max-w-lg">
                  {getBilingualText(UI_COPY.hero.subtitle, lang)}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={scrollToMenu}
                    className="h-12 px-7 rounded-lg bg-[#8C6A1D] hover:bg-[#735614] text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    {getBilingualText(UI_COPY.hero.primaryCta, lang)}
                  </button>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-12 px-6 inline-flex items-center gap-2 rounded-lg border border-[#8C6A1D] text-[#8C6A1D] hover:bg-[#FAF6EC] text-sm font-semibold whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{getBilingualText(UI_COPY.hero.secondaryCta, lang)}</span>
                  </a>
                </div>

                <a
                  href="#story"
                  className="mt-8 pt-6 border-t border-[#E6DAC0] flex items-center gap-4 group max-w-lg"
                >
                  <span className="w-14 h-[70px] rounded-lg overflow-hidden border border-[#C8A24A] bg-white p-0.5 shadow-sm shrink-0">
                    <img
                      src={LOGO_IMAGE}
                      alt={`${getBilingualText(UI_COPY.story.chefName, lang)} — ${getBilingualText(UI_COPY.story.ownerBadge, lang)}`}
                      className="w-full h-full object-cover object-[40%_38%] rounded-[6px] scale-125 origin-[40%_40%]"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-medium tracking-wide text-[#8C6A1D]">
                      {getBilingualText(UI_COPY.story.ownerBadge, lang)}
                    </span>
                    <span className="block font-display text-lg font-semibold text-[#1C1812] leading-snug group-hover:text-[#8C6A1D] transition-colors">
                      {getBilingualText(UI_COPY.story.chefName, lang)}
                      <span aria-hidden="true" className="mx-2 text-[#C8A24A] font-normal">·</span>
                      <span className="text-sm font-normal text-[#5C5447]">
                        {getBilingualText(UI_COPY.story.ownerLocation, lang)}
                      </span>
                    </span>
                    <span className="block text-xs text-[#786F60] mt-0.5 group-hover:underline underline-offset-4">
                      {getBilingualText(UI_COPY.story.ownerLink, lang)}
                    </span>
                  </span>
                </a>

                <p className="mt-5 text-xs sm:text-[13px] text-[#786F60] tabular-nums">
                  {getBilingualText(UI_COPY.hero.meta, lang)}
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative w-full h-full min-h-[280px] sm:min-h-[380px] rounded-xl overflow-hidden border border-[#E6DAC0] bg-white shadow-sm">
                  <DishImage
                    src={HERO_IMAGE}
                    category="biryani"
                    alt={getBilingualText(MENU_ITEMS[0].name, lang)}
                    fallbackTitle={BRAND_NAME}
                    className="w-full h-full object-cover"
                  />
                  {/* Measured Contrast Scrim for Brand Emblem */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <BrandCrest size="lg" dark />
                      <div>
                        <p className="font-display text-lg font-semibold text-white leading-tight">
                          {BRAND_NAME}
                        </p>
                        <p className="text-xs text-[#F3E3A7] tabular-nums">
                          {WHATSAPP_DISPLAY}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Commitment Strip with One-Click WhatsApp Phone Link */}
            <div className="mt-12 pt-8 border-t border-[#E6DAC0] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {UI_COPY.commitments.map((item) => (
                <div key={item.label.en}>
                  <p className="text-xs text-[#786F60]">
                    {getBilingualText(item.label, lang)}
                  </p>
                  {'isWhatsApp' in item && item.isWhatsApp ? (
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-base sm:text-lg font-semibold text-[#8C6A1D] hover:text-[#735614] tabular-nums underline-offset-4 hover:underline"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>{getBilingualText(item.value, lang)}</span>
                    </a>
                  ) : (
                    <p className="mt-1 text-base sm:text-lg font-semibold text-[#1C1812] tabular-nums">
                      {getBilingualText(item.value, lang)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Complete Interactive Menu & Delivery Catalog (38 items, ALL with photos!) */}
        <section id="menu" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1812] headline-balance">
                {getBilingualText(UI_COPY.menu.heading, lang)}
              </h2>
              <p className="mt-2.5 text-[15px] text-[#5C5447] max-w-2xl">
                {getBilingualText(UI_COPY.menu.subtitle, lang)}
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-[#8C6A1D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={getBilingualText(UI_COPY.menu.searchPlaceholder, lang)}
                className="w-full h-11 pl-10 pr-4 text-sm rounded-lg border border-[#E6DAC0] bg-[#FAF8F4] focus:bg-white text-[#1C1812] placeholder:text-[#8E8473] focus:outline-none focus:border-[#8C6A1D] focus:ring-2 focus:ring-[#C8A24A]/20"
              />
            </div>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-[#F3EFE7]"
            role="tablist"
            aria-label="Menu categories"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              const count =
                cat.id === 'all'
                  ? MENU_ITEMS.length
                  : MENU_ITEMS.filter((i) => i.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-[#1C1812] border-[#1C1812] text-white'
                      : 'bg-[#FAF8F4] border-[#E6DAC0] text-[#5C5447] hover:border-[#C8A24A] hover:text-[#1C1812]'
                  }`}
                >
                  {getBilingualText(cat.label, lang)}{' '}
                  <span className={`tabular-nums text-xs ${active ? 'text-[#E5C45B]' : 'text-[#8C6A1D]'}`}>
                    ({formatNumber(count, lang)})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Uniform 3-Column Product Grid with Photos on Every Card */}
          {filteredMenu.length === 0 ? (
            <div className="py-16 text-center border border-[#E6DAC0] rounded-xl bg-[#FAF8F4]">
              <h3 className="text-lg font-semibold text-[#1C1812]">
                {getBilingualText(UI_COPY.menu.emptyTitle, lang)}
              </h3>
              <p className="mt-2 text-sm text-[#5C5447]">
                {getBilingualText(UI_COPY.menu.emptyBody, lang)}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setSearchQuery('');
                }}
                className="mt-5 px-5 py-2 rounded-lg border border-[#8C6A1D] text-[#8C6A1D] hover:bg-white text-sm font-semibold cursor-pointer"
              >
                {getBilingualText(UI_COPY.menu.resetFilter, lang)}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredMenu.map((dish) => {
                const countInCart = getDishCountInCart(dish.id);
                return (
                  <article
                    key={dish.id}
                    className="group flex flex-col bg-white border border-[#E6DAC0] rounded-xl overflow-hidden hover:-translate-y-0.5 hover:shadow-lg transition-[transform,box-shadow] duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedDish(dish)}
                      className="block w-full aspect-[4/3] bg-[#FAF8F4] overflow-hidden text-left cursor-pointer border-b border-[#F3EFE7]"
                    >
                      <DishImage
                        src={dish.image}
                        category={dish.category}
                        alt={getBilingualText(dish.name, lang)}
                        fallbackTitle={getBilingualText(dish.name, lang)}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </button>

                    <div className="p-5 flex-1 flex flex-col">
                      <p className="text-xs text-[#8C6A1D] font-medium">
                        {getBilingualText(dish.shortTag, lang)}
                        <span aria-hidden="true" className="mx-1.5 text-[#C8A24A]">·</span>
                        <span className="tabular-nums text-[#786F60]">
                          {dish.prepMinutes} {getBilingualText(UI_COPY.menu.minutes, lang)}
                        </span>
                        {dish.category !== 'desserts' && dish.category !== 'drinks' && (
                          <>
                            <span aria-hidden="true" className="mx-1.5 text-[#C8A24A]">·</span>
                            <span className="text-[#786F60]">
                              {getBilingualText(SPICE_LABELS[dish.defaultSpice], lang)}
                            </span>
                          </>
                        )}
                      </p>

                      <button
                        type="button"
                        onClick={() => setSelectedDish(dish)}
                        className="mt-2 text-left cursor-pointer"
                      >
                        <h3 className="text-lg font-semibold text-[#1C1812] group-hover:text-[#8C6A1D] leading-snug">
                          {getBilingualText(dish.name, lang)}
                        </h3>
                      </button>

                      <p className="mt-2 text-sm text-[#5C5447] leading-relaxed line-clamp-2 flex-1">
                        {getBilingualText(dish.description, lang)}
                      </p>

                      <div className="mt-5 pt-4 border-t border-[#F3EFE7] flex items-center justify-between gap-3">
                        <span className="text-base font-bold text-[#1C1812] tabular-nums whitespace-nowrap">
                          {formatPrice(dish.basePrice, lang)}
                        </span>

                        {countInCart > 0 ? (
                          <div className="inline-flex items-center border border-[#8C6A1D] rounded-lg bg-[#FAF6EC]">
                            <button
                              type="button"
                              onClick={() => adjustDishQuickQty(dish, -1)}
                              aria-label="Decrease quantity"
                              className="w-9 h-9 flex items-center justify-center text-[#8C6A1D] hover:bg-[#F3E9CE] rounded-l-lg cursor-pointer"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-7 text-center text-sm font-semibold tabular-nums text-[#1C1812]">
                              {formatNumber(countInCart, lang)}
                            </span>
                            <button
                              type="button"
                              onClick={() => adjustDishQuickQty(dish, 1)}
                              aria-label="Increase quantity"
                              className="w-9 h-9 flex items-center justify-center text-[#8C6A1D] hover:bg-[#F3E9CE] rounded-r-lg cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => quickAddDish(dish)}
                            className="h-9 px-4 rounded-lg bg-[#8C6A1D] hover:bg-[#735614] text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
                          >
                            {getBilingualText(UI_COPY.menu.addBtn, lang)}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Section 3: Founder & Owner Portrait, Story & Guest Reflections */}
        <section id="story" className="bg-[#FAF8F4] border-y border-[#E6DAC0]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Framed Editorial Owner Portrait */}
              <div className="lg:col-span-5">
                <figure className="max-w-sm mx-auto lg:max-w-none bg-white border border-[#E6DAC0] rounded-xl p-3 shadow-sm">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#FAF8F4] border border-[#F3EFE7]">
                    <img
                      src={LOGO_IMAGE}
                      alt={`${getBilingualText(UI_COPY.story.chefName, lang)} — ${getBilingualText(UI_COPY.story.ownerBadge, lang)}`}
                      className="w-full h-full object-cover object-[40%_36%]"
                    />
                  </div>
                  <figcaption className="pt-4 pb-1 px-2 text-center border-t border-[#F3EFE7] mt-3">
                    <p className="text-[11px] font-semibold tracking-wide text-[#8C6A1D]">
                      {getBilingualText(UI_COPY.story.ownerBadge, lang)}
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold text-[#1C1812] leading-tight">
                      {getBilingualText(UI_COPY.story.chefName, lang)}
                    </p>
                    <p className="mt-0.5 text-xs text-[#786F60]">
                      {BRAND_NAME}
                      <span aria-hidden="true" className="mx-1.5 text-[#C8A24A]">·</span>
                      {getBilingualText(UI_COPY.story.ownerLocation, lang)}
                    </p>
                  </figcaption>
                </figure>
              </div>

              {/* Owner Story & Quote */}
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs sm:text-sm font-medium text-[#8C6A1D]">
                  {getBilingualText(UI_COPY.story.eyebrow, lang)}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1812] leading-tight headline-balance">
                  {getBilingualText(UI_COPY.story.heading, lang)}
                </h2>
                <p className="text-[15px] sm:text-base text-[#5C5447] leading-relaxed max-w-2xl">
                  {getBilingualText(UI_COPY.story.body, lang)}
                </p>

                <blockquote className="pt-6 mt-6 border-t border-[#E6DAC0]">
                  <p className="font-display text-xl sm:text-2xl italic text-[#1C1812] leading-snug">
                    {getBilingualText(UI_COPY.story.chefQuote, lang)}
                  </p>
                  <footer className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                    <div>
                      <span className="font-semibold text-[#1C1812]">
                        {getBilingualText(UI_COPY.story.chefName, lang)}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-[#C8A24A]">·</span>
                      <span className="text-[#786F60]">
                        {getBilingualText(UI_COPY.story.chefRole, lang)}
                      </span>
                    </div>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6A1D] hover:text-[#735614] underline-offset-4 hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span className="tabular-nums">{WHATSAPP_DISPLAY}</span>
                    </a>
                  </footer>
                </blockquote>
              </div>
            </div>

            {/* Guest Testimonials */}
            <div className="mt-14 pt-10 border-t border-[#E6DAC0]">
              <h3 className="text-sm font-semibold text-[#8C6A1D] mb-5">
                {getBilingualText(UI_COPY.story.reviewsHeading, lang)}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {TESTIMONIALS.map((review) => (
                  <div
                    key={review.id}
                    className="bg-white border border-[#E6DAC0] rounded-xl p-6"
                  >
                    <p className="text-sm sm:text-[15px] text-[#1C1812] leading-relaxed">
                      “{getBilingualText(review.quote, lang)}”
                    </p>
                    <p className="mt-4 text-xs text-[#786F60]">
                      <span className="font-semibold text-[#1C1812]">
                        {getBilingualText(review.name, lang)}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-[#C8A24A]">·</span>
                      {getBilingualText(review.area, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Section 4: Gold & White Editorial Footer */}
      <footer className="bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <BrandCrest size="md" />
              <p className="font-display text-xl xl:text-2xl font-semibold tracking-tight text-[#1C1812] whitespace-nowrap">
                Test <span className="text-[#8C6A1D] italic">&amp;</span> Treat by Rinoy
              </p>
            </div>
            <p className="mt-3 text-sm text-[#5C5447] leading-relaxed">
              {getBilingualText(UI_COPY.footer.tagline, lang)}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold text-[#8C6A1D] mb-3">
              {getBilingualText(UI_COPY.footer.addressLabel, lang)}
            </p>
            <p className="text-sm text-[#1C1812] leading-relaxed">
              {getBilingualText(UI_COPY.footer.addressValue, lang)}
            </p>
            <p className="mt-3 text-xs font-semibold text-[#8C6A1D] mb-1">
              {getBilingualText(UI_COPY.footer.hoursLabel, lang)}
            </p>
            <p className="text-sm text-[#5C5447] tabular-nums">
              {getBilingualText(UI_COPY.footer.hoursValue, lang)}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold text-[#8C6A1D] mb-3">
              {getBilingualText(UI_COPY.footer.contactLabel, lang)}
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#1C1812] hover:text-[#8C6A1D] font-semibold tabular-nums underline-offset-4 hover:underline"
              >
                <MessageCircle className="w-4 h-4 text-[#8C6A1D] shrink-0" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#5C5447] hover:text-[#8C6A1D] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#8C6A1D] shrink-0" />
                <span>
                  {WHATSAPP_DISPLAY} ({lang === 'bn' ? 'হোয়াটসঅ্যাপে কল/চ্যাট' : 'Tap for WhatsApp'})
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold text-[#8C6A1D] mb-3">
              {getBilingualText(UI_COPY.footer.linksLabel, lang)}
            </p>
            <div className="flex flex-col items-start gap-2.5 text-sm text-[#5C5447]">
              <a href="#menu" className="hover:text-[#8C6A1D]">
                {getBilingualText(UI_COPY.nav.menu, lang)}
              </a>
              <a href="#story" className="hover:text-[#8C6A1D]">
                {getBilingualText(UI_COPY.nav.story, lang)}
              </a>
              <button
                type="button"
                onClick={() => {
                  setJustConfirmed(false);
                  setTrackerOpen(true);
                }}
                className="hover:text-[#8C6A1D] cursor-pointer"
              >
                {getBilingualText(UI_COPY.nav.track, lang)}
              </button>
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
                className="text-[#8C6A1D] font-medium hover:underline cursor-pointer"
              >
                {getBilingualText(UI_COPY.nav.switchLang, lang)}
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E6DAC0] py-5 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#786F60]">
            <p>{getBilingualText(UI_COPY.footer.copyright, lang)}</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#top"
                className="font-medium text-[#8C6A1D] hover:underline underline-offset-4"
              >
                {WEBSITE_DOMAIN}
              </a>
              <span aria-hidden="true" className="text-[#C8A24A]">·</span>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="tabular-nums hover:text-[#8C6A1D]"
              >
                WhatsApp: {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating One-Click WhatsApp Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp ${WHATSAPP_DISPLAY}`}
        className="fixed bottom-5 right-5 z-40 h-12 px-4 rounded-full bg-[#8C6A1D] hover:bg-[#735614] text-white shadow-xl border border-[#E5C45B]/50 flex items-center gap-2 text-sm font-semibold whitespace-nowrap"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-lg bg-[#1C1812] text-white text-sm font-medium shadow-xl border border-[#C8A24A]/60 whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}

      {/* Modals & Drawers */}
      <DishModal
        dish={selectedDish}
        lang={lang}
        onClose={() => setSelectedDish(null)}
        onAdd={addToCart}
      />

      <CartDrawer
        open={cartOpen}
        lang={lang}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
      />

      <OrderTrackerModal
        open={trackerOpen}
        lang={lang}
        orders={orders}
        activeOrderId={activeOrderId}
        justConfirmed={justConfirmed}
        onSelectOrder={(id) => {
          setActiveOrderId(id);
          setJustConfirmed(false);
        }}
        onAdvanceStatus={handleAdvanceStatus}
        onClose={() => setTrackerOpen(false)}
        onOrderAgain={scrollToMenu}
      />
    </div>
  );
}
