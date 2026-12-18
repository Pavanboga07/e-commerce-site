export interface ProductVariant {
  id: string;
  color: string;
  colorHex: string;
  size: string;
  priceInr: number;
  sku: string;
  inStock: boolean;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  subtitle: string;
  category: string;
  categorySlug: string;
  description: string;
  priceInr: number;
  compareAtPriceInr?: number;
  featured: boolean;
  isNew?: boolean;
  rating: number;
  reviewCount: number;
  image: string;
  accentHex: string;
  specs: { label: string; value: string }[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  variants: ProductVariant[];
}

export interface Category {
  name: string;
  slug: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    name: "All Products",
    slug: "all",
    description: "Every thoughtfully crafted desk and carry essential.",
  },
  {
    name: "Desk Setup",
    slug: "desk-setup",
    description: "Tactile mats, risers, and acoustic foundations for calm focus.",
  },
  {
    name: "Tech Accessories",
    slug: "tech-accessories",
    description: "Machined aluminum stands, keypads, and cable discipline.",
  },
  {
    name: "Everyday Carry",
    slug: "everyday-carry",
    description: "Weatherproof packs and pouches built for daily transit.",
  },
  {
    name: "Lighting & Power",
    slug: "lighting-power",
    description: "Warm task lamps and compact GaN power tools.",
  },
];

function buildVariants(
  handle: string,
  basePrice: number,
  colors: { name: string; hex: string }[],
  sizes: string[],
): ProductVariant[] {
  const list: ProductVariant[] = [];
  colors.forEach((c, ci) => {
    sizes.forEach((s, si) => {
      const sizeUpcharge = si === 0 ? 0 : si * 400;
      list.push({
        id: `${handle}-${c.name.toLowerCase().replace(/\s+/g, "-")}-${s
          .toLowerCase()
          .replace(/\s+/g, "-")}`,
        color: c.name,
        colorHex: c.hex,
        size: s,
        priceInr: basePrice + sizeUpcharge,
        sku: `KRA-${handle.slice(0, 4).toUpperCase()}-${ci + 1}${si + 1}`,
        inStock: true,
      });
    });
  });
  return list;
}

