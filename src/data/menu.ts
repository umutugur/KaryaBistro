// Karya Bistro – Static Menu (en-GB, GBP)
// Note: Lines with // VERIFY are best-effort reads from photo. Please confirm.

export type Product = {
  id: string;
  name: string;
  desc?: string;
  price: number;      // base price in GBP
  category: string;
  imageUrl?: string;  // remote/public URL (fallback)
  imageLocal?: number;   // require(...) result for local asset
  tags?: string[];
};

export const categories = [
  'Breakfast & Brunch',
  'Omelettes',
  'On Muffin',
  'On Toast',
  'Sandwiches',
  'Lunch',
  'Kids Corner',
  'Coffees',
  'Tea Pots',
  'Smoothies',
  'Milkshakes',
  'Fresh Juices / Soft Drinks',
  'Alcohol',
  'Extras',
] as const;

// --- Breakfast / Brunch ---
const breakfast: Product[] = [
  { id:'bf-fryup', name:'Fry Up', desc:'Free range egg, Cumberland sausage, pork bacon, portobello mushrooms, cherry tomato, hash browns, baked beans, white or brown toast', price:10.90, category:'Breakfast & Brunch' }, // VERIFY
  { id:'bf-pancake-dream', name:'Pancake Dream', desc:'Stack of pancakes, 2 fried eggs, bacon, Cumberland sausage, beans, maple syrup', price:11.90, category:'Breakfast & Brunch' }, // VERIFY
  { id:'bf-vegan', name:'Vegan', desc:'Sourdough, avocado, tomato, cucumber, salad, balsamic', price:9.90, category:'Breakfast & Brunch' }, // VERIFY
  { id:'bf-veggie', name:'Vegetarian Breakfast', desc:'Free range egg, veggie sausage, hash browns, beans, mushrooms, tomato, toast', price:10.90, category:'Breakfast & Brunch' }, // VERIFY
  { id:'bf-french-toast-fruit', name:'French Toast (Fruit)', desc:'French toast, fruit, maple syrup, whipped cream', price:11.90, category:'Breakfast & Brunch' }, // VERIFY
  { id:'bf-french-toast-turkey', name:'French Toast (Turkey & Cheese)', desc:'French toast, 2 fried eggs, bacon, Cumberland sausage, beans, toast', price:11.90, category:'Breakfast & Brunch' }, // VERIFY
  { id:'bf-pancakes', name:'Pancakes', desc:'3 pancakes with butter & maple', price:5.50, category:'Breakfast & Brunch' }, // VERIFY
  { id:'bf-poached-eggs', name:'Poached Eggs', desc:'2 poached eggs with toast', price:4.90, category:'Breakfast & Brunch' }, // VERIFY
  { id:'bf-granola', name:'Granola', desc:'Greek yoghurt, seasonal fruits, maple syrup & cream', price:5.90, category:'Breakfast & Brunch' }, // VERIFY
  { id:'bf-shakshuka', name:'Shakshuka', desc:'Eggs in spiced tomato & pepper sauce, toast', price:10.90, category:'Breakfast & Brunch' }, // VERIFY
];

// --- Omelettes (served with bread & fries) ---
const omelettes: Product[] = [
  { id:'om-classic', name:'3 Eggs Omelette', desc:'Choose any two toppings', price:11.90, category:'Omelettes' }, // VERIFY
  // Add-ons:
  { id:'om-addon-bacon', name:'Add-on: Bacon', price:1.50, category:'Extras', tags:['omelette-addon'] }, // VERIFY
  { id:'om-addon-salmon', name:'Add-on: Salmon', price:1.50, category:'Extras', tags:['omelette-addon'] }, // VERIFY
  { id:'om-addon-ham', name:'Add-on: Ham', price:1.50, category:'Extras', tags:['omelette-addon'] }, // VERIFY
  { id:'om-addon-mushroom', name:'Add-on: Mushroom', price:1.50, category:'Extras', tags:['omelette-addon'] }, // VERIFY
  { id:'om-addon-cheddar', name:'Add-on: Cheddar', price:1.50, category:'Extras', tags:['omelette-addon'] }, // VERIFY
  { id:'om-addon-tomato', name:'Add-on: Tomato', price:1.50, category:'Extras', tags:['omelette-addon'] }, // VERIFY
  { id:'om-addon-onion', name:'Add-on: Onion', price:1.50, category:'Extras', tags:['omelette-addon'] }, // VERIFY
  { id:'om-addon-peppers', name:'Add-on: Peppers', price:1.50, category:'Extras', tags:['omelette-addon'] }, // VERIFY
];

