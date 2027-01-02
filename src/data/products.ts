import { printCategory, printProducts } from "./printProducts";
import productImagesContent from "../../content/product-images.json";
import { styleGuides, type StyleGuide } from "./styleGuides";
import { coreProductGuides } from "./coreProductGuides";

export type ProductImage = {
  src: string;
  alt: string;
  title: string;
};

// Older gallery alts read "Candle Boxes - hero view (concept mockup)". Search
// engines and buyers get a plain description instead: "Custom printed candle
// boxes with logo". Alts written by hand are left as they are.
const altViews: Record<string, string> = {
  "hero view": "with logo",
  "open view": "shown open",
  "front view": "front view",
  "material and finish detail": "material and print finish close-up",
  "in use": "in use",
};
function describeAlt(alt: string) {
  const match = alt.match(/^(.+?) - (.+?) \(concept mockup\)$/i);
  if (!match) return alt.replace(/\s*\(concept mockup\)/i, "");
  const [, name, view] = match;
  const product = name.replace(/^custom\s+/i, "").toLowerCase();
  return `Custom printed ${product} ${altViews[view.toLowerCase()] ?? view}`;
}

// Product galleries are edited from /admin (content/product-images.json).
// A product listed there with at least one image uses exactly that gallery.
const galleryBySlug = new Map<string, ProductImage[]>(
  productImagesContent.products
    .filter((entry) => entry.images?.length)
    .map((entry) => [
      entry.slug,
      entry.images.map((image) => ({
        src: image.src,
        alt: describeAlt(image.alt ?? ""),
        title: image.title ?? "",
      })),
    ]),
);

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  keywords: string[];
  images?: ProductImage[];
  features: string[];
  materials: string[];
  finishes: string[];
  industries: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
};

function getProductMaterials(name: string, category: string) {
  const text = `${name} ${category}`.toLowerCase();

  // Flexible packaging, cups and wrap (added 2026-12-22)
  if (text.includes("mylar") || text.includes("pouch")) {
    return [
      "Metallised PET / Mylar Laminate",
      "Kraft Paper + Barrier Film Laminate",
      "Clear or White PET / PE Film",
      "Matte or Gloss Outer Film",
      "Zip Lock and Tear Notch",
      "Clear Window and Hang Hole",
    ];
  }

  if (text.includes("paper cup")) {
    return [
      "Single Wall PE-Coated Cup Board",
      "Double Wall Cup Board",
      "Ripple Wall Cup Board",
      "Water-Based / PLA Coated Board",
      "Sizes 4 oz to 16 oz",
      "White or Kraft Board",
    ];
  }

  if (text.includes("wrapping paper")) {
    return [
      "Gift Wrap Paper 60-80 GSM",
      "Kraft Wrapping Paper",
      "Tissue Paper 17-28 GSM",
      "White or Coloured Base Paper",
      "Rolls or Cut Sheets in Custom Sizes",
      "Logo Repeat Pattern",
    ];
  }

  if (category === printCategory) {
    if (text.includes("banner") || text.includes("decal") || text.includes("cling")) {
      return [
        "Outdoor Vinyl 440-510 GSM",
        "Mesh Vinyl (windy areas)",
        "Static Cling Film",
        "Removable Adhesive Vinyl",
        "Polyester Fabric",
        "Roll-up Stand Film",
      ];
    }

    return [
      "Art Card 300-400 GSM",
      "Art Paper 128-170 GSM",
      "Uncoated Offset Paper 80-120 GSM",
      "Textured / Linen Card",
      "Kraft Card 300 GSM",
      "Premium Cotton / Pearl Card",
    ];
  }

  if (
    text.includes("rigid") ||
    text.includes("magnetic") ||
    text.includes("drawer") ||
    text.includes("luxury") ||
    text.includes("jewelry") ||
    text.includes("perfume")
  ) {
    return [
      "Rigid Board 1000-2000 GSM",
      "Grey Board 1.5mm-3mm",
      "Chipboard 1.5mm-3mm",
      "Art Paper Wrap 128-170 GSM",
      "Special Texture Paper",
      "Kraft / Black Paper Wrap",
    ];
  }

  if (
    text.includes("mailer") ||
    text.includes("shipping") ||
    text.includes("pizza") ||
    text.includes("corrugated")
  ) {
    return [
      "E-Flute Corrugated Board",
      "B-Flute Corrugated Board",
      "Micro Flute Board",
      "3 Ply Corrugated Board",
      "5 Ply Corrugated Board",
      "White Back / Kraft Corrugated Board",
    ];
  }

  if (text.includes("butter paper")) {
    return [
      "Butter Paper 30-40 GSM (wraps and sheets)",
      "Butter Paper 40-45 GSM (tray and basket liners)",
      "Greaseproof Paper 35-50 GSM",
      "Wax / Deli Paper 25-35 GSM",
      "White or Natural Brown Paper",
      "Rolls or Cut Sheets in Custom Sizes",
    ];
  }

  if (
    text.includes("butter") ||
    text.includes("food") ||
    text.includes("bakery") ||
    text.includes("burger")
  ) {
    return [
      "SBS Board 250-400 GSM",
      "Kraft Board 200-350 GSM",
      "Butter Paper 30-80 GSM",
      "Greaseproof Paper 40-70 GSM",
      "PE Coated Paper",
      "Glassine Paper",
    ];
  }

  if (
    text.includes("label") ||
    text.includes("sticker") ||
    text.includes("hang tag")
  ) {
    return [
      "Gloss Sticker Stock",
      "Matte Sticker Stock",
      "Semi Gloss Sticker Stock",
      "Vinyl Sticker",
      "Transparent Sticker",
      "Art Card / Kraft Card",
    ];
  }

  if (text.includes("paper bag") || text.includes("bag")) {
    return [
      "Kraft Paper 120-200 GSM",
      "Art Paper 157-200 GSM",
      "White Kraft Paper",
      "Brown Kraft Paper",
      "Cotton / Rope Handles",
      "Ribbon Handles",
    ];
  }

  return [
    "SBS / Bleach Card 250-450 GSM",
    "Art Card 210-450 GSM",
    "Art Paper 128-200 GSM",
    "Duplex Board 300-500 GSM",
    "Kraft Card 250-450 GSM",
    "Kraft Card 300 GSM",
  ];
}

