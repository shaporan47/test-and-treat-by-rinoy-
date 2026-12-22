import {
  AddonOption,
  BilingualText,
  CategoryId,
  DeliveryArea,
  MenuItem,
  OrderStatus,
  PaymentMethod,
  PortionOption,
  SpiceLevel,
} from '../types';

export const BRAND_NAME = 'Test & Treat by Rinoy';
export const WEBSITE_DOMAIN = 'www.treatbyrinoy.com';
export const LOGO_IMAGE = '/assets/aistudio/IMG_2949_8e45809f.jpeg';
export const WHATSAPP_DISPLAY = '+880 18 8637 4526';
export const WHATSAPP_NUMBER = '8801886374526';
export const FREE_DELIVERY_THRESHOLD = 1000;
export const PROMO_CODE_KEY = 'RINOY10';
export const PROMO_DISCOUNT_RATE = 0.1;

export const HERO_IMAGE = '/src/assets/images/hero_kacchi_biryani_1797974338207.jpg';
const IMG_TEHARI = '/src/assets/images/dish_beef_tehari_1797974339881.jpg';
const IMG_REZALA = '/src/assets/images/dish_chicken_rezala_1797974339486.jpg';
const IMG_KEBAB = '/src/assets/images/dish_kebab_platter_1797974338832.jpg';
const IMG_PRAWN = '/src/assets/images/dish_prawn_malai_1797974340091.jpg';
const IMG_FIRNI = '/src/assets/images/dish_shahi_firni_1797974338768.jpg';
const IMG_BURGER = '/src/assets/images/dish_burger_gourmet_1797975369079.jpg';
const IMG_PIZZA = '/src/assets/images/dish_pizza_cheese_1797975369240.jpg';
const IMG_MOMO = '/src/assets/images/dish_chicken_momo_1797975369943.jpg';
const IMG_FASTFOOD = '/src/assets/images/dish_fastfood_platter_1797975370759.jpg';
const IMG_FUCHKA = '/src/assets/images/dish_fuchka_chaat_1797975370338.jpg';
const IMG_DRINKS = '/src/assets/images/dish_mango_lassi_juice_1797975370555.jpg';
const IMG_CHOCO_CAKE = '/src/assets/images/dish_chocolate_cake_1797976750895.jpg';
const IMG_REDVELVET = '/src/assets/images/dish_redvelvet_cake_1797976751453.jpg';
const IMG_BUTTERSCOTCH = '/src/assets/images/dish_vanilla_butterscotch_cake_1797976751666.jpg';
const IMG_CARAMEL_PUDDING = '/src/assets/images/dish_caramel_pudding_1797976752767.jpg';
const IMG_BLACKFOREST = '/src/assets/images/dish_blackforest_cake_1797976764436.jpg';
const IMG_CHOCO_PUDDING = '/src/assets/images/dish_chocolate_pudding_1797976765296.jpg';

const BIRYANI_ADDONS: AddonOption[] = [
  { id: 'borhani', label: { bn: 'শাহী বোরহানি (২৫০ মি.লি.)', en: 'Shahi Borhani (250ml)' }, price: 80 },
  { id: 'egg', label: { bn: 'অতিরিক্ত সিদ্ধ ডিম', en: 'Extra Boiled Egg' }, price: 30 },
  { id: 'raita', label: { bn: 'পুদিনা রায়তা', en: 'Mint Cucumber Raita' }, price: 50 },
  { id: 'salad', label: { bn: 'রয়্যাল সালাদ ও আচার', en: 'Royal Salad & Pickle' }, price: 40 },
];

const FASTFOOD_ADDONS: AddonOption[] = [
  { id: 'cheese', label: { bn: 'অতিরিক্ত মেল্টেড চিজ', en: 'Extra Melted Cheese' }, price: 40 },
  { id: 'fries', label: { bn: 'মিনি ফ্রেঞ্চ ফ্রাই', en: 'Side French Fries' }, price: 80 },
  { id: 'mayo', label: { bn: 'গার্লিক মেয়োনেজ ডিপ', en: 'Garlic Mayo Dip' }, price: 30 },
  { id: 'naga-sauce', label: { bn: 'নাগা স্পাইসি সস', en: 'Naga Spicy Sauce' }, price: 25 },
];

const DRINK_ADDONS: AddonOption[] = [
  { id: 'ice-cream', label: { bn: 'ভ্যানিলা আইসক্রিম স্কুপ', en: 'Vanilla Ice Cream Scoop' }, price: 50 },
  { id: 'nuts', label: { bn: 'অতিরিক্ত বাদাম ও পেস্তা', en: 'Extra Nuts & Pistachio' }, price: 40 },
];

const FUCHKA_ADDONS: AddonOption[] = [
  { id: 'extra-tok', label: { bn: 'অতিরিক্ত তেঁতুলের টক', en: 'Extra Tamarind Tok' }, price: 20 },
  { id: 'extra-doi', label: { bn: 'মিষ্টি টক দই', en: 'Extra Sweet Yogurt' }, price: 35 },
  { id: 'extra-egg-grated', label: { bn: 'অতিরিক্ত ডিম ঝুরি', en: 'Extra Grated Egg' }, price: 25 },
];

const RICE_PORTIONS: (duoDelta: number, famDelta: number) => PortionOption[] = (duoDelta, famDelta) => [
  { id: 'solo', label: { bn: '১ জন', en: 'Regular' }, serves: { bn: '১:১ প্লেট', en: 'Serves 1' }, priceDelta: 0 },
  { id: 'duo', label: { bn: '২ জন', en: 'Duo Box' }, serves: { bn: '১:২ বক্স', en: 'Serves 2' }, priceDelta: duoDelta },
  { id: 'family', label: { bn: 'ফ্যামিলি', en: 'Family Pack' }, serves: { bn: '১:৪ হাঁড়ি', en: 'Serves 4' }, priceDelta: famDelta },
];

const PIZZA_PORTIONS: (p10: number, p12: number) => PortionOption[] = (p10, p12) => [
  { id: '8inch', label: { bn: '৮ ইঞ্চি', en: '8 Inch' }, serves: { bn: '৪ স্লাইস', en: '4 slices' }, priceDelta: 0 },
  { id: '10inch', label: { bn: '১০ ইঞ্চি', en: '10 Inch' }, serves: { bn: '৬ স্লাইস', en: '6 slices' }, priceDelta: p10 },
  { id: '12inch', label: { bn: '১২ ইঞ্চি', en: '12 Inch' }, serves: { bn: '৮ স্লাইস', en: '8 slices' }, priceDelta: p12 },
];

const SINGLE_PORTION: PortionOption[] = [
  { id: 'regular', label: { bn: 'রেগুলার', en: 'Regular' }, serves: { bn: '১ প্লেট / গ্লাস', en: '1 serving' }, priceDelta: 0 },
  { id: 'large', label: { bn: 'লার্জ', en: 'Large' }, serves: { bn: 'বড় সাইজ', en: 'Large size' }, priceDelta: 50 },
];

const BURGER_PORTIONS: PortionOption[] = [
  { id: 'single', label: { bn: 'সিঙ্গেল', en: 'Single' }, serves: { bn: '১ পিস বার্গার', en: 'Single patty' }, priceDelta: 0 },
  { id: 'combo', label: { bn: 'কম্বো মিল', en: 'Combo Meal' }, serves: { bn: 'ফ্রাই ও ড্রিঙ্কসসহ', en: 'With fries & drink' }, priceDelta: 120 },
];

const MOMO_PORTIONS: PortionOption[] = [
  { id: '6pcs', label: { bn: '৬ পিস', en: '6 pcs' }, serves: { bn: '১ জনের জন্য', en: 'Solo plate' }, priceDelta: 0 },
  { id: '12pcs', label: { bn: '১২ পিস', en: '12 pcs' }, serves: { bn: 'শেয়ারিং বক্স', en: 'Sharing box' }, priceDelta: 160 },
];

const DESSERT_ADDONS: AddonOption[] = [
  { id: 'choco-drizzle', label: { bn: 'অতিরিক্ত চকোলেট গানাশ', en: 'Extra Chocolate Ganache' }, price: 40 },
  { id: 'caramel-sauce', label: { bn: 'অতিরিক্ত ক্যারামেল সস', en: 'Extra Caramel Sauce' }, price: 35 },
  { id: 'birthday-topper', label: { bn: 'বার্থডে টপার ও মোমবাতি', en: 'Birthday Topper & Candles' }, price: 50 },
  { id: 'vanilla-scoop', label: { bn: 'ভ্যানিলা আইসক্রিম স্কুপ', en: 'Vanilla Ice Cream Scoop' }, price: 50 },
];

const CAKE_PORTIONS: (halfDelta: number, oneLbDelta: number) => PortionOption[] = (halfDelta, oneLbDelta) => [
  { id: 'slice', label: { bn: '১ স্লাইস', en: 'Pastry Slice' }, serves: { bn: '১ জনের পেস্ট্রি', en: 'Single slice' }, priceDelta: 0 },
  { id: 'half-lb', label: { bn: 'হাফ পাউন্ড', en: 'Half Pound' }, serves: { bn: '২–৩ জন', en: 'Serves 2–3' }, priceDelta: halfDelta },
  { id: 'one-lb', label: { bn: '১ পাউন্ড', en: '1 Pound Whole' }, serves: { bn: '৫–৬ জন', en: 'Serves 5–6' }, priceDelta: oneLbDelta },
];

const PUDDING_PORTIONS: (medDelta: number, famDelta: number) => PortionOption[] = (medDelta, famDelta) => [
  { id: 'cup', label: { bn: 'সিঙ্গেল কাপ', en: 'Single Cup' }, serves: { bn: '১ জনের জন্য', en: 'Serves 1' }, priceDelta: 0 },
  { id: 'medium-box', label: { bn: '৫০০ গ্রাম বক্স', en: '500g Box' }, serves: { bn: '৩–৪ জন', en: 'Serves 3–4' }, priceDelta: medDelta },
  { id: 'family-mould', label: { bn: '১ কেজি ফ্যামিলি', en: '1kg Family Mould' }, serves: { bn: '৬–৮ জন', en: 'Serves 6–8' }, priceDelta: famDelta },
];