// --- On Muffin (Eggs Benedict family) ---
const muffin: Product[] = [
  { id:'mf-benedict', name:'Eggs Benedict', desc:'Poached eggs & hollandaise on English muffin', price:11.90, category:'On Muffin' }, // VERIFY
  { id:'mf-florentine', name:'Eggs Florentine', desc:'Poached eggs, spinach & hollandaise', price:11.90, category:'On Muffin' }, // VERIFY
  { id:'mf-royale', name:'Eggs Royale', desc:'Poached eggs, smoked salmon & hollandaise', price:12.90, category:'On Muffin' }, // VERIFY
];

// --- On Toast ---
const onToast: Product[] = [
  { id:'ot-smashed-avocado', name:'Smashed Avocado', desc:'Sourdough with smashed avocado, lemon, chilli flakes', price:9.90, category:'On Toast' }, // VERIFY
  { id:'ot-eggs-avocado', name:'Eggs & Avocado', desc:'Sourdough, smashed avocado, 2 poached eggs', price:11.90, category:'On Toast' }, // VERIFY
  { id:'ot-scrambled-salmon', name:'Scrambled Eggs & Salmon', desc:'Scrambled eggs and salmon on toast', price:11.90, category:'On Toast' }, // VERIFY
  { id:'ot-mushroom-halloumi', name:'Mushroom & Halloumi', desc:'Garlic mushrooms, grilled halloumi on toast', price:10.90, category:'On Toast' }, // VERIFY
  { id:'ot-halloumi-avocado', name:'Halloumi & Avocado', desc:'Grilled halloumi, avocado, chilli jam', price:10.90, category:'On Toast' }, // VERIFY
];

// --- Sandwiches (served with side salad) ---
const sandwiches: Product[] = [
  { id:'sw-cheese-ciabatta', name:'Simply Cheese Ciabatta', desc:'Cheddar cheese on ciabatta with side salad', price:5.90, category:'Sandwiches' }, // VERIFY
  { id:'sw-chicken-club', name:'Chicken Club Ciabatta', desc:'Chicken, bacon, lettuce, tomato, mayo', price:7.90, category:'Sandwiches' }, // VERIFY
  { id:'sw-mediterranean', name:'Mediterranean', desc:'Grilled aubergine, mozzarella, pesto, sun-dried tomato', price:7.50, category:'Sandwiches' }, // VERIFY
  { id:'sw-tuna-mayo', name:'Tuna Mayo', desc:'Tuna, sweetcorn, mayo, rocket', price:6.90, category:'Sandwiches' }, // VERIFY
  { id:'sw-salmon-bagel', name:'Smoked Salmon Bagel', desc:'Smoked salmon, cream cheese, rocket', price:7.90, category:'Sandwiches' }, // VERIFY
  { id:'sw-halloumi-wrap', name:'Halloumi Wrap', desc:'Grilled halloumi, lettuce, tomato', price:6.90, category:'Sandwiches' }, // VERIFY
];