function getProductFinishes(name: string, category: string) {
  const text = `${name} ${category}`.toLowerCase();

  if (text.includes("mylar") || text.includes("pouch")) {
    return [
      "Matte / Gloss Film",
      "Soft Touch Film",
      "Spot Gloss",
      "Hot Foil",
      "Clear Window",
      "Zip Lock, Tear Notch, Hang Hole",
    ];
  }

  if (text.includes("paper cup") || text.includes("wrapping paper")) {
    return [
      "Full-Colour Print",
      "1-2 Colour Print",
      "Logo Repeat Pattern",
      "Matte or Gloss Look",
      "Kraft or White Base",
      "Custom Sizes",
    ];
  }

  if (category === printCategory) {
    return [
      "Matte / Gloss Lamination",
      "Soft Touch Lamination",
      "Spot UV",
      "Gold / Silver Foil",
      "Embossing / Debossing",
      "Die Cutting / Rounded Corners",
    ];
  }

  if (
    text.includes("rigid") ||
    text.includes("luxury") ||
    text.includes("perfume") ||
    text.includes("jewelry") ||
    text.includes("magnetic") ||
    text.includes("drawer")
  ) {
    return [
      "Soft Touch Lamination",
      "Matte Lamination",
      "Gold / Silver Foiling",
      "Embossing / Debossing",
      "Spot UV",
      "Magnetic Closure / Insert Options",
    ];
  }

  if (text.includes("butter paper")) {
    return [
      "Logo Printing in 1-2 Colours",
      "All-Over Pattern Printing",
      "Printed One Side",
      "Custom Sheet or Roll Sizes",
      "Greaseproof Paper Option",
      "Plain (Unprinted) Option",
    ];
  }

  if (
    text.includes("food") ||
    text.includes("butter") ||
    text.includes("bakery") ||
    text.includes("burger") ||
    text.includes("pizza")
  ) {
    return [
      "Matte / Gloss Finish",
      "Grease Resistant Coating",
      "Die Cutting",
      "Window Patching",
      "Liners and Inserts",
    ];
  }

  if (text.includes("sticker") || text.includes("label")) {
    return [
      "Gloss Finish",
      "Matte Finish",
      "UV Coating",
      "Die Cut Shape",
      "Waterproof Finish",
      "Roll / Sheet Sticker Options",
    ];
  }

  return [
    "Matte Lamination",
    "Gloss Lamination",
    "Soft Touch Lamination",
    "Spot UV",
    "Foiling / Embossing",
    "Die Cutting",
  ];
}