export const MENU_ITEMS: MenuItem[] = [
  // ===== BIRYANI & RICE =====
  {
    id: 'kacchi-biryani',
    category: 'biryani',
    name: { bn: 'শাহী মাটন কাচ্চি বিরিয়ানি', en: 'Shahi Mutton Kacchi Biryani' },
    shortTag: { bn: 'সিগনেচার বিরিয়ানি', en: 'Signature' },
    description: {
      bn: 'জাফরান সুবাসিত বাসমতি চাল, নরম খাসির মাংস ও আলু দিয়ে ধীমে আঁচে রান্না করা ঐতিহ্যবাহী কাচ্চি।',
      en: 'Fragrant saffron basmati rice slow-cooked on dum with tender marinated mutton and spiced potatoes.',
    },
    ingredients: {
      bn: 'খাসির মাংস, বাসমতি চাল, জাফরান, ঘি, আলুবোখারা, বেরেস্তা, পুদিনা',
      en: 'Prime mutton, aged basmati, saffron, clarified ghee, dried plum, crispy shallots, mint',
    },
    basePrice: 420,
    prepMinutes: 30,
    defaultSpice: 'medium',
    image: HERO_IMAGE,
    featured: true,
    portions: RICE_PORTIONS(380, 1180),
    addons: BIRYANI_ADDONS,
  },
  {
    id: 'beef-tehari',
    category: 'biryani',
    name: { bn: 'পুরান ঢাকার বিফ তেহারি', en: 'Old Dhaka Beef Tehari' },
    shortTag: { bn: 'জনপ্রিয় পছন্দ', en: 'Best Seller' },
    description: {
      bn: 'খাঁটি সরিষার তেলে রাঁধা ছোট টুকরো গরুর মাংস, কাঁচা মরিচের ঘ্রাণ আর সুগন্ধি চিনিগুঁড়া চাল।',
      en: 'Aromatic chinigura rice infused with pure mustard oil, tender diced beef, and whole green chilies.',
    },
    ingredients: {
      bn: 'গরুর মাংস, চিনিগুঁড়া চাল, সরিষার তেল, কাঁচা মরিচ, এলাচ, দারচিনি',
      en: 'Tender beef, chinigura rice, mustard oil, green chilies, cardamom, cinnamon',
    },
    basePrice: 320,
    prepMinutes: 25,
    defaultSpice: 'spicy',
    image: '/src/assets/images/dish_beef_tehari_1797974339881.jpg',
    featured: true,
    portions: RICE_PORTIONS(290, 880),
    addons: BIRYANI_ADDONS,
  },
  {
    id: 'chicken-dum-biryani',
    category: 'biryani',
    name: { bn: 'চিকেন দম বিরিয়ানি', en: 'Chicken Dum Biryani' },
    shortTag: { bn: 'বিরিয়ানি', en: 'Biryani' },
    description: {
      bn: 'নরম মুরগির রোস্ট পিস, আলু ও সুবাসিত বাসমতি চালের দারুণ দম বিরিয়ানি।',
      en: 'Classic slow-steamed basmati rice layered with marinated juicy chicken, crispy onions, and warm spices.',
    },
    ingredients: {
      bn: 'মুরগির মাংস, বাসমতি চাল, টকদই, ঘি, বেরেস্তা, গরম মশলা',
      en: 'Chicken, basmati rice, yogurt, ghee, fried onions, garam masala',
    },
    basePrice: 280,
    prepMinutes: 25,
    defaultSpice: 'medium',
    image: HERO_IMAGE,
    portions: RICE_PORTIONS(250, 760),
    addons: BIRYANI_ADDONS,
  },
  {
    id: 'hyderabadi-biryani',
    category: 'biryani',
    name: { bn: 'হায়দ্রাবাদি স্পাইসি বিরিয়ানি', en: 'Hyderabadi Spicy Biryani' },
    shortTag: { bn: 'স্পাইসি স্পেশাল', en: 'Spicy Special' },
    description: {
      bn: 'ঝাল-সুবাসিত মশলা, পুদিনা, ধনেপাতা ও মাখনের ছোঁয়ায় ভরপুর হায়দ্রাবাদি স্টাইল বিরিয়ানি।',
      en: 'Bold spiced rice steamed with mint, cilantro, roasted spices, and succulent marinated meat.',
    },
    ingredients: {
      bn: 'বাসমতি চাল, খাসি/মুরগি, হায়দ্রাবাদি মশলা, পুদিনা, কাঁচা মরিচ',
      en: 'Basmati rice, tender meat, Hyderabadi masala, mint, green chilies',
    },
    basePrice: 350,
    prepMinutes: 30,
    defaultSpice: 'spicy',
    image: IMG_TEHARI,
    portions: RICE_PORTIONS(320, 960),
    addons: BIRYANI_ADDONS,
  },
  {
    id: 'morog-polao',
    category: 'biryani',
    name: { bn: 'শাহী মোরগ পোলাও', en: 'Shahi Morog Polao' },
    shortTag: { bn: 'ট্রেডিশনাল', en: 'Traditional' },
    description: {
      bn: 'খাঁটি ঘি ও বাদাম বাটায় রান্না করা নরম রোস্ট চিকেনের সাথে ঝরঝরে চিনিগুঁড়া পোলাও।',
      en: 'Delicate ghee-cooked chinigura pilaf paired with creamy almond-braised chicken roast.',
    },
    ingredients: {
      bn: 'চিনিগুঁড়া চাল, মুরগির রোস্ট, বাদাম বাটা, ঘি, কিশমিশ, কেওড়া জল',
      en: 'Chinigura rice, chicken roast, almond paste, ghee, raisins, kewra water',
    },
    basePrice: 290,
    prepMinutes: 25,
    defaultSpice: 'mild',
    image: IMG_REZALA,
    portions: RICE_PORTIONS(260, 780),
    addons: BIRYANI_ADDONS,
  },
  {
    id: 'egg-biryani',
    category: 'biryani',
    name: { bn: 'ডিম ও আলু বিরিয়ানি', en: 'Egg & Potato Biryani' },
    shortTag: { bn: 'বাজেট প্রিয়', en: 'Value Pick' },
    description: {
      bn: 'মশলায় ভাজা দুটি সিদ্ধ ডিম, নরম আলু ও সুবাসিত বাসমতি চালের হালকা বিরিয়ানি।',
      en: 'Comforting fragrant basmati biryani served with two spiced golden eggs and soft potato.',
    },
    ingredients: {
      bn: 'ডিম, আলু, বাসমতি চাল, বেরেস্তা, ঘি, হালকা বিরিয়ানি মশলা',
      en: 'Eggs, potato, basmati rice, crispy shallots, ghee, mild biryani spice',
    },
    basePrice: 180,
    prepMinutes: 15,
    defaultSpice: 'mild',
    image: IMG_TEHARI,
    portions: RICE_PORTIONS(150, 440),
    addons: BIRYANI_ADDONS,
  },

  // ===== BURGERS =====
  {
    id: 'classic-chicken-burger',
    category: 'burger',
    name: { bn: 'ক্লাসিক চিকেন চিজ বার্গার', en: 'Classic Chicken Cheese Burger' },
    shortTag: { bn: 'বার্গার', en: 'Burger' },
    description: {
      bn: 'সফট বান, জুসি চিকেন প্যাটি, চেডার চিজ, লেটুস ও হাউস স্পেশাল মেয়োনেজ।',
      en: 'Toasted brioche bun, juicy seasoned chicken patty, cheddar slice, crisp lettuce, and signature mayo.',
    },
    ingredients: {
      bn: 'চিকেন প্যাটি, চেডার চিজ, লেটুস, টমেটো, স্পেশাল সস',
      en: 'Chicken patty, cheddar cheese, lettuce, tomato, house sauce',
    },
    basePrice: 210,
    prepMinutes: 15,
    defaultSpice: 'mild',
    image: IMG_BURGER,
    portions: BURGER_PORTIONS,
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'crispy-zinger-burger',
    category: 'burger',
    name: { bn: 'ক্রিস্পি জিঙ্গার বার্গার', en: 'Crispy Zinger Burger' },
    shortTag: { bn: 'বেস্ট সেলার', en: 'Best Seller' },
    description: {
      bn: 'মচমচে গোল্ডেন ফ্রাইড চিকেন থাই ফিলে, কোলস্লো ও স্পাইসি গার্লিক সস।',
      en: 'Golden crunch buttermilk fried chicken fillet topped with fresh slaw and smoky garlic mayo.',
    },
    ingredients: {
      bn: 'ক্রিস্পি চিকেন ফিলে, কোলস্লো, চিজ, স্পাইসি মেয়ো',
      en: 'Crispy chicken fillet, coleslaw, cheese, spicy mayo',
    },
    basePrice: 240,
    prepMinutes: 18,
    defaultSpice: 'medium',
    image: IMG_BURGER,
    portions: BURGER_PORTIONS,
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'double-beef-smash',
    category: 'burger',
    name: { bn: 'ডাবল বিফ স্ম্যাশ বার্গার', en: 'Double Beef Smash Burger' },
    shortTag: { bn: 'প্রিমিয়াম বার্গার', en: 'Premium' },
    description: {
      bn: 'দুটি স্ম্যাশড বিফ প্যাটি, ডাবল মেল্টেড চিজ, ক্যারামেলাইজড অনিয়ন ও BBQ ড্রিপ।',
      en: 'Two seared beef smash patties stacked with double melted cheddar, caramelized onions, and smoky BBQ.',
    },
    ingredients: {
      bn: 'ডাবল বিফ প্যাটি, ডাবল চিজ, পিকলস, অনিয়ন, BBQ সস',
      en: 'Double beef patties, double cheese, pickles, caramelized onion, BBQ sauce',
    },
    basePrice: 320,
    prepMinutes: 20,
    defaultSpice: 'medium',
    image: IMG_BURGER,
    portions: BURGER_PORTIONS,
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'naga-chicken-burger',
    category: 'burger',
    name: { bn: 'নাগা স্পাইসি চিকেন বার্গার', en: 'Naga Spicy Chicken Burger' },
    shortTag: { bn: 'নাগা স্পেশাল', en: 'Naga Hot' },
    description: {
      bn: 'খাঁটি নাগা মরিচের ঝাঁঝালো সসে মাখা ক্রিস্পি চিকেন, চিজ ও তাজা লেটুস।',
      en: 'Crispy fried chicken coated in fiery Bengali naga chili glaze with cooling mayo and cheese.',
    },
    ingredients: {
      bn: 'চিকেন ফিলে, নাগা চিলি সস, চিজ, লেটুস, বান',
      en: 'Chicken fillet, naga chili sauce, cheese, lettuce, bun',
    },
    basePrice: 230,
    prepMinutes: 18,
    defaultSpice: 'spicy',
    image: IMG_BURGER,
    portions: BURGER_PORTIONS,
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'bbq-grilled-burger',
    category: 'burger',
    name: { bn: 'BBQ গ্রিলড চিকেন বার্গার', en: 'BBQ Grilled Chicken Burger' },
    shortTag: { bn: 'স্মোকি গ্রিল', en: 'Smoky Grill' },
    description: {
      bn: 'স্মোকি BBQ সসে গ্রিল করা চিকেন ব্রেস্ট, চিজ ও ক্রিস্পি অনিয়ন রিং।',
      en: 'Flame-grilled chicken breast brushed in smoky BBQ glaze with cheddar and crispy onion rings.',
    },
    ingredients: {
      bn: 'গ্রিলড চিকেন, BBQ সস, অনিয়ন রিং, চিজ, মেয়ো',
      en: 'Grilled chicken, BBQ glaze, onion ring, cheese, mayo',
    },
    basePrice: 250,
    prepMinutes: 18,
    defaultSpice: 'medium',
    image: IMG_BURGER,
    portions: BURGER_PORTIONS,
    addons: FASTFOOD_ADDONS,
  },

  // ===== PIZZA =====
  {
    id: 'bbq-chicken-pizza',
    category: 'pizza',
    name: { bn: 'BBQ চিকেন চিজ পিজ্জা', en: 'BBQ Chicken Cheese Pizza' },
    shortTag: { bn: 'পিজ্জা স্পেশাল', en: 'Pizza' },
    description: {
      bn: 'স্মোকি BBQ চিকেন, অতিরিক্ত মোজারেলা চিজ, ক্যাপসিকাম ও লাল পেঁয়াজের দারুণ ক্রাস্ট।',
      en: 'Hand-stretched crust layered with tangy BBQ chicken, abundant mozzarella, peppers, and red onion.',
    },
    ingredients: {
      bn: 'BBQ চিকেন, মোজারেলা চিজ, ক্যাপসিকাম, পেঁয়াজ, ওরিগানো',
      en: 'BBQ chicken, mozzarella, bell peppers, red onion, oregano',
    },
    basePrice: 390,
    prepMinutes: 25,
    defaultSpice: 'medium',
    image: IMG_PIZZA,
    portions: PIZZA_PORTIONS(160, 290),
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'margherita-pizza',
    category: 'pizza',
    name: { bn: 'ক্লাসিক মার্গেরিটা পিজ্জা', en: 'Classic Margherita Pizza' },
    shortTag: { bn: 'চিজ লাভার', en: 'Cheese Lover' },
    description: {
      bn: 'তাজা টমেটো সস, ডাবল মোজারেলা চিজ, ওরিগানো ও বেসিলের সোনালী কম্বিনেশন।',
      en: 'Rich house tomato sauce topped generously with melted mozzarella, sweet basil, and oregano.',
    },
    ingredients: {
      bn: 'মোজারেলা চিজ, টমেটো সস, অলিভ অয়েল, বেসিল, ওরিগানো',
      en: 'Mozzarella cheese, tomato sauce, olive oil, basil, oregano',
    },
    basePrice: 320,
    prepMinutes: 20,
    defaultSpice: 'mild',
    image: IMG_PIZZA,
    portions: PIZZA_PORTIONS(140, 260),
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'four-seasons-pizza',
    category: 'pizza',
    name: { bn: 'ফোর সিজনস সুপ্রিম পিজ্জা', en: 'Four Seasons Supreme Pizza' },
    shortTag: { bn: 'ফ্যামিলি হিট', en: 'Supreme' },
    description: {
      bn: 'চিকেন, বিফ সসেজ, মাশরুম, ব্ল্যাক অলিভ ও ডাবল চিজে ভরপুর সিগনেচার পিজ্জা।',
      en: 'Loaded with spiced chicken, beef sausage, mushrooms, black olives, peppers, and extra mozzarella.',
    },
    ingredients: {
      bn: 'চিকেন, বিফ সসেজ, মাশরুম, ব্ল্যাক অলিভ, মোজারেলা চিজ',
      en: 'Chicken, beef sausage, mushrooms, black olives, mozzarella',
    },
    basePrice: 480,
    prepMinutes: 28,
    defaultSpice: 'medium',
    image: IMG_PIZZA,
    portions: PIZZA_PORTIONS(180, 340),
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'naga-beef-pizza',
    category: 'pizza',
    name: { bn: 'নাগা স্পাইসি বিফ পিজ্জা', en: 'Naga Spicy Beef Pizza' },
    shortTag: { bn: 'নাগা স্পাইসি', en: 'Naga Hot' },
    description: {
      bn: 'ঝাল-রসালো বিফ কিমা, নাগা সস, জালাপিনো ও গলিত মোজারেলা চিজ।',
      en: 'Fiery minced beef seasoned with naga chili, jalapenos, red onions, and golden cheese crust.',
    },
    ingredients: {
      bn: 'বিফ কিমা, নাগা সস, জালাপিনো, পেঁয়াজ, মোজারেলা চিজ',
      en: 'Spiced beef, naga glaze, jalapenos, onion, mozzarella',
    },
    basePrice: 450,
    prepMinutes: 25,
    defaultSpice: 'spicy',
    image: IMG_PIZZA,
    portions: PIZZA_PORTIONS(170, 320),
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'chicken-mushroom-pizza',
    category: 'pizza',
    name: { bn: 'চিকেন মাশরুম ক্রিমি পিজ্জা', en: 'Chicken Mushroom Creamy Pizza' },
    shortTag: { bn: 'ক্রিমি চিজ', en: 'Creamy' },
    description: {
      bn: 'ক্রিমি হোয়াইট সস, বাটার-টসড মাশরুম, গ্রিলড চিকেন ও মোজারেলা চিজ।',
      en: 'Velvety garlic white sauce topped with butter-seared mushrooms, tender chicken, and mozzarella.',
    },
    ingredients: {
      bn: 'গ্রিলড চিকেন, মাশরুম, হোয়াইট সস, মোজারেলা চিজ, পার্সলে',
      en: 'Grilled chicken, mushrooms, creamy white sauce, mozzarella, parsley',
    },
    basePrice: 420,
    prepMinutes: 25,
    defaultSpice: 'mild',
    image: IMG_PIZZA,
    portions: PIZZA_PORTIONS(160, 300),
    addons: FASTFOOD_ADDONS,
  },

  // ===== FAST FOOD & MOMO =====
  {
    id: 'steamed-momo',
    category: 'fastfood',
    name: { bn: 'স্টিমড চিকেন মোমো', en: 'Steamed Chicken Momo' },
    shortTag: { bn: 'মোমো', en: 'Momo' },
    description: {
      bn: 'ভাপে সিদ্ধ পাতলা র‍্যাপারে জুসি চিকেন পুর, সাথে স্পাইসি রেড টমেটো চাটনি ও সুপ।',
      en: 'Soft hand-folded dumplings filled with juicy herb-spiced chicken, served with fiery momo chutney.',
    },
    ingredients: {
      bn: 'চিকেন কিমা, আদা-রসুন, স্প্রিং অনিয়ন, টমেটো চাটনি',
      en: 'Minced chicken, ginger-garlic, spring onion, spicy tomato dip',
    },
    basePrice: 180,
    prepMinutes: 15,
    defaultSpice: 'medium',
    image: IMG_MOMO,
    portions: MOMO_PORTIONS,
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'fried-momo',
    category: 'fastfood',
    name: { bn: 'ফ্রাইড ক্রিস্পি মোমো', en: 'Fried Crispy Momo' },
    shortTag: { bn: 'ক্রিস্পি মোমো', en: 'Crispy Momo' },
    description: {
      bn: 'সোনালী মচমচে ভাজা চিকেন মোমো, গার্লিক মেয়ো ও স্পাইসি চিলি ডিপসহ।',
      en: 'Golden crisp fried chicken dumplings paired with creamy garlic mayo and tangy chili sauce.',
    },
    ingredients: {
      bn: 'চিকেন কিমা, ক্রিস্পি র‍্যাপার, মেয়োনেজ, চিলি সস',
      en: 'Chicken mince, crisp wrapper, garlic mayo, chili sauce',
    },
    basePrice: 200,
    prepMinutes: 16,
    defaultSpice: 'medium',
    image: IMG_MOMO,
    portions: MOMO_PORTIONS,
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'tandoori-momo',
    category: 'fastfood',
    name: { bn: 'তন্দুরি মশলা মোমো', en: 'Tandoori Masala Momo' },
    shortTag: { bn: 'শেফ স্পেশাল', en: 'Chef Pick' },
    description: {
      bn: 'তন্দুরি মশলা ও মাখনে মেরিনেট করে গ্রিল করা স্মোকি চিকেন মোমো।',
      en: 'Char-roasted dumplings tossed in smoky tandoori spice butter with mint chutney.',
    },
    ingredients: {
      bn: 'চিকেন মোমো, তন্দুরি মশলা, দই, মাখন, পুদিনা চাটনি',
      en: 'Chicken momo, tandoori masala, yogurt, butter, mint chutney',
    },
    basePrice: 240,
    prepMinutes: 20,
    defaultSpice: 'spicy',
    image: IMG_MOMO,
    portions: MOMO_PORTIONS,
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'fries-wedges',
    category: 'fastfood',
    name: { bn: 'ফ্রেঞ্চ ফ্রাই ও চিজ ওয়েজেস', en: 'French Fries & Cheese Wedges' },
    shortTag: { bn: 'ফাস্ট ফুড', en: 'Snacks' },
    description: {
      bn: 'মচমচে গোল্ডেন ফ্রেঞ্চ ফ্রাই ও স্পাইসি পটেটো ওয়েজেস, ওপর দিয়ে গলিত চিজ সস।',
      en: 'Crisp salted potato fries and spiced wedges drizzled with warm cheddar cheese sauce.',
    },
    ingredients: {
      bn: 'আলু, চেডার চিজ সস, চিলি ফ্লেক্স, অরিগানো',
      en: 'Potatoes, cheddar sauce, chili flakes, oregano',
    },
    basePrice: 150,
    prepMinutes: 12,
    defaultSpice: 'mild',
    image: IMG_FASTFOOD,
    portions: SINGLE_PORTION,
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'classic-french-fries',
    category: 'fastfood',
    name: { bn: 'ক্লাসিক ক্রিস্পি ফ্রেঞ্চ ফ্রাই', en: 'Classic Crispy French Fries' },
    shortTag: { bn: 'ফ্রেঞ্চ ফ্রাই', en: 'French Fries' },
    description: {
      bn: 'গরম ও মচমচে সোনালী ফ্রেঞ্চ ফ্রাই, হালকা লবণ ও টমেটো কেচাপসহ।',
      en: 'Golden crisp salted potato fries served hot with tangy tomato ketchup.',
    },
    ingredients: {
      bn: 'আলু, সি সল্ট, টমেটো কেচাপ, মেয়োনেজ',
      en: 'Potatoes, sea salt, tomato ketchup, garlic mayo',
    },
    basePrice: 100,
    prepMinutes: 10,
    defaultSpice: 'mild',
    image: IMG_FASTFOOD,
    portions: [
      { id: 'regular', label: { bn: 'রেগুলার', en: 'Regular' }, serves: { bn: '১ বক্স', en: '1 box' }, priceDelta: 0 },
      { id: 'large', label: { bn: 'লার্জ', en: 'Large' }, serves: { bn: 'বড় বক্স', en: 'Large box' }, priceDelta: 50 },
    ],
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'cheesy-loaded-fries',
    category: 'fastfood',
    name: { bn: 'চিজি লোডেড ফ্রেঞ্চ ফ্রাই', en: 'Cheesy Loaded French Fries' },
    shortTag: { bn: 'লোডেড ফ্রাই', en: 'Loaded Fries' },
    description: {
      bn: 'মচমচে ফ্রেঞ্চ ফ্রাইয়ের ওপর গলিত চেডার চিজ, চিকেন কিউব ও স্পেশাল মেয়ো সস।',
      en: 'Crispy fries topped generously with melted cheddar cheese, seasoned chicken bits, and house mayo.',
    },
    ingredients: {
      bn: 'ফ্রেঞ্চ ফ্রাই, চেডার চিজ, চিকেন, গার্লিক মেয়ো, অরিগানো',
      en: 'French fries, melted cheddar, chicken, garlic mayo, oregano',
    },
    basePrice: 180,
    prepMinutes: 12,
    defaultSpice: 'mild',
    image: IMG_FASTFOOD,
    portions: [
      { id: 'regular', label: { bn: 'রেগুলার', en: 'Regular' }, serves: { bn: '১ বক্স', en: '1 box' }, priceDelta: 0 },
      { id: 'large', label: { bn: 'লার্জ', en: 'Large' }, serves: { bn: 'শেয়ারিং বক্স', en: 'Sharing box' }, priceDelta: 70 },
    ],
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'peri-peri-fries',
    category: 'fastfood',
    name: { bn: 'পেরি পেরি স্পাইসি ফ্রেঞ্চ ফ্রাই', en: 'Peri Peri Spicy French Fries' },
    shortTag: { bn: 'স্পাইসি ফ্রাই', en: 'Spicy Fries' },
    description: {
      bn: 'পেরি পেরি ঝাল মশলায় মাখা মচমচে ফ্রেঞ্চ ফ্রাই ও ক্রিমি ডিপ।',
      en: 'Crunchy golden fries tossed in zesty peri peri spice dust with cooling mayo dip.',
    },
    ingredients: {
      bn: 'আলু, পেরি পেরি মশলা, লেবুর রস, মেয়োনেজ',
      en: 'Potatoes, peri peri seasoning, hint of lime, mayo dip',
    },
    basePrice: 130,
    prepMinutes: 10,
    defaultSpice: 'spicy',
    image: IMG_FASTFOOD,
    portions: [
      { id: 'regular', label: { bn: 'রেগুলার', en: 'Regular' }, serves: { bn: '১ বক্স', en: '1 box' }, priceDelta: 0 },
      { id: 'large', label: { bn: 'লার্জ', en: 'Large' }, serves: { bn: 'বড় বক্স', en: 'Large box' }, priceDelta: 50 },
    ],
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'nuggets-strips',
    category: 'fastfood',
    name: { bn: 'চিকেন নাগেটস ও স্ট্রিপস বক্স', en: 'Chicken Nuggets & Strips Box' },
    shortTag: { bn: 'কম্বো স্ন্যাকস', en: 'Snack Box' },
    description: {
      bn: '৬ পিস গোল্ডেন নাগেটস ও ৪ পিস ক্রিস্পি চিকেন স্ট্রিপস, দুটি সসসহ।',
      en: 'Assorted box of 6 tender nuggets and 4 crunchy chicken strips with BBQ and garlic mayo.',
    },
    ingredients: {
      bn: 'চিকেন ব্রেস্ট, ব্রেডক্রাম্ব, BBQ সস, মেয়োনেজ',
      en: 'Chicken breast, seasoned crumbs, BBQ dip, mayo',
    },
    basePrice: 220,
    prepMinutes: 15,
    defaultSpice: 'mild',
    image: IMG_FASTFOOD,
    portions: [
      { id: 'regular', label: { bn: 'রেগুলার বক্স', en: 'Regular Box' }, serves: { bn: '১০ পিস মিক্স', en: '10 pcs mix' }, priceDelta: 0 },
      { id: 'party', label: { bn: 'পার্টি বক্স', en: 'Party Box' }, serves: { bn: '২০ পিস মিক্স', en: '20 pcs mix' }, priceDelta: 200 },
    ],
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'shawarma-sub',
    category: 'fastfood',
    name: { bn: 'চিকেন শর্মা ও সাব স্যান্ডউইচ', en: 'Chicken Shawarma & Sub' },
    shortTag: { bn: 'র‍্যাপ ও সাব', en: 'Wrap & Sub' },
    description: {
      bn: 'মশলাদার গ্রিলড চিকেন, তাজা শসা-টমেটো ও ক্রিমি গার্লিক সসে মোড়ানো তৃপ্তিদায়ক শর্মা।',
      en: 'Toasted wrap or sub roll generously stuffed with spiced grilled chicken, veggies, and garlic tahini.',
    },
    ingredients: {
      bn: 'গ্রিলড চিকেন, পিটা/সাব বান, শসা, লেটুস, গার্লিক সস',
      en: 'Grilled chicken, pita/sub roll, cucumber, lettuce, garlic sauce',
    },
    basePrice: 190,
    prepMinutes: 15,
    defaultSpice: 'medium',
    image: IMG_FASTFOOD,
    portions: [
      { id: 'shawarma', label: { bn: 'চিকেন শর্মা', en: 'Shawarma Wrap' }, serves: { bn: '১ পিস র‍্যাপ', en: '1 wrap' }, priceDelta: 0 },
      { id: 'sub', label: { bn: 'সাব স্যান্ডউইচ', en: 'Sub Sandwich' }, serves: { bn: 'লং সাব বান', en: 'Long sub roll' }, priceDelta: 40 },
    ],
    addons: FASTFOOD_ADDONS,
  },
  {
    id: 'crispy-fried-chicken',
    category: 'fastfood',
    name: { bn: 'ক্রিস্পি ফ্রাইড চিকেন', en: 'Crispy Fried Chicken' },
    shortTag: { bn: 'ফ্রাইড চিকেন', en: 'Fried Chicken' },
    description: {
      bn: 'বাইরে সুপার ক্রিস্পি আর ভেতরে জুসি—স্পেশাল সিজনিংয়ে ভাজা গোল্ডেন ফ্রাইড চিকেন।',
      en: 'Signature spiced golden fried chicken with shatteringly crisp crust and juicy tender meat.',
    },
    ingredients: {
      bn: 'চিকেন পিস, স্পেশাল ক্রিস্পি কোট, ব্ল্যাক পেপার, টমেটো কেচাপ',
      en: 'Chicken pieces, seasoned crisp flour, black pepper, ketchup',
    },
    basePrice: 230,
    prepMinutes: 18,
    defaultSpice: 'medium',
    image: IMG_FASTFOOD,
    portions: [
      { id: '2pcs', label: { bn: '২ পিস', en: '2 pcs' }, serves: { bn: 'সোলো', en: 'Solo' }, priceDelta: 0 },
      { id: '4pcs', label: { bn: '৪ পিস', en: '4 pcs' }, serves: { bn: 'শেয়ারিং', en: 'Sharing' }, priceDelta: 210 },
      { id: '8pcs', label: { bn: '৮ পিস বাকেট', en: '8 pcs Bucket' }, serves: { bn: 'ফ্যামিলি', en: 'Family' }, priceDelta: 610 },
    ],
    addons: FASTFOOD_ADDONS,
  },

  // ===== FUCHKA & CHAAT =====
  {
    id: 'special-fuchka',
    category: 'fuchka',
    name: { bn: 'স্পেশাল ঢাকাইয়া ফুচকা', en: 'Special Dhakaiya Fuchka' },
    shortTag: { bn: 'ফুচকা', en: 'Fuchka' },
    description: {
      bn: 'মচমচে ৮ পিস ফুচকা, মশলাদার ডাবলি আলু, ডিম ঝুরি ও ঝাল-টক তেঁতুলের পানি।',
      en: 'Eight crisp hollow puris stuffed with spiced chickpeas, grated egg, onion, and tangy tamarind tok.',
    },
    ingredients: {
      bn: 'ফুচকা পুরি, ডাবলি, আলু, সিদ্ধ ডিম, ধনেপাতা, তেঁতুলের টক',
      en: 'Crispy puris, chickpeas, potato, boiled egg, cilantro, tamarind water',
    },
    basePrice: 120,
    prepMinutes: 10,
    defaultSpice: 'medium',
    image: IMG_FUCHKA,
    portions: [
      { id: '8pcs', label: { bn: '১ প্লেট (৮ পিস)', en: '1 Plate (8 pcs)' }, serves: { bn: 'টকসহ', en: 'With tok' }, priceDelta: 0 },
      { id: '16pcs', label: { bn: '২ প্লেট (১৬ পিস)', en: '2 Plates (16 pcs)' }, serves: { bn: 'শেয়ারিং', en: 'Sharing' }, priceDelta: 110 },
    ],
    addons: FUCHKA_ADDONS,
  },
  {
    id: 'doi-fuchka',
    category: 'fuchka',
    name: { bn: 'শাহী দই ফুচকা', en: 'Shahi Doi Fuchka' },
    shortTag: { bn: 'বেস্ট সেলার', en: 'Best Seller' },
    description: {
      bn: 'ঘন মিষ্টি দই, বিট লবণ, ভাজা জিরা গুঁড়ো, ঝুরি ভাজা ও তেঁতুলের চাটনিতে সাজানো দই ফুচকা।',
      en: 'Crisp fuchka drizzled with chilled sweet yogurt, roasted cumin, tamarind chutney, and fine sev.',
    },
    ingredients: {
      bn: 'ফুচকা, মিষ্টি দই, চটপটি মশলা, ঝুরি ভাজা, তেঁতুল চাটনি',
      en: 'Crisp puris, sweet yogurt, roasted cumin, sev, tamarind chutney',
    },
    basePrice: 150,
    prepMinutes: 10,
    defaultSpice: 'mild',
    image: IMG_FUCHKA,
    portions: [
      { id: '8pcs', label: { bn: '১ প্লেট (৮ পিস)', en: '1 Plate (8 pcs)' }, serves: { bn: 'দইসহ', en: 'With doi' }, priceDelta: 0 },
      { id: '16pcs', label: { bn: '২ প্লেট (১৬ পিস)', en: '2 Plates (16 pcs)' }, serves: { bn: 'শেয়ারিং', en: 'Sharing' }, priceDelta: 130 },
    ],
    addons: FUCHKA_ADDONS,
  },
  {
    id: 'naga-fuchka',
    category: 'fuchka',
    name: { bn: 'নাগা স্পাইসি ফুচকা', en: 'Naga Spicy Fuchka' },
    shortTag: { bn: 'ঝাল প্রিয়', en: 'Extra Hot' },
    description: {
      bn: 'ঝালপ্রেমীদের জন্য নাগা মরিচের ঝাঁঝালো পুর আর স্পেশাল চটপটে টকসহ ফুচকা।',
      en: 'Extra fiery fuchka tossed with aromatic Bangladeshi naga chili and zesty tamarind water.',
    },
    ingredients: {
      bn: 'ফুচকা, নাগা মরিচ, ডাবলি আলু, কাঁচা মরিচ, তেঁতুলের টক',
      en: 'Puris, naga chili, spiced chickpeas, green chili, tamarind tok',
    },
    basePrice: 140,
    prepMinutes: 10,
    defaultSpice: 'spicy',
    image: IMG_FUCHKA,
    portions: [
      { id: '8pcs', label: { bn: '১ প্লেট (৮ পিস)', en: '1 Plate (8 pcs)' }, serves: { bn: 'নাগা টকসহ', en: 'With naga tok' }, priceDelta: 0 },
      { id: '16pcs', label: { bn: '২ প্লেট (১৬ পিস)', en: '2 Plates (16 pcs)' }, serves: { bn: 'শেয়ারিং', en: 'Sharing' }, priceDelta: 120 },
    ],
    addons: FUCHKA_ADDONS,
  },
  {
    id: 'special-chotpoti',
    category: 'fuchka',
    name: { bn: 'স্পেশাল ডিম চটপটি', en: 'Special Egg Chotpoti' },
    shortTag: { bn: 'স্ট্রিট ফুড', en: 'Street Classic' },
    description: {
      bn: 'গরম ডাবলি-আলু, কুচানো পেঁয়াজ, কাঁচা মরিচ, ভাঙা ফুচকা, ডিম ঝুরি ও তেঁতুলের টক।',
      en: 'Warm spiced yellow pea medley crowned with crushed fuchka, grated egg, cilantro, and tamarind tok.',
    },
    ingredients: {
      bn: 'ডাবলি, আলু, সিদ্ধ ডিম, পেঁয়াজ, ধনেপাতা, চটপটি মশলা',
      en: 'Yellow peas, potato, egg, onion, cilantro, chaat masala',
    },
    basePrice: 120,
    prepMinutes: 10,
    defaultSpice: 'medium',
    image: IMG_FUCHKA,
    portions: SINGLE_PORTION,
    addons: FUCHKA_ADDONS,
  },
  {
    id: 'crispy-velpuri',
    category: 'fuchka',
    name: { bn: 'ক্রিস্পি ভেলপুরি', en: 'Crispy Velpuri' },
    shortTag: { bn: 'হালকা নাস্তা', en: 'Snack' },
    description: {
      bn: 'মচমচে পুরি, শসা-পেঁয়াজ কুচি, চানাচুর ও ঝাল-টক তেঁতুল সসে তৈরি টাটকা ভেলপুরি।',
      en: 'Crispy topped flat puris dressed with spiced mash, cucumber, onion, chanachur, and tamarind drizzle.',
    },
    ingredients: {
      bn: 'ভেলপুরি, শসা, পেঁয়াজ, ধনেপাতা, তেঁতুল সস',
      en: 'Flat puris, cucumber, onion, cilantro, tamarind glaze',
    },
    basePrice: 100,
    prepMinutes: 8,
    defaultSpice: 'medium',
    image: IMG_FUCHKA,
    portions: SINGLE_PORTION,
    addons: FUCHKA_ADDONS,
  },

  // ===== JUICE, LASSI & SHAKES =====
  {
    id: 'mango-lassi',
    category: 'drinks',
    name: { bn: 'শাহী ম্যাঙ্গো লাচ্চি', en: 'Shahi Mango Lassi' },
    shortTag: { bn: 'লাচ্চি', en: 'Lassi' },
    description: {
      bn: 'পাকা আমের পাল্প ও ঘন ঠান্ডা টকদই-দুধের ক্রিমি গোল্ডেন লাচ্চি।',
      en: 'Thick chilled yogurt blended smoothly with ripe sweet mango pulp and a hint of cardamom.',
    },
    ingredients: {
      bn: 'পাকা আম, খাঁটি দই, দুধ, চিনি, এলাচ গুঁড়ো',
      en: 'Ripe mango, fresh yogurt, milk, sugar, cardamom',
    },
    basePrice: 140,
    prepMinutes: 5,
    defaultSpice: 'mild',
    image: IMG_DRINKS,
    portions: SINGLE_PORTION,
    addons: DRINK_ADDONS,
  },
  {
    id: 'sweet-lassi',
    category: 'drinks',
    name: { bn: 'মিষ্টি ও টক দই লাচ্চি', en: 'Sweet & Tangy Yogurt Lassi' },
    shortTag: { bn: 'রিফ্রেশিং', en: 'Refreshing' },
    description: {
      bn: 'গরমে প্রশান্তি দেওয়ার মতো ঠান্ডা ফেনাযুক্ত খাঁটি দইয়ের লাচ্চি।',
      en: 'Classic frothy chilled yogurt lassi available in traditional sweet or savory mint finish.',
    },
    ingredients: {
      bn: 'খাঁটি দই, বরফ কুচি, বিট লবণ/চিনি, পুদিনা',
      en: 'Fresh yogurt, crushed ice, salt/sugar, mint',
    },
    basePrice: 110,
    prepMinutes: 5,
    defaultSpice: 'mild',
    image: IMG_FIRNI,
    portions: SINGLE_PORTION,
    addons: DRINK_ADDONS,
  },
  {
    id: 'pistachio-lassi',
    category: 'drinks',
    name: { bn: 'পেস্তা-বাদাম শাহী লাচ্চি', en: 'Pistachio Almond Shahi Lassi' },
    shortTag: { bn: 'রয়্যাল ড্রিঙ্ক', en: 'Royal Drink' },
    description: {
      bn: 'পেস্তা, কাঠবাদাম, জাফরান ও মালাই দিয়ে তৈরি রাজকীয় ঘন লাচ্চি।',
      en: 'Rich cream lassi infused with crushed pistachios, roasted almonds, saffron strands, and malai.',
    },
    ingredients: {
      bn: 'দই, পেস্তা, কাঠবাদাম, জাফরান, মালাই',
      en: 'Yogurt, pistachio, almond, saffron, cream',
    },
    basePrice: 160,
    prepMinutes: 6,
    defaultSpice: 'mild',
    image: IMG_DRINKS,
    portions: SINGLE_PORTION,
    addons: DRINK_ADDONS,
  },
  {
    id: 'mango-malta-juice',
    category: 'drinks',
    name: { bn: 'ফ্রেশ ম্যাঙ্গো ও মাল্টা জুস', en: 'Fresh Mango & Malta Juice' },
    shortTag: { bn: 'ফ্রেশ জুস', en: 'Fresh Juice' },
    description: {
      bn: 'কোনো কেমিক্যাল ছাড়াই তাজা ফল থেকে তৈরি স্বাস্থ্যকর ও ঠান্ডা জুস।',
      en: 'Pure freshly pressed chilled seasonal mango or juicy malta orange juice served cold.',
    },
    ingredients: {
      bn: 'তাজা আম / মাল্টা, হালকা মধু, বরফ',
      en: 'Fresh mango or malta citrus, touch of honey, ice',
    },
    basePrice: 130,
    prepMinutes: 5,
    defaultSpice: 'mild',
    image: IMG_DRINKS,
    portions: SINGLE_PORTION,
    addons: DRINK_ADDONS,
  },
  {
    id: 'lemon-mint-juice',
    category: 'drinks',
    name: { bn: 'লেমন মিন্ট ও ওয়াটারমেলন জুস', en: 'Lemon Mint & Watermelon Juice' },
    shortTag: { bn: 'কুলার', en: 'Cooler' },
    description: {
      bn: 'তাজা পুদিনা পাতা, লেবু ও তরমুজের রস—তাৎক্ষণিক সতেজতার জন্য দারুণ।',
      en: 'Crisp mint leaves crushed with zesty lime or sweet chilled watermelon juice.',
    },
    ingredients: {
      bn: 'লেবু/তরমুজ, তাজা পুদিনা, বিট লবণ, ঠান্ডা পানি',
      en: 'Lemon/watermelon, fresh mint, black salt, chilled water',
    },
    basePrice: 100,
    prepMinutes: 5,
    defaultSpice: 'mild',
    image: IMG_DRINKS,
    portions: SINGLE_PORTION,
    addons: DRINK_ADDONS,
  },
  {
    id: 'cold-coffee-shake',
    category: 'drinks',
    name: { bn: 'কোল্ড কফি ও চকলেট মিল্কশেক', en: 'Cold Coffee & Chocolate Shake' },
    shortTag: { bn: 'মিল্কশেক', en: 'Shake' },
    description: {
      bn: 'ঘন দুধ, ভ্যানিলা আইসক্রিম, কফি ও চকলেট সিরাপে তৈরি ফেনাযুক্ত ঠান্ডা শেক।',
      en: 'Velvety blended iced coffee or rich chocolate milkshake swirled with creamy ice cream.',
    },
    ingredients: {
      bn: 'কফি/কোকো, ঘন দুধ, চকলেট সিরাপ, আইসক্রিম',
      en: 'Coffee/cocoa, chilled milk, chocolate syrup, ice cream',
    },
    basePrice: 160,
    prepMinutes: 7,
    defaultSpice: 'mild',
    image: IMG_DRINKS,
    portions: SINGLE_PORTION,
    addons: DRINK_ADDONS,
  },
  {
    id: 'cold-drinks-coke',
    category: 'drinks',
    name: { bn: 'কোল্ড ড্রিংকস (কোকা-কোলা / স্প্রাইট / ফান্টা)', en: 'Cold Drinks (Coke / Sprite / Fanta)' },
    shortTag: { bn: 'কোল্ড ড্রিংকস', en: 'Cold Drinks' },
    description: {
      bn: 'বরফ-ঠান্ডা কোকা-কোলা, স্প্রাইট অথবা ফান্টা—আপনার পছন্দের খাবারের সাথে সেরা জুটি।',
      en: 'Ice-cold Coca-Cola, Sprite, or Fanta served chilled alongside your favorite meal.',
    },
    ingredients: {
      bn: 'চিলড বোতলজাত কোমল পানীয় (পছন্দমতো ফ্লেভার নোটে লিখুন)',
      en: 'Chilled bottled soft drink (mention preferred flavor in notes)',
    },
    basePrice: 40,
    prepMinutes: 2,
    defaultSpice: 'mild',
    image: IMG_DRINKS,
    portions: [
      { id: '250ml', label: { bn: '২৫০ মি.লি.', en: '250ml' }, serves: { bn: '১ বোতল', en: '1 bottle' }, priceDelta: 0 },
      { id: '500ml', label: { bn: '৫০০ মি.লি.', en: '500ml' }, serves: { bn: '১ বোতল', en: '1 bottle' }, priceDelta: 25 },
      { id: '1ltr', label: { bn: '১ লিটার', en: '1 Litre' }, serves: { bn: 'ফ্যামিলি', en: 'Family' }, priceDelta: 70 },
    ],
    addons: [],
  },
  {
    id: 'cold-drinks-mojo',
    category: 'drinks',
    name: { bn: 'মোজো / ক্লেমন কোল্ড ড্রিংকস', en: 'Mojo / Clemon Soft Drink' },
    shortTag: { bn: 'কোল্ড ড্রিংকস', en: 'Cold Drinks' },
    description: {
      bn: 'ঠান্ডা ও রিফ্রেশিং মোজো বা ক্লেমন—বিরিয়ানি ও ফাস্ট ফুডের সাথে দারুণ।',
      en: 'Refreshing chilled Mojo or lemon-fizz Clemon soft drink.',
    },
    ingredients: {
      bn: 'চিলড বোতলজাত মোজো অথবা ক্লেমন',
      en: 'Chilled bottled Mojo or Clemon',
    },
    basePrice: 35,
    prepMinutes: 2,
    defaultSpice: 'mild',
    image: IMG_DRINKS,
    portions: [
      { id: '250ml', label: { bn: '২৫০ মি.লি.', en: '250ml' }, serves: { bn: '১ বোতল', en: '1 bottle' }, priceDelta: 0 },
      { id: '500ml', label: { bn: '৫০০ মি.লি.', en: '500ml' }, serves: { bn: '১ বোতল', en: '1 bottle' }, priceDelta: 25 },
      { id: '1ltr', label: { bn: '১ লিটার', en: '1 Litre' }, serves: { bn: 'ফ্যামিলি', en: 'Family' }, priceDelta: 65 },
    ],
    addons: [],
  },
  {
    id: 'speed-water-drinks',
    category: 'drinks',
    name: { bn: 'স্পিড / ফ্রুটিকা ও মিনারেল ওয়াটার', en: 'Speed / Frutika & Mineral Water' },
    shortTag: { bn: 'ঠান্ডা পানীয়', en: 'Beverage' },
    description: {
      bn: 'ঠান্ডা স্পিড এনার্জি ড্রিঙ্ক, ফ্রুটিকা ম্যাঙ্গো অথবা বিশুদ্ধ মিনারেল ওয়াটার।',
      en: 'Chilled Speed energy drink, Frutika mango drink, or pure bottled mineral water.',
    },
    ingredients: {
      bn: 'চিলড স্পিড, ফ্রুটিকা অথবা মিনারেল ওয়াটার',
      en: 'Chilled Speed, Frutika, or mineral water',
    },
    basePrice: 30,
    prepMinutes: 2,
    defaultSpice: 'mild',
    image: IMG_DRINKS,
    portions: [
      { id: 'water', label: { bn: 'মিনারেল ওয়াটার (৫০০ মি.লি.)', en: 'Water (500ml)' }, serves: { bn: '১ বোতল', en: '1 bottle' }, priceDelta: 0 },
      { id: 'frutika', label: { bn: 'ফ্রুটিকা (২৫০ মি.লি.)', en: 'Frutika (250ml)' }, serves: { bn: '১ বোতল', en: '1 bottle' }, priceDelta: 15 },
      { id: 'speed', label: { bn: 'স্পিড (২৫০ মি.লি.)', en: 'Speed (250ml)' }, serves: { bn: '১ ক্যান/বোতল', en: '1 bottle' }, priceDelta: 20 },
    ],
    addons: [],
  },

  // ===== CURRY, GRILL & ROYAL DESSERT =====
  {
    id: 'chicken-rezala',
    category: 'curry',
    name: { bn: 'শাহী চিকেন রেজালা', en: 'Shahi Chicken Rezala' },
    shortTag: { bn: 'শাহী কারি', en: 'Royal Curry' },
    description: {
      bn: 'বাদাম, টকদই, কেওড়া জল ও জাফরানের মোলায়েম গ্রেভিতে রান্না করা কোমল চিকেন রেজালা।',
      en: 'Succulent chicken simmered in a velvety ivory gravy of toasted almonds, yogurt, and saffron.',
    },
    ingredients: {
      bn: 'মুরগির মাংস, কাজু ও কাঠবাদাম বাটা, টকদই, জাফরান, কিশমিশ',
      en: 'Chicken, almond & cashew paste, yogurt, saffron, golden raisins',
    },
    basePrice: 340,
    prepMinutes: 25,
    defaultSpice: 'mild',
    image: '/src/assets/images/dish_chicken_rezala_1797974339486.jpg',
    featured: true,
    portions: RICE_PORTIONS(310, 890),
    addons: BIRYANI_ADDONS,
  },
  {
    id: 'kebab-platter',
    category: 'curry',
    name: { bn: 'রয়্যাল কাবাব ও নান প্ল্যাটার', en: 'Royal Kebab & Naan Platter' },
    shortTag: { bn: 'চারকোল গ্রিল', en: 'Charcoal Grill' },
    description: {
      bn: 'কয়লার আগুনে ঝলসানো রেশমি ও শিক কাবাব, গরম বাটার নান ও পুদিনা চাটনি।',
      en: 'Smoky charcoal-grilled Reshmi and Seekh kebabs served with warm butter naan and mint chutney.',
    },
    ingredients: {
      bn: 'চিকেন ও বিফ কিমা, ক্রিম, বাটার নান, পুদিনা চাটনি',
      en: 'Chicken & beef mince, cream, butter naan, mint chutney',
    },
    basePrice: 420,
    prepMinutes: 25,
    defaultSpice: 'medium',
    image: '/src/assets/images/dish_kebab_platter_1797974338832.jpg',
    featured: true,
    portions: RICE_PORTIONS(390, 1120),
    addons: BIRYANI_ADDONS,
  },
  {
    id: 'prawn-malai',
    category: 'curry',
    name: { bn: 'গলদা চিংড়ি মালাইকারি', en: 'Golda Prawn Malai Curry' },
    shortTag: { bn: 'প্রিমিয়াম সীফুড', en: 'Seafood Classic' },
    description: {
      bn: 'সতেজ বড় গলদা চিংড়ি ও ঘন নারকেল দুধের সোনালী গ্রেভি, হালকা মশলা আর খাঁটি ঘিয়ের ছোঁয়ায়।',
      en: 'Jumbo freshwater prawns gently braised in silky saffron coconut milk with cardamom and ghee.',
    },
    ingredients: {
      bn: 'গলদা চিংড়ি, নারকেল দুধ, জাফরান, ঘি, এলাচ',
      en: 'Jumbo prawns, fresh coconut milk, saffron, ghee, cardamom',
    },
    basePrice: 540,
    prepMinutes: 30,
    defaultSpice: 'mild',
    image: '/src/assets/images/dish_prawn_malai_1797974340091.jpg',
    featured: true,
    portions: [
      { id: 'solo', label: { bn: '১ জন', en: 'Solo' }, serves: { bn: '২ পিস চিংড়ি', en: '2 prawns' }, priceDelta: 0 },
      { id: 'duo', label: { bn: '২ জন', en: 'Duo' }, serves: { bn: '৪ পিস চিংড়ি', en: '4 prawns' }, priceDelta: 480 },
    ],
    addons: BIRYANI_ADDONS,
  },
  {
    id: 'shahi-firni',
    category: 'curry',
    name: { bn: 'শাহী জাফরান ফিরনি ও বোরহানি', en: 'Shahi Saffron Firni & Borhani' },
    shortTag: { bn: 'মিষ্টি ও পানীয়', en: 'Dessert Pairing' },
    description: {
      bn: 'ঘন দুধ, পেস্তাবাদাম ও গোলাপ পাপড়িতে সাজানো ঠান্ডা জাফরান ফিরনির সাথে মশলাদার বোরহানির জুটি।',
      en: 'Chilled saffron rice pudding topped with pistachios and rose petals, paired with spiced Borhani.',
    },
    ingredients: {
      bn: 'দুধ, চিনিগুঁড়া চাল, জাফরান, পেস্তা, বোরহানি',
      en: 'Whole milk, rice, saffron, pistachio, spiced Borhani',
    },
    basePrice: 210,
    prepMinutes: 10,
    defaultSpice: 'mild',
    image: '/src/assets/images/dish_shahi_firni_1797974338768.jpg',
    portions: [
      { id: 'solo', label: { bn: '১ সেট', en: 'Single Set' }, serves: { bn: '১ ফিরনি + ১ বোরহানি', en: '1 Firni + 1 Borhani' }, priceDelta: 0 },
      { id: 'duo', label: { bn: '২ সেট', en: 'Duo Set' }, serves: { bn: '২ ফিরনি + ২ বোরহানি', en: '2 Firni + 2 Borhani' }, priceDelta: 190 },
    ],
    addons: DRINK_ADDONS,
  },

  // ===== CAKES & PUDDINGS =====
  {
    id: 'choco-fudge-cake',
    category: 'desserts',
    name: { bn: 'চকোলেট ফাজ ওভারলোড কেক', en: 'Chocolate Fudge Overload Cake' },
    shortTag: { bn: 'বেস্টসেলার কেক', en: 'Bestseller Cake' },
    description: {
      bn: 'মসৃণ ডার্ক চকোলেট স্পঞ্জ, ঘন গানাশ লেয়ার ও চকোলেট কার্লস দিয়ে সাজানো রাজকীয় ফাজ কেক।',
      en: 'Moist dark chocolate sponge layered with silky rich ganache glaze, curls, and subtle gold leaf accents.',
    },
    ingredients: {
      bn: 'ডার্ক কোকোয়া, বেলজিয়ান চকোলেট গানাশ, তাজা ক্রিম, মাখন, ময়দা',
      en: 'Dark cocoa, chocolate ganache, fresh cream, cultured butter, fine flour',
    },
    basePrice: 180,
    prepMinutes: 15,
    defaultSpice: 'mild',
    image: IMG_CHOCO_CAKE,
    featured: true,
    portions: CAKE_PORTIONS(370, 770),
    addons: DESSERT_ADDONS,
  },
  {
    id: 'black-forest-cake',
    category: 'desserts',
    name: { bn: 'ক্লাসিক ব্ল্যাক ফরেস্ট কেক', en: 'Classic Black Forest Cake' },
    shortTag: { bn: 'সবার প্রিয় কেক', en: 'Crowd Favorite' },
    description: {
      bn: 'নরম চকোলেট কেক, তুলতুলে হুইপড ক্রিম, চকোলেট শেভিংস ও রসালো চেরি দিয়ে তৈরি ক্লাসিক ব্ল্যাক ফরেস্ট।',
      en: 'Airy chocolate sponge stacked with whipped vanilla cream, shaved dark chocolate curls, and glossy cherries.',
    },
    ingredients: {
      bn: 'চকোলেট স্পঞ্জ, হুইপড ক্রিম, ডার্ক চেরি, চকোলেট ফ্লেক্স',
      en: 'Chocolate sponge, whipped cream, dark cherries, chocolate shavings',
    },
    basePrice: 160,
    prepMinutes: 15,
    defaultSpice: 'mild',
    image: IMG_BLACKFOREST,
    portions: CAKE_PORTIONS(340, 690),
    addons: DESSERT_ADDONS,
  },
  {
    id: 'red-velvet-cake',
    category: 'desserts',
    name: { bn: 'রেড ভেলভেট ক্রিম চিজ কেক', en: 'Red Velvet Cream Cheese Cake' },
    shortTag: { bn: 'প্রিমিয়াম কেক', en: 'Premium Cake' },
    description: {
      bn: 'ভেলভেটের মতো নরম লাল স্পঞ্জ ও খাঁটি ক্রিম চিজ ফ্রস্টিংয়ের অপূর্ব মেলবন্ধনে তৈরি উৎসবের কেক।',
      en: 'Velvety crimson sponge frosted generously with tangy-sweet cream cheese swirls and delicate gold pearls.',
    },
    ingredients: {
      bn: 'ক্রিম চিজ, কোকোয়া, বাটারমিল্ক, ভ্যানিলা, গোল্ড সুগার পার্লস',
      en: 'Cream cheese, cocoa, buttermilk, vanilla extract, gold sugar pearls',
    },
    basePrice: 210,
    prepMinutes: 15,
    defaultSpice: 'mild',
    image: IMG_REDVELVET,
    featured: true,
    portions: CAKE_PORTIONS(440, 890),
    addons: DESSERT_ADDONS,
  },
  {
    id: 'butterscotch-drip-cake',
    category: 'desserts',
    name: { bn: 'বাটারস্কচ ক্যারামেল ড্রিপ কেক', en: 'Butterscotch Caramel Drip Cake' },
    shortTag: { bn: 'ক্যারামেল স্পেশাল', en: 'Caramel Special' },
    description: {
      bn: 'সোনালী ক্যারামেল ড্রিপ, ক্রাঞ্চি প্র্যালাইন বাদাম ও ভ্যানিলা ক্রিম রোজেটে সাজানো সুস্বাদু বাটারস্কচ কেক।',
      en: 'Golden butterscotch caramel drip sponge topped with crunchy praline nuts, cream rosettes, and white chocolate curls.',
    },
    ingredients: {
      bn: 'ভ্যানিলা স্পঞ্জ, বাটারস্কচ ক্যারামেল, প্র্যালাইন বাদাম, হোয়াইট চকোলেট',
      en: 'Vanilla sponge, butterscotch caramel, caramelized praline, white chocolate',
    },
    basePrice: 170,
    prepMinutes: 15,
    defaultSpice: 'mild',
    image: IMG_BUTTERSCOTCH,
    portions: CAKE_PORTIONS(350, 730),
    addons: DESSERT_ADDONS,
  },
  {
    id: 'vanilla-cream-cake',
    category: 'desserts',
    name: { bn: 'ভ্যানিলা হোয়াইট ফরেস্ট কেক', en: 'Vanilla White Forest Cake' },
    shortTag: { bn: 'সেলিব্রেশন কেক', en: 'Celebration Cake' },
    description: {
      bn: 'হালকা সুগন্ধি ভ্যানিলা স্পঞ্জ, হোয়াইট চকোলেট শেভিংস ও সতেজ ক্রিম দিয়ে তৈরি জন্মদিন ও উপহারের কেক।',
      en: 'Fluffy vanilla bean sponge coated in light whipped cream and crisp white chocolate curls for any celebration.',
    },
    ingredients: {
      bn: 'ভ্যানিলা বিন, হোয়াইট চকোলেট, হুইপড ক্রিম, সুগার সিরাপ',
      en: 'Vanilla bean, white chocolate curls, fresh cream, light syrup',
    },
    basePrice: 150,
    prepMinutes: 15,
    defaultSpice: 'mild',
    image: IMG_BUTTERSCOTCH,
    portions: CAKE_PORTIONS(300, 650),
    addons: DESSERT_ADDONS,
  },
  {
    id: 'death-by-chocolate-cake',
    category: 'desserts',
    name: { bn: 'ডার্ক চকোলেট গানাশ ট্রাফল কেক', en: 'Dark Chocolate Ganache Truffle Cake' },
    shortTag: { bn: 'চকোলেট লাভার', en: 'Choco Lover' },
    description: {
      bn: 'তিন স্তরের ডার্ক চকোলেট ট্রাফল ও মিরর গ্লেজ ফিনিশিং—যারা গাঢ় চকোলেট ভালোবাসেন তাদের জন্য সেরা।',
      en: 'Three rich layers of dark chocolate truffle wrapped in glossy mirror glaze for true chocolate devotees.',
    },
    ingredients: {
      bn: 'ডার্ক চকোলেট (৭০%), কোকোয়া পাউডার, ক্রিম, বাটার',
      en: '70% dark chocolate, Dutch cocoa, heavy cream, butter',
    },
    basePrice: 200,
    prepMinutes: 15,
    defaultSpice: 'mild',
    image: IMG_CHOCO_CAKE,
    portions: CAKE_PORTIONS(400, 820),
    addons: DESSERT_ADDONS,
  },
  {
    id: 'white-velvet-truffle-cake',
    category: 'desserts',
    name: { bn: 'স্ট্রবেরি ও হোয়াইট ট্রাফল কেক', en: 'Strawberry & White Truffle Cake' },
    shortTag: { bn: 'ফ্রেশ ও ক্রিমি', en: 'Fresh & Creamy' },
    description: {
      bn: 'মিষ্টি স্ট্রবেরি ক্রাম্বস ও ক্রিম চিজ-হোয়াইট ট্রাফল লেয়ারে তৈরি কোমল ও সুবাসিত ডেজার্ট কেক।',
      en: 'Tender cake layered with sweet strawberry essence and silky white chocolate cream cheese truffle.',
    },
    ingredients: {
      bn: 'স্ট্রবেরি, হোয়াইট চকোলেট ট্রাফল, ক্রিম চিজ, ভ্যানিলা স্পঞ্জ',
      en: 'Strawberry, white chocolate truffle, cream cheese, vanilla sponge',
    },
    basePrice: 190,
    prepMinutes: 15,
    defaultSpice: 'mild',
    image: IMG_REDVELVET,
    portions: CAKE_PORTIONS(390, 790),
    addons: DESSERT_ADDONS,
  },
  {
    id: 'classic-caramel-pudding',
    category: 'desserts',
    name: { bn: 'ক্লাসিক ক্যারামেল এগ পুডিং', en: 'Classic Caramel Egg Pudding' },
    shortTag: { bn: 'সিগনেচার পুডিং', en: 'Signature Pudding' },
    description: {
      bn: 'ঘন খাঁটি দুধ, ডিম ও সোনালী গলিত ক্যারামেল দিয়ে ভাপে তৈরি মুখরোচক ও মোলায়েম এগ পুডিং।',
      en: 'Silky steamed custard flan crafted from rich whole milk, fresh eggs, vanilla, and glistening golden caramel.',
    },
    ingredients: {
      bn: 'ঘন দুধ, তাজা ডিম, ক্যারামেল সুগার, ভ্যানিলা, এলাচ',
      en: 'Whole milk, farm eggs, caramelized sugar, vanilla, hint of cardamom',
    },
    basePrice: 110,
    prepMinutes: 10,
    defaultSpice: 'mild',
    image: IMG_CARAMEL_PUDDING,
    featured: true,
    portions: PUDDING_PORTIONS(210, 490),
    addons: DESSERT_ADDONS,
  },
  {
    id: 'shahi-malai-pudding',
    category: 'desserts',
    name: { bn: 'শাহী মালাই ব্রেড পুডিং', en: 'Shahi Malai Bread Pudding' },
    shortTag: { bn: 'ঘরোয়া স্বাদ', en: 'Homestyle Rich' },
    description: {
      bn: 'মালাইয়ের ঘন স্তর, কিশমিশ ও কাজুবাদামসহ নরম ব্রেড এবং ক্যারামেল সসে বেক করা শাহী পুডিং।',
      en: 'Warmly spiced creamy bread pudding enriched with thick malai, golden caramel, raisins, and roasted cashews.',
    },
    ingredients: {
      bn: 'মিল্ক মালাই, সফট ব্রেড, ডিম, ক্যারামেল, কিশমিশ ও বাদাম',
      en: 'Thick malai, soft bread, eggs, caramel, raisins, cashews',
    },
    basePrice: 130,
    prepMinutes: 12,
    defaultSpice: 'mild',
    image: IMG_CARAMEL_PUDDING,
    portions: PUDDING_PORTIONS(250, 570),
    addons: DESSERT_ADDONS,
  },
  {
    id: 'chocolate-mousse-pudding',
    category: 'desserts',
    name: { bn: 'রিচ চকোলেট ক্রিম পুডিং', en: 'Rich Chocolate Cream Pudding' },
    shortTag: { bn: 'চিলড পুডিং', en: 'Chilled Pudding' },
    description: {
      bn: 'ঠান্ডা সিল্কি ডার্ক চকোলেট পুডিংয়ের ওপরে হুইপড ক্রিম ও চকোলেট শেভিংস—ছোট-বড় সবার পছন্দের ডেজার্ট।',
      en: 'Velvety chilled dark chocolate custard cup crowned with a swirl of whipped cream and cocoa shavings.',
    },
    ingredients: {
      bn: 'ডার্ক কোকোয়া, দুধ, ফ্রেশ ক্রিম, চকোলেট চিপস, ভ্যানিলা',
      en: 'Dark cocoa, whole milk, fresh cream, chocolate shavings, vanilla',
    },
    basePrice: 140,
    prepMinutes: 8,
    defaultSpice: 'mild',
    image: IMG_CHOCO_PUDDING,
    portions: [
      { id: 'cup', label: { bn: 'সিঙ্গেল কাপ', en: 'Single Cup' }, serves: { bn: '১ কাপ', en: '1 cup' }, priceDelta: 0 },
      { id: 'duo', label: { bn: '২ কাপ ডুও', en: 'Duo Pack (2)' }, serves: { bn: '২ কাপ', en: '2 cups' }, priceDelta: 120 },
      { id: 'family', label: { bn: '৪ কাপ ফ্যামিলি', en: 'Family (4 Cups)' }, serves: { bn: '৪ কাপ', en: '4 cups' }, priceDelta: 340 },
    ],
    addons: DESSERT_ADDONS,
  },
  {
    id: 'mango-cream-pudding',
    category: 'desserts',
    name: { bn: 'তাজা ম্যাঙ্গো ক্রিম পুডিং', en: 'Fresh Mango Cream Pudding' },
    shortTag: { bn: 'মৌসুমি বিশেষ', en: 'Mango Special' },
    description: {
      bn: 'পাকা আমের ঘন পিউরি ও ক্রিম দিয়ে তৈরি ঠান্ডা ম্যাঙ্গো পুডিং, ওপরে তাজা আমের টুকরোয় সাজানো।',
      en: 'Chilled golden mango custard cream layered with juicy fresh mango cubes and a sprig of garden mint.',
    },
    ingredients: {
      bn: 'পাকা আমের পাল্প, ঘন দুধ, ফ্রেশ ক্রিম, চিনি, পুদিনা পাতা',
      en: 'Ripe mango pulp, milk, fresh cream, sugar, mint leaf',
    },
    basePrice: 145,
    prepMinutes: 8,
    defaultSpice: 'mild',
    image: IMG_CHOCO_PUDDING,
    portions: [
      { id: 'cup', label: { bn: 'সিঙ্গেল কাপ', en: 'Single Cup' }, serves: { bn: '১ কাপ', en: '1 cup' }, priceDelta: 0 },
      { id: 'duo', label: { bn: '২ কাপ ডুও', en: 'Duo Pack (2)' }, serves: { bn: '২ কাপ', en: '2 cups' }, priceDelta: 125 },
      { id: 'family', label: { bn: '৪ কাপ ফ্যামিলি', en: 'Family (4 Cups)' }, serves: { bn: '৪ কাপ', en: '4 cups' }, priceDelta: 355 },
    ],
    addons: DESSERT_ADDONS,
  },
  {
    id: 'saffron-coconut-pudding',
    category: 'desserts',
    name: { bn: 'জাফরান নারকেল ও বাদাম পুডিং', en: 'Saffron Coconut & Almond Pudding' },
    shortTag: { bn: 'শাহী ডেজার্ট', en: 'Royal Dessert' },
    description: {
      bn: 'জাফরানের সুবাস, ঘন নারকেল দুধ ও পেস্তা-বাদাম কুঁচি দিয়ে তৈরি মোলায়েম ও রাজকীয় পুডিং।',
      en: 'Fragrant saffron-infused coconut milk pudding garnished with slivered almonds and roasted pistachios.',
    },
    ingredients: {
      bn: 'নারকেল দুধ, জাফরান, ঘন দুধ, পেস্তা ও কাঠবাদাম',
      en: 'Coconut milk, saffron, whole milk, pistachios, almonds',
    },
    basePrice: 135,
    prepMinutes: 10,
    defaultSpice: 'mild',
    image: IMG_FIRNI,
    portions: PUDDING_PORTIONS(245, 565),
    addons: DESSERT_ADDONS,
  },
];