// --- Lunch (mains/salads) ---
const lunch: Product[] = [
  { id:'ln-chicken-burger', name:'Chicken Burger', desc:'Marinated chicken fillet, lettuce, tomato, fries', price:13.90, category:'Lunch' }, // VERIFY
  { id:'ln-beef-burger', name:'Beef Burger', desc:'Beef patty, cheddar, lettuce, tomato, fries', price:13.90, category:'Lunch' }, // VERIFY
  { id:'ln-salmon-salad', name:'Salmon Salad', desc:'Smoked salmon, avocado, rocket, lemon', price:10.90, category:'Lunch' }, // VERIFY
  { id:'ln-halloumi-salad', name:'Halloumi Salad', desc:'Grilled halloumi, mixed greens, olives', price:9.90, category:'Lunch' }, // VERIFY
  { id:'ln-chicken-salad', name:'Chicken Salad', desc:'Chicken, salad mix, cucumber, olives', price:10.90, category:'Lunch' }, // VERIFY
];

// --- Kids Corner ---
const kids: Product[] = [
  { id:'kd-breakfast', name:'Kids Breakfast', desc:'Small breakfast, egg, baked beans, toast', price:6.50, category:'Kids Corner' }, // VERIFY
  { id:'kd-pancakes', name:'Mini Pancakes', desc:'3 pancakes with maple & fruit', price:5.90, category:'Kids Corner' }, // VERIFY
  { id:'kd-omelette', name:'Kids Omelette', desc:'2 eggs, cheese, cucumber', price:5.90, category:'Kids Corner' }, // VERIFY
  { id:'kd-fish-n-chips', name:'Fish & Chips', desc:'Kids fish fingers and chips', price:7.00, category:'Kids Corner' }, // VERIFY
  { id:'kd-toast', name:'Kids Toast', desc:'Cheddar cheese toast & cucumber', price:4.90, category:'Kids Corner' }, // VERIFY
];

// --- Coffees ---
const coffees: Product[] = [
  { id:'cf-espresso', name:'Espresso', price:3.00, category:'Coffees' }, // VERIFY
  { id:'cf-americano', name:'Americano', price:3.00, category:'Coffees' }, // VERIFY
  { id:'cf-flatwhite', name:'Flat White', price:3.50, category:'Coffees' }, // VERIFY
  { id:'cf-latte', name:'Latte', price:3.50, category:'Coffees' }, // VERIFY
  { id:'cf-cappuccino', name:'Cappuccino', price:3.50, category:'Coffees' }, // VERIFY
  { id:'cf-mocha', name:'Mocha', price:4.00, category:'Coffees' }, // VERIFY
  { id:'cf-hot-choc', name:'Hot Chocolate', price:3.50, category:'Coffees' }, // VERIFY
  { id:'cf-turmeric-latte', name:'Turmeric Latte', price:3.50, category:'Coffees' }, // VERIFY
  { id:'cf-extra-shot', name:'Extra Shot', price:0.55, category:'Extras', tags:['coffee-addon'] }, // VERIFY
];

// --- Tea Pots ---
const teas: Product[] = [
  { id:'tea-english-breakfast', name:'English Breakfast (Pot)', price:3.00, category:'Tea Pots' }, // VERIFY
  { id:'tea-earl-grey', name:'Earl Grey (Pot)', price:3.00, category:'Tea Pots' }, // VERIFY
  { id:'tea-green', name:'Green Tea (Pot)', price:3.00, category:'Tea Pots' }, // VERIFY
  { id:'tea-chamomile', name:'Chamomile (Pot)', price:3.00, category:'Tea Pots' }, // VERIFY
  { id:'tea-rooibos', name:'Rooibos (Pot)', price:3.00, category:'Tea Pots' }, // VERIFY
  { id:'tea-lemon-ginger', name:'Lemon & Ginger (Pot)', price:3.00, category:'Tea Pots' }, // VERIFY
];

