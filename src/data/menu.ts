/**
 * NOVA demo menu.
 * NOVA is a fictional restaurant. Every dish, price and description below is
 * invented for a portfolio project — nothing here can be ordered.
 */

export type MenuCategory = "signature" | "mains" | "starters" | "desserts" | "drinks";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  /** Short line used on cards */
  description: string;
  /** Longer copy shown in the detail modal */
  story: string;
  /** Price in Egyptian pounds */
  price: number;
  image: { src: string; alt: string; isRender?: boolean };
  ingredients: string[];
  allergens: string[];
  pairing?: string;
  prepMinutes: number;
  tags: string[];
  /** Lower = shown earlier when sorted by "Featured" */
  featured: number;
}

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: "signature", label: "Signature Dishes" },
  { id: "mains", label: "Main Courses" },
  { id: "starters", label: "Starters" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" },
];

export const CATEGORY_LABEL: Record<MenuCategory, string> = Object.fromEntries(
  MENU_CATEGORIES.map((c) => [c.id, c.label]),
) as Record<MenuCategory, string>;

export const MENU_ITEMS: MenuItem[] = [
  // ── Signature ─────────────────────────────────────────────
  {
    id: "quantum-garden",
    name: "Quantum Garden",
    category: "signature",
    description: "Cured sea bream, beetroot glass, micro-cress and a smoked plum mirror.",
    story:
      "Our opening statement. Sea bream is cured for 36 hours, then layered over a plum reduction that is smoked tableside under a glass cloche. Each plate is finished with cress grown in our own hydroponic wall.",
    price: 1850,
    image: { src: "/images/menu/quantum-garden.jpg", alt: "Cured fish with micro-cress on a dark plum sauce, plated on a white dish" },
    ingredients: ["Sea bream", "Smoked plum", "Beetroot", "Micro-cress", "Yuzu oil"],
    allergens: ["Fish"],
    pairing: "Sunrise Press",
    prepMinutes: 18,
    tags: ["chef's pick", "light"],
    featured: 1,
  },
  {
    id: "orbit-salmon",
    name: "Orbit Salmon",
    category: "signature",
    description: "Lacquered salmon, spiralised courgette and carrot, lime and charred spinach.",
    story:
      "A Norwegian salmon fillet brushed with a miso-citrus lacquer and torched until it crackles. It sits on a nest of spiralised vegetables that trace the orbit the dish is named after.",
    price: 2150,
    image: { src: "/images/menu/orbit-salmon.jpg", alt: "Glazed salmon fillet on spiralised vegetables on a black plate" },
    ingredients: ["Salmon", "White miso", "Courgette", "Carrot", "Spinach", "Lime"],
    allergens: ["Fish", "Soy"],
    pairing: "Mint Orbit",
    prepMinutes: 22,
    tags: ["signature", "gluten-free"],
    featured: 2,
  },
  {
    id: "eclipse-steak",
    name: "Eclipse Steak Frites",
    category: "signature",
    description: "Flat-iron steak, triple-cooked frites, parsley and black-garlic butter.",
    story:
      "Grain-fed flat-iron, dry-aged for 28 days, seared over charcoal and sliced against the grain. The black-garlic butter melts into the meat as it rests, darkening it like an eclipse.",
    price: 3200,
    image: { src: "/images/menu/eclipse-steak.jpg", alt: "Sliced steak with herb-topped fries on a white plate" },
    ingredients: ["Flat-iron beef", "Potato", "Black garlic", "Butter", "Parsley"],
    allergens: ["Dairy"],
    pairing: "Amber Orbit",
    prepMinutes: 25,
    tags: ["signature", "for meat lovers"],
    featured: 3,
  },

  // ── Mains ─────────────────────────────────────────────────
  {
    id: "nebula-ribs",
    name: "Nebula Glazed Ribs",
    category: "mains",
    description: "Slow-cooked short ribs, date-molasses glaze, pickles and truffle fries.",
    story:
      "Twelve hours at low heat, then glazed with Siwa date molasses and finished over embers. Served on an oak board with house pickles to cut through the richness.",
    price: 1650,
    image: { src: "/images/menu/nebula-ribs.jpg", alt: "Glazed ribs on a wooden board with tomatoes, pickles and fries" },
    ingredients: ["Beef short rib", "Date molasses", "Cucumber pickles", "Potato", "Truffle"],
    allergens: ["Mustard"],
    pairing: "Amber Orbit",
    prepMinutes: 20,
    tags: ["sharing", "smoky"],
    featured: 4,
  },
  {
    id: "ion-tide-sushi",
    name: "Ion Tide Sushi Vessel",
    category: "mains",
    description: "Forty pieces of nigiri and crispy rolls served on a cedar vessel for two.",
    story:
      "A celebration vessel built for the table: salmon and tuna nigiri, tempura prawn rolls and avocado uramaki. Wasabi is grated fresh at the table.",
    price: 2400,
    image: { src: "/images/menu/ion-sushi.jpg", alt: "Wooden sushi boat filled with nigiri and maki rolls" },
    ingredients: ["Salmon", "Tuna", "Prawn", "Sushi rice", "Avocado", "Nori"],
    allergens: ["Fish", "Shellfish", "Sesame", "Soy"],
    pairing: "Mint Orbit",
    prepMinutes: 30,
    tags: ["sharing", "for two"],
    featured: 5,
  },
  {
    id: "saturn-prawn-spaghetti",
    name: "Saturn Prawn Spaghetti",
    category: "mains",
    description: "Tiger prawns, chilli-garlic spaghetti, cherry tomatoes and chives.",
    story:
      "Hand-cut spaghetti tossed in the pan with seared tiger prawns, slow-blistered tomatoes and a chilli-garlic oil we make each morning.",
    price: 1250,
    image: { src: "/images/menu/saturn-pasta.jpg", alt: "Pan of spaghetti with prawns, cherry tomatoes and chives" },
    ingredients: ["Tiger prawns", "Spaghetti", "Cherry tomatoes", "Garlic", "Chilli", "Chives"],
    allergens: ["Shellfish", "Gluten"],
    pairing: "Sunrise Press",
    prepMinutes: 16,
    tags: ["spicy"],
    featured: 6,
  },

  // ── Starters ──────────────────────────────────────────────
  {
    id: "stardust-bowl",
    name: "Stardust Bowl",
    category: "starters",
    description: "Avocado, roasted sweet potato, chickpeas, watermelon radish and tahini.",
    story:
      "A colourful opener built around seasonal produce from farms in Fayoum, finished with a whipped tahini dressing and a pinch of sumac 'stardust'.",
    price: 520,
    image: { src: "/images/menu/stardust-bowl.jpg", alt: "Bowl of avocado, tomatoes, chickpeas, sweet potato and radish" },
    ingredients: ["Avocado", "Sweet potato", "Chickpeas", "Watermelon radish", "Tahini", "Sumac"],
    allergens: ["Sesame"],
    prepMinutes: 10,
    tags: ["vegan", "light"],
    featured: 7,
  },
  {
    id: "aurora-salad",
    name: "Aurora Salad",
    category: "starters",
    description: "Crisp lettuce, olives, walnuts, feta and red onion with pomegranate dressing.",
    story:
      "Our take on a Mediterranean classic: crunchy leaves, toasted walnuts and Egyptian feta, dressed with a pomegranate vinaigrette that glows like the northern lights.",
    price: 450,
    image: { src: "/images/menu/aurora-salad.jpg", alt: "Green salad with olives, walnuts, feta and red onion in a dark bowl" },
    ingredients: ["Lettuce", "Olives", "Walnuts", "Feta", "Red onion", "Pomegranate"],
    allergens: ["Nuts", "Dairy"],
    prepMinutes: 8,
    tags: ["vegetarian"],
    featured: 8,
  },
  {
    id: "meteor-grill-board",
    name: "Meteor Grill Board",
    category: "starters",
    description: "Charcoal chicken and kofta skewers, smoked aubergine, toum and ezme.",
    story:
      "A sharing board straight from the charcoal grill: chicken shish, lamb kofta and smoked aubergine, with our garlic toum and a sharp tomato ezme.",
    price: 750,
    image: { src: "/images/menu/meteor-grill.jpg", alt: "Grilled meat skewers, potatoes and aubergine with dips" },
    ingredients: ["Chicken", "Lamb", "Aubergine", "Potato", "Garlic", "Tomato"],
    allergens: ["Gluten"],
    prepMinutes: 18,
    tags: ["sharing", "smoky"],
    featured: 9,
  },

  // ── Desserts ──────────────────────────────────────────────
  {
    id: "black-hole-cake",
    name: "Black Hole Chocolate",
    category: "desserts",
    description: "Seventy-percent chocolate layers, ganache drip and cocoa nib crunch.",
    story:
      "Dense, dark and impossible to escape. Layers of chocolate sponge and mousse are sealed with a glossy ganache that we pour to order.",
    price: 420,
    image: { src: "/images/menu/black-hole-cake.jpg", alt: "Chocolate layer cake with dripping ganache and piped cream" },
    ingredients: ["Dark chocolate", "Cream", "Eggs", "Cocoa nibs", "Butter"],
    allergens: ["Gluten", "Dairy", "Eggs"],
    pairing: "Amber Orbit",
    prepMinutes: 6,
    tags: ["rich"],
    featured: 10,
  },
  {
    id: "lunar-panna-cotta",
    name: "Lunar Panna Cotta",
    category: "desserts",
    description: "Vanilla bean panna cotta, macerated strawberries and rosemary syrup.",
    story:
      "A pale, trembling moon of vanilla cream, topped with strawberries macerated in rosemary syrup. Light enough to finish any menu.",
    price: 380,
    image: { src: "/images/menu/lunar-panna-cotta.jpg", alt: "Panna cotta jars topped with chopped strawberries" },
    ingredients: ["Cream", "Vanilla", "Strawberries", "Rosemary", "Gelatine"],
    allergens: ["Dairy"],
    prepMinutes: 5,
    tags: ["light", "gluten-free"],
    featured: 11,
  },
  {
    id: "supernova-sorbet",
    name: "Supernova Raspberry Cake",
    category: "desserts",
    description: "Pistachio sponge, mascarpone cream and fresh raspberries.",
    story:
      "Three layers of pistachio sponge with whipped mascarpone and crushed raspberries, crowned with whole berries picked that morning. Light, bright and not too sweet.",
    price: 440,
    image: { src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1200&h=900&q=80", alt: "Slice of layered pistachio cake topped with raspberries on a dark plate" },
    ingredients: ["Pistachio", "Mascarpone", "Raspberries", "Vanilla", "Eggs"],
    allergens: ["Nuts", "Dairy", "Gluten", "Eggs"],
    pairing: "Mint Orbit",
    prepMinutes: 5,
    tags: ["fruity", "chef's pick"],
    featured: 12,
  },

  // ── Drinks ────────────────────────────────────────────────
  {
    id: "amber-orbit",
    name: "Amber Orbit",
    category: "drinks",
    description: "Smoked apple, cinnamon, dried citrus and rosemary over clear ice. Alcohol-free.",
    story:
      "An alcohol-free signature built like an old fashioned: smoked apple shrub, cinnamon bark and bitter orange, stirred and poured over a hand-cut ice block.",
    price: 320,
    image: { src: "/images/menu/amber-orbit.jpg", alt: "Amber drink with ice, dried citrus and rosemary on a wooden tray" },
    ingredients: ["Smoked apple", "Cinnamon", "Bitter orange", "Rosemary"],
    allergens: [],
    prepMinutes: 5,
    tags: ["alcohol-free", "smoky"],
    featured: 13,
  },
  {
    id: "violet-horizon",
    name: "Violet Horizon",
    category: "drinks",
    description: "Blackberry, basil and dried orange over crushed ice. Alcohol-free.",
    story:
      "Muddled blackberries and fresh basil shaken with a little lime and honey, poured over crushed ice and finished with dried orange wheels.",
    price: 290,
    image: { src: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=1200&h=900&q=80", alt: "Deep purple blackberry drink with crushed ice, basil and dried orange slices" },
    ingredients: ["Blackberries", "Basil", "Lime", "Honey", "Dried orange"],
    allergens: [],
    prepMinutes: 5,
    tags: ["alcohol-free", "fruity"],
    featured: 14,
  },
  {
    id: "cyan-pulse",
    name: "Mint Orbit",
    category: "drinks",
    description: "Fresh mint, lime and sparkling water poured over ice. Alcohol-free.",
    story:
      "Our take on a virgin mojito: mint leaves pressed with lime and cane sugar, then topped with chilled sparkling water at the table.",
    price: 260,
    image: { src: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=1200&h=900&q=80", alt: "Sparkling water poured into a glass with fresh mint and a lime wheel" },
    ingredients: ["Mint", "Lime", "Cane sugar", "Sparkling water"],
    allergens: [],
    prepMinutes: 4,
    tags: ["alcohol-free", "refreshing"],
    featured: 15,
  },
  {
    id: "zero-g-spritz",
    name: "Sunrise Press",
    category: "drinks",
    description: "Freshly pressed orange juice with a lemon wheel.",
    story:
      "Egyptian oranges pressed to order, served cold in a tall glass with a wheel of lemon. Simple, bright and the best way to start the evening.",
    price: 220,
    image: { src: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=1200&h=900&q=80", alt: "Tall glass of fresh orange juice with a lemon slice and straw" },
    ingredients: ["Oranges", "Lemon"],
    allergens: [],
    prepMinutes: 3,
    tags: ["fresh juice", "alcohol-free"],
    featured: 16,
  },
];

export function getMenuItem(id: string) {
  return MENU_ITEMS.find((item) => item.id === id);
}