export const CATEGORIES: { id: CategoryId; label: BilingualText }[] = [
  { id: 'all', label: { bn: 'সব খাবার', en: 'All Items' } },
  { id: 'biryani', label: { bn: 'বিরিয়ানি', en: 'Biryani' } },
  { id: 'burger', label: { bn: 'বার্গার', en: 'Burgers' } },
  { id: 'pizza', label: { bn: 'পিজ্জা', en: 'Pizza' } },
  { id: 'fastfood', label: { bn: 'মোমো ও ফাস্ট ফুড', en: 'Momo & Fast Food' } },
  { id: 'fuchka', label: { bn: 'ফুচকা ও চটপটি', en: 'Fuchka & Chaat' } },
  { id: 'drinks', label: { bn: 'জুস ও লাচ্চি', en: 'Juice & Lassi' } },
  { id: 'desserts', label: { bn: 'কেক ও পুডিং', en: 'Cakes & Puddings' } },
  { id: 'curry', label: { bn: 'কারি, গ্রিল ও মিষ্টি', en: 'Curry & Dessert' } },
];

export const SPICE_LABELS: Record<SpiceLevel, BilingualText> = {
  mild: { bn: 'কম ঝাল', en: 'Mild' },
  medium: { bn: 'মাঝারি ঝাল', en: 'Medium' },
  spicy: { bn: 'বেশি ঝাল', en: 'Spicy' },
};