function buildKeywords(name: string, category: string, keywords: string[]) {
  const productName = name.toLowerCase();
  const categoryName = category.toLowerCase();

  return Array.from(
    new Set([
      ...keywords,
      productName,
      `custom ${productName}`,
      `printed ${productName}`,
      ...(categoryName === printCategory.toLowerCase()
        ? [`${productName} printing`]
        : [`${productName} packaging`, `${productName} boxes`]),
      categoryName,
      `custom ${categoryName}`,
      "custom packaging",
      "custom boxes",
      "printed packaging",
      "packaging manufacturer",
      "custom packaging USA",
      "custom packaging UK",
      "custom packaging Canada",
      "premium packaging",
      "packaging quote",
    ])
  );
}

function buildFeatures(name: string) {
  return [
    `Custom ${name.toLowerCase()} in different sizes and styles`,
    "Premium printing quality for brand-focused presentation",
    "Material guidance based on product weight and usage",
    "Finishing options for retail, ecommerce and luxury packaging",
    "Artwork and dieline support for print-ready packaging",
    "Quote guidance based on size, quantity, material and finish",
    "Suitable for USA, UK, Canada and international buyers",
    "Professional packaging structure for better customer experience",
  ];
}

function buildFaqs(name: string, category: string) {
  const lowerName = name.toLowerCase();

  return [
    {
      question: `Can ${lowerName} be made in custom sizes?`,
      answer: `Yes, ${lowerName} can be produced in custom sizes based on your product dimensions, quantity, packaging style and delivery requirement.`,
    },
    {
      question: `Can ${lowerName} be printed with my logo and brand colors?`,
      answer: `Yes, ${lowerName} can be custom printed with your logo, brand colors, product text, barcode, artwork and premium finishing options.`,
    },
    {
      question: `Which material is best for ${lowerName}?`,
      answer: `The best material depends on product weight, usage, shipping method, brand presentation and budget. Printy Packaging can guide you with suitable board, paper, kraft, corrugated or rigid material options.`,
    },
    {
      question: `Which finishing options are available for ${lowerName}?`,
      answer: `Finishing options can include matte lamination, gloss lamination, soft touch, foil stamping, embossing, debossing, spot UV, die cutting and other options depending on the product and material.`,
    },
    {
      question: `Do you support ${category.toLowerCase()} inquiries for USA, UK and Canada buyers?`,
      answer: `Yes, Printy Packaging is built for international custom packaging inquiries including USA, UK, Canada, Europe, UAE and worldwide buyers.`,
    },
    {
      question: `Do I need artwork before requesting a quote for ${lowerName}?`,
      answer: `Artwork is helpful but not required for the first quote request. You can share size, quantity, material, printing and finishing details first. Final production should use approved artwork and dieline files.`,
    },
    {
      question: `What details should I send for a ${lowerName} quote?`,
      answer: `For a better quote, send box style, product size, quantity, material preference, printing colors, finishing options, artwork status and delivery country.`,
    },
  ];
}

function makeProduct(
  slug: string,
  name: string,
  category: string,
  tagline: string,
  description: string,
  keywords: string[],
  industries: string[],
  images?: ProductImage[]
): Product {
  return {
    slug,
    name,
    category,
    tagline,
    description,
    keywords: buildKeywords(name, category, keywords),
    features: buildFeatures(name),
    materials: getProductMaterials(name, category),
    finishes: getProductFinishes(name, category),
    industries,
    images: galleryBySlug.get(slug) ?? images,
    faqs: buildFaqs(name, category),
  };
}

