export type MenuCategory =
  | 'All'
  | 'Highlights'
  | 'Pastry'
  | 'Sourdough Bun'
  | 'Cakes & Slices'
  | 'Combo Box'
  | 'Meal'
  | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  description: string;
  image?: string;
  imageAlt?: string;
  note?: string;
  featured?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  meta: string;
  timeAgo: string;
  rating: number;
  quote: string;
  details: string;
}

export interface GatheringPackage {
  id: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  numericPrice: number;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  leadTime: string;
}

export interface GalleryBoard {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export const CAFE_INFO = {
  name: 'Ajwa Bakery Cafe',
  subtitle: 'Birthday Cake, Croissant & Pastry',
  branch: 'Taman Melawati',
  address:
    'Melawati Square, 311G, Lorong Kedah, Taman Melawati, 53100 Kuala Lumpur, Federal Territory of Kuala Lumpur',
  shortAddress: 'Melawati Square, 311G, Lorong Kedah, Taman Melawati, KL',
  phoneDisplay: '013-804 0530',
  phoneHref: 'tel:+60138040530',
  whatsappNumber: '60138040530',
  sisterOutlet: 'Kota Damansara · 012-234 0530',
  priceRange: 'RM 1–40 per person',
  priceReportCount: 'Reported by 16 guests',
  hoursPrimary: 'Opens 10:00 AM Fri',
  hoursNote: 'Operating Thursday – Tuesday (Closed Wednesday; confirm festive hours via WhatsApp)',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ajwa+Bakery+Cafe+Melawati+Square+311G+Lorong+Kedah+Taman+Melawati+53100+Kuala+Lumpur',
  logo: '/assets/aistudio/logo_2acae6e5.jpg',
  signage: '/assets/aistudio/image_9c45e990_360510d0.jpg',
  instagramHandle: '@ajwabakery.my',
  websiteLabel: 'ajwabakery.my',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Highlights',
  'Pastry',
  'Sourdough Bun',
  'Cakes & Slices',
  'Combo Box',
  'Meal',
  'Drinks',
];

export const MENU_ITEMS: MenuItem[] = [
  // Highlights / Desserts
  {
    id: 'cakesicles',
    name: 'Cakesicles',
    category: 'Highlights',
    price: 7.5,
    description: 'Indulge in decadent, handcrafted cake bites dipped in rich chocolate.',
    image: '/assets/aistudio/unnamed__6__fc8d9bd1.webp',
    imageAlt: 'Handcrafted chocolate-dipped cakesicles paired with croissants in bakery boxes',
    featured: true,
    note: 'Available for pickup or delivery',
  },
  {
    id: 'cream-puff',
    name: 'Cream Puff',
    category: 'Highlights',
    price: 16.5,
    description: '6 pcs soft choux cream puffs filled generously with smooth vanilla custard.',
    image: '/assets/aistudio/unnamed__12__5d6ef184.webp',
    imageAlt: 'Tray of fresh handcrafted mini tarts and bakery pastries ready for glazing',
    featured: true,
    note: '6 pcs per box',
  },

  // Pastry
  {
    id: 'ribbon-pastry',
    name: 'Ribbon Pastry',
    category: 'Pastry',
    price: 13.5,
    description:
      'Filled with rich chocolate and sweet raspberry. Buttery, flaky, and bursting with flavour in every bite.',
    image: '/assets/aistudio/unnamed_245c4756.webp',
    imageAlt: 'Two laminated golden ribbon pastries striped with crimson raspberry glaze on a wooden tray',
    featured: true,
    note: 'Signature daily bake',
  },
  {
    id: 'chicken-teriyaki-croissant',
    name: 'Chicken Teriyaki Croissant',
    category: 'Pastry',
    price: 13.5,
    description: 'Crispy croissant filled with savory teriyaki chicken and creamy goodness.',
    image: '/assets/aistudio/unnamed__6__fc8d9bd1.webp',
    imageAlt: 'Golden laminated croissants topped with savory herbs and glazes',
    featured: true,
  },
  {
    id: 'beef-streaky-croissant',
    name: 'Beef Streaky Croissant',
    category: 'Pastry',
    price: 13.5,
    description: 'Flaky, buttery croissant filled with savory, melt-in-your-mouth beef.',
  },
  {
    id: 'creamy-chicken-mushroom',
    name: 'Creamy Chicken Mushroom',
    category: 'Pastry',
    price: 13.5,
    description: 'A savoury, flaky pastry filled with creamy chicken and mushroom filling.',
    image: '/assets/aistudio/unnamed__17__f717d6a2.webp',
    imageAlt: 'Freshly baked golden savory chicken and mushroom pastries arranged in trays',
  },
  {
    id: 'chocolate-croissant',
    name: 'Chocolate Croissant',
    category: 'Pastry',
    price: 13.5,
    description: 'A flaky, buttery croissant filled with decadent, rich chocolate.',
  },
  {
    id: 'pain-au-chocolate',
    name: 'Pain Au Chocolate',
    category: 'Pastry',
    price: 13.5,
    description:
      'Classic French pastry with flaky, buttery croissant dough and rich chocolate filling inside. Ideal for breakfast or a sweet snack.',
  },

  // Sourdough Bun
  {
    id: 'sourdough-wholemeal',
    name: 'Sourdough Wholemeal',
    category: 'Sourdough Bun',
    price: 28.0,
    description:
      'Hearty, earthy, and high in fibre made with whole wheat flour and 14-hour slow fermentation for real, nourishing flavour.',
    image: '/assets/aistudio/unnamed__1__ed7b2103.webp',
    imageAlt: 'Naturally fermented golden-crusted sourdough loaves cooling on a wire rack',
    featured: true,
    note: '14-hour natural fermentation',
  },
  {
    id: 'sourdough-sweet-potato',
    name: 'Sourdough Sweet Potato',
    category: 'Sourdough Bun',
    price: 28.0,
    description: 'Naturally sweet, soft crumb, and vibrantly tinted — great for toast or eaten on its own.',
    image: '/assets/aistudio/unnamed__4__cb22467e.webp',
    imageAlt: 'Sliced artisan sourdough served alongside soft eggs with chili oil and butter',
  },
  {
    id: 'sourdough-jalapeno-cheese',
    name: 'Sourdough Jalapeno Cheese',
    category: 'Sourdough Bun',
    price: 28.0,
    description:
      'Crusty artisan sourdough loaded with melted cheese and spicy jalapeños for a tangy, cheesy kick.',
  },
  {
    id: 'sourdough-white-country',
    name: 'Sourdough White Country',
    category: 'Sourdough Bun',
    price: 20.0,
    description:
      'Naturally leavened and slowly fermented to develop a deep, tangy flavour with a chewy crumb and crisp crust.',
  },
  {
    id: 'sourdough-scone-3pc',
    name: 'Sourdough Scone 3pc',
    category: 'Sourdough Bun',
    price: 20.0,
    description: 'Three tender sourdough scones served with jam, butter, and strawberry.',
    image: '/assets/aistudio/unnamed__11__44109b87.webp',
    imageAlt: 'Flaky golden baked pastry cups filled with smooth cream and fresh strawberries',
  },
  {
    id: 'croissant-lilikoi-passion',
    name: 'Plain Butter Croissant With Iced Tea Lilikoi Passion Fruit',
    category: 'Sourdough Bun',
    price: 16.0,
    description:
      'Flaky butter croissant paired with refreshing iced tea infused with lilikoi and passion fruit.',
  },
  {
    id: 'croissant-mermaid-ocean',
    name: 'Plain Butter Croissant With Iced Mermaid Ocean Fresher',
    category: 'Sourdough Bun',
    price: 17.5,
    description:
      'Flaky butter croissant paired with refreshing iced Mermaid Ocean drink for a delightful treat.',
  },
  {
    id: 'croissant-berry-fresher',
    name: 'Plain Butter Croissant With Iced Berry Fresher',
    category: 'Sourdough Bun',
    price: 17.5,
    description:
      'Flaky butter croissant paired with refreshing iced berry infusion for a delightful treat.',
  },

  // Prepack Cake & Slice Cake
  {
    id: 'bento-cake',
    name: 'Bento Cake (Random Design)',
    category: 'Cakes & Slices',
    price: 30.0,
    description:
      'Delightful mini cake adorned with whimsical designs, perfect for celebrations and sweet moments.',
    image: '/assets/aistudio/unnamed__3__e183d141.webp',
    imageAlt: 'Red velvet mini drip birthday cake topped with a chocolate cakesicle and gift bag',
    featured: true,
    note: 'Prepack celebration cake',
  },
  {
    id: 'chocolate-marble-cheese-cake',
    name: 'Chocolate Marble Cheese Cake',
    category: 'Cakes & Slices',
    price: 25.0,
    description: 'Fudgy chocolate cake marbled with smooth cream cheese.',
    image: '/assets/aistudio/unnamed__18__9d616c54.webp',
    imageAlt: 'Ajwa baker presenting a glossy whole sliced chocolate ganache cake',
    featured: true,
    note: 'Prepack cake',
  },
  {
    id: 'velvet-cheese-marble-cake',
    name: 'Velvet Cheese Marble Cake',
    category: 'Cakes & Slices',
    price: 25.0,
    description: 'Moist red velvet cake marbled with tangy-sweet cream cheese.',
    image: '/assets/aistudio/unnamed__13__94f18760.webp',
    imageAlt: 'Whole cocoa-dusted sliced burnt cheesecake presented by a baker in green apron',
    note: 'Prepack cake',
  },
  {
    id: 'rainbow-slice',
    name: 'Rainbow Slice',
    category: 'Cakes & Slices',
    price: 17.5,
    description:
      'A vibrant, multi-layered cake bursting with fruity flavors and topped with a creamy frosting.',
    image: '/assets/aistudio/unnamed__16__271c2423.webp',
    imageAlt: 'Layered frosted cake slice finished with rich golden caramel glaze',
    note: 'Slice cake',
  },

  // Combo Box
  {
    id: 'combo-brownies-caramel',
    name: 'Combo Brownies Caramel',
    category: 'Combo Box',
    price: 48.0,
    description: '25 pcs fudgy chocolate brownie minibites drizzled generously with salted caramel.',
    image: '/assets/aistudio/unnamed__2__0008d937.webp',
    imageAlt: 'Bakery boxes filled with fudgy chocolate brownies drizzled in caramel',
    featured: true,
    note: '25 pcs minibites',
  },
  {
    id: 'combo-red-velvet-hazelnut',
    name: 'Combo Red Velvet Hazelnut',
    category: 'Combo Box',
    price: 48.0,
    description: '25 pcs moist red velvet minibites finished with cream and hazelnut drizzle.',
    image: '/assets/aistudio/unnamed__15__459ff8e1.webp',
    imageAlt: 'Freshly glazed mini cinnamon rolls and chocolate cupcakes boxed for sharing',
    note: '25 pcs minibites',
  },
  {
    id: 'combo-4in1',
    name: 'Combo 4in1 (Random Flavour)',
    category: 'Combo Box',
    price: 43.0,
    description: 'Assorted box of 17 pcs minibites in a curated mix of café favourites.',
    note: '17 pcs minibites · Random flavour',
  },
  {
    id: 'chocolate-salted-caramel-combo',
    name: 'Chocolate Salted Caramel',
    category: 'Combo Box',
    price: 48.0,
    description: 'Rich Chocolate Salted Caramel combo set.',
    note: 'Combo Box menu item',
  },

  // Meal
  {
    id: 'lasagna-beef',
    name: 'Lasagna Beef',
    category: 'Meal',
    price: 19.5,
    description:
      'Lasagna layered with rich tomato sauce, creamy white sauce, mozzarella, minced beef, and herbs.',
    image: '/assets/aistudio/unnamed__5__b439e2e2.webp',
    imageAlt: 'Golden baked lasagna topped with melted mozzarella and herbs on a ceramic plate',
    featured: true,
  },
  {
    id: 'lasagna-chicken',
    name: 'Lasagna Chicken',
    category: 'Meal',
    price: 19.5,
    description:
      'Layers of tender pasta, savory chicken, rich marinara, and melted cheese baked to perfection.',
    image: '/assets/aistudio/unnamed__8__962fbd3e.webp',
    imageAlt: 'Savory tomato pasta served warm in a deep white ceramic bowl',
  },
  {
    id: 'cheesy-beef-shakshuka-croissant',
    name: 'Cheesy Beef Shahuka With Croissant',
    category: 'Meal',
    price: 23.0,
    description:
      'Savory minced beef in spiced tomato sauce with melted cheese and egg, served with a warm flaky croissant.',
    image: '/assets/aistudio/unnamed__7__c262596c.webp',
    imageAlt: 'Warm cafe tray featuring creamy soup and thick-cut garlic sourdough bread',
    featured: true,
  },

  // Drinks
  {
    id: 'iced-latte-salted-caramel',
    name: 'Iced Latte Salted Caramel',
    category: 'Drinks',
    price: 13.0,
    description: 'Creamy, sweet, and balanced with just the right touch of sea salt.',
  },
  {
    id: 'frappe-matcha-chocolate',
    name: 'Frappe Matcha Chocolate',
    category: 'Drinks',
    price: 17.0,
    description: 'Matcha calm and rich chocolate charm blended to perfection.',
  },
  {
    id: 'frappe-vanilla-salted-caramel',
    name: 'Frappe Vanilla Salted Caramel',
    category: 'Drinks',
    price: 15.0,
    description: 'Creamy blend of vanilla, rich salted caramel, and refreshing coffee goodness.',
  },
  {
    id: 'frappe-brown-sugar-machiatto',
    name: 'Frappe Brown Sugar Machiatto',
    category: 'Drinks',
    price: 15.0,
    description: 'Where espresso meets brown sugar bliss — smooth, bold, and irresistibly creamy.',
  },
  {
    id: 'frappe-double-doze-chocc',
    name: 'Frappe Double Doze Chocc',
    category: 'Drinks',
    price: 15.0,
    description: 'Rich chocolate frappe blended smooth with creamy goodness and indulgent toppings.',
  },
  {
    id: 'iced-very-berry-fizz',
    name: 'Iced Very Berry Fizz',
    category: 'Drinks',
    price: 12.0,
    description: 'Chilled sparkling berry drink topped with extra fresh fruit.',
  },
  {
    id: 'iced-blue-lagoon-fizz',
    name: 'Iced Blue Lagoon Fizz',
    category: 'Drinks',
    price: 10.0,
    description: 'Chilled ocean-blue refresher with a bright, fruity citrus sparkle.',
  },
  {
    id: 'iced-peach-tea',
    name: 'Iced Peach Tea',
    category: 'Drinks',
    price: 8.5,
    description: 'Refreshing iced tea infused with ripe peaches, shaken crisp to order.',
  },
  {
    id: 'iced-lemon-tea',
    name: 'Iced Lemon Tea',
    category: 'Drinks',
    price: 8.5,
    description: 'Zesty, chilled, and refreshingly simple.',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'roland',
    author: 'Roland Marcelo',
    meta: 'Local Guide · 137 reviews · 222 photos',
    timeAgo: '3 months ago',
    rating: 5,
    quote:
      'Great little bakery café with excellent mocha latte and fresh, delicious sourdough bread. The staff are very friendly, welcoming, and speak English well, which made the experience even better. Definitely a place I’d happily visit again!',
    details: 'Service: 5 · Atmosphere: 5',
  },
  {
    id: 'irfan',
    author: 'Irfan Rahman',
    meta: '4 reviews · 5 photos',
    timeAgo: '4 months ago',
    rating: 5,
    quote:
      'Had a business meeting here all the way from Johore. The ambiance is warm, cozy and comfortable — really nice place to sit down, have a conversation and enjoy a good meal. Food was delicious, and the service was excellent. As a doctor, I feel healthier after having a meal here. Highly recommended!',
    details: 'Dine in · Brunch · RM 20–40 · Food: 5 · Service: 5 · Atmosphere: 5',
  },
  {
    id: 'rq',
    author: 'R Q',
    meta: 'Cafe Guest',
    timeAgo: 'Recent review',
    rating: 4,
    quote:
      'Lovely cafe with a cute and cozy atmosphere. The cakes, croissants, and pastries were enjoyable, and the overall experience was pleasant. Great spot for relaxing or catching up with friends — I’d happily visit again.',
    details: 'Ambiance & Pastries · Noted request for even more savory variety',
  },
];

export const GATHERING_PACKAGES: GatheringPackage[] = [
  {
    id: 'box-gathering-single',
    title: 'Box Gathering',
    subtitle: '1 Box RM 40 · Any 3 Boxes RM 110',
    priceLabel: 'RM 40 / box',
    numericPrice: 40,
    description:
      'Curated platters for office meetings, family hi-teas, and celebrations. Choose from 21 sweet and savoury favourites baked fresh to order.',
    highlights: [
      'Ferrero or Pistachio JapCreampuff (10 pcs)',
      'Brownies Caramel (32 pcs) & Choc Salted Caramel Bites (25 pcs)',
      'Portuguese Egg Tart (10 pcs) & Mini Chic Mushroom Quiche (25 pcs)',
      'Teriyaki or Garlic Cheese Mini Croissant (10 pcs)',
    ],
    image: '/assets/aistudio/unnamed__15__459ff8e1.webp',
    imageAlt: 'Boxes of glazed mini cinnamon rolls and chocolate cupcakes arranged for catering',
    leadTime: 'Best pre-ordered 3 days ahead',
  },
  {
    id: 'juno-match-bundle',
    title: 'Juno Match Gift Set',
    subtitle: 'Jun4U Box (17 pcs) + Any 2 Kombo Boxes',
    priceLabel: 'RM 100 / set',
    numericPrice: 100,
    description:
      'Pair our signature assorted Jun4U Gift Box with any two Kombo Boxes — ideal for gifting, kenduri, or weekend gatherings.',
    highlights: [
      'Chic Quiche (25 pcs) or Chicken Murtabak (16 pcs)',
      'Cream Puff (25 pcs), Baby Cinnamon (25 pcs) & Cream Horn (20 pcs)',
      'Fruit Tart, Nutella Tart & Red Velvet Nutella Bite (25 pcs)',
      'Mini Choc Creme, Garlic Cheese or Peach Croissant (10 pcs)',
    ],
    image: '/assets/aistudio/unnamed__12__5d6ef184.webp',
    imageAlt: 'Tray of mini cream cheese berry tarts prepared for gift boxes',
    leadTime: 'Best pre-ordered 3 days ahead',
  },
  {
    id: 'infaq-tulus',
    title: 'Infaq Tulus',
    subtitle: '100 Individually Packed 50g Buns',
    priceLabel: 'RM 250 / batch',
    numericPrice: 250,
    description:
      'Share fresh warm bakes with nearby welfare homes, mosques, or learning centres. Our team bakes, packs, and delivers on your behalf.',
    highlights: [
      'Sausage Roll Bun, Sambal Bilis Bun & Chicken Floss Bun',
      'Minimum 100 units (50 units per flavour)',
      'Individually sealed · 3-day shelf life',
      'Direct delivery to Rumah Kebajikan, Masjid & Pusat Pengajian',
    ],
    image: '/assets/aistudio/unnamed__14__d25bc959.webp',
    imageAlt: 'Comforting warm meal freshly prepared by Ajwa Bakery Cafe kitchen',
    leadTime: 'Coordinate delivery date via WhatsApp',
  },
];

export const SOURDOUGH_BENEFITS = [
  {
    title: 'Gentle on Digestion',
    body: 'Slow 14-hour natural fermentation breaks down complex gluten and antinutrients, making every slice lighter and easier on the stomach.',
  },
  {
    title: 'Wild Yeast, Zero Instant Yeast',
    body: 'No commercial yeast or shortcuts. Our living starter develops deep aroma, crisp blistered crust, and a naturally tender open crumb.',
  },
  {
    title: 'Three Clean Ingredients',
    body: 'Just flour, water, and salt — no preservatives or added sugar, naturally nurturing gut-friendly prebiotics.',
  },
  {
    title: 'Lower Glycemic Index',
    body: 'Digested more slowly than standard bread, helping keep energy steady — a thoughtful everyday staple.',
  },
];

export const SOURDOUGH_CARE = [
  {
    title: 'Room Temperature Storage',
    body: 'Best enjoyed fresh within 2 days at room temperature, wrapped gently or cut-side down to preserve the crust.',
  },
  {
    title: 'Chilled & Frozen Keeping',
    body: 'Slice the loaf first and store inside an airtight container in the refrigerator or freezer for up to 1 month.',
  },
  {
    title: 'Reheating to Crispness',
    body: 'Take only the slices you need and warm in a toaster, air fryer, or skillet at 180°C for 1 minute.',
  },
  {
    title: 'Skip the Microwave',
    body: 'Avoid microwaving at any time, as it softens the crust and alters the naturally fermented chewy texture.',
  },
];

export const SOURDOUGH_SPREADS = [
  {
    name: 'Healthy Peanut Butter',
    note: 'Creamy, natural peanut butter made with real ingredients — protein-packed and satisfying.',
  },
  {
    name: 'Ajwa Chili Oil',
    note: 'Fragrant house blend of chili heat and toasted aromatics to lift every warm slice.',
  },
  {
    name: 'Garlic Herb Spread',
    note: 'Rich, savoury, and herby — crafted to pair directly with Country White and Wholemeal loaves.',
  },
];

export const GALLERY_BOARDS: GalleryBoard[] = [
  {
    id: 'special-menu',
    title: 'Taman Melawati Special Menu',
    caption: 'Croissant sandwiches, mushroom soup pairings, BC-Jammers, and affogato available in store.',
    image: '/assets/aistudio/unnamed_710fa6f2.jpg',
  },
  {
    id: 'dine-in-kombo',
    title: 'Dine In & Take Out Kombo',
    caption: 'SoloBreak, SoloLunch (from RM 10–22), and SamaLunch sharing sets (RM 30 & RM 50).',
    image: '/assets/aistudio/remove-the-words-google-maps-the-left-and-right-arrow_59bcacab.jpg',
  },
  {
    id: 'croissant-daily',
    title: 'Croissants Daily Bakes',
    caption: 'Daily rotating flavours including Meatball Marina, Sambal Bilis & Egg, Lemon Meringue, and Biscoff Cream.',
    image: '/assets/aistudio/croissant_3bfc4d77.jpg',
  },
  {
    id: 'sourdough-guide',
    title: 'Sourdough Varieties & Spreads',
    caption: 'Pumpkin, Tempe, Sweet Potato, Wholemeal, White Country, and Jalapeno Cheese loaves.',
    image: '/assets/aistudio/sourdough2_507f8433.jpg',
  },
  {
    id: 'sourdough-care',
    title: 'Kenapa Sourdough & Care Guide',
    caption: 'In-store fermentation philosophy, storage notes, and 180°C reheating tips.',
    image: '/assets/aistudio/sourdough_a5f5b2b1.jpg',
  },
  {
    id: 'gathering-board',
    title: 'Box Gathering Menu',
    caption: 'Full 21-item platter selection — 1 box RM 40, or any 3 boxes RM 110.',
    image: '/assets/aistudio/gathering_b25c395e.jpg',
  },
  {
    id: 'juno-board',
    title: 'Juno Match Gift Box',
    caption: 'Jun4U 17-piece gift box matched with any two Kombo Boxes for RM 100.',
    image: '/assets/aistudio/juno_370ecd40.jpg',
  },
  {
    id: 'infaq-board',
    title: 'Infaq Tulus Program',
    caption: 'Community charity bun packs (MOQ 100 units · RM 250) delivered directly on your behalf.',
    image: '/assets/aistudio/infaq_16d0df07.jpg',
  },
  {
    id: 'syukur-cookies',
    title: 'Kombo Salam Syukur Cookies',
    caption: 'Seasonal cookie jars (1 = RM 28, 4 = RM 100 with gift bag, packet & wish card) and 3-for-RM 110 tins.',
    image: '/assets/aistudio/image_2caf05a2.png',
  },
];

export const CAFE_AMENITIES = [
  {
    heading: 'Service Options',
    items: ['Dine-in', 'Takeaway', 'In-store pick-up', 'Kerbside pickup', 'No-contact delivery', 'In-store shopping'],
  },
  {
    heading: 'Accessibility',
    items: ['Wheelchair-accessible car park', 'Wheelchair-accessible seating', 'Wheelchair-accessible toilet'],
  },
  {
    heading: 'Amenities & Dining',
    items: ['Breakfast & Brunch', 'Specialty Coffee', 'Free Wi-Fi', 'Gender-neutral toilets'],
  },
  {
    heading: 'Payments & Parking',
    items: ['Credit cards', 'Debit cards', 'Free street parking', 'Free parking lot'],
  },
];