export const DELIVERY_AREAS: DeliveryArea[] = [
  { id: 'faridganj-bazar', name: { bn: 'ফরিদগঞ্জ বাজার ও পৌরসভা', en: 'Faridganj Bazar & Pourashava' }, etaMinutes: '25–35', fee: 40 },
  { id: 'gridkalindia', name: { bn: 'গৃদকালিন্দিয়া ও রূপসা', en: 'Gridkalindia & Rupsa' }, etaMinutes: '30–40', fee: 50 },
  { id: 'keroa', name: { bn: 'কেরোয়া ও গোবিন্দপুর', en: 'Keroa & Gobindapur' }, etaMinutes: '30–45', fee: 50 },
  { id: 'paikpara', name: { bn: 'পাইকপাড়া ও বালিথুবা', en: 'Paikpara & Balithuba' }, etaMinutes: '35–45', fee: 60 },
  { id: 'chandra', name: { bn: 'চান্দ্রা ও চরদুঃখিয়া', en: 'Chandra & Chardukhia' }, etaMinutes: '35–50', fee: 60 },
  { id: 'chandpur-sadar', name: { bn: 'চাঁদপুর সদর', en: 'Chandpur Sadar' }, etaMinutes: '45–60', fee: 80 },
];

export const PAYMENT_METHODS: { id: PaymentMethod; label: BilingualText; helper: BilingualText }[] = [
  {
    id: 'cod',
    label: { bn: 'ক্যাশ অন ডেলিভারি', en: 'Cash on Delivery' },
    helper: { bn: 'খাবার হাতে পেয়ে নগদ মূল্য পরিশোধ করুন', en: 'Pay in cash when your order arrives' },
  },
  {
    id: 'bkash',
    label: { bn: 'বিকাশ', en: 'bKash' },
    helper: { bn: 'অর্ডার নিশ্চিত হলে পেমেন্ট লিংক পাঠানো হবে', en: 'Secure merchant payment confirmed after dispatch' },
  },
  {
    id: 'nagad',
    label: { bn: 'নগদ', en: 'Nagad' },
    helper: { bn: 'সহজ ও দ্রুত মোবাইল ওয়ালেট পেমেন্ট সুবিধা', en: 'Instant mobile wallet checkout' },
  },
  {
    id: 'card',
    label: { bn: 'ভিসা ও মাস্টারকার্ড', en: 'Visa / Mastercard' },
    helper: { bn: 'ডেলিভারিতে কার্ড মেশিনের মাধ্যমে মূল্য পরিশোধ', en: 'Tap or swipe card on delivery via POS' },
  },
];