const coreProducts: Product[] = [
     makeProduct(
    "rigid-boxes",
    "Rigid Boxes",
    "Luxury Packaging",
    "Luxury rigid packaging for premium brands",
    "Custom rigid boxes are ideal for perfumes, cosmetics, jewelry, gifts, candles and premium retail products. Printy Packaging helps brands create luxury rigid packaging with strong structure, premium wrapping paper, custom inserts, high-end printing and finishing options such as foil stamping, embossing, debossing, spot UV and soft-touch lamination.",
    [
      "custom rigid boxes",
      "luxury rigid boxes",
      "rigid packaging",
      "premium gift boxes",
      "magnetic rigid boxes",
      "rigid gift packaging",
      "custom rigid box packaging",
      "luxury gift boxes",
      "perfume rigid boxes",
      "jewelry rigid boxes",
      "premium product packaging",
      "high end rigid boxes",
    ],
    ["Perfume", "Cosmetics", "Jewelry", "Gifts", "Luxury Retail"]
  ),

  makeProduct(
    "folding-cartons",
    "Folding Cartons",
    "Folding Cartons",
    "Custom printed cartons for retail and product packaging",
    "Custom folding cartons are suitable for cosmetics, food, pharma, retail and general product packaging. They are lightweight, printable and cost-effective for brands that need professional paperboard boxes with custom size, material, printing, barcode placement, dieline support and finishing options.",
    [
      "custom folding cartons",
      "printed cartons",
      "retail packaging boxes",
      "product boxes",
      "folding carton packaging",
      "custom printed cartons",
      "paperboard cartons",
      "retail carton boxes",
      "custom carton packaging",
      "cosmetic folding cartons",
      "food folding cartons",
      "printed product boxes",
    ],
    ["Cosmetics", "Pharma", "Food", "Retail", "Electronics"]
  ),

  makeProduct(
    "mailer-boxes",
    "Mailer Boxes",
    "Corrugated Packaging",
    "Branded mailer boxes for ecommerce and delivery",
    "Custom mailer boxes are perfect for ecommerce, subscription boxes, shipping and product delivery. They provide protection, easy opening, brand visibility and a premium unboxing experience for online stores, apparel brands, subscription businesses and product-based companies.",
    [
      "custom mailer boxes",
      "ecommerce packaging",
      "subscription boxes",
      "shipping boxes",
      "corrugated mailer boxes",
      "branded mailer boxes",
      "printed mailer boxes",
      "custom ecommerce boxes",
      "subscription mailer boxes",
      "corrugated shipping mailers",
      "unboxing packaging",
      "branded shipping boxes",
    ],
    ["E-commerce", "Subscription Brands", "Retail", "Apparel"]
  ),

  makeProduct(
    "butter-paper",
    "Butter Paper",
    "Food Wrapping",
    "Custom printed butter paper for food brands",
    "Custom butter paper is used for burgers, sandwiches, bakery items, snacks and food wrapping. It helps food brands improve presentation, cleanliness and brand visibility with printed food wrapping paper for restaurants, cafes, bakeries, burger brands and takeaway businesses.",
    [
      "custom butter paper",
      "printed butter paper",
      "burger wrapping paper",
      "deli paper",
      "food wrapping paper",
      "custom food paper",
      "branded butter paper",
      "printed food paper",
      "sandwich wrapping paper",
      "bakery wrapping paper",
      "restaurant wrapping paper",
      "greaseproof paper",
    ],
    ["Restaurants", "Bakeries", "Burger Brands", "Cafes", "Food Trucks"]
  ),

  makeProduct(
    "food-packaging",
    "Food Packaging",
    "Food Packaging",
    "Custom printed packaging for restaurants and bakeries",
    "Custom food packaging includes bakery boxes, burger boxes, pizza boxes, snack boxes, food wraps and paper bags for restaurants, cafes, bakeries, takeaway shops and food brands that need practical branded packaging.",
    [
      "custom food packaging",
      "bakery boxes",
      "burger boxes",
      "restaurant packaging",
      "food boxes",
      "restaurant packaging boxes",
      "takeaway packaging",
      "printed food boxes",
      "custom bakery packaging",
      "food delivery packaging",
      "snack packaging",
      "branded food packaging",
    ],
    ["Restaurants", "Bakeries", "Cafes", "Pizza Brands", "Frozen Food"]
  ),

  makeProduct(
    "paper-bags",
    "Paper Bags",
    "Retail Packaging",
    "Custom printed paper bags for retail brands",
    "Custom paper bags are used for retail stores, fashion brands, events, gifts and premium shopping experiences. They can be printed with custom artwork, brand colors, logo placement and handle options for a professional retail, boutique or luxury brand look.",
    [
      "custom paper bags",
      "printed paper bags",
      "retail paper bags",
      "shopping bags",
      "branded paper bags",
      "kraft paper bags",
      "custom shopping bags",
      "paper bags with logo",
      "luxury paper bags",
      "boutique paper bags",
      "takeaway paper bags",
      "retail carry bags",
    ],
    ["Retail", "Fashion", "Events", "Gifts", "Luxury Brands"]
  ),
  makeProduct(
    "labels-stickers",
    "Labels & Stickers",
    "Branding",
    "Custom labels and stickers for product and packaging branding",
    "Custom labels and stickers help brands improve product presentation, packaging identity and promotional impact for jars, bottles, boxes, bags, mailers and retail packaging. They can be produced in different shapes, sizes, materials and finishes for product labels, packaging labels and branded stickers.",
    [
      "custom labels",
      "custom stickers",
      "printed stickers",
      "product labels",
      "branded stickers",
      "packaging labels",
      "custom product labels",
      "printed labels",
      "logo stickers",
      "sticker labels",
    ],
    ["Cosmetics", "Food", "Retail", "Beverages", "E-commerce"],
    [
      {
        src: "/images/products/labels-stickers/labels-stickers-hero-brand.webp",
        alt: "Custom label rolls, sticker sheets and die-cut logo stickers",
        title: "Labels and Stickers Hero View",
      },
      {
        src: "/images/products/labels-stickers/labels-stickers-front-brand.webp",
        alt: "Front view of custom printed labels and sticker assortment",
        title: "Labels and Stickers Front View",
      },
      {
        src: "/images/products/labels-stickers/labels-stickers-open-brand.webp",
        alt: "Unrolled label strip with sticker sheets and die-cut pieces",
        title: "Labels and Stickers Open Roll View",
      },
      {
        src: "/images/products/labels-stickers/labels-stickers-finish-brand.webp",
        alt: "Close-up of label stock, die-cut edge and premium print finish",
        title: "Labels and Stickers Finish Detail",
      },
      {
        src: "/images/products/labels-stickers/labels-stickers-lifestyle-brand.webp",
        alt: "Custom labels and stickers used on ecommerce shipping boxes",
        title: "Labels and Stickers Lifestyle View",
      },
    ]
  ),

  makeProduct(
    "luxury-packaging",
    "Luxury Packaging",
    "Luxury Packaging",
    "Luxury packaging with foiling, embossing and premium finishes",
    "Luxury packaging is designed for premium brands that want strong shelf impact, beautiful unboxing and high-value presentation. It can include rigid boxes, magnetic boxes, drawer boxes, textured paper, foil stamping, embossing, debossing, spot UV and soft-touch finishes for perfumes, jewelry, cosmetics, gifts and premium retail products.",
    [
      "luxury packaging",
      "premium packaging",
      "custom luxury boxes",
      "foil packaging",
      "high end packaging",
      "luxury printed boxes",
      "premium product packaging",
      "luxury brand packaging",
      "foil stamped boxes",
      "soft touch packaging",
    ],
    ["Perfume", "Jewelry", "Cosmetics", "Gifts", "Premium Retail"]
  ),
    makeProduct(
    "cosmetic-boxes",
    "Cosmetic Boxes",
    "Cosmetic Packaging",
    "Custom cosmetic boxes for beauty, skincare and makeup brands",
    "Custom cosmetic boxes help beauty brands present skincare, makeup, creams, serums, haircare and cosmetic products with premium printing, professional structure and attractive finishing options. Printy Packaging supports cosmetic packaging with custom size, paperboard, rigid style, inserts, foil stamping, spot UV and soft-touch finish guidance.",
    [
      "custom cosmetic boxes",
      "makeup boxes",
      "skincare packaging",
      "beauty product packaging",
      "cosmetic packaging boxes",
      "printed cosmetic boxes",
      "custom makeup boxes",
      "skincare boxes",
      "beauty packaging boxes",
      "cosmetic product packaging",
    ],
    ["Cosmetics", "Skincare", "Beauty", "Retail", "E-commerce"]
  ),

  makeProduct(
    "perfume-boxes",
    "Perfume Boxes",
    "Luxury Packaging",
    "Luxury perfume boxes for fragrance and premium retail brands",
    "Custom perfume boxes are designed for fragrance brands that need luxury presentation, strong structure and premium finishing. Perfume packaging can include rigid boxes, folding cartons, inserts, textured paper, foil stamping, embossing, debossing, spot UV and soft-touch lamination for a premium shelf and gift experience.",
    [
      "custom perfume boxes",
      "fragrance packaging",
      "luxury perfume boxes",
      "perfume packaging",
      "perfume gift boxes",
      "printed perfume boxes",
      "luxury perfume packaging",
      "fragrance boxes",
      "perfume rigid boxes",
      "premium perfume packaging",
    ],
    ["Perfume", "Fragrance", "Luxury Retail", "Gifts", "Cosmetics"]
  ),

  makeProduct(
    "candle-boxes",
    "Candle Boxes",
    "Retail Packaging",
    "Custom candle boxes for premium candle and gift brands",
    "Custom candle boxes protect candles and improve presentation for luxury, handmade, scented and retail candle brands. They can be made with custom size, paperboard, rigid structure, inserts, window options, premium printing and finishing for gift packaging and retail shelf display.",
    [
      "custom candle boxes",
      "candle packaging",
      "luxury candle boxes",
      "printed candle boxes",
      "candle gift boxes",
      "retail candle packaging",
      "scented candle boxes",
      "premium candle packaging",
      "custom candle packaging",
      "luxury candle packaging",
    ],
    ["Candles", "Gifts", "Retail", "Home Decor", "Luxury Brands"]
  ),

  makeProduct(
    "soap-boxes",
    "Soap Boxes",
    "Retail Packaging",
    "Custom soap boxes for handmade, organic and beauty brands",
    "Custom soap boxes are ideal for handmade soap, organic soap, skincare products and beauty product packaging. They can be printed with product details, ingredients, logo, kraft style, window cutouts or premium finishes to support retail display and brand presentation.",
    [
      "custom soap boxes",
      "soap packaging",
      "printed soap boxes",
      "kraft soap boxes",
      "organic soap packaging",
      "handmade soap boxes",
      "soap packaging boxes",
      "custom skincare boxes",
      "natural soap boxes",
      "retail soap packaging",
    ],
    ["Soap", "Beauty", "Skincare", "Retail", "Organic Brands"]
  ),

  makeProduct(
    "jewelry-boxes",
    "Jewelry Boxes",
    "Luxury Packaging",
    "Luxury jewelry boxes for premium presentation and gifting",
    "Custom jewelry boxes are used for rings, necklaces, bracelets, watches and premium gift packaging. They can include rigid structure, drawer style, magnetic closure, custom inserts, velvet feel, textured wrap, foil stamping and luxury finishing for elegant product presentation.",
    [
      "custom jewelry boxes",
      "luxury jewelry packaging",
      "ring boxes",
      "gift jewelry boxes",
      "watch packaging",
      "jewelry gift packaging",
      "luxury jewelry boxes",
      "custom ring boxes",
      "bracelet boxes",
      "premium jewelry packaging",
    ],
    ["Jewelry", "Luxury Retail", "Gifts", "Fashion", "Premium Brands"]
  ),

      makeProduct(
    "bakery-boxes",
    "Bakery Boxes",
    "Food Packaging",
    "Custom boxes for cakes, pastries and desserts",
    "Custom bakery boxes provide secure and attractive packaging for cakes, cupcakes, pastries, cookies, donuts and desserts. Choose your board, custom sizes, window options, branded logo printing and practical finishing to create professional takeaway and retail packaging for bakeries, cafes, cake shops and dessert brands.",
    [
      "custom bakery boxes",
      "printed bakery boxes",
      "bakery packaging boxes",
      "cake boxes",
      "cake boxes with window",
      "cupcake boxes",
      "pastry boxes",
      "cookie boxes",
      "donut boxes",
      "printed bakery boxes",
      "bakery boxes with logo",
      "wholesale bakery boxes",
      "takeaway dessert boxes",
      "custom bakery packaging",
    ],
    ["Bakeries", "Cake Shops", "Cafes", "Dessert Brands", "Food Delivery"]
  ),

    makeProduct(
    "burger-boxes",
    "Burger Boxes",
    "Food Packaging",
    "Branded burger boxes for takeaway and delivery",
    "Custom burger boxes help restaurants, fast-food brands, cafes and food trucks serve burgers in sturdy branded packaging. Choose kraft or white board, custom sizes, logo printing and grease-resistant finish guidance for professional dine-in, takeaway and food delivery presentation.",
    [
      "custom burger boxes",
      "printed burger boxes",
      "burger packaging boxes",
      "burger takeaway boxes",
      "burger boxes with logo",
      "printed burger boxes",
      "kraft burger boxes",
      "cardboard burger boxes",
      "restaurant burger packaging",
      "fast food packaging boxes",
      "takeaway food boxes",
      "custom fast food packaging",
      "wholesale burger boxes",
      "clamshell burger boxes",
    ],
    [
      "Restaurants",
      "Burger Brands",
      "Fast Food",
      "Food Trucks",
      "Cafes",
      "Food Delivery",
    ]
  ),
  makeProduct(
    "pizza-boxes",
    "Pizza Boxes",
    "Food Packaging",
    "Custom printed pizza boxes for secure delivery and takeaway",
    "Custom pizza boxes are designed for safe takeaway, stacking and food delivery in sizes suited to your menu. Choose corrugated or kraft board, branded artwork and practical finishing for pizzerias, restaurants, cloud kitchens and food delivery brands.",
    [
      "custom pizza boxes",
      "printed pizza boxes",
      "pizza boxes with logo",
      "branded pizza boxes",
      "corrugated pizza boxes",
      "kraft pizza boxes",
      "printed pizza boxes",
      "takeaway pizza boxes",
      "pizza delivery boxes",
      "custom size pizza boxes",
      "wholesale pizza boxes",
      "restaurant pizza packaging",
      "personal pizza boxes",
      "large pizza boxes",
    ],
    [
      "Pizza Brands",
      "Pizzerias",
      "Restaurants",
      "Cloud Kitchens",
      "Takeaway",
      "Food Delivery",
    ]
  ),

  makeProduct(
    "display-boxes",
    "Display Boxes",
    "Retail Packaging",
    "Retail display boxes for shelf-ready product presentation",
    "Custom display boxes help retail products stand out on shelves and counters with strong branding, practical structure and clear product presentation for cosmetics, food, pharma and retail items.",
    [
      "custom display boxes",
      "retail display boxes",
      "counter display boxes",
      "shelf packaging",
      "product display boxes",
      "printed display boxes",
    ],
    ["Retail", "Cosmetics", "Food", "Pharma"]
  ),

  makeProduct(
    "window-boxes",
    "Window Boxes",
    "Retail Packaging",
    "Custom window boxes with clear product visibility",
    "Custom window boxes allow customers to see the product inside while keeping packaging branded and professional. They are useful for food, cosmetics, gifts and retail products that benefit from product visibility.",
    [
      "custom window boxes",
      "clear window packaging",
      "window cartons",
      "retail window boxes",
      "window packaging boxes",
      "printed window boxes",
    ],
    ["Retail", "Food", "Cosmetics", "Gifts"]
  ),

  makeProduct(
    "sleeve-boxes",
    "Sleeve Boxes",
    "Retail Packaging",
    "Custom sleeve packaging for premium product presentation",
    "Custom sleeve boxes are used for product wraps, tray sleeves, cosmetic sleeves and premium retail packaging. They give products a clean branded look with efficient material usage.",
    [
      "custom sleeve boxes",
      "sleeve packaging",
      "printed sleeves",
      "box sleeves",
      "product sleeve packaging",
      "custom packaging sleeves",
    ],
    ["Cosmetics", "Retail", "Food", "Gifts"]
  ),

  makeProduct(
    "magnetic-boxes",
    "Magnetic Boxes",
    "Luxury Packaging",
    "Luxury magnetic closure boxes for premium brands",
    "Custom magnetic boxes create a premium unboxing experience with strong structure and elegant closure. They are popular for luxury gifts, perfumes, jewelry, cosmetics and premium retail products.",
    [
      "magnetic boxes",
      "custom magnetic boxes",
      "magnetic closure packaging",
      "luxury magnetic boxes",
      "magnetic gift boxes",
      "premium magnetic boxes",
    ],
    ["Perfume", "Jewelry", "Gifts", "Luxury Retail"]
  ),

  makeProduct(
    "drawer-boxes",
    "Drawer Boxes",
    "Luxury Packaging",
    "Premium drawer boxes for gifts and luxury products",
    "Custom drawer boxes provide an elegant sliding structure for luxury products, gifts, cosmetics and premium retail packaging. They can include inserts, textured wrap, foil stamping and special finishing.",
    [
      "drawer boxes",
      "custom drawer boxes",
      "sliding boxes",
      "luxury drawer packaging",
      "drawer gift boxes",
      "premium sliding boxes",
    ],
    ["Gifts", "Cosmetics", "Jewelry", "Luxury Retail"]
  ),

    makeProduct(
    "pharmaceutical-boxes",
    "Pharmaceutical Boxes",
    "Pharma Packaging",
    "Custom pharmaceutical boxes for medicine and healthcare products",
    "Custom pharmaceutical boxes are designed for medicine, healthcare products, supplements, medical devices and wellness packaging with clear printing, reliable structure and professional product information layout. Printy Packaging supports pharma packaging with custom size, paperboard, folding cartons, labeling space, barcode area and clean retail presentation.",
    [
      "pharmaceutical boxes",
      "medicine packaging",
      "healthcare packaging",
      "custom pharma boxes",
      "supplement packaging",
      "medical packaging boxes",
      "custom pharmaceutical boxes",
      "medicine boxes",
      "pharma carton boxes",
      "healthcare product packaging",
    ],
    ["Pharma", "Healthcare", "Supplements", "Medical", "Wellness"]
  ),

  makeProduct(
    "apparel-boxes",
    "Apparel Boxes",
    "Fashion Packaging",
    "Custom apparel boxes for clothing, fashion and ecommerce brands",
    "Custom apparel boxes are used for clothing, fashion accessories, shirts, scarves, shoes, premium retail delivery and ecommerce packaging. They help fashion brands improve product presentation, shipping protection and unboxing experience with custom mailer boxes, rigid apparel boxes, printed clothing boxes and branded garment packaging.",
    [
      "apparel boxes",
      "clothing packaging",
      "fashion packaging",
      "custom clothing boxes",
      "garment packaging",
      "fashion mailer boxes",
      "custom apparel boxes",
      "printed apparel boxes",
      "clothing boxes",
      "ecommerce apparel packaging",
    ],
    ["Fashion", "Apparel", "Retail", "E-commerce", "Clothing Brands"]
  ),

  makeProduct(
    "hang-tags",
    "Hang Tags",
    "Branding",
    "Custom hang tags for apparel, fashion and retail products",
    "Custom hang tags improve brand presentation for apparel, fashion accessories, handmade products, retail packaging and premium product branding. They can include brand story, price, product details, barcode, care instructions, logo, custom shape and premium finishing for a professional retail look.",
    [
      "custom hang tags",
      "printed hang tags",
      "apparel tags",
      "retail tags",
      "clothing hang tags",
      "brand hang tags",
      "custom clothing tags",
      "product hang tags",
      "fashion tags",
      "premium hang tags",
    ],
    ["Fashion", "Apparel", "Retail", "Handmade Brands", "Product Branding"]
  ),
];