export const PRODUCTS: Product[] = [
  {
    id: "prod-01",
    handle: "monolith-mechanical-keypad",
    title: "Monolith 65 Mechanical Keypad",
    subtitle: "Gasket-mounted anodized aluminum keypad",
    category: "Tech Accessories",
    categorySlug: "tech-accessories",
    description:
      "CNC-machined from 6063 recycled aluminum with factory-lubed tactile switches, PBT dye-sub keycaps, and tri-mode wireless connectivity. Tuned for a muted, satisfying desk acoustic.",
    priceInr: 8999,
    compareAtPriceInr: 10499,
    featured: true,
    isNew: true,
    rating: 4.9,
    reviewCount: 142,
    image: "/images/products/keypad.svg",
    accentHex: "#c2410c",
    specs: [
      { label: "Layout", value: "65% Compact (67 Keys)" },
      { label: "Connectivity", value: "USB-C / Bluetooth 5.2 / 2.4 GHz" },
      { label: "Chassis", value: "Bead-blasted 6063 Aluminum" },
      { label: "Battery", value: "4000 mAh (up to 3 weeks)" },
    ],
    colors: [
      { name: "Warm Charcoal", hex: "#292524" },
      { name: "Raw Stone", hex: "#d6d3d1" },
      { name: "Burnt Sienna", hex: "#c2410c" },
    ],
    sizes: ["Tactile Switch", "Linear Switch"],
    variants: buildVariants(
      "monolith-mechanical-keypad",
      8999,
      [
        { name: "Warm Charcoal", hex: "#292524" },
        { name: "Raw Stone", hex: "#d6d3d1" },
        { name: "Burnt Sienna", hex: "#c2410c" },
      ],
      ["Tactile Switch", "Linear Switch"],
    ),
  },
  {
    id: "prod-02",
    handle: "atelier-leather-desk-mat",
    title: "Atelier Full-Grain Desk Mat",
    subtitle: "Vegetable-tanned leather with merino felt base",
    category: "Desk Setup",
    categorySlug: "desk-setup",
    description:
      "Anchors your keyboard and mouse with a smooth, water-resistant full-grain leather surface bonded to 2mm charcoal merino felt that absorbs vibration and softens wrist fatigue.",
    priceInr: 3499,
    featured: true,
    rating: 4.8,
    reviewCount: 218,
    image: "/images/products/desk-mat.svg",
    accentHex: "#9a3412",
    specs: [
      { label: "Top Layer", value: "Vegetable-tanned Cowhide" },
      { label: "Backing", value: "2mm Non-slip Merino Felt" },
      { label: "Edge Finish", value: "Hand-burnished beveled edge" },
      { label: "Care", value: "Wipe clean with damp cloth" },
    ],
    colors: [
      { name: "Espresso Charcoal", hex: "#1c1917" },
      { name: "Cognac Tan", hex: "#b45309" },
      { name: "Warm Slate", hex: "#57534e" },
    ],
    sizes: ["Medium (68×33 cm)", "Large (90×42 cm)"],
    variants: buildVariants(
      "atelier-leather-desk-mat",
      3499,
      [
        { name: "Espresso Charcoal", hex: "#1c1917" },
        { name: "Cognac Tan", hex: "#b45309" },
        { name: "Warm Slate", hex: "#57534e" },
      ],
      ["Medium (68×33 cm)", "Large (90×42 cm)"],
    ),
  },
  {
    id: "prod-03",
    handle: "orbit-magsafe-stand",
    title: "Orbit 3-in-1 Magnetic Dock",
    subtitle: "Weighted steel dock with Qi2 fast charging",
    category: "Tech Accessories",
    categorySlug: "tech-accessories",
    description:
      "Holds your phone at an ergonomic eye-level angle while charging earbuds and smartwatch behind a single braided cable. Weighted base allows effortless one-handed removal.",
    priceInr: 5299,
    compareAtPriceInr: 6200,
    featured: true,
    isNew: true,
    rating: 4.9,
    reviewCount: 96,
    image: "/images/products/magsafe-stand.svg",
    accentHex: "#ea580c",
    specs: [
      { label: "Output", value: "15W Magnetic Qi2 + 5W Watch + 5W Buds" },
      { label: "Weight", value: "580g Balanced Steel Core" },
      { label: "Tilt Angle", value: "25°–65° Stepless Hinge" },
      { label: "Cable", value: "1.5m Braided USB-C Included" },
    ],
    colors: [
      { name: "Graphite", hex: "#292524" },
      { name: "Sandstone", hex: "#e7e5e4" },
    ],
    sizes: ["Standard Dock"],
    variants: buildVariants(
      "orbit-magsafe-stand",
      5299,
      [
        { name: "Graphite", hex: "#292524" },
        { name: "Sandstone", hex: "#e7e5e4" },
      ],
      ["Standard Dock"],
    ),
  },
  {
    id: "prod-04",
    handle: "nomad-20l-backpack",
    title: "Verve 20L Minimalist Backpack",
    subtitle: "Water-resistant recycled ballistic nylon pack",
    category: "Everyday Carry",
    categorySlug: "everyday-carry",
    description:
      "Structured clamshell silhouette with a suspended 16-inch laptop vault, quick-access passport pocket, and breathable sculpted back panel built for commutes and weekend flights.",
    priceInr: 6899,
    featured: true,
    rating: 4.8,
    reviewCount: 164,
    image: "/images/products/backpack.svg",
    accentHex: "#c2410c",
    specs: [
      { label: "Capacity", value: "20L / 26L Expandable" },
      { label: "Shell Fabric", value: "840D Recycled Ballistic Nylon" },
      { label: "Zippers", value: "Weather-Sealed Aquaguard Zips" },
      { label: "Laptop Fit", value: "Up to 16-inch laptop" },
    ],
    colors: [
      { name: "Charcoal", hex: "#1c1917" },
      { name: "Stone Olive", hex: "#57534e" },
      { name: "Terracotta", hex: "#c2410c" },
    ],
    sizes: ["20L Compact", "26L Travel"],
    variants: buildVariants(
      "nomad-20l-backpack",
      6899,
      [
        { name: "Charcoal", hex: "#1c1917" },
        { name: "Stone Olive", hex: "#57534e" },
        { name: "Terracotta", hex: "#c2410c" },
      ],
      ["20L Compact", "26L Travel"],
    ),
  },
  {
    id: "prod-05",
    handle: "walnut-monitor-shelf",
    title: "Cantilever Monitor Desk Shelf",
    subtitle: "Solid oiled walnut riser with steel legs",
    category: "Desk Setup",
    categorySlug: "desk-setup",
    description:
      "Raises your display to natural eye height while carving out hidden storage beneath for your keyboard, notebook, and audio interface. Hand-finished with matte plant oil.",
    priceInr: 6499,
    featured: false,
    rating: 4.9,
    reviewCount: 83,
    image: "/images/products/monitor-shelf.svg",
    accentHex: "#b45309",
    specs: [
      { label: "Material", value: "Solid American Walnut + Steel" },
      { label: "Load Rating", value: "Up to 30 kg" },
      { label: "Clearance", value: "8.5 cm Under-Shelf Height" },
      { label: "Feet", value: "Recessed Cork Pads" },
    ],
    colors: [
      { name: "Dark Walnut", hex: "#44403c" },
      { name: "Natural Ash", hex: "#a8a29e" },
    ],
    sizes: ["Medium (90 cm)", "Large (115 cm)"],
    variants: buildVariants(
      "walnut-monitor-shelf",
      6499,
      [
        { name: "Dark Walnut", hex: "#44403c" },
        { name: "Natural Ash", hex: "#a8a29e" },
      ],
      ["Medium (90 cm)", "Large (115 cm)"],
    ),
  },
  {
    id: "prod-06",
    handle: "folio-tech-pouch",
    title: "Folio Tech Organizer Pouch",
    subtitle: "Accordion-fold pouch for chargers & SSDs",
    category: "Everyday Carry",
    categorySlug: "everyday-carry",
    description:
      "Opens flat on café tables so every cable, GaN brick, SD card, and stylus is visible at a glance. Soft microfiber dividers protect glossy enclosures from scratches.",
    priceInr: 2299,
    featured: false,
    isNew: true,
    rating: 4.7,
    reviewCount: 129,
    image: "/images/products/tech-pouch.svg",
    accentHex: "#ea580c",
    specs: [
      { label: "Dimensions", value: "21 × 13 × 6 cm" },
      { label: "Interior", value: "7 Elastic Loops + Magnetic Pocket" },
      { label: "Outer Shell", value: "Waxed Canvas & Recycled Ripstop" },
      { label: "Weight", value: "185 g" },
    ],
    colors: [
      { name: "Charcoal", hex: "#292524" },
      { name: "Burnt Orange", hex: "#c2410c" },
      { name: "Pebble", hex: "#d6d3d1" },
    ],
    sizes: ["Standard"],
    variants: buildVariants(
      "folio-tech-pouch",
      2299,
      [
        { name: "Charcoal", hex: "#292524" },
        { name: "Burnt Orange", hex: "#c2410c" },
        { name: "Pebble", hex: "#d6d3d1" },
      ],
      ["Standard"],
    ),
  },
  {
    id: "prod-07",
    handle: "halo-architect-task-lamp",
    title: "Halo Architect LED Task Lamp",
    subtitle: "High-CRI stepless dimming desk lamp",
    category: "Lighting & Power",
    categorySlug: "lighting-power",
    description:
      "Delivers flicker-free warm-to-daylight illumination with a precision knurled brass dial. Counterbalanced arm glides smoothly and casts zero glare onto monitors.",
    priceInr: 4799,
    compareAtPriceInr: 5499,
    featured: false,
    rating: 4.8,
    reviewCount: 74,
    image: "/images/products/task-lamp.svg",
    accentHex: "#c2410c",
    specs: [
      { label: "Color Accuracy", value: "CRI 97+ Full Spectrum LED" },
      { label: "Temperature", value: "2700K Warm – 5000K Neutral" },
      { label: "Brightness", value: "650 Lumens Stepless Rotary" },
      { label: "Power", value: "USB-C PD 18W Adapter" },
    ],
    colors: [
      { name: "Matte Charcoal", hex: "#1c1917" },
      { name: "Warm Clay", hex: "#78716c" },
    ],
    sizes: ["Weighted Base", "Desk Clamp"],
    variants: buildVariants(
      "halo-architect-task-lamp",
      4799,
      [
        { name: "Matte Charcoal", hex: "#1c1917" },
        { name: "Warm Clay", hex: "#78716c" },
      ],
      ["Weighted Base", "Desk Clamp"],
    ),
  },
  {
    id: "prod-08",
    handle: "pulse-100w-gan-charger",
    title: "Pulse 100W GaN Wall Charger",
    subtitle: "Compact 3-port USB-C travel power hub",
    category: "Lighting & Power",
    categorySlug: "lighting-power",
    description:
      "Replaces three bulky adapters with one pocketable matte-finish GaN block. Intelligently distributes power across a laptop, tablet, and phone simultaneously.",
    priceInr: 3199,
    featured: false,
    rating: 4.9,
    reviewCount: 205,
    image: "/images/products/gan-charger.svg",
    accentHex: "#ea580c",
    specs: [
      { label: "Ports", value: "2× USB-C PD 3.0 + 1× USB-A" },
      { label: "Peak Output", value: "100W Single Port" },
      { label: "Plug Standard", value: "India BIS Certified Type-C/D" },
      { label: "Weight", value: "162 g" },
    ],
    colors: [
      { name: "Matte Black", hex: "#1c1917" },
      { name: "Stone White", hex: "#e7e5e4" },
    ],
    sizes: ["100W (3-Port)"],
    variants: buildVariants(
      "pulse-100w-gan-charger",
      3199,
      [
        { name: "Matte Black", hex: "#1c1917" },
        { name: "Stone White", hex: "#e7e5e4" },
      ],
      ["100W (3-Port)"],
    ),
  },
];

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductByHandle(handle: string): Product | undefined {
  return PRODUCTS.find((p) => p.handle === handle);
}

export function getProductsByCategory(slug?: string): Product[] {
  if (!slug || slug === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.categorySlug === slug);
}

export function getRelatedProducts(handle: string, limit = 4): Product[] {
  const current = getProductByHandle(handle);
  const others = PRODUCTS.filter((p) => p.handle !== handle);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter(
    (p) => p.categorySlug === current.categorySlug,
  );
  const remaining = others.filter(
    (p) => p.categorySlug !== current.categorySlug,
  );
  return [...sameCategory, ...remaining].slice(0, limit);
}

export function filterAndSortProducts(options: {
  category?: string;
  query?: string;
  sort?: string;
}): Product[] {
  let list = getProductsByCategory(options.category);
  const q = options.query?.trim().toLowerCase();
  if (q) {
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }

  switch (options.sort) {
    case "price-asc":
      return [...list].sort((a, b) => a.priceInr - b.priceInr);
    case "price-desc":
      return [...list].sort((a, b) => b.priceInr - a.priceInr);
    case "newest":
      return [...list].sort(
        (a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)),
      );
    default:
      return [...list].sort(
        (a, b) => Number(b.featured) - Number(a.featured),
      );
  }
}
