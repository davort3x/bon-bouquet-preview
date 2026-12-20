/**
 * Bon Bouquet Café — Single Source of Truth Data Module
 * Verified from live cafebonbouquet.com menu PNGs, upsunhotel.com/bon-bouquet,
 * Resy, and Google Business Profile (audited 2026-12-19).
 * Shared across the Flagship Website and Bon Bouquet Premium App PWA.
 */

export const BRAND = {
  name: 'Bon Bouquet Café',
  shortName: 'Bon Bouquet',
  tagline: 'A little Paris. A little Miami.',
  subtagline: 'French-inspired brunch & specialty coffee rooted in two decades of Turkish bakery craft.',
  email: 'hello@bbcafemiami.com',
  instagram: 'https://www.instagram.com/bonbouquetcafe/',
  facebook: 'https://www.facebook.com/bonbouquetcafe/',
  serviceChargeNote: 'Please note that an 18% service charge is added to dine-in checks.',
  photoLattePrice: 2.0,
  photoLatteNote: 'Print any photo on your coffee foam for $2. Printed coffees are non-refundable.',
  conceptDisclaimer: 'Private TETT.digital Concept Preview · Editorial visuals shown for demonstration until original photography is provided.'
};

export const LOCATIONS = [
  {
    id: 'mid-beach',
    name: 'Bon Bouquet Mid Beach',
    shortName: 'Mid Beach',
    district: 'Faena District · Indian Creek',
    address: '3865 Indian Creek Dr, Miami Beach, FL 33140',
    street: '3865 Indian Creek Dr',
    cityStateZip: 'Miami Beach, FL 33140',
    phone: '(305) 918-1619',
    phoneHref: 'tel:+13059181619',
    hours: 'Daily · 7:00 AM – 5:00 PM',
    hoursNote: 'Verify holiday & GBP hours with owner',
    pickupEstimate: '10–14 min',
    googleRating: 4.9,
    googleReviews: 9661,
    googleSourceDate: 'Dec 2026',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bon+Bouquet+Cafe+3865+Indian+Creek+Dr+Miami+Beach+FL+33140',
    bookingProvider: 'Resy & OpenTable',
    bookingUrl: 'https://resy.com/cities/miami-fl/venues/bon-bouquet-cafe',
    highlights: ['Original Flagship', 'Indoor & Patio Seating', 'Photo Latte Bar', 'Walk-ins Welcome'],
    image: '../assets/real/midbeach_patio.webp',
    secondaryImage: '../assets/real/midbeach_sign.webp',
    description: 'Our original Indian Creek café steps from the Faena District — sunlit Parisian patio, Belgian chocolate crêpes, and custom Photo Lattes.'
  },
  {
    id: 'south-beach',
    name: 'Bon Bouquet South Beach',
    shortName: 'South Beach',
    district: 'Upsun Hotel · 5th Street',
    address: '803 5th St, Miami Beach, FL 33139',
    street: '803 5th St',
    cityStateZip: 'Miami Beach, FL 33139',
    phone: '(786) 228-4244',
    phoneHref: 'tel:+17862284244',
    hours: 'Daily · 7:00 AM – 5:00 PM',
    hoursNote: 'Located at Upsun Hotel',
    pickupEstimate: '8–12 min',
    googleRating: 4.9,
    googleReviews: 2225,
    googleSourceDate: 'Dec 2026',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bon+Bouquet+Cafe+803+5th+St+Miami+Beach+FL+33139',
    bookingProvider: 'OpenTable',
    bookingUrl: 'https://www.cafebonbouquet.com/reserve',
    highlights: ['At Upsun Hotel', '8 Min from the Beach', 'Group Brunch & Events', 'Photo Latte Bar'],
    image: '../assets/real/ig_southbeach_facade.webp',
    secondaryImage: '../assets/real/southbeach_neon.webp',
    description: 'Bright South Beach brunch sanctuary inside Upsun Hotel on 5th Street — floral-wrapped columns and sunlit mornings before the beach.'
  }
];