export const ORDER_STEPS: { id: OrderStatus; label: BilingualText; description: BilingualText }[] = [
  {
    id: 'received',
    label: { bn: 'অর্ডার গৃহীত হয়েছে', en: 'Order Received' },
    description: { bn: 'আপনার অর্ডারটি আমরা সাদরে গ্রহণ করেছি।', en: 'Our kitchen has received your order.' },
  },
  {
    id: 'preparing',
    label: { bn: 'রান্না চলছে', en: 'Preparing Fresh' },
    description: { bn: 'তাজা উপকরণে অত্যন্ত যত্নসহকারে আপনার খাবার তৈরি হচ্ছে।', en: 'Chefs are freshly cooking and sealing your meal.' },
  },
  {
    id: 'delivering',
    label: { bn: 'রাইডার পথে আছেন', en: 'Out for Delivery' },
    description: { bn: 'গরম ও সুরক্ষিত অবস্থায় খাবার নিয়ে রাইডার রওনা হয়েছেন।', en: 'Your rider is on the way with your warm thermal bag.' },
  },
  {
    id: 'delivered',
    label: { bn: 'ডেলিভারি সম্পন্ন', en: 'Delivered' },
    description: { bn: 'অসংখ্য ধন্যবাদ! আপনার আহার আনন্দময় হোক।', en: 'Enjoy your meal! Thank you for dining with Rinoy.' },
  },
];