// --- Smoothies & Milkshakes ---
const smoothies: Product[] = [
  { id:'sm-raspberry-dream', name:'Raspberry Dream', price:4.50, category:'Smoothies' }, // VERIFY
  { id:'sm-summer-revive', name:'Summer Revive', price:4.50, category:'Smoothies' }, // VERIFY
  { id:'sm-berry-burst', name:'Berry Burst', price:4.50, category:'Smoothies' }, // VERIFY
];
const milkshakes: Product[] = [
  { id:'ms-strawberry', name:'Strawberries Milkshake', price:4.50, category:'Milkshakes' }, // VERIFY
  { id:'ms-banana', name:'Banana Milkshake', price:4.50, category:'Milkshakes' }, // VERIFY
  { id:'ms-chocolate', name:'Chocolate Milkshake', price:4.50, category:'Milkshakes' }, // VERIFY
  { id:'ms-vanilla', name:'Vanilla Milkshake', price:4.50, category:'Milkshakes' }, // VERIFY
];

// --- Soft Drinks / Juices ---
const drinks: Product[] = [
  { id:'sd-coca', name:'Coca-Cola', price:2.50, category:'Fresh Juices / Soft Drinks' }, // VERIFY
  { id:'sd-dietcoke', name:'Diet Coke', price:2.50, category:'Fresh Juices / Soft Drinks' }, // VERIFY
  { id:'sd-sanpellegrino', name:'San Pellegrino', price:2.50, category:'Fresh Juices / Soft Drinks' }, // VERIFY
  { id:'sd-water', name:'Mineral Water', price:2.50, category:'Fresh Juices / Soft Drinks' }, // VERIFY
  { id:'sd-apple', name:'Apple Juice', price:3.00, category:'Fresh Juices / Soft Drinks' }, // VERIFY
  { id:'sd-orange', name:'Fresh Orange Juice', price:3.50, category:'Fresh Juices / Soft Drinks' }, // VERIFY
  { id:'sd-coconut', name:'Coconut Water', price:3.00, category:'Fresh Juices / Soft Drinks' }, // VERIFY
];

// --- Alcohol ---
const alcohol: Product[] = [
  { id:'al-corona', name:'Corona', price:5.00, category:'Alcohol' }, // VERIFY
  { id:'al-efes', name:'Efes', price:5.00, category:'Alcohol' }, // VERIFY
  { id:'al-red-wine-g', name:'Red Wine (Glass)', price:6.00, category:'Alcohol' }, // VERIFY
  { id:'al-white-wine-g', name:'White Wine (Glass)', price:6.00, category:'Alcohol' }, // VERIFY
  { id:'al-rose-wine-g', name:'Rosé Wine (Glass)', price:6.00, category:'Alcohol' }, // VERIFY
  { id:'al-red-wine-b', name:'Red Wine (Bottle)', price:20.00, category:'Alcohol' }, // VERIFY
  { id:'al-white-wine-b', name:'White Wine (Bottle)', price:20.00, category:'Alcohol' }, // VERIFY
  { id:'al-rose-wine-b', name:'Rosé Wine (Bottle)', price:20.00, category:'Alcohol' }, // VERIFY
];

// --- Extras (general sides) ---
const extras: Product[] = [
  { id:'ex-egg', name:'Egg (fried, poached, scrambled)', price:2.00, category:'Extras' }, // VERIFY
  { id:'ex-veggie-sausage', name:'Vegetarian Sausage', price:2.00, category:'Extras' }, // VERIFY
  { id:'ex-bacon', name:'Bacon', price:2.00, category:'Extras' }, // VERIFY
  { id:'ex-avocado', name:'Crushed Avocado', price:2.00, category:'Extras' }, // VERIFY
  { id:'ex-smoked-salmon', name:'Smoked Salmon', price:3.00, category:'Extras' }, // VERIFY
  { id:'ex-glutenfree-bread', name:'Gluten Free Bread', price:2.00, category:'Extras' }, // VERIFY
  { id:'ex-beans', name:'Beans', price:2.00, category:'Extras' }, // VERIFY
  { id:'ex-hummus', name:'Hummus', price:2.00, category:'Extras' }, // VERIFY
  { id:'ex-mix-salad', name:'Mix Salad', price:2.50, category:'Extras' }, // VERIFY
  { id:'ex-grilled-halloumi', name:'Grilled Halloumi', price:3.00, category:'Extras' }, // VERIFY
  { id:'ex-portobello', name:'Portobello Mushroom', price:2.00, category:'Extras' }, // VERIFY
  { id:'ex-fries', name:'Fries', price:2.50, category:'Extras' }, // VERIFY
  { id:'ex-feta', name:'Feta Cheese', price:2.00, category:'Extras' }, // VERIFY
  { id:'ex-turkey-rashers', name:'Turkey Rashers', price:2.50, category:'Extras' }, // VERIFY
];