export const MENU_CATEGORIES = [
  { id: 'signatures', label: 'Signatures', subtitle: 'Most loved across Mid Beach & South Beach' },
  { id: 'crepes', label: 'Crepes', subtitle: 'Handcrafted sweet & savory · Gluten-free batter available on request' },
  { id: 'benedicts', label: 'Benedicts & Toasts', subtitle: 'Poached eggs, hollandaise & artisan sourdough' },
  { id: 'sweet', label: 'French Toast & Pancakes', subtitle: 'Crafted with Callebaut Belgian chocolate' },
  { id: 'sandwiches', label: 'Sandwiches & Paninis', subtitle: 'Served on croissant, bagel, or warm ciabatta' },
  { id: 'coffee', label: 'Coffee & Specialties', subtitle: 'Double-shot espresso · Print any photo on foam +$2' },
  { id: 'pastries', label: 'Pastries & Beignets', subtitle: 'Baked fresh · New Orleans beignets made to order (+20 min)' },
  { id: 'mimosas', label: 'Mimosas & Smoothies', subtitle: 'Brunch pours & 20oz blended fruit smoothies' }
];

export const MENU_ITEMS = [
  // CREPES
  {
    id: 'crepe-deluxe',
    category: 'crepes',
    signature: true,
    badge: 'House Famous · For Two',
    name: 'Crepe Deluxe',
    description: 'Fresh bananas, Nutella, strawberries, crushed pistachio, and warm white chocolate dip.',
    price: 27.99,
    dietary: ['GF on request'],
    image: '../assets/real/ig_strawberry_crepe.webp'
  },
  {
    id: 'crepe-strawberry-nutella',
    category: 'crepes',
    signature: false,
    name: 'Strawberry & Nutella Crepe',
    description: 'Fresh sliced strawberries, Nutella, powdered sugar, chocolate drizzle, and whipped cream.',
    price: 18.99,
    dietary: ['GF on request'],
    image: '../assets/real/ig_strawberry_crepe.webp'
  },
  {
    id: 'crepe-triple-berry',
    category: 'crepes',
    signature: false,
    name: 'Triple Berry Crepe',
    description: 'Raspberries, blueberries, blackberries, sweet cream cheese, honey, powdered sugar, whipped cream.',
    price: 18.99,
    dietary: ['GF on request']
  },
  {
    id: 'crepe-pb-banana',
    category: 'crepes',
    signature: false,
    name: 'PB & Banana Crepe',
    description: 'Sliced bananas, creamy peanut butter, powdered sugar, honey, and whipped cream.',
    price: 18.99,
    dietary: ['GF on request']
  },
  {
    id: 'crepe-turkey-brie',
    category: 'crepes',
    signature: false,
    name: 'Turkey & Brie Crepe',
    description: 'Melted brie cheese, soft scrambled eggs, roasted turkey, and house garlic aioli.',
    price: 19.99,
    dietary: ['GF on request']
  },
  {
    id: 'crepe-smoked-salmon',
    category: 'crepes',
    signature: false,
    name: 'Smoked Salmon Crepe',
    description: 'Smoked salmon, brie, cream cheese, red onion, capers, fresh spinach, and bright lemon.',
    price: 21.99,
    dietary: ['GF on request']
  },
  {
    id: 'crepe-veggie',
    category: 'crepes',
    signature: false,
    name: 'Veggie Crepe',
    description: 'Red onion, spinach, sautéed mushrooms, black olives, tomatoes, poppy seed dressing.',
    price: 18.99,
    dietary: ['GF on request']
  },

  // BENEDICTS & TOASTS
  {
    id: 'benedict-royale',
    category: 'benedicts',
    signature: true,
    badge: 'Brunch Favorite',
    name: 'Eggs Benedict Royale',
    description: 'Toasted English muffin, smoked salmon, two poached eggs, hollandaise, capers, fresh dill, lemon & breakfast potatoes.',
    price: 22.99,
    image: '../assets/real/brunch_terrazzo.webp'
  },
  {
    id: 'benedict-turkey',
    category: 'benedicts',
    signature: false,
    name: 'Roasted Turkey Benedict',
    description: 'Roasted turkey, sliced avocado, two poached eggs, velvety hollandaise, fresh chives & breakfast potatoes.',
    price: 20.99
  },
  {
    id: 'benedict-florentine',
    category: 'benedicts',
    signature: false,
    name: 'Florentine Benedict',
    description: 'Avocado, sautéed spinach, two poached eggs, hollandaise, paprika & breakfast potatoes.',
    price: 18.99
  },
  {
    id: 'toast-avocado',
    category: 'benedicts',
    signature: false,
    name: 'Avocado Toast',
    description: 'Multigrain or sourdough with smashed avocado, lime, two fried eggs, balsamic drizzle, sautéed spinach, mushrooms & grilled tomato.',
    price: 18.99,
    dietary: ['GF option']
  },
  {
    id: 'toast-turkey-tartine',
    category: 'benedicts',
    signature: false,
    name: 'Turkey Tartine',
    description: 'Sliced turkey, garlic aioli, melted provolone, ripe tomatoes, and sunny-side-up eggs.',
    price: 18.99,
    dietary: ['GF option']
  },
  {
    id: 'toast-caprese',
    category: 'benedicts',
    signature: false,
    name: 'Caprese Toast',
    description: 'Fresh mozzarella, basil pesto, ripe tomatoes, fresh basil leaves, and balsamic glaze.',
    price: 16.99,
    dietary: ['GF option']
  },

  // FRENCH TOAST & PANCAKES
  {
    id: 'pancakes-paris-with-love',
    category: 'sweet',
    signature: true,
    badge: 'For Two · Belgian Chocolate',
    name: 'From Paris With Love',
    description: '16 fluffy mini pancakes served with fresh strawberries, bananas, peanut butter, and warm Callebaut white & milk chocolate dips.',
    price: 29.99,
    image: '../assets/real/paris_with_love.webp'
  },
  {
    id: 'french-toast-nutella',
    category: 'sweet',
    signature: true,
    badge: 'Signature Sweet',
    name: 'Stuffed Nutella French Toast',
    description: 'Thick brioche stuffed with Nutella, crowned with fresh bananas, strawberries, and Belgian chocolate drizzle.',
    price: 21.99,
    image: '../assets/real/ig_nutella_french_toast_fork.webp'
  },
  {
    id: 'french-toast-classic',
    category: 'sweet',
    signature: false,
    name: 'The Classic French Toast',
    description: 'Golden brioche with fresh seasonal berries, powdered sugar, pure maple syrup, and whipped cream.',
    price: 19.99
  },
  {
    id: 'pancakes-chocolate-fall',
    category: 'sweet',
    signature: false,
    name: 'Chocolate Fall Pancakes',
    description: 'Buttermilk stack layered with bananas, strawberries, white & dark Callebaut chocolate, and crushed pistachio.',
    price: 22.99
  },
  {
    id: 'pancakes-blueberry-ricotta',
    category: 'sweet',
    signature: false,
    name: 'Blueberry Ricotta Pancakes',
    description: 'Light ricotta pancakes studded with sweet blueberries and finished with whipped butter.',
    price: 20.99
  },

  // SANDWICHES & PANINIS
  {
    id: 'sandwich-salmon',
    category: 'sandwiches',
    signature: false,
    name: 'Smoked Salmon Croissant',
    description: 'Buttery croissant or bagel with smoked salmon, cream cheese, capers, red onion, fresh dill, and lemon. Served with potatoes or salad.',
    price: 19.99
  },
  {
    id: 'sandwich-steak',
    category: 'sandwiches',
    signature: false,
    name: 'Steak & Pesto Sandwich',
    description: 'Seared steak, egg, melted cheese, and basil pesto on croissant or bagel with breakfast potatoes or side salad.',
    price: 19.99
  },
  {
    id: 'sandwich-turkey',
    category: 'sandwiches',
    signature: false,
    name: 'Turkey Breakfast Croissant',
    description: 'Roasted turkey, cream cheese, tomato, melted cheese, and fluffy egg.',
    price: 18.99
  },
  {
    id: 'panini-chicken',
    category: 'sandwiches',
    signature: false,
    name: 'Chicken Pesto Panini',
    description: 'Grilled chicken, pesto sauce, spinach, tomatoes, and melted provolone on warm ciabatta.',
    price: 20.99
  },
  {
    id: 'panini-steak',
    category: 'sandwiches',
    signature: false,
    name: 'Steak Ciabatta Panini',
    description: 'Tender steak, tomatoes, spinach, provolone cheese, and basil pesto on pressed ciabatta.',
    price: 22.99
  },

  // COFFEE & SPECIALTIES
  {
    id: 'coffee-photo-latte',
    category: 'coffee',
    signature: true,
    badge: 'Signature Experience · +$2 Print',
    name: 'Personalized Photo Latte',
    description: 'Velvety double-shot latte crowned with your own photo printed in natural espresso extract on silky microfoam.',
    price: 8.50,
    isDrink: true,
    image: '../assets/real/photo_latte_crepe.webp'
  },
  {
    id: 'coffee-rose-latte',
    category: 'coffee',
    signature: true,
    badge: 'Floral Favorite',
    name: 'Rose Latte',
    description: 'Double-shot espresso infused with delicate rose botanicals and steamed milk (16oz $7.50 · 20oz $8.50, hot or iced).',
    price: 7.50,
    isDrink: true,
    image: '../assets/real/paris_with_love.webp'
  },
  {
    id: 'coffee-matcha',
    category: 'coffee',
    signature: false,
    name: 'Matcha Latte',
    description: 'Ceremonial-style matcha whisked with milk of choice, served hot or over ice (16oz $6.50 · 20oz $7.50).',
    price: 6.50,
    isDrink: true
  },
  {
    id: 'coffee-parisian-hot-choc',
    category: 'coffee',
    signature: false,
    name: 'Parisian Hot Chocolate',
    description: 'Rich, velvety European-style melted Belgian chocolate served warm.',
    price: 12.99,
    isDrink: true
  },
  {
    id: 'coffee-flat-white',
    category: 'coffee',
    signature: false,
    name: 'Flat White',
    description: 'Double espresso folded into glossy microfoam.',
    price: 5.50,
    isDrink: true
  },
  {
    id: 'coffee-cappuccino',
    category: 'coffee',
    signature: false,
    name: 'Cappuccino',
    description: 'Double-shot espresso balanced with thick steamed milk foam.',
    price: 6.50,
    isDrink: true
  },
  {
    id: 'coffee-cortado',
    category: 'coffee',
    signature: false,
    name: 'Cortado',
    description: 'Equal parts rich double espresso and warm steamed milk.',
    price: 4.50,
    isDrink: true
  },

  // PASTRIES & BEIGNETS
  {
    id: 'pastry-beignets-5',
    category: 'pastries',
    signature: true,
    badge: 'Made to Order · +20 min',
    name: 'New Orleans Beignets With a Twist (5 pcs)',
    description: 'Pillowy warm beignets fried fresh to order and dusted generously with powdered sugar (10 pcs $18.99).',
    price: 9.99
  },
  {
    id: 'pastry-bomboloni',
    category: 'pastries',
    signature: false,
    name: 'Bomboloni (5 pcs)',
    description: 'Golden artisan Italian-style doughnut bites (10 pcs $17.99).',
    price: 9.99
  },
  {
    id: 'pastry-nutella-croissant',
    category: 'pastries',
    signature: false,
    name: 'Nutella Croissant',
    description: 'Flaky French-style butter croissant generously filled with Nutella.',
    price: 5.99
  },
  {
    id: 'pastry-croissant',
    category: 'pastries',
    signature: false,
    name: 'Butter Croissant',
    description: 'Crisp laminated layers baked golden every morning.',
    price: 4.99
  },

  // MIMOSAS & SMOOTHIES
  {
    id: 'mimosa-bottomless',
    category: 'mimosas',
    signature: false,
    badge: 'Per Person',
    name: 'Bottomless Mimosa or Bellini',
    description: 'Chilled sparkling brunch pours served tableside for a leisurely Miami Beach morning.',
    price: 35.00,
    isDrink: true
  },
  {
    id: 'mimosa-glass',
    category: 'mimosas',
    signature: false,
    name: 'Mimosa or Bellini Glass',
    description: 'Fresh orange juice or peach purée topped with crisp sparkling wine.',
    price: 11.99,
    isDrink: true
  },
  {
    id: 'smoothie-berryland',
    category: 'mimosas',
    signature: false,
    name: 'Berryland Smoothie (20oz)',
    description: 'Chilled mixed-berry blend crafted fresh to order.',
    price: 11.99,
    isDrink: true
  },
  {
    id: 'smoothie-protein',
    category: 'mimosas',
    signature: false,
    name: 'Protein Bomb Smoothie (20oz)',
    description: 'Post-beach energizing protein blend.',
    price: 12.99,
    isDrink: true
  }
];

export const DRINK_MODIFIERS = [
  { id: 'oat', label: 'Oat Milk', price: 0.50 },
  { id: 'almond', label: 'Almond Milk', price: 0.50 },
  { id: 'extra-shot', label: 'Extra Espresso Shot', price: 1.00 },
  { id: 'vanilla-syrup', label: 'Vanilla Syrup', price: 0.50 },
  { id: 'photo-print', label: 'Photo Latte Foam Print', price: 2.00 }
];