export const TESTIMONIALS: {
  id: string;
  name: BilingualText;
  area: BilingualText;
  quote: BilingualText;
}[] = [
  {
    id: 't1',
    name: { bn: 'তানজিনা রহমান', en: 'Tanjina Rahman' },
    area: { bn: 'ফরিদগঞ্জ বাজার, চাঁদপুর', en: 'Faridganj Bazar, Chandpur' },
    quote: {
      bn: 'কাচ্চি, মোমো আর দই ফুচকা সব একসাথে অর্ডার করেছিলাম। খাবার একদম গরম পৌঁছেছে, স্বাদ ছিল অসাধারণ।',
      en: 'Ordered Kacchi, momo, and doi fuchka together. Everything arrived hot and tasted extraordinary.',
    },
  },
  {
    id: 't2',
    name: { bn: 'মাহমুদুল হাসান', en: 'Mahmudul Hasan' },
    area: { bn: 'চাঁদপুর সদর', en: 'Chandpur Sadar' },
    quote: {
      bn: 'BBQ চিকেন পিজ্জা, জিঙ্গার বার্গার আর ম্যাঙ্গো লাচ্চি দারুণ লেগেছে। এক ক্লিকে হোয়াটসঅ্যাপে অর্ডার করা খুব সহজ।',
      en: 'Loved the BBQ pizza, zinger burger, and mango lassi. One-click WhatsApp ordering makes it effortless.',
    },
  },
];