// Style pages (e.g. Kraft Mailer Boxes) reuse their parent product's photos,
// rotated so each style opens on a different image.
function makeStyleProduct(guide: StyleGuide, index: number): Product {
  const parent = coreProducts.find((product) => product.slug === guide.parent);
  const parentImages = parent?.images ?? [];
  const shift = parentImages.length ? (index + 1) % parentImages.length : 0;
  const rotated = [...parentImages.slice(shift), ...parentImages.slice(0, shift)];
  const images = [...(guide.images ?? []), ...rotated].slice(
    0,
    Math.min(8, Math.max(5, guide.images?.length ?? 0)),
  );
  const base = makeProduct(
    guide.slug,
    guide.name,
    guide.category,
    guide.tagline,
    guide.description,
    guide.keywords,
    guide.industries,
    images,
  );

  return {
    ...base,
    faqs: [...guide.faqs, ...base.faqs.slice(-2)],
  };
}

// Main products with a full buyer guide take their text and FAQs from it
function withGuide(product: Product): Product {
  const guide = coreProductGuides.find((item) => item.slug === product.slug);
  if (!guide) return product;
  return {
    ...product,
    tagline: guide.tagline,
    description: guide.description,
    faqs: guide.faqs,
  };
}

export const products: Product[] = [
  ...coreProducts.map(withGuide),
  ...styleGuides.map((guide, index) => makeStyleProduct(guide, index)),
  ...printProducts.map((item) =>
    makeProduct(
      item.slug,
      item.name,
      printCategory,
      item.tagline,
      item.description,
      item.keywords,
      item.industries,
    ),
  ),
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

