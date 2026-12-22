export type Language = 'bn' | 'en';

export type CategoryId =
  | 'all'
  | 'biryani'
  | 'burger'
  | 'pizza'
  | 'fastfood'
  | 'fuchka'
  | 'drinks'
  | 'desserts'
  | 'curry';

export type SpiceLevel = 'mild' | 'medium' | 'spicy';

export type PaymentMethod = 'cod' | 'bkash' | 'nagad' | 'card';

export type OrderStatus = 'received' | 'preparing' | 'delivering' | 'delivered';

export interface BilingualText {
  bn: string;
  en: string;
}

export interface PortionOption {
  id: string;
  label: BilingualText;
  serves: BilingualText;
  priceDelta: number;
}

export interface AddonOption {
  id: string;
  label: BilingualText;
  price: number;
}

export interface MenuItem {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  name: BilingualText;
  shortTag: BilingualText;
  description: BilingualText;
  ingredients: BilingualText;
  basePrice: number;
  prepMinutes: number;
  defaultSpice: SpiceLevel;
  image?: string;
  featured?: boolean;
  portions: PortionOption[];
  addons: AddonOption[];
}

export interface CartItem {
  cartKey: string;
  dishId: string;
  portionId: string;
  spice: SpiceLevel;
  addonIds: string[];
  note: string;
  quantity: number;
}

export interface DeliveryArea {
  id: string;
  name: BilingualText;
  etaMinutes: string;
  fee: number;
}

export interface OrderItemSnapshot {
  dishId: string;
  name: BilingualText;
  portionLabel: BilingualText;
  addonLabels: BilingualText[];
  spice: SpiceLevel;
  note: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  areaId: string;
  areaName: BilingualText;
  address: string;
  deliveryNote: string;
  paymentMethod: PaymentMethod;
  items: OrderItemSnapshot[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  promoCode: string | null;
  total: number;
  status: OrderStatus;
  etaMinutes: string;
}