export const UI_COPY = {
  banner: {
    bn: `আমাদের পরিবারে আপনাকে আন্তরিক স্বাগতম · ৳ 1,000+ অর্ডারে ফ্রি ডেলিভারি · ১০% ছাড় (কোড: ${PROMO_CODE_KEY})`,
    en: `Warm welcome to our table · Free delivery over ৳ 1,000 · 10% off (Code: ${PROMO_CODE_KEY})`,
  },
  nav: {
    menu: { bn: 'খাবারের মেনু', en: 'Menu' },
    story: { bn: 'আমাদের গল্প', en: 'Our Story' },
    track: { bn: 'অর্ডার ট্র্যাক', en: 'Track Order' },
    switchLang: { bn: 'English', en: 'বাংলা' },
    bag: { bn: 'কার্ট', en: 'Bag' },
  },
  hero: {
    eyebrow: {
      bn: 'আসসালামু আলাইকুম ও সাদর সম্ভাষণ · ফরিদগঞ্জ, চাঁদপুর',
      en: 'Warmest Greetings · Faridganj, Chandpur',
    },
    title: {
      bn: 'স্বাগতম Test & Treat by Rinoy-এ — আপনার প্রতিটি মুহূর্ত হোক সুস্বাদু ও স্মরণীয়',
      en: 'Welcome to Test & Treat by Rinoy — crafted with warmth for every table',
    },
    subtitle: {
      bn: 'সম্মানিত অতিথিবৃন্দ, আন্তরিক ভালোবাসা ও সর্বোচ্চ যত্ন নিয়ে আমরা প্রস্তুত করি আপনার পছন্দের শাহী বিরিয়ানি, বার্গার, পিজ্জা, মোমো, ফ্রেঞ্চ ফ্রাই, ফুচকা, কেক, পুডিং, কোল্ড ড্রিংকস, জুস ও লাচ্চি। ফরিদগঞ্জ ও চাঁদপুর জুড়ে নিরাপদ ও দ্রুত হোম ডেলিভারির মাধ্যমে আপনার পরিবারের আতিথেয়তায় আমরা সবসময় সাদরে প্রস্তুত।',
      en: 'Dear honored guests, with genuine care and hospitality we freshly prepare royal biryani, gourmet burgers, pizza, momo, french fries, fuchka, cakes, puddings, cold drinks, fresh juice, and chilled lassi—delivered warm and safely across Faridganj & Chandpur.',
    },
    primaryCta: { bn: 'মেনু দেখুন ও অর্ডার করুন', en: 'Explore Menu & Order' },
    secondaryCta: { bn: 'হোয়াটসঅ্যাপে যোগাযোগ', en: 'Order on WhatsApp' },
    meta: {
      bn: '১০০% হালাল রান্নাঘর · গড় ডেলিভারি ২৫–৪০ মিনিট · অতিথি সন্তুষ্টি ৪.৯/৫',
      en: '100% Halal Kitchen · 25–40 min delivery · Guest Rating 4.9/5',
    },
  },
  commitments: [
    {
      label: { bn: 'দ্রুত ডেলিভারি', en: 'Fast Delivery' },
      value: { bn: '২৫–৪০ মিনিট', en: '25–40 mins' },
    },
    {
      label: { bn: 'ফ্রি ডেলিভারি সীমা', en: 'Free Delivery' },
      value: { bn: '৳ 1,000+ অর্ডারে', en: 'Orders ৳ 1,000+' },
    },
    {
      label: { bn: 'সরাসরি হোয়াটসঅ্যাপ', en: 'WhatsApp Direct' },
      value: { bn: WHATSAPP_DISPLAY, en: WHATSAPP_DISPLAY },
      isWhatsApp: true,
    },
    {
      label: { bn: 'সেবার সময়', en: 'Kitchen Hours' },
      value: { bn: 'সকাল ১০:৩০ – রাত ১১:৩০', en: '10:30 AM – 11:30 PM' },
    },
  ],
  menu: {
    heading: { bn: 'আমাদের খাবারের মেনু', en: 'Complete Food Menu' },
    subtitle: {
      bn: 'বিরিয়ানি, বার্গার, পিজ্জা, মোমো, ফ্রেঞ্চ ফ্রাই, ফুচকা, কেক, পুডিং, কোল্ড ড্রিংকস, জুস ও লাচ্চিসহ ৫৬টি তাজা পদ — আপনার পছন্দমতো সাইজ বেছে নিয়ে কার্টে যোগ করুন।',
      en: 'Explore 56 freshly prepared items across biryani, burgers, pizza, momo, french fries, fuchka, cakes, puddings, cold drinks, juice & lassi. Customize portion and add straight to your bag.',
    },
    searchPlaceholder: {
      bn: 'খাবারের নাম খুঁজুন (কাচ্চি, বার্গার, পিজ্জা, কেক, পুডিং)...',
      en: 'Search dishes (Kacchi, Burger, Pizza, Cake, Pudding, Lassi)...',
    },
    addBtn: { bn: 'কার্টে যোগ করুন', en: 'Add to Cart' },
    customizeBtn: { bn: 'বিস্তারিত', en: 'Details' },
    minutes: { bn: 'মিনিট', en: 'min' },
    emptyTitle: { bn: 'কোনো খাবার পাওয়া যায়নি', en: 'No dishes match your search' },
    emptyBody: {
      bn: 'অনুগ্রহ করে অন্য কোনো শব্দ দিয়ে খুঁজুন অথবা সব খাবার নির্বাচন করুন।',
      en: 'Try a different keyword or reset the category filter.',
    },
    resetFilter: { bn: 'সব খাবার দেখুন', en: 'Show all dishes' },
  },
  modal: {
    portion: { bn: 'সাইজ ও পরিমাণ বেছে নিন', en: 'Choose Size / Portion' },
    spice: { bn: 'ঝালের মাত্রা', en: 'Spice Preference' },
    addons: { bn: 'অতিরিক্ত যোগ করুন (ঐচ্ছিক)', en: 'Optional Add-ons' },
    ingredients: { bn: 'প্রধান উপকরণ', en: 'Key Ingredients' },
    noteLabel: { bn: 'রান্নাঘরের জন্য বিশেষ নির্দেশনা', en: 'Special Instructions' },
    notePlaceholder: {
      bn: 'যেমন: ঝাল কম, অতিরিক্ত সস বা চামচ দিন...',
      en: 'e.g., Extra sauce, less spice, extra cutlery...',
    },
    addToBag: { bn: 'কার্টে যোগ করুন', en: 'Add to Cart' },
    close: { bn: 'বন্ধ করুন', en: 'Close' },
  },
  cart: {
    title: { bn: 'আপনার অর্ডার কার্ট', en: 'Your Order Bag' },
    checkoutTitle: { bn: 'ডেলিভারি ও পেমেন্ট তথ্য', en: 'Delivery & Checkout' },
    emptyTitle: { bn: 'আপনার কার্টটি এখন খালি', en: 'Your bag is currently empty' },
    emptyBody: {
      bn: 'মেনু থেকে আপনার পছন্দের খাবার যোগ করে অর্ডার শুরু করুন।',
      en: 'Add dishes from our menu to start your order.',
    },
    browseMenu: { bn: 'মেনু দেখুন', en: 'Browse Menu' },
    freeDeliveryUnlocked: {
      bn: 'অভিনন্দন! আপনি ফ্রি ডেলিভারি সুবিধা পেয়েছেন।',
      en: 'Congratulations! You unlocked free delivery.',
    },
    freeDeliveryAway: {
      bn: 'আরও {amount} যোগ করলে ফ্রি ডেলিভারি পাবেন।',
      en: 'Add {amount} more for free delivery.',
    },
    promoPlaceholder: { bn: 'ছাড়ের কোড (RINOY10)', en: 'Promo code (RINOY10)' },
    apply: { bn: 'প্রয়োগ করুন', en: 'Apply' },
    promoApplied: { bn: '১০% ছাড় যুক্ত হয়েছে', en: '10% discount applied' },
    promoInvalid: {
      bn: `অনুগ্রহ করে সঠিক কোড দিন (যেমন: ${PROMO_CODE_KEY})`,
      en: `Enter a valid code (try ${PROMO_CODE_KEY})`,
    },
    remove: { bn: 'বাদ দিন', en: 'Remove' },
    subtotal: { bn: 'মোট মূল্য', en: 'Subtotal' },
    deliveryFee: { bn: 'ডেলিভারি চার্জ', en: 'Delivery Fee' },
    free: { bn: 'ফ্রি', en: 'Free' },
    discount: { bn: 'বিশেষ ছাড়', en: 'Promo Discount' },
    total: { bn: 'সর্বমোট বিল', en: 'Total Payable' },
    proceedCheckout: { bn: 'চেকআউট করুন', en: 'Proceed to Checkout' },
    backToBag: { bn: 'কার্টে ফিরে যান', en: 'Back to Bag' },
    fullName: { bn: 'আপনার শুভ নাম', en: 'Full Name' },
    phone: { bn: 'মোবাইল নম্বর', en: 'Phone Number' },
    area: { bn: 'ডেলিভারি এলাকা', en: 'Delivery Area' },
    address: { bn: 'বিস্তারিত ঠিকানা (বাসা/ফ্ল্যাট/রোড)', en: 'Street Address (House / Flat / Road)' },
    deliveryNote: { bn: 'অতিরিক্ত নির্দেশনা (ঐচ্ছিক)', en: 'Delivery Note (Optional)' },
    paymentMethod: { bn: 'মূল্য পরিশোধের পদ্ধতি', en: 'Payment Method' },
    placeOrder: { bn: 'অর্ডার নিশ্চিত করুন', en: 'Confirm Order' },
    validationError: {
      bn: 'অনুগ্রহ করে আপনার নাম, সঠিক ১১ ডিজিটের মোবাইল নম্বর এবং পূর্ণ ঠিকানা প্রদান করুন।',
      en: 'Please provide your name, a valid phone number, and your delivery address.',
    },
    etaLabel: { bn: 'আনুমানিক সময়', en: 'Estimated ETA' },
  },
  tracker: {
    title: { bn: 'অর্ডার ট্র্যাকিং ও রসিদ', en: 'Order Tracking & History' },
    confirmedBanner: {
      bn: 'আন্তরিক ধন্যবাদ! আপনার অর্ডারটি সাদরে গৃহীত হয়েছে।',
      en: 'Thank you sincerely! Your order has been confirmed.',
    },
    noOrdersTitle: {
      bn: 'এখনো কোনো অর্ডার করা হয়নি',
      en: 'No active orders yet',
    },
    noOrdersBody: {
      bn: 'অর্ডার করার পর এখানে আপনার খাবারের বর্তমান অবস্থা ও রসিদ দেখতে পারবেন।',
      en: 'Once you place an order, you can track its kitchen progress and receipt right here.',
    },
    orderNumber: { bn: 'অর্ডার নং', en: 'Order' },
    advanceDemo: { bn: 'পরবর্তী ধাপ দেখুন', en: 'Advance Status' },
    pastOrders: { bn: 'সকল অর্ডার', en: 'Order History' },
    deliverTo: { bn: 'ডেলিভারি ঠিকানা', en: 'Delivering to' },
    paymentLabel: { bn: 'পেমেন্ট পদ্ধতি', en: 'Payment' },
    startNewOrder: { bn: 'আবার অর্ডার করুন', en: 'Order Again' },
    sendWhatsApp: { bn: 'হোয়াটসঅ্যাপে অর্ডার পাঠান', en: 'Send Order on WhatsApp' },
  },
  story: {
    eyebrow: { bn: 'প্রতিষ্ঠাতা ও স্বত্বাধিকারীর বার্তা', en: 'A Note from the Owner' },
    ownerBadge: { bn: 'প্রতিষ্ঠাতা ও স্বত্বাধিকারী', en: 'Founder & Owner' },
    ownerLocation: { bn: 'ফরিদগঞ্জ, চাঁদপুর', en: 'Faridganj, Chandpur' },
    ownerLink: { bn: 'ওনারের বার্তা পড়ুন', en: 'Read owner’s note' },
    heading: {
      bn: 'ঘরোয়া আন্তরিকতা আর রাজকীয় স্বাদের অনন্য মেলবন্ধন',
      en: 'Where warm hospitality meets timeless flavor',
    },
    body: {
      bn: 'ফরিদগঞ্জ, চাঁদপুরে Test & Treat by Rinoy-এর প্রতিটি পদ — শাহী কাচ্চি থেকে শুরু করে ক্রিস্পি জিঙ্গার বার্গার, চিজ পিজ্জা, গরম মোমো, ফ্রেঞ্চ ফ্রাই, দই ফুচকা ও ঠান্ডা লাচ্চি — আপনার অর্ডার পাওয়ার পর পরম যত্নে তাজাভাবে প্রস্তুত করা হয়। প্রতিটি অতিথির সুস্থতা ও সন্তুষ্টিই আমাদের প্রধান অঙ্গীকার।',
      en: 'In Faridganj, Chandpur, every dish at Test & Treat by Rinoy—from royal Kacchi to crispy zinger burgers, cheesy pizzas, hot momo, french fries, doi fuchka, and chilled lassi—is freshly prepared with sincere care. Every guest’s comfort and satisfaction is our foremost promise.',
    },
    chefQuote: {
      bn: '“সম্মানিত অতিথির সন্তুষ্টিই আমাদের সবচেয়ে বড় অর্জন; প্রতিটি খাবারে মিশে থাকে আমাদের আন্তরিক শ্রদ্ধা ও ভালোবাসা।”',
      en: '“Our honored guests’ joy is our finest achievement; every dish carries our sincere respect and warmth.”',
    },
    chefName: { bn: 'ইয়াসমিন আক্তার রিনয়', en: 'Yasmin Akter Rinoy' },
    chefRole: {
      bn: 'প্রতিষ্ঠাতা ও স্বত্বাধিকারী, Test & Treat by Rinoy',
      en: 'Founder & Owner, Test & Treat by Rinoy',
    },
    reviewsHeading: { bn: 'সম্মানিত অতিথিদের মতামত', en: 'Guest Reflections' },
  },
  footer: {
    tagline: {
      bn: 'ফরিদগঞ্জ ও চাঁদপুর জুড়ে আপনার পরিবারের আতিথেয়তায় বিশ্বস্ত অনলাইন রেস্টুরেন্ট।',
      en: 'Trusted online dining bringing royal biryani and fresh fast food across Faridganj & Chandpur.',
    },
    addressLabel: { bn: 'কিচেনের ঠিকানা', en: 'Kitchen Address' },
    addressValue: {
      bn: 'ফরিদগঞ্জ বাজার, চাঁদপুর ৩৬৫০',
      en: 'Faridganj Bazar, Chandpur 3650',
    },
    contactLabel: { bn: 'এক ক্লিকে হোয়াটসঅ্যাপ ও ফোন', en: 'One-Click WhatsApp & Phone' },
    hoursLabel: { bn: 'সেবার সময়', en: 'Delivery Hours' },
    hoursValue: {
      bn: 'প্রতিদিন সকাল ১০:৩০ – রাত ১১:৩০',
      en: 'Daily 10:30 AM – 11:30 PM',
    },
    linksLabel: { bn: 'প্রয়োজনীয় লিংক', en: 'Quick Links' },
    copyright: {
      bn: '© ২০২৬ Test & Treat by Rinoy। সর্বস্বত্ব সংরক্ষিত।',
      en: '© 2026 Test & Treat by Rinoy. All rights reserved.',
    },
  },
};

export function calculateItemUnitPrice(
  dish: MenuItem,
  portionId: string,
  addonIds: string[],
): number {
  const portion = dish.portions.find((p) => p.id === portionId) ?? dish.portions[0];
  const addonTotal = addonIds.reduce((sum, id) => {
    const addon = dish.addons.find((a) => a.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);
  return dish.basePrice + portion.priceDelta + addonTotal;
}

export function getBilingualText(text: BilingualText, lang: 'bn' | 'en'): string {
  return lang === 'bn' ? text.bn : text.en;
}
