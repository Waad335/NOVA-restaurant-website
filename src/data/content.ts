/** Fictional editorial content for the NOVA demo. */

export interface SignatureDish {
  id: string;
  index: string;
  name: string;
  kicker: string;
  copy: string;
  image: { src: string; alt: string };
  notes: string[];
}

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: "orbit-salmon",
    index: "I",
    name: "Orbit Salmon",
    kicker: "Fire · Citrus · Orbit",
    copy:
      "Torched until the lacquer crackles, then set on a spiral of garden vegetables that traces its own small orbit around the plate.",
    image: { src: "/images/hero-salmon.jpg", alt: "Glazed salmon fillet with spiralised vegetables on a black plate" },
    notes: ["Miso-citrus lacquer", "36-hour cure", "Torched tableside"],
  },
  {
    id: "quantum-garden",
    index: "II",
    name: "Quantum Garden",
    kicker: "Smoke · Plum · Cress",
    copy:
      "Cured sea bream, a smoked plum mirror and cress picked from our hydroponic wall minutes before service. Revealed from beneath a cloche of smoke.",
    image: { src: "/images/signature-garden.jpg", alt: "Fine-dining plate of cured fish and micro-cress on a candlelit table" },
    notes: ["Smoked under glass", "Hydroponic cress", "Plum reduction"],
  },
  {
    id: "eclipse-steak",
    index: "III",
    name: "Eclipse Steak",
    kicker: "Ember · Black garlic · Butter",
    copy:
      "Twenty-eight-day aged flat-iron, seared over charcoal and darkened by black-garlic butter as it rests: the main event of the NOVA tasting journey.",
    image: { src: "/images/menu/eclipse-steak.jpg", alt: "Sliced steak with herb-topped fries" },
    notes: ["28-day dry age", "Charcoal seared", "Black-garlic butter"],
  },
];

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  /** Layout hint for the bento grid */
  span: "wide" | "tall" | "square";
}

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: "dining-room", src: "/images/story-interior.jpg", alt: "Dark restaurant dining room with leather chairs and golden screens", caption: "The Orbit dining room", span: "wide" },
  { id: "garden-plate", src: "/images/signature-garden.jpg", alt: "Plated cured fish on a candlelit table with wine glasses", caption: "Quantum Garden at the pass", span: "square" },
  { id: "sushi", src: "/images/menu/ion-sushi.jpg", alt: "Sushi vessel with nigiri and maki rolls", caption: "Ion Tide vessel for two", span: "square" },
  { id: "spread", src: "/images/gallery-spread.jpg", alt: "Overhead view of three plated dishes with chillies and herbs", caption: "Family-style tasting", span: "wide" },
  { id: "cake", src: "/images/menu/black-hole-cake.jpg", alt: "Chocolate cake with glossy ganache drip", caption: "Black Hole Chocolate", span: "square" },
  { id: "amber", src: "/images/menu/amber-orbit.jpg", alt: "Amber drink with dried citrus and rosemary on a wooden tray", caption: "Amber Orbit at the bar", span: "square" },
  { id: "pasta", src: "/images/menu/saturn-pasta.jpg", alt: "Spaghetti with prawns and tomatoes in a pan", caption: "Saturn Prawn Spaghetti", span: "wide" },
  { id: "panna-cotta", src: "/images/menu/lunar-panna-cotta.jpg", alt: "Vanilla panna cotta jars with strawberries", caption: "Lunar Panna Cotta", span: "wide" },
];

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  detail: string;
  rating: number;
}

/**
 * Fictional demo reviews. These people do not exist and these are not real
 * customer reviews. They are written to show how the slider looks with content.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote: "The smoke lifted off the Quantum Garden and the whole table went quiet. It felt like dinner inside a film.",
    name: "Sample guest A.",
    detail: "Demo review · Anniversary dinner",
    rating: 5,
  },
  {
    id: "t2",
    quote: "Every course arrived with a small surprise. The colour-changing Violet Horizon was my favourite moment.",
    name: "Sample guest B.",
    detail: "Demo review · Tasting menu",
    rating: 5,
  },
  {
    id: "t3",
    quote: "Calm, dark and beautiful room. Service was precise without being stiff. The Eclipse Steak is the reason to come back.",
    name: "Sample guest C.",
    detail: "Demo review · Business dinner",
    rating: 5,
  },
  {
    id: "t4",
    quote: "We booked for the chef's counter and watched every plate being built. The alcohol-free pairing was genuinely creative.",
    name: "Sample guest D.",
    detail: "Demo review · Chef's counter",
    rating: 4,
  },
];

export const STORY_STATS = [
  { value: "9", label: "Courses on the full tasting journey" },
  { value: "42", label: "Seats, so every table gets attention" },
  { value: "60+", label: "Herbs and greens grown in-house" },
] as const;