// ===== Stable, food-accurate images (Unsplash static IDs) =====
const U = (id: string) => `https://images.unsplash.com/${id}?w=800&q=80&auto=format&fit=crop`;

const REMOTE_IMAGE_BY_ID: Record<string,string> = {
  // Breakfast & Brunch
  'bf-fryup': U('photo-1627308595229-7830a5c91f9f'),
  'bf-pancake-dream': U('photo-1587731636093-1ff9c469f6c1'),
  'bf-vegan': U('photo-1525351484163-7529414344d8'),
  'bf-veggie': U('photo-1604908177079-6c3e3b3f7e61'),
  'bf-french-toast-fruit': U('photo-1550993291-2656f1a6a8e8'),
  'bf-french-toast-turkey': U('photo-1550317138-10000687a72b'),
  'bf-pancakes': U('photo-1504754524776-8f4f37790ca0'),
  'bf-poached-eggs': U('photo-1515003197210-e0cd71810b5f'),
  'bf-granola': U('photo-1505575967455-40e256f73376'),
  'bf-shakshuka': U('photo-1589308078059-be1415eab4c3'),

  // Omelette
  'om-classic': U('photo-1512058564366-18510be2db19'),

  // On Muffin
  'mf-benedict': U('photo-1523986371872-9d3ba2e2b1d9'),
  'mf-florentine': U('photo-1512621776951-a57141f2eefd'),
  'mf-royale': U('photo-1542691457-cbe4df041eb2'),

  // On Toast
  'ot-smashed-avocado': U('photo-1481070555726-e2fe8357725c'),
  'ot-eggs-avocado': U('photo-1525351484163-7529414344d8'),
  'ot-scrambled-salmon': U('photo-1496412705862-e0088f16f791'),
  'ot-mushroom-halloumi': U('photo-1493770348161-369560ae357d'),
  'ot-halloumi-avocado': U('photo-1526318472351-c75fcf070305'),

  // Sandwiches
  'sw-cheese-ciabatta': U('photo-1544025162-d76694265947'),
  'sw-chicken-club': U('photo-1603048297172-c92544798f87'),
  'sw-mediterranean': U('photo-1544025162-d76694265947'),
  'sw-tuna-mayo': U('photo-1512621776951-a57141f2eefd'),
  'sw-salmon-bagel': U('photo-1523986371872-9d3ba2e2b1d9'),
  'sw-halloumi-wrap': U('photo-1540189549336-e6e99c3679fe'),

  // Lunch
  'ln-chicken-burger': U('photo-1550547660-d9450f859349'),
  'ln-beef-burger': U('photo-1550547660-9993c6f31b72'),
  'ln-salmon-salad': U('photo-1512621776951-a57141f2eefd'),
  'ln-halloumi-salad': U('photo-1512621776951-a57141f2eefd'),
  'ln-chicken-salad': U('photo-1512621776951-a57141f2eefd'),

  // Kids Corner
  'kd-breakfast': U('photo-1523986371872-9d3ba2e2b1d9'),
  'kd-pancakes': U('photo-1504754524776-8f4f37790ca0'),
  'kd-omelette': U('photo-1512058564366-18510be2db19'),
  'kd-fish-n-chips': U('photo-1579208570378-8c970854bc23'),
  'kd-toast': U('photo-1550317138-10000687a72b'),

  // Coffees
  'cf-espresso': U('photo-1517705008128-361805f42e86'),
  'cf-americano': U('photo-1509042239860-f550ce710b93'),
  'cf-flatwhite': U('photo-1509042239860-f550ce710b93'),
  'cf-latte': U('photo-1498804103079-a6351b050096'),
  'cf-cappuccino': U('photo-1470337458703-46ad1756a187'),
  'cf-mocha': U('photo-1504754524776-8f4f37790ca0'),
  'cf-hot-choc': U('photo-1511920170033-f8396924c348'),
  'cf-turmeric-latte': U('photo-1541782814455-c4b8ce090aba'),

  // Tea Pots
  'tea-english-breakfast': U('photo-1451748266019-ff2c54f06d11'),
  'tea-earl-grey': U('photo-1497534446932-c925b458314e'),
  'tea-green': U('photo-1518831959641-2f3f73f0f4c3'),
  'tea-chamomile': U('photo-1505577058444-a3dab90d4253'),
  'tea-rooibos': U('photo-1513635269975-59663e0ac1ad'),
  'tea-lemon-ginger': U('photo-1464305795204-6f5bbfc7fb81'),

  // Smoothies
  'sm-raspberry-dream': U('photo-1542444459-db63c8ae08cb'),
  'sm-summer-revive': U('photo-1505250469679-203ad9ced0cb'),
  'sm-berry-burst': U('photo-1512621776951-a57141f2eefd'),

  // Milkshakes
  'ms-strawberry': U('photo-1509408426531-236a0c4ac63d'),
  'ms-banana': U('photo-1563805042-7684c019e1cb'),
  'ms-chocolate': U('photo-1587300003388-59208cc962cb'),
  'ms-vanilla': U('photo-1532634726-8b9fb99825c7'),

  // Soft Drinks
  'sd-coca': U('photo-1566843972141-b9eb3b0a2405'),
  'sd-dietcoke': U('photo-1580910051074-7429c3382a3a'),
  'sd-sanpellegrino': U('photo-1604908554027-236a2255a603'),
  'sd-water': U('photo-1502741338009-cac2772e18bc'),
  'sd-apple': U('photo-1510626176961-4b57d4fbad03'),
  'sd-orange': U('photo-1497534446932-c925b458314e'),
  'sd-coconut': U('photo-1502741338009-cac2772e18bc'),

  // Alcohol
  'al-corona': U('photo-1532634896-26909d0d4b6a'),
  'al-efes': U('photo-1532634896-26909d0d4b6a'),
  'al-red-wine-g': U('photo-1510626176961-4b57d4fbad03'),
  'al-white-wine-g': U('photo-1510626176961-4b57d4fbad03'),
  'al-rose-wine-g': U('photo-1510626176961-4b57d4fbad03'),
  'al-red-wine-b': U('photo-1535498730771-e735b998cd64'),
  'al-white-wine-b': U('photo-1535498730771-e735b998cd64'),
  'al-rose-wine-b': U('photo-1535498730771-e735b998cd64'),
};

const FALLBACK = U('photo-1544025162-d76694265947'); // generic fallback

const assignImages = <T extends Product>(arr: T[]): T[] =>
  arr.map(p => ({ ...p, imageUrl: REMOTE_IMAGE_BY_ID[p.id] ?? p.imageUrl ?? FALLBACK }));

// --- Local assets binding (generated by scripts/gen-images.mjs) ---
import { IMAGE_BY_ID as LOCAL_IMAGE_BY_ID } from './images';

const attachLocalImages = <T extends Product>(arr: T[]): T[] =>
  arr.map(p => ({
    ...p,
    imageLocal: (LOCAL_IMAGE_BY_ID as Record<string, number>)[p.id] ?? p.imageLocal,
  }));

// ---- Final export: remote fallback + local override ----
const baseProducts: Product[] = assignImages([
  ...breakfast, ...omelettes, ...muffin, ...onToast, ...sandwiches,
  ...lunch, ...kids, ...coffees, ...teas, ...smoothies, ...milkshakes,
  ...drinks, ...alcohol, ...extras,
]);

export const products: Product[] = attachLocalImages(baseProducts);
